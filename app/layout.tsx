import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lokait',
  description: 'База знаний и задачи',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <nav style={{
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          height: '56px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <a href="/" style={{ fontWeight: 700, fontSize: '18px', color: 'var(--accent)' }}>lokait</a>
          <a href="/tasks" style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Задачи</a>
          <a href="/notes" style={{ color: 'var(--text-muted)', fontSize: '14px' }}>База знаний</a>
        </nav>
        <main style={{ flex: 1, padding: '32px 24px', maxWidth: '900px', margin: '0 auto', width: '100%' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
