import { Define } from '@neabyte/deserve'

/**
 * Read one trimmed field from form.
 * @description Returns trimmed string value or empty.
 * @param body - Form data to read from
 * @param key - Field name to look up
 * @returns Trimmed field value or empty string
 */
function field(body: FormData, key: string): string {
  const value = body.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

/** Login form contract from form data */
export const loginContract = Define(
  (body: FormData) => ({
    email: field(body, 'email'),
    password: field(body, 'password')
  }),
  (body) => {
    const reasons: string[] = []
    if (!(body instanceof FormData)) {
      return 'body must be a form submission'
    }
    if (field(body, 'email').length === 0) {
      reasons.push('email is required')
    } else if (!field(body, 'email').includes('@')) {
      reasons.push('email must be valid')
    }
    if (field(body, 'password').length === 0) {
      reasons.push('password is required')
    }
    return reasons.length === 0 ? true : reasons
  }
)
