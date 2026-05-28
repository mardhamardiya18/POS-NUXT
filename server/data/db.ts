import fs from 'fs'
import path from 'path'
import bcrypt from 'bcryptjs'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Define interfaces for POS Data
export interface User {
  id: string
  name: string
  username: string
  passwordHash: string
  role: 'admin' | 'cashier'
}

export interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  image: string
}

export interface TransactionItem {
  productId: string
  name: string
  sku: string
  price: number
  quantity: number
  total: number
}

export interface Transaction {
  id: string
  invoiceNumber: string
  dateTime: string
  items: TransactionItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  paymentMethod: 'cash' | 'card' | 'qris'
  amountPaid: number
  amountChange: number
  cashierId: string
  cashierName: string
}

interface DatabaseSchema {
  users: User[]
  products: Product[]
  transactions: Transaction[]
}

// ----------------------------------------------------
// Supabase Client Initialization (Optional Fallback-Ready)
// ----------------------------------------------------
const supabaseUrl = process.env.SUPABASE_URL || ''
const supabaseKey = process.env.SUPABASE_KEY || ''

export const isSupabaseActive = !!(supabaseUrl && supabaseKey)
export const supabase: SupabaseClient | null = isSupabaseActive 
  ? createClient(supabaseUrl, supabaseKey) 
  : null

if (isSupabaseActive) {
  console.log('✅ Supabase active connection detected! Querying Supabase PostgreSQL cloud database.')
} else {
  console.log('ℹ SUPABASE_URL / KEY not detected in .env. Falling back to local db.json database.')
}

// ----------------------------------------------------
// LOCAL JSON DATABASE HANDLERS
// ----------------------------------------------------
const DB_FILE_PATH = path.resolve(process.cwd(), 'server/data/db.json')

function readLocalDatabase(): DatabaseSchema {
  const dir = path.dirname(DB_FILE_PATH)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }

  if (!fs.existsSync(DB_FILE_PATH)) {
    const seedData = getSeedData()
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(seedData, null, 2), 'utf-8')
    return seedData
  }

  try {
    const fileContent = fs.readFileSync(DB_FILE_PATH, 'utf-8')
    return JSON.parse(fileContent) as DatabaseSchema
  } catch (error) {
    return getSeedData()
  }
}

function writeLocalDatabase(data: DatabaseSchema): void {
  const dir = path.dirname(DB_FILE_PATH)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8')
}

// ----------------------------------------------------
// UNIVERSAL DUAL-DATABASE INTERFACE ACTIONS (Async)
// ----------------------------------------------------

// 1. Get user by username (For Login Endpoint)
export async function getUserByUsername(username: string): Promise<User | null> {
  if (isSupabaseActive && supabase) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .maybeSingle()

    if (error || !data) return null
    
    return {
      id: data.id,
      name: data.name,
      username: data.username,
      passwordHash: data.password_hash,
      role: data.role as 'admin' | 'cashier'
    }
  } else {
    const db = readLocalDatabase()
    const user = db.users.find(u => u.username.toLowerCase() === username.toLowerCase())
    return user || null
  }
}

// 2. Get user by ID (For Session Rehydration)
export async function getUserById(id: string): Promise<User | null> {
  if (isSupabaseActive && supabase) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (error || !data) return null

    return {
      id: data.id,
      name: data.name,
      username: data.username,
      passwordHash: data.password_hash,
      role: data.role as 'admin' | 'cashier'
    }
  } else {
    const db = readLocalDatabase()
    const user = db.users.find(u => u.id === id)
    return user || null
  }
}

// 3. Get all products (For POS Catalog)
export async function getProducts(): Promise<Product[]> {
  if (isSupabaseActive && supabase) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('sku', { ascending: true })

    if (error || !data) return []

    return data.map(p => ({
      id: p.id,
      name: p.name,
      sku: p.sku,
      category: p.category,
      price: p.price,
      stock: p.stock,
      image: p.image
    }))
  } else {
    const db = readLocalDatabase()
    return db.products
  }
}

// 4. Update product stock (For deduct stock during Checkout)
export async function updateProductStock(productId: string, quantityToDeduct: number): Promise<void> {
  if (isSupabaseActive && supabase) {
    // A. Fetch current stock
    const { data: product, error: fetchErr } = await supabase
      .from('products')
      .select('stock')
      .eq('id', productId)
      .single()

    if (fetchErr || !product) {
      throw new Error(`Failed to update stock. Product ${productId} not found on Supabase.`)
    }

    const newStock = product.stock - quantityToDeduct
    if (newStock < 0) {
      throw new Error(`Insufficient stock for product ${productId} on Supabase.`)
    }

    // B. Update stock
    const { error: updateErr } = await supabase
      .from('products')
      .update({ stock: newStock })
      .eq('id', productId)

    if (updateErr) {
      throw new Error(`Supabase stock deduction query failed: ${updateErr.message}`)
    }
  } else {
    const db = readLocalDatabase()
    const product = db.products.find(p => p.id === productId)
    if (!product) throw new Error('Product not found')
    product.stock -= quantityToDeduct
    writeLocalDatabase(db)
  }
}

// 5. Insert new sales transaction
export async function saveTransaction(transaction: Transaction): Promise<Transaction> {
  if (isSupabaseActive && supabase) {
    // A. Insert parent transaction record
    const { error: txnErr } = await supabase
      .from('transactions')
      .insert({
        id: transaction.id,
        invoice_number: transaction.invoiceNumber,
        date_time: transaction.dateTime,
        subtotal: transaction.subtotal,
        tax: transaction.tax,
        discount: transaction.discount,
        total: transaction.total,
        payment_method: transaction.paymentMethod,
        amount_paid: transaction.amountPaid,
        amount_change: transaction.amountChange,
        cashier_id: transaction.cashierId,
        cashier_name: transaction.cashierName
      })

    if (txnErr) {
      throw new Error(`Supabase transaction insert failed: ${txnErr.message}`)
    }

    // B. Insert child transaction items
    const itemsToInsert = transaction.items.map(item => ({
      transaction_id: transaction.id,
      product_id: item.productId,
      name: item.name,
      sku: item.sku,
      price: item.price,
      quantity: item.quantity,
      total: item.total
    }))

    const { error: itemsErr } = await supabase
      .from('transaction_items')
      .insert(itemsToInsert)

    if (itemsErr) {
      throw new Error(`Supabase transaction items insert failed: ${itemsErr.message}`)
    }

    return transaction
  } else {
    const db = readLocalDatabase()
    db.transactions.push(transaction)
    writeLocalDatabase(db)
    return transaction
  }
}

// 6. Get all transactions (For History Log Audit)
export async function getTransactions(): Promise<Transaction[]> {
  if (isSupabaseActive && supabase) {
    const { data, error } = await supabase
      .from('transactions')
      .select('*, transaction_items(*)')
      .order('date_time', { ascending: false })

    if (error || !data) return []

    return data.map(t => ({
      id: t.id,
      invoiceNumber: t.invoice_number,
      dateTime: t.date_time,
      subtotal: t.subtotal,
      tax: t.tax,
      discount: t.discount,
      total: t.total,
      paymentMethod: t.payment_method as 'cash' | 'card' | 'qris',
      amountPaid: t.amount_paid,
      amountChange: t.amount_change,
      cashierId: t.cashier_id,
      cashierName: t.cashier_name,
      items: t.transaction_items.map((item: any) => ({
        productId: item.product_id,
        name: item.name,
        sku: item.sku,
        price: item.price,
        quantity: item.quantity,
        total: item.total
      }))
    }))
  } else {
    const db = readLocalDatabase()
    return db.transactions
  }
}

// ----------------------------------------------------
// DEFAULT SEED DATA GENERATOR
// ----------------------------------------------------
function getSeedData(): DatabaseSchema {
  const salt = bcrypt.genSaltSync(10)
  const defaultUsers: User[] = [
    {
      id: 'usr_1',
      name: 'Super Admin',
      username: 'admin',
      passwordHash: bcrypt.hashSync('admin123', salt),
      role: 'admin'
    },
    {
      id: 'usr_2',
      name: 'Cashier Budi',
      username: 'budi',
      passwordHash: bcrypt.hashSync('cashier123', salt),
      role: 'cashier'
    }
  ]

  const defaultProducts: Product[] = [
    {
      id: 'prod_1',
      name: 'Espresso Single Shot',
      sku: 'COF-ESP-01',
      category: 'Coffee',
      price: 18000,
      stock: 99,
      image: 'https://images.unsplash.com/photo-1510707577719-ee7c14d5953c?w=500&auto=format&fit=crop&q=60'
    },
    {
      id: 'prod_2',
      name: 'Cappuccino Hot',
      sku: 'COF-CAP-02',
      category: 'Coffee',
      price: 28000,
      stock: 50,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=60'
    },
    {
      id: 'prod_3',
      name: 'Matcha Latte Ice',
      sku: 'NON-MAT-03',
      category: 'Non-Coffee',
      price: 32000,
      stock: 40,
      image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60'
    },
    {
      id: 'prod_4',
      name: 'Iced Peach Tea',
      sku: 'TEA-PCH-04',
      category: 'Non-Coffee',
      price: 24000,
      stock: 80,
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop&q=60'
    },
    {
      id: 'prod_5',
      name: 'Butter Croissant',
      sku: 'PAS-CRO-05',
      category: 'Pastry',
      price: 25000,
      stock: 15,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60'
    },
    {
      id: 'prod_6',
      name: 'Chocolate Fudge Cake',
      sku: 'PAS-FUD-06',
      category: 'Pastry',
      price: 38000,
      stock: 10,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60'
    },
    {
      id: 'prod_7',
      name: 'Classic Club Sandwich',
      sku: 'FOD-SND-07',
      category: 'Food',
      price: 42000,
      stock: 20,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60'
    },
    {
      id: 'prod_8',
      name: 'Spaghetti Bolognese',
      sku: 'FOD-SPG-08',
      category: 'Food',
      price: 48000,
      stock: 15,
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop&q=60'
    }
  ]

  return {
    users: defaultUsers,
    products: defaultProducts,
    transactions: []
  }
}
