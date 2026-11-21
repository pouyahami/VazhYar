import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown, Clock3, GraduationCap, Search, Sparkles, Target, X } from 'lucide-react'
import A0Course from './A0Course'
import { curriculumLevels, curriculumLessons, type Lesson } from '../data/curriculum'
import { a1LessonContent } from '../data/a1LessonContent'
import { a2LessonContent } from '../data/a2LessonContent'
import './CourseLibrary.css'

type Props = { rtl: boolean }
export default function CourseLibrary({ rtl }: Props) {
  const [activeLevel, setActiveLevel] = useState('A0')
  const [expandedUnits, setExpandedUnits] = useState<string[]>(['A0-1'])
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [search, setSearch] = useState('')
  const [interactiveA0, setInteractiveA0] = useState(false)
  const [a1Choice, setA1Choice] = useState<number | null>(null)
  const [a1Checked, setA1Checked] = useState(false)
  const t = (fa: string, en: string) => rtl ? fa : en
  const level = curriculumLevels.find(item => item.code === activeLevel) || curriculumLevels[0]
  const totalLessons = curriculumLessons.length
  const filtered = useMemo(() => {
    const q = search.trim().toLocaleLowerCase()
    if (!q) return null
    return curriculumLessons.filter(item => [item.title,item.detail,item.unitTitle,item.level,item.levelName].join(' ').toLocaleLowerCase().includes(q))
  }, [search])
  const toggleUnit = (key: string) => setExpandedUnits(current => current.includes(key) ? current.filter(x => x !== key) : [...current,key])
  const openLesson = (lesson: Lesson) => { setSelectedLesson(lesson); setInteractiveA0(false); setA1Choice(null); setA1Checked(false); window.scrollTo({top:0,behavior:'smooth'}) }

  if (interactiveA0) return <div className="course-library"><div className="cl-back-row"><button className="cl-back" onClick={() => setInteractiveA0(false)}><ArrowRight size={16}/>{t('بازگشت به فهرست ۲۶۴ درس','Back to the 264-lesson library')}</button></div><A0Course rtl={rtl}/></div>

  if (selectedLesson) return <div className="course-library">
    <div className="cl-back-row"><button className="cl-back" onClick={() => setSelectedLesson(null)}><ArrowRight size={16}/>{t('بازگشت به فهرست درس‌ها','Back to all lessons')}</button><span className="cl-breadcrumb">{selectedLesson.level} / {selectedLesson.unitTitle}</span></div>
    <article className="cl-lesson-detail">
      <div className="cl-lesson-top"><span className="cl-level-pill">{selectedLesson.level}</span><span className="cl-lesson-number">{selectedLesson.id.toUpperCase()}</span></div>
      <p className="cl-eyebrow">{selectedLesson.levelName} · {selectedLesson.unitTitle}</p>
      <h1>{selectedLesson.title}</h1>
      <p className="cl-lesson-lead">{selectedLesson.detail}</p>
      <div className="cl-detail-grid">
        <section className="cl-detail-card"><span><Target size={17}/>{t('هدف این درس','Lesson objective')}</span><p>{selectedLesson.detail}</p></section>
        <section className="cl-detail-card"><span><GraduationCap size={17}/>{t('خروجی مورد انتظار این سطح','Level outcome')}</span><p>{selectedLesson.outcome}</p></section>
      </div>
{selectedLesson.level === 'A2' && a2LessonContent[selectedLesson.id] ? (() => { const content = a2LessonContent[selectedLesson.id]; return <div className="cl-a1-lesson cl-a2-lesson">
        <section className="cl-teaching-section"><div className="cl-section-title"><BookOpen size={18}/><h2>{t('آموزش و تحلیل مبحث','Lesson explanation')}</h2></div>{content.explain.map((paragraph,index)=><p key={index}>{paragraph}</p>)}<div className="cl-example"><small>{t('هدف قابل سنجش','Learning outcome')}</small><b>{content.pattern}</b></div><div className="cl-a1-error"><b>{t('نکته برای جلوگیری از خطا','Accuracy tip')}</b><p>{content.commonError}</p></div></section>
        <section className="cl-teaching-section"><div className="cl-section-title"><Sparkles size={18}/><h2>{t('مثال در بافت واقعی','Example in context')}</h2></div><div className="cl-example"><small>{t('مثال انگلیسی','English example')}</small><b dir="ltr">{content.example}</b><p>{content.translation}</p></div><div className="cl-practice-prompt">{t('تمرین عملکردی این درس:','Lesson performance task:')} {content.task}</div></section>
        <section className="cl-teaching-section cl-a1-check"><div className="cl-section-title"><Target size={18}/><h2>{t('چک‌لیست تسلط','Mastery checklist')}</h2></div><p>{t('پیش از رفتن به درس بعد، هر سه مورد را واقعاً انجام بده؛ صرفاً خواندن توضیح به معنی تسلط نیست.','Before moving on, complete all three checks. Reading the explanation alone does not mean mastery.')}</p><ul className="cl-a2-selfcheck">{content.selfCheck.map((item,index)=><li key={index}>{item}</li>)}</ul></section>
      </div> })() : {selectedLesson.level === 'A1' && a1LessonContent[selectedLesson.id] ? (() => { const content = a1LessonContent[selectedLesson.id]; return <div className="cl-a1-lesson">
        <section className="cl-teaching-section"><div className="cl-section-title"><BookOpen size={18}/><h2>{t('آموزش اختصاصی این درس','Lesson-specific explanation')}</h2></div>{content.explain.map((paragraph,index)=><p key={index}>{paragraph}</p>)}<div className="cl-example"><small>{t('الگوی کلیدی','Key pattern')}</small><b dir="ltr">{content.pattern}</b></div><div className="cl-a1-error"><b>{t('خطای رایج','Common mistake')}</b><p>{content.commonError}</p></div></section>
        <section className="cl-teaching-section"><div className="cl-section-title"><Sparkles size={18}/><h2>{t('مثال و تمرین فعال','Example and active practice')}</h2></div><div className="cl-example"><small>{t('مثال انگلیسی','English example')}</small><b dir="ltr">{content.example}</b><p>{content.translation}</p></div><div className="cl-practice-prompt">{t('وظیفه تو:','Your task:')} {content.task}</div></section>
        <section className="cl-teaching-section cl-a1-check"><div className="cl-section-title"><Target size={18}/><h2>{t('سنجش یادگیری','Check your understanding')}</h2></div><p>{content.question}</p><div className="cl-a1-options">{content.options.map((option,index)=><button key={index} className={a1Choice===index?'selected':''} onClick={()=>{setA1Choice(index);setA1Checked(false)}} disabled={a1Checked}>{option}</button>)}</div><button className="cl-a1-submit" disabled={a1Choice===null} onClick={()=>setA1Checked(true)}>{t('بررسی پاسخ','Check answer')}</button>{a1Checked && <div className={a1Choice===content.answer?'cl-a1-feedback correct':'cl-a1-feedback incorrect'}><b>{a1Choice===content.answer?t('پاسخ درست است','Correct answer'):t('این پاسخ درست نیست','Not quite')}</b><p>{content.feedback}</p></div>}</section>
      </div> })() : <><section className="cl-teaching-section"><div className="cl-section-title"><BookOpen size={18}/><h2>{t('مفهوم اصلی این بخش','Core concept')}</h2></div><p>{selectedLesson.unitOverview}</p><div className="cl-example"><small>{t('نمونه آموزشی','Teaching example')}</small><b dir="ltr">{selectedLesson.example}</b></div></section>
      <section className="cl-teaching-section cl-practice-section"><div className="cl-section-title"><Sparkles size={18}/><h2>{t('تمرین پیشنهادی','Suggested practice')}</h2></div><p>{t('پس از مطالعه توضیح، نمونه را با صدای بلند بخوان. سپس یک نمونه مشابه از زندگی خودت بساز و آن را به انگلیسی بنویس یا ضبط کن.','After studying the explanation, read the example aloud. Then create a similar example from your own life and write or record it in English.')}</p><div className="cl-practice-prompt">{t('تمرین این درس:','Lesson task:')} {selectedLesson.detail}</div></section></>}
      {selectedLesson.level === 'A0' && <div className="cl-a0-legacy"><div><b>{t('تمرین تعاملی A0','Interactive A0 practice')}</b><p>{t('برای تمرین‌های تعاملی، شنیداری، گفتاری و مرور واژگان وارد محیط آموزشی A0 شو.','Open the existing A0 learning workspace for interactive practice, listening, speaking and vocabulary review.')}</p></div><button onClick={() => {setSelectedLesson(null);setInteractiveA0(true)}}>{t('ورود به محیط A0','Open A0 practice')}<ArrowLeft size={15}/></button></div>}
      <div className="cl-detail-footer"><span><Clock3 size={15}/>{t('زمان پیشنهادی: ۱۵ تا ۲۵ دقیقه','Suggested time: 15–25 minutes')}</span><button onClick={() => {const current=curriculumLessons.findIndex(x=>x.id===selectedLesson.id);setSelectedLesson(curriculumLessons[Math.min(current+1,curriculumLessons.length-1)])}} disabled={curriculumLessons.findIndex(x=>x.id===selectedLesson.id)===curriculumLessons.length-1}>{t('درس بعدی','Next lesson')}<ArrowLeft size={15}/></button></div>
    </article>
  </div>

  return <div className="course-library">
    <section className="cl-hero">
      <div className="cl-hero-copy"><span className="cl-eyebrow"><Sparkles size={14}/>{t('نقشه جامع آموزش انگلیسی واژیار','VAZHYAR ENGLISH CURRICULUM')}</span><h1>{t('از اولین حرف تا تسلط واقعی','From your first letter to confident English')}</h1><p>{t('مسیر مرحله‌بندی‌شده از شروع مطلق تا سطح پیشرفته؛ هر سطح با هدف، پیش‌نیاز، خروجی و درس‌های متناسب با همان مرحله.','A structured path from absolute beginner to advanced, with level-specific goals, prerequisites, outcomes and lessons.')}</p><div className="cl-hero-stats"><div><b>{totalLessons}</b><span>{t('درس آموزشی','lessons')}</span></div><div><b>۶</b><span>{t('سطح','levels')}</span></div><div><b>۶</b><span>{t('مهارت یکپارچه','integrated skills')}</span></div></div></div>
      <div className="cl-hero-art"><GraduationCap size={52}/><span>PRE-A1</span><b>A0 → C1</b><small>{t('گام‌به‌گام، با هدف مشخص','Step by step, with purpose')}</small></div>
    </section>
    <div className="cl-toolbar"><div><h2>{t('انتخاب سطح آموزشی','Choose your level')}</h2><p>{t('برای دیدن هدف و تمام درس‌های هر سطح، آن را انتخاب کن.','Select a level to see its goals and complete lesson list.')}</p></div><label className="cl-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t('جست‌وجو در ۲۶۴ درس...','Search all 264 lessons...')}/>{search&&<button onClick={()=>setSearch('')} aria-label="Clear search"><X size={15}/></button>}</label></div>
    {filtered ? <section className="cl-search-results"><div className="cl-results-head"><b>{t('نتایج جست‌وجو','Search results')}</b><span>{filtered.length} {t('درس','lessons')}</span></div>{filtered.map(item=><button className="cl-result-row" key={item.id} onClick={()=>openLesson(item)}><span className="cl-level-pill">{item.level}</span><span><b>{item.title}</b><small>{item.unitTitle} · {item.detail}</small></span><ArrowLeft size={16}/></button>)}{filtered.length===0&&<p className="cl-no-results">{t('درسی با این عبارت پیدا نشد.','No lessons matched your search.')}</p>}</section> : <>
      <div className="cl-level-tabs">{curriculumLevels.map(item=><button key={item.code} className={activeLevel===item.code?'active':''} onClick={()=>{setActiveLevel(item.code);setExpandedUnits([item.code+'-1'])}}><b>{item.code}</b><small>{item.units.reduce((sum,u)=>sum+u.lessons.length,0)} {t('درس','lessons')}</small></button>)}</div>
      <section className="cl-level-overview"><div className="cl-level-heading"><div><span className="cl-level-pill">{level.code}</span><h2>{level.name}</h2></div><span className="cl-level-count">{level.units.reduce((sum,u)=>sum+u.lessons.length,0)} {t('درس','lessons')}</span></div><p>{level.description}</p><div className="cl-level-facts"><div><b>{t('پیش‌نیاز','Prerequisite')}</b><span>{level.entry}</span></div><div><b>{t('در پایان این سطح','By the end of this level')}</b><span>{level.outcome}</span></div></div></section>
      <div className="cl-curriculum-head"><div><h2>{t('فهرست کامل درس‌ها','Complete lesson list')}</h2><p>{t('هر فصل بر اساس هدف آموزشی سطح طراحی شده و درس‌ها از ساده به پیچیده پیش می‌روند.','Each unit is designed for its level, with lessons progressing from simpler to more demanding work.')}</p></div><span>{level.units.length} {t('فصل','units')}</span></div>
      <div className="cl-units">{level.units.map((unit,index)=>{const key=level.code+'-'+(index+1);const open=expandedUnits.includes(key);return <article className={'cl-unit '+(open?'open':'')} key={key}><button className="cl-unit-toggle" onClick={()=>toggleUnit(key)} aria-expanded={open}><span className="cl-unit-index">{String(index+1).padStart(2,'0')}</span><span className="cl-unit-name"><b>{unit.title}</b><small>{unit.lessons.length} {t('درس','lessons')} · {unit.goal}</small></span><ChevronDown size={19}/></button>{open&&<div className="cl-unit-body"><p>{unit.overview}</p><div className="cl-unit-lessons">{unit.lessons.map((lesson,lessonIndex)=>{const found=curriculumLessons.find(item=>item.id===lesson.id);return <button key={lesson.id} className="cl-lesson-row" onClick={()=>found&&openLesson(found)}><span className="cl-lesson-index">{lessonIndex+1}</span><span><b>{lesson.title}</b><small>{lesson.detail}</small></span><ArrowLeft size={16}/></button>})}</div><div className="cl-unit-goal"><CheckCircle2 size={16}/><span><b>{t('هدف فصل','Unit goal')}:</b> {unit.goal}</span></div></div>}</article>})}</div>
    </>}
    <div className="cl-method-note"><Sparkles size={18}/><p>{t('در هر درس، توضیح فارسی، مثال انگلیسی، تمرین هدفمند و فعالیت متناسب با سطح در نظر گرفته شده است. مسیر هر سطح از پیش‌نیازهای همان سطح شروع می‌شود و به خروجی مشخص آن می‌رسد.','Each lesson includes a Persian explanation, English examples, focused practice and level-appropriate activities. Every level starts from its own prerequisites and works toward a defined outcome.')}</p></div>
    <div className="cl-disclaimer">{t('این کتابخانه، نقشه محتوایی ۲۶۴ درس است. محتوای تشریحی و تمرین‌های تعاملی به‌تدریج در همین ساختار توسعه داده می‌شوند؛ نمایش فهرست به معنی تکمیل همه فایل‌های صوتی یا ارزیابی خودکار نیست.','This is the 264-lesson curriculum map. Full teaching materials and interactive exercises will be developed within this structure; listing a lesson does not mean all audio assets or automated assessments are complete.')}</div>
  </div>
}
