import { curriculumLessons } from './curriculum'
import { a2LessonActivities } from './a2LessonActivities'

export type A2LessonContent = {
  explain: [string,string]
  pattern: string
  example: string
  translation: string
  commonError: string
  task: string
  question: string
  options: [string,string,string,string]
  answer: number
  feedback: string
  speaking: string
}

export const a2LessonContent: Record<string,A2LessonContent> = Object.fromEntries(
  curriculumLessons.filter(lesson => lesson.level === 'A2').map((lesson,index) => {
    const activity = a2LessonActivities[lesson.id]
    const explain: [string,string] = [
      lesson.detail,
      lesson.unitOverview + ' در این درس، این نکته را در مثال اختصاصی ببین و سپس آن را به موقعیتی تازه از زندگی خودت منتقل کن.'
    ]
    const commonError = activity.feedback + ' این پاسخ را در یک جمله تازه نیز به کار ببر تا مطمئن شوی قاعده را فهمیده‌ای.'
    const task = index === 39
      ? 'پروژه پایانی: تجربه‌ای را روایت کن، دو گزینه را مقایسه کن، برنامه آینده‌ات را توضیح بده و تصمیم خود را با دلیل توجیه کن. سپس متن را بازبینی کن.'
      : lesson.detail + ' مثال را تغییر بده و با اطلاعات واقعی خودت یک یا دو جمله تازه بساز؛ سپس آن‌ها را با صدای بلند بیان کن.'
    return [lesson.id, {
      explain,
      pattern: lesson.unitGoal,
      example: activity.example,
      translation: activity.translation,
      commonError,
      task,
      question: activity.question,
      options: activity.options,
      answer: activity.answer,
      feedback: activity.feedback,
      speaking: activity.speaking
    }]
  })
)
