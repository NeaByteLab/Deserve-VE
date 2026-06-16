import type { Context } from '@neabyte/deserve'

/**
 * Render the home page.
 * @description Sends the home view with session.
 * @param ctx - Request context instance
 * @returns Rendered home page response
 */
export async function GET(ctx: Context) {
  return await ctx.render('home', {
    title: 'Deserve-VE',
    session: ctx.getState('session' as never),
    year: new Date().getFullYear()
  })
}
