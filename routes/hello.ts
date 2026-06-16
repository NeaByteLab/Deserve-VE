import type { Context } from '@neabyte/deserve'

/**
 * Render the hello page.
 * @description Sends the hello view with a name.
 * @param ctx - Request context instance
 * @returns Rendered hello page response
 */
export async function GET(ctx: Context) {
  return await ctx.render('hello', {
    name: 'DVE',
    title: 'Hello · Deserve-VE',
    session: ctx.getState('session' as never),
    year: new Date().getFullYear()
  })
}
