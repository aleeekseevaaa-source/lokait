import { query } from '@/lib/db'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()
  const { title, description, status, assigned_to } = body
  const rows = await query(
    `UPDATE tasks SET
      title = COALESCE($1, title),
      description = COALESCE($2, description),
      status = COALESCE($3, status),
      assigned_to = COALESCE($4, assigned_to),
      updated_at = NOW()
    WHERE id = $5 RETURNING *`,
    [title ?? null, description ?? null, status ?? null, assigned_to ?? null, id]
  )
  if (!rows.length) return Response.json({ error: 'Не найдена' }, { status: 404 })
  return Response.json(rows[0])
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await query('DELETE FROM tasks WHERE id = $1', [id])
  return Response.json({ ok: true })
}
