import { type Context, Validator } from '@neabyte/deserve'
import { signupContract } from '@schemas/signup.ts'

/** Current four-digit year */
const year = (): number => new Date().getFullYear()

/**
 * Render the signup form.
 * @description Sends the empty signup view.
 * @param ctx - Request context instance
 * @returns Rendered signup page response
 */
export async function GET(ctx: Context) {
  return await ctx.render('signup', {
    title: 'Sign Up · Deserve-VE',
    session: ctx.getState('session' as never),
    hasErrors: false,
    errors: [],
    created: false,
    name: '',
    email: '',
    year: year()
  })
}

/**
 * Validate signup form fields.
 * @description Shows success or re-renders with reasons.
 * @param ctx - Request context instance
 * @returns Rendered signup page response
 */
export async function POST(ctx: Context) {
  const body = await ctx.body()
  /** Read one form field as string */
  const read = (key: string): string => body instanceof FormData ? String(body.get(key) ?? '') : ''
  try {
    const data = Validator.check(signupContract, body as FormData)
    return await ctx.render('signup', {
      title: 'Sign Up · Deserve-VE',
      session: ctx.getState('session' as never),
      hasErrors: false,
      errors: [],
      created: true,
      name: data.name,
      email: data.email,
      year: year()
    })
  } catch (error) {
    const reasons = (error as Error).cause
    const list = Array.isArray(reasons) ? reasons : ['Sign up failed']
    return await ctx.render('signup', {
      title: 'Sign Up · Deserve-VE',
      session: ctx.getState('session' as never),
      hasErrors: true,
      errors: list,
      created: false,
      name: read('name'),
      email: read('email'),
      year: year()
    })
  }
}
