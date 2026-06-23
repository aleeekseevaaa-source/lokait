import { query, initDb } from '@/lib/db'

export async function GET() {
  await initDb()
  const tasks = await query('SELECT * FROM tasks ORDER BY created_at DESC')
  return Response.json(tasks)
}

export async function POST(request: Request) {
  await initDb()
  const body = await request.json()
  const { title, description = '', assigned_to = 'all', created_by = 'Катя' } = body
  if (!title?.trim()) return Response.json({ error: 'Название обязательно' }, { status: 400 })
  const rows = await query(
    'INSERT INTO tasks (title, description, assigned_to, created_by) VALUES ($1, $2, $3, $4) RETURNING *',
    [title.trim(), description, assigned_to, created_by]
  )
  return Response.json(rows[0], { status: 201 })
}
