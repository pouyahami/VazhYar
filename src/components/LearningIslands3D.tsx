import { useState } from 'react'
import { Sparkles, Trophy, Lock, CheckCircle2, Play, BookOpen, Compass, ChevronRight } from 'lucide-react'
import { triggerConfetti } from '../lib/confetti'

interface IslandData {
  id: string
  code: 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1'
  titleFa: string
  titleEn: string
  theme: string
  color: string
  accentColor: string
  lessonsCount: number
  unitsCount: number
  status: 'completed' | 'active' | 'unlocked' | 'locked'
  progress: number
  skillsFa: string[]
  descriptionFa: string
  iconName: string
}

const islands: IslandData[] = [
  {
    id: 'island-a0',
    code: 'A0',
    titleFa: 'جزیره الفبا و اولین صداها',
    titleEn: 'Alphabet & First Sounds',
    theme: 'آغاز از نقطه صفر مطلق',
    color: '#35C9E6',
    accentColor: '#17B8D6',
    lessonsCount: 64,
    unitsCount: 16,
    status: 'completed',
    progress: 100,
    skillsFa: ['شناخت ۲۶ حرف', 'صداهای کوتاه و بلند', 'معرفی اولیه', 'اعداد و رنگ‌ها'],
    descriptionFa: 'پایه‌ای‌ترین قدم برای کسانی که می‌خواهند از الفبا تا خواندن کلمات ساده را بدون استرس یاد بگیرند.',
    iconName: '🏝️',
  },
  {
    id: 'island-a1',
    code: 'A1',
    titleFa: 'شهر واژگان و جملات روزمره',
    titleEn: 'Everyday Sentences & Essentials',
    theme: 'پایه اول ارتباطی',
    color: '#7054F2',
    accentColor: '#8B6CFF',
    lessonsCount: 40,
    unitsCount: 20,
    status: 'active',
    progress: 45,
    skillsFa: ['جمله‌سازی حال ساده', 'خرید و رستوران', 'آدرس دادن', 'زمان و تاریخ'],
    descriptionFa: 'شروع ساختن جملات واقعی و مکالمه در موقعیت‌های متداول روزانه.',
    iconName: '🏙️',
  },
  {
    id: 'island-a2',
    code: 'A2',
    titleFa: 'بندر مکالمه و بیان تجربیات',
    titleEn: 'Social Exchanges & Past Stories',
    theme: 'پایه دوم و تعامل اجتماعی',
    color: '#A78BFA',
    accentColor: '#C4B5FD',
    lessonsCount: 40,
    unitsCount: 20,
    status: 'unlocked',
    progress: 10,
    skillsFa: ['زمان گذشته و خاطره‌گویی', 'سفر و هتل', 'احساسات و نظرات', 'ایمیل‌های ساده'],
    descriptionFa: 'صحبت درباره گذشته، علایق، برنامه‌های آینده و گسترش دایره واژگان.',
    iconName: '⛵',
  },
  {
    id: 'island-b1',
    code: 'B1',
    titleFa: 'دژ استقلال زبانی',
    titleEn: 'Independent Fluency Citadel',
    theme: 'استقلال در زبان و مکالمه پیوسته',
    color: '#0FB07C',
    accentColor: '#34D399',
    lessonsCount: 40,
    unitsCount: 20,
    status: 'unlocked',
    progress: 0,
    skillsFa: ['بیان نظرات پیچیده‌تر', 'گفتگو درباره کار', 'درک پادکست‌های طبیعی', 'ساختارهای شرطی'],
    descriptionFa: 'توانایی سفر و کار بدون وابستگی مداوم به ترجمه و بیان روان استدلال‌ها.',
    iconName: '🏰',
  },
  {
    id: 'island-b2',
    code: 'B2',
    titleFa: 'کوهستان تسلط و متون تخصصی',
    titleEn: 'Upper-Intermediate Mountain',
    theme: 'ارتباط حرفه‌ای و طبیعی',
    color: '#F2A33C',
    accentColor: '#FBBF24',
    lessonsCount: 40,
    unitsCount: 20,
    status: 'locked',
    progress: 0,
    skillsFa: ['بحث‌های تحلیلی', 'نوشتن گزارش اداری', 'اصطلاحات بومی (Idioms)', 'اخبار و رسانه‌ها'],
    descriptionFa: 'مکالمه بدون توقف با افراد بومی و درک ظرافت‌های معنایی و کنایه‌ها.',
    iconName: '⛰️',
  },
  {
    id: 'island-c1',
    code: 'C1',
    titleFa: 'برج تسلط آکادمیک و پیشرفته',
    titleEn: 'Advanced Mastery Peak',
    theme: 'تسلط کامل و انعطاف بالا',
    color: '#E5484D',
    accentColor: '#F87171',
    lessonsCount: 40,
    unitsCount: 20,
    status: 'locked',
    progress: 0,
    skillsFa: ['مقاله‌نویسی آکادمیک', 'مذاکرات بین‌المللی', 'لحن‌های گوناگون', 'آمادگی تافل/آیلتس بالا'],
    descriptionFa: 'به‌کارگیری زبان در پیچیده‌ترین زمینه‌های دانشگاهی، تجاری و پژوهشی.',
    iconName: '👑',
  },
]

export default function LearningIslands3D({ rtl = true, onSelectLesson }: { rtl?: boolean; onSelectLesson?: (levelCode: string) => void }) {
  const [selectedIsland, setSelectedIsland] = useState<IslandData>(islands[1])
  const [activeView, setActiveView] = useState<'3d' | 'list'>('3d')

  const handleIslandClick = (island: IslandData) => {
    setSelectedIsland(island)
    if (island.status === 'completed') {
      triggerConfetti()
    }
  }

  return (
    <div className="learning-islands-wrapper">
      <div className="islands-hero-bar">
        <div>
          <span className="eyebrow">
            <Compass size={15} /> {rtl ? 'نقشه ۳بعدی قلمروهای یادگیری' : '3D LEARNING REALMS'}
          </span>
          <h2>{rtl ? 'مسیر سه‌بعدی تسلط بر زبان انگلیسی' : '3D Interactive Learning World'}</h2>
          <p>
            {rtl
              ? 'هر سطح یک جزیره است. با گذراندن درس‌ها و چالش‌ها، جزایر را یکی پس از دیگری فتح کن!'
              : 'Each level is an interactive floating realm. Complete lessons to unlock new horizons.'}
          </p>
        </div>

        <div className="islands-view-toggle">
          <button
            className={activeView === '3d' ? 'active' : ''}
            onClick={() => setActiveView('3d')}
          >
            <Sparkles size={16} />
            <span>{rtl ? 'نمای سه‌بعدی جزایر' : '3D World View'}</span>
          </button>
          <button
            className={activeView === 'list' ? 'active' : ''}
            onClick={() => setActiveView('list')}
          >
            <BookOpen size={16} />
            <span>{rtl ? 'فهرست سرفصل‌ها' : 'List View'}</span>
          </button>
        </div>
      </div>

      {activeView === '3d' ? (
        <div className="islands-3d-scene">
          {/* Animated Sky / Ambient Clouds */}
          <div className="island-sky">
            <div className="floating-cloud c1" />
            <div className="floating-cloud c2" />
            <div className="floating-cloud c3" />
          </div>

          {/* 3D Archipelago Grid */}
          <div className="islands-grid-3d">
            {islands.map((island, index) => {
              const isSelected = selectedIsland.id === island.id
              return (
                <div
                  key={island.id}
                  className={`island-card-3d island-status-${island.status} ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleIslandClick(island)}
                  style={
                    {
                      '--island-color': island.color,
                      '--island-accent': island.accentColor,
                      '--island-index': index,
                    } as React.CSSProperties
                  }
                >
                  {/* Island Floating Geometry Depth */}
                  <div className="island-mesh">
                    <div className="island-top">
                      <span className="island-symbol">{island.iconName}</span>
                      <span className="island-code-badge">{island.code}</span>
                      {island.status === 'completed' && (
                        <span className="island-badge-completed">
                          <CheckCircle2 size={16} />
                        </span>
                      )}
                      {island.status === 'locked' && (
                        <span className="island-badge-locked">
                          <Lock size={15} />
                        </span>
                      )}

                      <h4 className="island-title">{rtl ? island.titleFa : island.titleEn}</h4>
                      <small className="island-subtitle">{island.theme}</small>

                      <div className="island-progress-ring">
                        <div className="island-progress-bar">
                          <span style={{ width: `${island.progress}%` }} />
                        </div>
                        <div className="island-progress-numbers">
                          <span>{island.progress}%</span>
                          <small>{island.lessonsCount} درس</small>
                        </div>
                      </div>
                    </div>

                    {/* 3D Terrain base extrusion */}
                    <div className="island-depth-side" />
                    <div className="island-depth-bottom" />
                  </div>

                  {/* Connecting bridge beam to next island */}
                  {index < islands.length - 1 && (
                    <div className="island-bridge-connector">
                      <span className="bridge-line" />
                      <span className="bridge-pulse" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Active Island Focus Drawer / Spotlight */}
          {selectedIsland && (
            <div className="island-spotlight-card">
              <div className="spotlight-header">
                <div className="spotlight-title-group">
                  <span className="spotlight-level-pill" style={{ background: selectedIsland.color }}>
                    {selectedIsland.code}
                  </span>
                  <div>
                    <h3>{rtl ? selectedIsland.titleFa : selectedIsland.titleEn}</h3>
                    <p>{selectedIsland.descriptionFa}</p>
                  </div>
                </div>

                <div className="spotlight-stats">
                  <div className="spotlight-stat">
                    <b>{selectedIsland.unitsCount}</b>
                    <small>{rtl ? 'فصل آموزشی' : 'Units'}</small>
                  </div>
                  <div className="spotlight-stat">
                    <b>{selectedIsland.lessonsCount}</b>
                    <small>{rtl ? 'درس تعاملی' : 'Lessons'}</small>
                  </div>
                  <div className="spotlight-stat">
                    <b style={{ color: selectedIsland.color }}>{selectedIsland.progress}%</b>
                    <small>{rtl ? 'پیشرفت شما' : 'Progress'}</small>
                  </div>
                </div>
              </div>

              <div className="spotlight-skills">
                <b>{rtl ? 'مهارت‌هایی که در این جزیره به دست می‌آوری:' : 'Key Outcomes:'}</b>
                <div className="spotlight-skill-tags">
                  {selectedIsland.skillsFa.map((skill) => (
                    <span key={skill}>
                      <Sparkles size={14} style={{ color: selectedIsland.color }} />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="spotlight-actions">
                <button
                  className="primary-button compact"
                  style={{ background: selectedIsland.color }}
                  onClick={() => onSelectLesson?.(selectedIsland.code)}
                >
                  <Play size={16} />
                  <span>
                    {selectedIsland.status === 'completed'
                      ? rtl
                        ? 'مرور دوباره درس‌های این سطح'
                        : 'Review Island'
                      : rtl
                      ? `ورود به جزیره ${selectedIsland.code} و شروع درس‌ها`
                      : `Enter ${selectedIsland.code} Lessons`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Alternative Structured View */
        <div className="islands-list-view">
          {islands.map((isl) => (
            <article key={isl.id} className="island-list-item">
              <div className="list-item-code" style={{ borderColor: isl.color, color: isl.color }}>
                {isl.code}
              </div>
              <div className="list-item-body">
                <h4>{rtl ? isl.titleFa : isl.titleEn}</h4>
                <p>{isl.descriptionFa}</p>
                <div className="list-item-meta">
                  <span>
                    <BookOpen size={14} /> {isl.lessonsCount} {rtl ? 'درس' : 'lessons'}
                  </span>
                  <span>
                    <Trophy size={14} /> {isl.progress}% {rtl ? 'تکمیل شده' : 'completed'}
                  </span>
                </div>
              </div>
              <button
                className="secondary-button compact"
                onClick={() => onSelectLesson?.(isl.code)}
              >
                <span>{rtl ? 'مشاهده درس‌ها' : 'View'}</span>
                <ChevronRight size={16} />
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
