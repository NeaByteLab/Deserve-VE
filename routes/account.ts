import type { Context } from '@neabyte/deserve'

/**
 * Render the protected account page.
 * @description Redirects guests, else shows the account.
 * @param ctx - Request context instance
 * @returns Account page or login redirect
 */
export async function GET(ctx: Context) {
  const session = ctx.getState('session' as never) as { email: string } | null
  if (session === null) {
    return ctx.redirect('/login')
  }
  return await ctx.render('account', {
    title: 'Account · Deserve-VE',
    session,
    email: session.email,
    year: new Date().getFullYear()
  })
}
