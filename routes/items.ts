import type { Context } from '@neabyte/deserve'

export async function GET(ctx: Context) {
  return await ctx.render('items.dve', {
    title: 'Items · Deserve-VE',
    items: [{ name: 'Alpha' }, { name: 'Beta' }, { name: 'Gamma' }],
    year: new Date().getFullYear()
  })
}
