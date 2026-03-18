import type { Context } from '@neabyte/deserve'

export async function GET(ctx: Context) {
  return await ctx.render('home.dve', {
    title: 'Deserve-VE',
    year: new Date().getFullYear()
  })
}
