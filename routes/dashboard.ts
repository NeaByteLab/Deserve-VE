import type { Context } from '@neabyte/deserve'

export async function GET(ctx: Context) {
  return await ctx.render('dashboard.dve', {
    title: 'Dashboard · Deserve-VE',
    year: new Date().getFullYear(),
    subtitle: 'Sample stats and activity.',
    stats: [
      { label: 'Users', value: '1,240', accent: true },
      { label: 'Tasks', value: '89', accent: false },
      { label: 'Open', value: '12', accent: false }
    ],
    activities: [
      {
        task: 'Deploy Deserve-VE',
        status: 'Done',
        statusClass: 'success',
        date: 'Today'
      },
      {
        task: 'Add dashboard',
        status: 'In progress',
        statusClass: 'warning',
        date: 'Today'
      },
      {
        task: 'Docs',
        status: 'Done',
        statusClass: 'success',
        date: 'Yesterday'
      }
    ],
    message: 'Vestibulum tortor quam, feugiat vitae, ultricies eget.',
    features: ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon']
  })
}
