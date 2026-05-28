import { defineStore } from 'pinia'

export interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  image: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const discount = ref<number>(0)
  const paymentMethod = ref<'cash' | 'card' | 'qris'>('cash')
  const amountPaid = ref<number>(0)

  // Getters for automatic invoice calculations
  const subtotal = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  })

  const tax = computed(() => {
    return Math.round(subtotal.value * 0.1) // 10% tax rate
  })

  const total = computed(() => {
    return subtotal.value + tax.value - discount.value
  })

  const change = computed(() => {
    if (paymentMethod.value !== 'cash') return 0
    const diff = amountPaid.value - total.value
    return diff > 0 ? diff : 0
  })

  const totalItemsCount = computed(() => {
    return items.value.reduce((count, item) => count + item.quantity, 0)
  })

  // Actions
  function addProduct(product: Product) {
    const existingItem = items.value.find(item => item.product.id === product.id)
    
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        existingItem.quantity++
      } else {
        throw new Error(`Cannot add more. Stock limit of ${product.stock} reached for ${product.name}.`)
      }
    } else {
      if (product.stock > 0) {
        items.value.push({ product, quantity: 1 })
      } else {
        throw new Error(`${product.name} is currently out of stock.`)
      }
    }
  }

  function removeProduct(productId: string) {
    const index = items.value.findIndex(item => item.product.id === productId)
    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  function updateQuantity(productId: string, quantity: number) {
    const existingItem = items.value.find(item => item.product.id === productId)
    if (existingItem) {
      if (quantity <= 0) {
        removeProduct(productId)
        return
      }
      
      if (quantity <= existingItem.product.stock) {
        existingItem.quantity = quantity
      } else {
        throw new Error(`Only ${existingItem.product.stock} items are in stock.`)
      }
    }
  }

  function clearCart() {
    items.value = []
    discount.value = 0
    paymentMethod.value = 'cash'
    amountPaid.value = 0
  }

  // Checkout call to monolith REST API
  async function checkout() {
    if (items.value.length === 0) {
      throw new Error('Your cart is empty')
    }

    try {
      const payload = {
        items: items.value.map(item => ({
          productId: item.product.id,
          quantity: item.quantity
        })),
        paymentMethod: paymentMethod.value,
        amountPaid: paymentMethod.value === 'cash' ? amountPaid.value : total.value,
        discount: discount.value
      }

      const response = await $fetch('/api/transactions', {
        method: 'POST',
        body: payload
      })

      // Clean store state upon successful transaction
      clearCart()
      return response
    } catch (error: any) {
      throw new Error(error.data?.message || 'Checkout failed. Please try again.')
    }
  }

  return {
    items,
    discount,
    paymentMethod,
    amountPaid,
    subtotal,
    tax,
    total,
    change,
    totalItemsCount,
    addProduct,
    removeProduct,
    updateQuantity,
    clearCart,
    checkout
  }
})
