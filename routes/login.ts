import { type Context, Validator } from '@neabyte/deserve'
import { loginContract } from '@schemas/login.ts'

/** Current four-digit year */
const year = (): number => new Date().getFullYear()

/**
 * Render the login form.
 * @description Sends the empty login view.
 * @param ctx - Request context instance
 * @returns Rendered login page response
 */
export async function GET(ctx: Context) {
  return await ctx.render('login', {
    title: 'Login · Deserve-VE',
    session: ctx.getState('session' as never),
    hasErrors: false,
    errors: [],
    email: '',
    year: year()
  })
}

/**
 * Validate login and open a session.
 * @description Sets session on pass, re-renders on fail.
 * @param ctx - Request context instance
 * @returns Account redirect or login page
 */
export async function POST(ctx: Context) {
  const body = await ctx.body()
  try {
    const data = Validator.check(loginContract, body as FormData)
    const setSession = ctx.getState('setSession' as never) as (
      data: Record<string, unknown>
    ) => Promise<void>
    await setSession({ email: data.email })
    return ctx.redirect('/account')
  } catch (error) {
    const reasons = (error as Error).cause
    const list = Array.isArray(reasons) ? reasons : ['Login failed']
    const email = body instanceof FormData ? String(body.get('email') ?? '') : ''
    return await ctx.render('login', {
      title: 'Login · Deserve-VE',
      session: ctx.getState('session' as never),
      hasErrors: true,
      errors: list,
      email,
      year: year()
    })
  }
}
