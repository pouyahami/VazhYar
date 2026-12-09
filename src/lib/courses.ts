import { useEffect, useState } from 'react'

export type CourseStatus = 'active' | 'soon'

export type Course = {
  id: string
  nameFa: string
  nameEn: string
  levels: string
  status: CourseStatus
  blurb: string
}

export type CourseProgress = {
  done: string[]
  total: number
  updatedAt: number
}

const ACTIVE_KEY = 'vazhyar:active-course'
const PROGRESS_KEY = 'vazhyar:course-progress'
const CHANGE_EVENT = 'vazhyar:courses-change'

export const courseCatalog: Course[] = [
  { id: 'english', nameFa: 'انگلیسی', nameEn: 'English', levels: 'A0 – C1', status: 'active', blurb: 'مسیر کامل از الفبا تا پیشرفته؛ گرامر، مکالمه، شنیدار و نوشتار.' },
  { id: 'spanish', nameFa: 'اسپانیایی', nameEn: 'Español', levels: 'A0 – C1', status: 'soon', blurb: 'مکالمه روزمره، دستور زبان و واژگان کاربردی اسپانیایی.' },
  { id: 'arabic', nameFa: 'عربی', nameEn: 'العربية', levels: 'A0 – B2', status: 'soon', blurb: 'عربی معیار با تمرین خواندن، نوشتن و مکالمه.' },
  { id: 'french', nameFa: 'فرانسوی', nameEn: 'Français', levels: 'A0 – B2', status: 'soon', blurb: 'تلفظ، مکالمه، خواندن و نوشتن به فرانسوی.' },
  { id: 'german', nameFa: 'آلمانی', nameEn: 'Deutsch', levels: 'A0 – B2', status: 'soon', blurb: 'دستور زبان آلمانی و ارتباط روزمره، مرحله‌به‌مرحله.' },
  { id: 'turkish', nameFa: 'ترکی استانبولی', nameEn: 'Türkçe', levels: 'A0 – B1', status: 'soon', blurb: 'عبارت‌های روزمره، مکالمه و ساختار جمله‌های ترکی.' },
  { id: 'italian', nameFa: 'ایتالیایی', nameEn: 'Italiano', levels: 'A0 – B1', status: 'soon', blurb: 'مکالمه و شنیدار ایتالیایی از پایه.' },
  { id: 'russian', nameFa: 'روسی', nameEn: 'Русский', levels: 'A0 – B2', status: 'soon', blurb: 'الفبا، ساختار زبان و مکالمه در موقعیت‌های واقعی.' },
]

export function findCourse(id: string): Course {
  return courseCatalog.find(course => course.id === id) || courseCatalog[0]
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage can be unavailable in private mode */
  }
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function getActiveCourseId(): string {
  try {
    const id = window.localStorage.getItem(ACTIVE_KEY)
    return id && courseCatalog.some(course => course.id === id) ? id : 'english'
  } catch {
    return 'english'
  }
}

export function setActiveCourseId(id: string) {
  try {
    window.localStorage.setItem(ACTIVE_KEY, id)
  } catch {
    /* ignore */
  }
  notify()
}

export function getProgressMap(): Record<string, CourseProgress> {
  return readJson<Record<string, CourseProgress>>(PROGRESS_KEY, {})
}

export function getCourseProgress(id: string): CourseProgress {
  return getProgressMap()[id] || { done: [], total: 0, updatedAt: 0 }
}

export function coursePercent(id: string): number {
  const progress = getCourseProgress(id)
  if (!progress.total) return 0
  return Math.min(100, Math.round((progress.done.length / progress.total) * 1000) / 10)
}

export function recordLessonDone(courseId: string, lessonKey: string, total: number) {
  const map = getProgressMap()
  const current = map[courseId] || { done: [], total, updatedAt: 0 }
  if (current.done.includes(lessonKey)) return
  map[courseId] = { done: [...current.done, lessonKey], total: Math.max(total, current.total), updatedAt: Date.now() }
  writeJson(PROGRESS_KEY, map)
  notify()
}

export function mergeLessonProgress(courseId: string, lessonKeys: string[], total: number) {
  if (!lessonKeys.length) return
  const map = getProgressMap()
  const current = map[courseId] || { done: [], total, updatedAt: 0 }
  const merged = Array.from(new Set([...current.done, ...lessonKeys]))
  if (merged.length === current.done.length && current.total === Math.max(total, current.total)) return
  map[courseId] = { done: merged, total: Math.max(total, current.total), updatedAt: Date.now() }
  writeJson(PROGRESS_KEY, map)
  notify()
}

/** Imports progress that older lesson screens stored under their own keys. */
export function syncEnglishProgress(totalLessons: number) {
  const keys: string[] = []
  const a0 = readJson<{ completed?: string[] }>('vazhyar-a0-progress-v1', {})
  for (const id of a0.completed || []) keys.push(`a0-${id}`)

  for (const [storageKey, prefix] of [['vazhyar-a1-quiz', 'a1-'], ['vazhyar-a2-quiz', 'a2-']] as const) {
    const history = readJson<Record<string, { correct?: boolean }>>(storageKey, {})
    for (const [id, entry] of Object.entries(history)) if (entry.correct) keys.push(prefix + id)
  }
  mergeLessonProgress('english', keys, totalLessons)
}

export function useCourses() {
  const [activeId, setActiveId] = useState<string>(() => getActiveCourseId())
  const [progress, setProgress] = useState<Record<string, CourseProgress>>(() => getProgressMap())

  useEffect(() => {
    const sync = () => {
      setActiveId(getActiveCourseId())
      setProgress(getProgressMap())
    }
    window.addEventListener(CHANGE_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const percent = (id: string) => {
    const item = progress[id]
    if (!item || !item.total) return 0
    return Math.min(100, Math.round((item.done.length / item.total) * 1000) / 10)
  }

  return {
    courses: courseCatalog,
    activeId,
    activeCourse: findCourse(activeId),
    progress,
    percent,
    select: (id: string) => setActiveCourseId(id),
  }
}
