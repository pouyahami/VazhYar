import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { Moon, Sun, Languages, Menu, X, ArrowUpLeft, BookOpen, Route as RouteIcon, AudioLines, PenLine, Target } from 'lucide-react'
import CoursesPage from './components/CoursesPage'
import CourseLibrary from './components/CourseLibrary'
import CourseSwitcher from './components/CourseSwitcher'
import { AuthProvider } from './lib/auth'
import { AuthPanel } from './components/AuthPanel'
import VazhYar3D from './components/VazhYar3D'
import BrandMark from './components/BrandMark'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const t = (fa: string, en: string) => (rtl ? fa : en)
  const nav = [
    { to: '/', label: t('خانه', 'Home') },
    { to: '/courses', label: t('دوره‌ها', 'Courses') },
    { to: '/path', label: t('مسیر یادگیری', 'Learning path') },
  ]
  useEffect(() => setMenuOpen(false), [location.pathname])
  return (
    <header className={`topbar${location.pathname !== '/' ? ' is-scrolled' : ''}`}>
      <div className="topbar-inner">
        <Link to="/" className="brand" aria-label="واژیار، صفحه اصلی">
          <BrandMark className="brand-mark" />
          <span className="brand-text"><b>واژیار</b></span>
        </Link>
        <nav className={`public-nav${menuOpen ? ' is-open' : ''}`} aria-label={t('ناوبری اصلی', 'Main navigation')}>
          {nav.map(item => <Link key={item.to} to={item.to} aria-current={location.pathname === item.to ? 'page' : undefined}>{item.label}</Link>)}
        </nav>
        <div className="top-actions">
          <CourseSwitcher rtl={rtl} go={(r) => { window.location.hash = r === 'path' ? '#/path' : r === 'courses' ? '#/courses' : '#/' }} />
          <button className="icon-button" onClick={onToggleDir} title={t('تغییر زبان رابط', 'Switch UI language')} aria-label={t('تغییر زبان رابط', 'Switch UI language')}><Languages size={18} /></button>
          <button className="icon-button" onClick={onToggleTheme} title={t('تغییر پوسته', 'Toggle theme')} aria-label={t('تغییر پوسته', 'Toggle theme')}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <AuthPanel rtl={rtl} />
          <button className="primary-button top-start" onClick={() => (window.location.hash = '#/path')}>{t('شروع یادگیری', 'Start learning')} <ArrowUpLeft size={16} /></button>
          <button className="mobile-menu-button" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen} aria-label={menuOpen ? t('بستن منو', 'Close menu') : t('باز کردن منو', 'Open menu')}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
    </header>
  )
}

function HomePage({ rtl }: { rtl: boolean }) {
  const t = (fa: string, en: string) => (rtl ? fa : en)
  const navigate = useNavigate()
  const skills = [
    { icon: BookOpen, title: t('خواندن', 'Reading'), detail: t('درک متن با راهنمایی مرحله‌به‌مرحله', 'Understand texts with guided practice') },
    { icon: AudioLines, title: t('شنیدن', 'Listening'), detail: t('گوش‌دادن هدفمند به زبان واقعی', 'Train your ear with focused listening') },
    { icon: PenLine, title: t('نوشتن', 'Writing'), detail: t('ساخت جمله و بیان روشن ایده‌ها', 'Build sentences and express ideas') },
    { icon: Target, title: t('گفت‌وگو و گرامر', 'Speaking & grammar'), detail: t('تمرین کاربردی برای استفاده روزمره', 'Practical language for everyday use') },
  ]
  return (
    <>
      <section className="hero-section editorial-hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-mark" />{t('آموزش زبان برای فارسی‌زبانان', 'Language learning for Persian speakers')}</span>
          <h1>{t('زبان تازه‌ای برای', 'A new language to')}<br /><em>{t('دیدن جهان', 'see the world')}</em></h1>
          <p>{t('از اولین واژه تا گفت‌وگوی روان؛ با مسیر آموزشی روشن، توضیح‌های دقیق فارسی و تمرینی که به زندگی واقعی وصل می‌شود.', 'From your first words to confident conversations, follow a clear learning path with thoughtful guidance and practice rooted in real life.')}</p>
          <div className="hero-ctas">
            <button className="primary-button" onClick={() => navigate('/path')}>{t('مسیر یادگیری را شروع کن', 'Begin your learning path')} <ArrowUpLeft size={17} /></button>
            <button className="secondary-button" onClick={() => navigate('/courses')}>{t('نگاهی به دوره‌ها', 'Explore courses')}</button>
          </div>
          <div className="hero-proof">
            <div className="hero-stat"><b>۲۶۴</b><span>{t('درس ساختارمند', 'Structured lessons')}</span></div>
            <div className="hero-stat"><b>۶</b><span>{t('سطح یادگیری', 'Learning levels')}</span></div>
            <div className="hero-stat"><b>A0—C1</b><span>{t('از پایه تا پیشرفته', 'Beginner to advanced')}</span></div>
          </div>
        </div>
        <div className="hero-art editorial-art">
          <div className="art-caption">{t('یادگیری، یک مسیر است', 'Learning is a journey')} <span>01 / 06</span></div>
          <VazhYar3D rtl={rtl} />
          <div className="art-stamp" aria-hidden="true"><BrandMark /></div>
        </div>
      </section>
      <section className="editorial-intro">
        <div className="section-index">۰۱ — {t('روش واژیار', 'THE VAZHYAR METHOD')}</div>
        <div><h2>{t('فقط حفظ واژه‌ها نیست؛', 'More than memorising words.')}<br /><em>{t('یادگرفتنِ استفاده از زبان است.', 'Learn to live the language.')}</em></h2>
          <p>{t('هر درس با توضیح روشن شروع می‌شود، با مثال و تمرین ادامه پیدا می‌کند و با مرور هدفمند در ذهن می‌ماند.', 'Each lesson starts with a clear explanation, moves into examples and practice, and stays with you through purposeful review.')}</p>
        </div>
      </section>
      <section className="skills-section">
        <div className="section-heading"><div><span className="section-index">۰۲ — {t('چهار مهارت', 'FOUR SKILLS')}</span><h2>{t('زبان را از همه جهت تجربه کن', 'Experience language from every angle')}</h2></div><span className="section-note">{t('یادگیری متعادل، قدم‌به‌قدم', 'Balanced learning, step by step')}</span></div>
        <div className="skills-grid">{skills.map((item, index) => { const Icon = item.icon; return <article className="skill-tile" key={item.title}><div className="skill-top"><span>۰{index + ۱}</span><Icon size={22} strokeWidth={1.6} /></div><h3>{item.title}</h3><p>{item.detail}</p></article> })}</div>
      </section>
      <section className="path-band">
        <div><span className="section-index">{t('مسیر پیشرفت', 'YOUR PROGRESS')}</span><h2>{t('از A0 شروع کن؛', 'Start at A0;')}<br /><em>{t('تا جایی که می‌خواهی پیش برو.', 'go as far as you want.')}</em></h2></div>
        <div className="path-levels" aria-label="A0 to C1"><span>A0</span><i /><span>A1</span><i /><span>A2</span><i /><span>B1</span><i /><span>B2</span><i /><span>C1</span></div>
        <button className="text-link" onClick={() => navigate('/path')}>{t('دیدن نقشه کامل مسیر', 'View the full learning map')} <ArrowUpLeft size={17} /></button>
      </section>
    </>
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
          <Route path="/courses" element={<CoursesPage rtl={rtl} go={(r) => { if (r === 'path') window.location.hash = '#/path'; else if (r === 'courses') window.location.hash = '#/courses' }} />} />
          <Route path="/path" element={<CourseLibrary rtl={rtl} />} />
          <Route path="*" element={<HomePage rtl={rtl} />} />
        </Routes>
      </main>
      <footer className="site-footer"><div className="footer-inner"><span>© {new Date().getFullYear()} واژیار</span><span>{rtl ? 'یادگیری انگلیسی، با نگاه تازه' : 'English learning, seen differently'}</span><BrandMark /></div></footer>
    </div>
  )
}

export default function App() {
  return <AuthProvider><BrowserRouter><AppInner /></BrowserRouter></AuthProvider>
}
