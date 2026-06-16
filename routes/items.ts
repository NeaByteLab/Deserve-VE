import type { Context } from '@neabyte/deserve'

/**
 * Render the items page.
 * @description Sends the items view with a list.
 * @param ctx - Request context instance
 * @returns Rendered items page response
 */
export async function GET(ctx: Context) {
  return await ctx.render('items', {
    title: 'Items · Deserve-VE',
    session: ctx.getState('session' as never),
    items: [{ name: 'Alpha' }, { name: 'Beta' }, { name: 'Gamma' }],
    year: new Date().getFullYear()
  })
}
