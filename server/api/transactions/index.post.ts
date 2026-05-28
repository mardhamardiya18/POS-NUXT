import { getProducts, updateProductStock, saveTransaction, getTransactions, Transaction, TransactionItem } from '../../data/db'

export default defineEventHandler(async (event) => {
  // 1. Guard: Must be authenticated via server middleware
  const user = event.context.user
  if (!user) {
    throw createError({
      statusCode: 401,
      message: 'Unauthorized - Login required to process checkout'
    })
  }

  // 2. Parse request body
  const body = await readBody(event)
  const { items, paymentMethod, amountPaid, discount = 0 } = body

  if (!items || !Array.isArray(items) || items.length === 0) {
    throw createError({
      statusCode: 400,
      message: 'Cart items are required'
    })
  }

  if (!paymentMethod || !['cash', 'card', 'qris'].includes(paymentMethod)) {
    throw createError({
      statusCode: 400,
      message: 'Invalid payment method'
    })
  }

  // 3. Fetch current products for validation
  const products = await getProducts()
  const transactionItems: TransactionItem[] = []
  let subtotal = 0

  // 4. FIRST PASS: Validate all products and stock availability before writing anything (Transactional integrity)
  for (const item of items) {
    const product = products.find(p => p.id === item.productId)
    if (!product) {
      throw createError({
        statusCode: 404,
        message: `Product with ID ${item.productId} not found`
      })
    }

    if (product.stock < item.quantity) {
      throw createError({
        statusCode: 400,
        message: `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`
      })
    }

    const totalItemPrice = product.price * item.quantity
    subtotal += totalItemPrice

    transactionItems.push({
      productId: product.id,
      name: product.name,
      sku: product.sku,
      price: product.price,
      quantity: item.quantity,
      total: totalItemPrice
    })
  }

  // 5. Calculate final invoice amounts
  const tax = Math.round(subtotal * 0.1) // 10% tax
  const total = subtotal + tax - discount

  // Validate cash payment has enough amount paid
  if (paymentMethod === 'cash' && amountPaid < total) {
    throw createError({
      statusCode: 400,
      message: `Insufficient payment. Total is Rp ${total.toLocaleString()}, paid Rp ${amountPaid.toLocaleString()}`
    })
  }

  const finalAmountPaid = paymentMethod === 'cash' ? amountPaid : total
  const amountChange = paymentMethod === 'cash' ? finalAmountPaid - total : 0

  // 6. SECOND PASS: Deduct stock from the database (Now safe since all validated successfully)
  for (const item of items) {
    await updateProductStock(item.productId, item.quantity)
  }

  // 7. Generate a sequential Invoice Number (INV-YYYYMMDD-XXXX)
  const allTransactions = await getTransactions()
  const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const todaysTransactionsCount = allTransactions.filter(t => t.invoiceNumber.includes(todayStr)).length
  const nextSequence = String(todaysTransactionsCount + 1).padStart(4, '0')
  const invoiceNumber = `INV-${todayStr}-${nextSequence}`

  // 8. Assemble transaction record
  const newTransaction: Transaction = {
    id: `txn_${Date.now()}`,
    invoiceNumber,
    dateTime: new Date().toISOString(),
    items: transactionItems,
    subtotal,
    tax,
    discount,
    total,
    paymentMethod,
    amountPaid: finalAmountPaid,
    amountChange,
    cashierId: user.id,
    cashierName: user.name
  }

  // 9. Save transaction in Supabase / Local JSON
  const savedTransaction = await saveTransaction(newTransaction)

  return savedTransaction
})
