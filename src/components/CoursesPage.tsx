import { ArrowLeft, CheckCircle2, Lock, Sparkles } from 'lucide-react'
import { useCourses } from '../lib/courses'
import Flag from './Flag'

type Props = { rtl: boolean; go: (route: 'path' | 'courses' | 'dashboard') => void }

export default function CoursesPage({ rtl, go }: Props) {
  const { courses, activeId, activeCourse, percent, select } = useCourses()
  const t = (fa: string, en: string) => (rtl ? fa : en)
  const activePercent = percent(activeId)

  const open = (id: string) => {
    if (id !== activeId) select(id)
    go('path')
  }

  return (
    <div className="courses-page">
      <header className="courses-hero">
        <div className="courses-hero-copy">
          <span className="courses-kicker"><Sparkles size={13}/>{t('چند زبانه', 'MULTILINGUAL')}</span>
          <h2>{t('زبانت را انتخاب کن، مسیرت را بساز', 'Choose a language, build your path')}</h2>
          <p>{t('هر دوره مسیر و پیشرفت خودش را دارد. وقتی دوره را عوض می‌کنی، پیشرفت دوره قبلی ذخیره می‌ماند و هر وقت برگردی از همان‌جا ادامه می‌دهی.', 'Every course keeps its own path and progress. Switching courses saves where you stopped, so you can always pick it up again.')}</p>
        </div>
        <div className="courses-hero-active">
          <Flag courseId={activeId} size="lg" />
          <div>
            <small>{t('دوره فعال', 'ACTIVE COURSE')}</small>
            <b>{rtl ? activeCourse.nameFa : activeCourse.nameEn}</b>
            <div className="courses-hero-bar"><i style={{ width: `${activePercent}%` }} /></div>
            <span>{activePercent > 0 ? t(`${activePercent}٪ پیشرفت`, `${activePercent}% complete`) : t('هنوز شروع نشده', 'Not started yet')}</span>
          </div>
        </div>
      </header>

      <div className="courses-grid">
        {courses.map(course => {
          const value = percent(course.id)
          const soon = course.status !== 'active'
          const isActive = course.id === activeId
          return (
            <article
              key={course.id}
              className={`course-card${isActive ? ' is-active' : ''}${soon ? ' is-soon' : ''}`}
            >
              <div className="course-card-top">
                <Flag courseId={course.id} size="lg" />
                <span className={`course-badge${soon ? ' is-soon' : ''}`}>
                  {soon ? <><Lock size={11}/>{t('به‌زودی', 'Soon')}</> : <><CheckCircle2 size={11}/>{t('فعال', 'Active')}</>}
                </span>
              </div>
              <h3>{rtl ? course.nameFa : course.nameEn}</h3>
              <span className="course-native">{rtl ? course.nameEn : course.nameFa} · {course.levels}</span>
              <p>{course.blurb}</p>

              <div className="course-progress">
                <div className="course-progress-head">
                  <span>{t('پیشرفت', 'Progress')}</span>
                  <b>{value}%</b>
                </div>
                <div className="course-progress-track"><i style={{ width: `${value}%` }} /></div>
              </div>

              <button
                type="button"
                className={soon ? 'course-action is-soon' : 'course-action'}
                onClick={() => open(course.id)}
              >
                {soon
                  ? t('پیش‌نمایش دوره', 'Preview course')
                  : value > 0
                    ? t('ادامه یادگیری', 'Continue learning')
                    : t('شروع یادگیری', 'Start learning')}
                {!soon && <ArrowLeft size={15}/>}
              </button>
            </article>
          )
        })}
      </div>

      <p className="courses-note">
        {t('انگلیسی کامل فعال است. بقیه دوره‌ها به‌ترتیب منتشر می‌شوند و پیشرفت انگلیسی تو در این مدت دست‌نخورده می‌ماند.', 'English is fully available. Other courses are released over time, and your English progress stays untouched.')}
      </p>
    </div>
  )
}
