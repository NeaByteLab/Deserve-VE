import type { Context } from '@neabyte/deserve'

/**
 * Clear the session and redirect home.
 * @description Ends the session then sends to home.
 * @param ctx - Request context instance
 * @returns Redirect to the home page
 */
export function POST(ctx: Context) {
  const clearSession = ctx.getState('clearSession' as never) as () => void
  clearSession()
  return ctx.redirect('/')
}
