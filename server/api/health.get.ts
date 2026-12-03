import { healthSchema } from '../../shared/schemas/health'
import { getHealth } from '../services/health'

export default defineEventHandler(async () => {
  try {
    return healthSchema.parse(await getHealth(useDb()))
  } catch (error) {
    // Log details server-side only; never leak internals to the client.
    console.error('Health check failed', error)
    throw createError({ statusCode: 503, statusMessage: 'Service Unavailable' })
  }
})
