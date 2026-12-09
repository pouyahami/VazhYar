import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Lock } from 'lucide-react'
import { useCourses } from '../lib/courses'
import Flag from './Flag'

type Props = { rtl: boolean; go: (route: 'path' | 'courses' | 'dashboard') => void }

export default function CourseSwitcher({ rtl, go }: Props) {
  const { courses, activeId, activeCourse, percent, progress, select } = useCourses()
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement | null>(null)
  const t = (fa: string, en: string) => (rtl ? fa : en)

  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const activePercent = percent(activeId)
  const doneOf = (id: string) => progress[id]?.done.length || 0
  const totalOf = (id: string) => progress[id]?.total || 0

  const choose = (id: string) => {
    setOpen(false)
    if (id !== activeId) select(id)
    go('path')
  }

  return (
    <div className="course-switcher" ref={boxRef}>
      <button
        type="button"
        className="course-switcher-button"
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Flag courseId={activeId} />
        <span className="course-switcher-copy">
          <small>{t('دوره فعال', 'Active course')}</small>
          <b>{rtl ? activeCourse.nameFa : activeCourse.nameEn}</b>
        </span>
        <span className="course-switcher-ring" style={{ ['--p' as string]: `${activePercent}%` }}>{activePercent}%</span>
        <ChevronDown size={15} className={open ? 'is-open' : ''} />
      </button>

      {open && (
        <div className="course-switcher-panel" role="listbox" aria-label={t('انتخاب دوره', 'Choose a course')}>
          <p className="course-switcher-title">{t('دوره‌های واژیار', 'VazhYar courses')}</p>
          {courses.map(course => {
            const value = percent(course.id)
            const soon = course.status !== 'active'
            return (
              <button
                type="button"
                key={course.id}
                role="option"
                aria-selected={course.id === activeId}
                className={`course-switcher-item${course.id === activeId ? ' is-active' : ''}${soon ? ' is-soon' : ''}`}
                onClick={() => choose(course.id)}
              >
                <Flag courseId={course.id} size="sm" />
                <span className="course-switcher-item-copy">
                  <b>{rtl ? course.nameFa : course.nameEn}</b>
                  <small>{soon ? t('به‌زودی', 'Coming soon') : doneOf(course.id) > 0 ? t(`${doneOf(course.id)} از ${totalOf(course.id)} درس`, `${doneOf(course.id)} of ${totalOf(course.id)} lessons`) : t('آماده شروع', 'Ready to start')}</small>
                </span>
                {soon ? <Lock size={13} /> : course.id === activeId ? <Check size={15} className="is-check" /> : null}
                {!soon && <span className="course-switcher-mini"><i style={{ width: `${value}%` }} /></span>}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
