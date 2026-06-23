import { query } from '@/lib/db'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const rows = await query('SELECT * FROM notes WHERE id = $1', [id])
  if (!rows.length) return Response.json({ error: 'Не найдена' }, { status: 404 })
  return Response.json(rows[0])
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()
  const { title, content, category } = body
  const rows = await query(
    `UPDATE notes SET
      title = COALESCE($1, title),
      content = COALESCE($2, content),
      category = COALESCE($3, category),
      updated_at = NOW()
    WHERE id = $4 RETURNING *`,
    [title ?? null, content ?? null, category ?? null, id]
  )
  return Response.json(rows[0])
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await query('DELETE FROM notes WHERE id = $1', [id])
  return Response.json({ ok: true })
}
