import { signups } from '../database/schema'

export default defineEventHandler(async (event: any) => {
  const body = await readBody(event)

  const { name, email, interest, message } = body

  if (!name || !email || !interest) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing required fields'
    })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid email address'
    })
  }

  try {
    const result = await db.insert(signups).values({
      name,
      email,
      interest,
      message
    }).returning()

    return {
      success: true,
      data: result[0]
    }
  } catch (error: unknown) {
    console.error('Error saving signup:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error'
    })
  }
})
