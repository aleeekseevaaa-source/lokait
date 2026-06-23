import { query, initDb } from '@/lib/db'

export async function GET() {
  await initDb()
  const notes = await query('SELECT * FROM notes ORDER BY updated_at DESC')
  return Response.json(notes)
}

export async function POST(request: Request) {
  await initDb()
  const body = await request.json()
  const { title, content = '', category = 'general', created_by = 'Катя' } = body
  if (!title?.trim()) return Response.json({ error: 'Название обязательно' }, { status: 400 })
  const rows = await query(
    'INSERT INTO notes (title, content, category, created_by) VALUES ($1, $2, $3, $4) RETURNING *',
    [title.trim(), content, category, created_by]
  )
  return Response.json(rows[0], { status: 201 })
}
