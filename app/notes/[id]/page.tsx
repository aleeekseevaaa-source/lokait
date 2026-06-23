'use client'
import { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'

type Note = { id: number; title: string; content: string; category: string; created_by: string; updated_at: string }

export default function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [note, setNote] = useState<Note | null>(null)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', category: '' })

  useEffect(() => {
    fetch(`/api/notes/${id}`).then(r => r.json()).then(n => {
      setNote(n)
      setForm({ title: n.title, content: n.content, category: n.category })
    })
  }, [id])

  const save = async () => {
    await fetch(`/api/notes/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    const updated = await fetch(`/api/notes/${id}`).then(r => r.json())
    setNote(updated)
    setEditing(false)
  }

  const del = async () => {
    if (!confirm('Удалить заметку?')) return
    await fetch(`/api/notes/${id}`, { method: 'DELETE' })
    router.push('/notes')
  }

  if (!note) return <div style={{ color: 'var(--text-muted)', padding: '48px', textAlign: 'center' }}>Загрузка...</div>

  return (
    <div style={{ maxWidth: '700px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <button onClick={() => router.push('/notes')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '14px' }}>← База знаний</button>
        <div style={{ display: 'flex', gap: '8px' }}>
          {editing ? (
            <>
              <button onClick={save} style={btn}>Сохранить</button>
              <button onClick={() => setEditing(false)} style={{ ...btn, background: 'var(--surface2)' }}>Отмена</button>
            </>
          ) : (
            <>
              <button onClick={() => setEditing(true)} style={btn}>Редактировать</button>
              <button onClick={del} style={{ ...btn, background: 'var(--red)' }}>Удалить</button>
            </>
          )}
        </div>
      </div>

      {editing ? (
        <div>
          <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} style={{ ...inp, fontSize: '22px', fontWeight: 700, marginBottom: '12px' }} />
          <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} style={{ ...inp, minHeight: '400px', resize: 'vertical', lineHeight: '1.6' }} />
        </div>
      ) : (
        <div>
          <h1 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '8px' }}>{note.title}</h1>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '28px' }}>
            <span style={{ background: 'var(--surface2)', padding: '2px 8px', borderRadius: '10px', marginRight: '10px' }}>{note.category}</span>
            {note.created_by} · {note.updated_at.split(' ')[0]}
          </div>
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '15px' }}>
            {note.content || <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Пусто. Нажми «Редактировать»</span>}
          </div>
        </div>
      )}
    </div>
  )
}

const btn: React.CSSProperties = { background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 14px', cursor: 'pointer', fontSize: '13px' }
const inp: React.CSSProperties = { width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 12px', color: 'var(--text)', fontSize: '14px', outline: 'none' }
