'use client'
import { useEffect, useState } from 'react'

type Task = { id: number; title: string; description: string; status: 'todo' | 'in_progress' | 'done'; assigned_to: string; created_by: string }
const STATUSES = { todo: 'К выполнению', in_progress: 'В работе', done: 'Готово' }
const COLORS = { todo: 'var(--border)', in_progress: 'var(--yellow)', done: 'var(--green)' }

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', assigned_to: 'Катя', created_by: 'Катя' })

  const load = () => fetch('/api/tasks').then(r => r.json()).then(setTasks)
  useEffect(() => { load() }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return
    await fetch('/api/tasks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    setForm({ title: '', description: '', assigned_to: 'Катя', created_by: 'Катя' })
    setShowForm(false)
    load()
  }

  const updateStatus = async (id: number, status: string) => {
    await fetch(`/api/tasks/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) })
    load()
  }

  const del = async (id: number) => {
    if (!confirm('Удалить задачу?')) return
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
    load()
  }

  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.status === filter)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700 }}>Задачи</h1>
        <button onClick={() => setShowForm(!showForm)} style={btn}>+ Новая задача</button>
      </div>

      {showForm && (
        <form onSubmit={submit} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
          <input placeholder="Название задачи" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} style={{ ...inp, marginBottom: '10px' }} autoFocus />
          <textarea placeholder="Описание (необязательно)" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} style={{ ...inp, minHeight: '80px', resize: 'vertical', marginBottom: '10px' }} />
          <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
            <div style={{ flex: 1 }}>
              <label style={lbl}>Кто создаёт</label>
              <select value={form.created_by} onChange={e => setForm(f => ({ ...f, created_by: e.target.value }))} style={inp}>
                <option>Катя</option><option>Брат</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={lbl}>Назначить</label>
              <select value={form.assigned_to} onChange={e => setForm(f => ({ ...f, assigned_to: e.target.value }))} style={inp}>
                <option value="all">Обоим</option><option>Катя</option><option>Брат</option>
              </select>
            </div>
          </div>
          <button type="submit" style={btn}>Создать</button>
        </form>
      )}

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {[['all', 'Все'], ['todo', 'К выполнению'], ['in_progress', 'В работе'], ['done', 'Готово']].map(([v, l]) => (
          <button key={v} onClick={() => setFilter(v)} style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid var(--border)', background: filter === v ? 'var(--accent)' : 'transparent', color: filter === v ? '#fff' : 'var(--text-muted)', cursor: 'pointer', fontSize: '13px' }}>{l}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {filtered.map(task => (
          <div key={task.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: COLORS[task.status], flexShrink: 0, marginTop: 4 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500, textDecoration: task.status === 'done' ? 'line-through' : 'none', color: task.status === 'done' ? 'var(--text-muted)' : 'var(--text)' }}>{task.title}</div>
              {task.description && <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>{task.description}</div>}
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>от {task.created_by} · для {task.assigned_to === 'all' ? 'обоих' : task.assigned_to}</div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
              <select value={task.status} onChange={e => updateStatus(task.id, e.target.value)} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: '12px', cursor: 'pointer' }}>
                {Object.entries(STATUSES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
              <button onClick={() => del(task.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '18px', lineHeight: 1 }}>×</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>Задач нет</div>}
      </div>
    </div>
  )
}

const btn: React.CSSProperties = { background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }
const inp: React.CSSProperties = { width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 12px', color: 'var(--text)', fontSize: '14px', outline: 'none' }
const lbl: React.CSSProperties = { display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }
