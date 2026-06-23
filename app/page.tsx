'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

type Task = { id: number; title: string; status: string; assigned_to: string }
type Note = { id: number; title: string; category: string; updated_at: string }

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [notes, setNotes] = useState<Note[]>([])

  useEffect(() => {
    fetch('/api/tasks').then(r => r.json()).then(setTasks)
    fetch('/api/notes').then(r => r.json()).then(setNotes)
  }, [])

  return (
    <div>
      <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Привет! 👋</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Ваше рабочее пространство</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '40px' }}>
        <StatCard label="В работе" value={tasks.filter(t => t.status === 'todo').length} color="var(--yellow)" />
        <StatCard label="Выполнено" value={tasks.filter(t => t.status === 'done').length} color="var(--green)" />
        <StatCard label="Заметок" value={notes.length} color="var(--accent)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <Section title="Последние задачи" href="/tasks" linkText="Все задачи →">
          {tasks.slice(0, 5).map(task => (
            <div key={task.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, background: task.status === 'done' ? 'var(--green)' : task.status === 'in_progress' ? 'var(--yellow)' : 'var(--border)' }} />
              <span style={{ fontSize: '14px', color: task.status === 'done' ? 'var(--text-muted)' : 'var(--text)', textDecoration: task.status === 'done' ? 'line-through' : 'none' }}>{task.title}</span>
              <span style={{ marginLeft: 'auto', fontSize: '12px', color: 'var(--text-muted)' }}>{task.assigned_to}</span>
            </div>
          ))}
          {tasks.length === 0 && <p style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '12px 0' }}>Задач пока нет</p>}
        </Section>

        <Section title="База знаний" href="/notes" linkText="Все заметки →">
          {notes.slice(0, 5).map(note => (
            <Link key={note.id} href={`/notes/${note.id}`}>
              <div style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}>
                <div style={{ fontSize: '14px' }}>{note.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{note.category} · {note.updated_at.split(' ')[0]}</div>
              </div>
            </Link>
          ))}
          {notes.length === 0 && <p style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '12px 0' }}>Заметок пока нет</p>}
        </Section>
      </div>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px' }}>
      <div style={{ fontSize: '32px', fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>{label}</div>
    </div>
  )
}

function Section({ title, href, linkText, children }: { title: string; href: string; linkText: string; children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: 600 }}>{title}</h2>
        <Link href={href} style={{ fontSize: '13px', color: 'var(--accent)' }}>{linkText}</Link>
      </div>
      {children}
    </div>
  )
}
