import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { Moon, Sun, Languages } from 'lucide-react'
import CoursesPage from './components/CoursesPage'
import CourseLibrary from './components/CourseLibrary'
import CourseSwitcher from './components/CourseSwitcher'
import { AuthProvider } from './lib/auth'
import { AuthPanel } from './components/AuthPanel'
import './styles.css'

type Theme = 'light' | 'dark'

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('vazhyar:theme') as Theme | null
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('vazhyar:theme', theme)
  }, [theme])
  return { theme, toggle: () => setTheme(t => t === 'light' ? 'dark' : 'light') }
}

function useDir() {
  const [rtl, setRtl] = useState(true)
  useEffect(() => {
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    document.documentElement.lang = rtl ? 'fa' : 'en'
  }, [rtl])
  return { rtl, toggle: () => setRtl(r => !r) }
}

function Topbar({ rtl, theme, onToggleTheme, onToggleDir }: { rtl: boolean; theme: Theme; onToggleTheme: () => void; onToggleDir: () => void }) {
  const location = useLocation()
  const t = (fa: string, en: string) => (rtl ? fa : en)
  const nav = [
    { to: '/', label: t('خانه', 'Home') },
    { to: '/courses', label: t('دوره‌ها', 'Courses') },
    { to: '/path', label: t('مسیر یادگیری', 'Learning Path') },
  ]
  return (
    <header className={`topbar${location.pathname !== '/' ? ' is-scrolled' : ''}`}>
      <div className="topbar-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <Link to="/" className="brand">
          <div className="brand-mark" aria-hidden="true">و</div>
          <div className="brand-text">
            <b>واژیار</b>
            <small>VazhYar</small>
          </div>
        </Link>
        <nav className="public-nav" style={{ display: 'flex', gap: 4 }}>
          {nav.map(item => (
            <Link key={item.to} to={item.to} style={{ fontWeight: location.pathname === item.to ? 700 : 500 }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CourseSwitcher rtl={rtl} go={(r) => { window.location.hash = r === 'path' ? '#/path' : r === 'courses' ? '#/courses' : '#/' }} />
          <button className="text-button" onClick={onToggleDir} title={t('تغییر زبان رابط', 'Switch UI language')} style={{ padding: 8, borderRadius: 10, border: '1px solid var(--line)', background: 'var(--surface)' }}>
            <Languages size={18} />
          </button>
          <button className="text-button" onClick={onToggleTheme} title={t('تم', 'Theme')} style={{ padding: 8, borderRadius: 10, border: '1px solid var(--line)', background: 'var(--surface)' }}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <AuthPanel rtl={rtl} />
          <button className="primary-button" onClick={() => (window.location.hash = '#/path')}>
            {t('شروع یادگیری', 'Start learning')}
          </button>
        </div>
      </div>
    </header>
  )
}

function HomePage({ rtl }: { rtl: boolean }) {
  const t = (fa: string, en: string) => (rtl ? fa : en)
  const navigate = useNavigate()
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow">{t('مسیر هوشمند برای فارسی‌زبانان', 'Smart path for Persian speakers')}</span>
        <h1>{t('انگلیسی را از صفر تا پیشرفته یاد بگیر', 'Learn English from zero to advanced')} <strong>{t('با واژیار', 'with VazhYar')}</strong></h1>
        <p>{t('۲۶۴ درس ساختارمند از A0 تا C1، توضیح فارسی، تمرین فعال و مرور هوشمند. بدون تبلیغ، با تمرکز روی یادگیری واقعی.', '264 structured lessons from A0 to C1, Persian explanations, active practice and smart review. Ad-free, focused on real learning.')}</p>
        <div className="hero-ctas">
          <button className="primary-button" onClick={() => navigate('/path')}>{t('شروع مسیر A0', 'Start A0 path')}</button>
          <button className="secondary-button" onClick={() => navigate('/courses')}>{t('مشاهده دوره‌ها', 'View courses')}</button>
        </div>
        <div className="hero-proof">
          <div className="hero-stat"><b>264</b><span>{t('درس', 'Lessons')}</span></div>
          <div className="hero-stat"><b>6</b><span>{t('سطح CEFR', 'CEFR levels')}</span></div>
          <div className="hero-stat"><b>A0→C1</b><span>{t('مسیر کامل', 'Full path')}</span></div>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-panel">
          <small>A0 · PRE-A1</small>
          <h3>{t('از الفبا شروع کن', 'Start with the alphabet')}</h3>
          <p>{t('درس‌های کوتاه، توضیح فارسی، تمرین نوشتن و صحبت کردن.', 'Short lessons, Persian notes, writing and speaking practice.')}</p>
          <div className="hero-panel-bar"><i style={{ width: '42%' }} /></div>
          <div className="hero-panel-foot">
            <span>{t('پیشرفت نمونه', 'Sample progress')}</span>
            <b>42%</b>
          </div>
        </div>
      </div>
    </section>
  )
}

function AppInner() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { rtl, toggle: toggleDir } = useDir()
  return (
    <div className="app-shell">
      <Topbar rtl={rtl} theme={theme} onToggleTheme={toggleTheme} onToggleDir={toggleDir} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage rtl={rtl} />} />
          <Route path="/courses" element={<CoursesPage rtl={rtl} go={(r) => { if (r === 'path') window.location.hash = '#/path'; else if (r === 'courses') window.location.hash = '#/courses'; }} />} />
          <Route path="/path" element={<CourseLibrary rtl={rtl} />} />
          <Route path="*" element={<HomePage rtl={rtl} />} />
        </Routes>
      </main>
      <footer className="site-footer" style={{ borderTop: '1px solid var(--line)', padding: '32px 0', textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
        <div className="footer-inner">© {new Date().getFullYear()} واژیار | VazhYar — {rtl ? 'یادگیری انگلیسی برای فارسی‌زبانان' : 'English learning for Persian speakers'}</div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter>
    </AuthProvider>
  )
}
