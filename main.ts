import { Router } from '@neabyte/deserve'

const router = new Router({
  routesDir: './routes',
  viewsDir: './views'
})

router.static('/assets', { path: './public', etag: true })

await router.serve(8000)
