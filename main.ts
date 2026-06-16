import { Mware, Router } from '@neabyte/deserve'

/** File-based router with views */
const router = new Router({
  routesDir: './routes',
  viewsDir: './views'
})

/** HMAC secret for session cookies */
const cookieSecret = Deno.env.get('SESSION_SECRET') ??
  'dev-secret-change-me-32-bytes-minimum!!'

/** Sign session cookies per request */
router.use(Mware.session({ cookieSecret }))

/** Serve public folder at /assets */
router.static('/assets', { path: './public', etag: true })

/** Start the server on port 8000 */
await router.serve(8000)
