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

/** Signup form contract from form data */
export const signupContract = Define(
  (body: FormData) => ({
    name: field(body, 'name'),
    email: field(body, 'email'),
    password: field(body, 'password')
  }),
  (body) => {
    if (!(body instanceof FormData)) {
      return 'body must be a form submission'
    }
    const reasons: string[] = []
    if (field(body, 'name').length < 2) {
      reasons.push('name must be at least 2 characters')
    }
    if (!field(body, 'email').includes('@')) {
      reasons.push('email must be valid')
    }
    if (field(body, 'password').length < 8) {
      reasons.push('password must be at least 8 characters')
    }
    return reasons.length === 0 ? true : reasons
  }
)
