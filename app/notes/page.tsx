'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

type Note = { id: number; title: string; category: string; created_by: string; updated_at: string }
const CATS = ['general', 'финансы', 'идеи', 'контакты', 'процессы', 'другое']

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', category: 'general', created_by: 'Катя' })
  const [search, setSearch] = useState('')

  const load = () => fetch('/api/notes').then(r => r.json()).then(setNotes)
  useEffect(() => { load() }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return
    const res = await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    const note = await res.json()
    setShowForm(false)
    setForm({ title: '', content: '', category: 'general', created_by: 'Катя' })
    window.location.href = `/notes/${note.id}`
  }

  const filtered = notes.filter(n => n.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700 }}>База знаний</h1>
        <button onClick={() => setShowForm(!showForm)} style={btn}>+ Новая заметка</button>
      </div>

      {showForm && (
        <form onSubmit={submit} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
          <input placeholder="Название" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} style={{ ...inp, marginBottom: '10px' }} autoFocus />
          <textarea placeholder="Содержимое..." value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} style={{ ...inp, minHeight: '120px', resize: 'vertical', marginBottom: '10px' }} />
          <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
            <div style={{ flex: 1 }}>
              <label style={lbl}>Категория</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={inp}>
                {CATS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={lbl}>Кто создаёт</label>
              <select value={form.created_by} onChange={e => setForm(f => ({ ...f, created_by: e.target.value }))} style={inp}>
                <option>Катя</option><option>Брат</option>
              </select>
            </div>
          </div>
          <button type="submit" style={btn}>Создать</button>
        </form>
      )}

      <input placeholder="Поиск..." value={search} onChange={e => setSearch(e.target.value)} style={{ ...inp, marginBottom: '20px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px' }}>
        {filtered.map(note => (
          <Link key={note.id} href={`/notes/${note.id}`}>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px', cursor: 'pointer' }}>
              <div style={{ fontWeight: 500, marginBottom: '8px' }}>{note.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                <span style={{ background: 'var(--surface2)', padding: '2px 8px', borderRadius: '10px' }}>{note.category}</span>
                <span style={{ marginLeft: '8px' }}>{note.updated_at.split(' ')[0]}</span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>{note.created_by}</div>
            </div>
          </Link>
        ))}
      </div>
      {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>Заметок нет</div>}
    </div>
  )
}

const btn: React.CSSProperties = { background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }
const inp: React.CSSProperties = { width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 12px', color: 'var(--text)', fontSize: '14px', outline: 'none' }
const lbl: React.CSSProperties = { display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }
