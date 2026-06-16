import type { Context } from '@neabyte/deserve'

/**
 * Render the about page.
 * @description Sends the about view with extra flag.
 * @param ctx - Request context instance
 * @returns Rendered about page response
 */
export async function GET(ctx: Context) {
  return await ctx.render('about', {
    title: 'About · Deserve-VE',
    session: ctx.getState('session' as never),
    showExtra: true,
    year: new Date().getFullYear()
  })
}
