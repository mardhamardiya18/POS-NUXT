import { getProducts } from '../../data/db'

export default defineEventHandler(async (event) => {
  const products = await getProducts()
  return products
})
