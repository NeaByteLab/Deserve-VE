import type { Context } from '@neabyte/deserve'

export async function GET(ctx: Context) {
  return await ctx.render('about.dve', {
    title: 'About · Deserve-VE',
    showExtra: true,
    year: new Date().getFullYear()
  })
}
