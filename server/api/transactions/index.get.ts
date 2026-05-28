import { getTransactions } from '../../data/db'

export default defineEventHandler(async (event) => {
  // Guard: Must be authenticated
  const user = event.context.user
  if (!user) {
    throw createError({
      statusCode: 401,
      message: 'Unauthorized - Login required to view transactions'
    })
  }

  const transactions = await getTransactions()
  return transactions
})
