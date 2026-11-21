import { curriculumLessons } from './curriculum'

export type A2LessonContent = {
  explain: [string, string]
  pattern: string
  example: string
  translation: string
  commonError: string
  task: string
  selfCheck: [string, string, string]
}

// Every A2 lesson receives its own lesson-specific objective, explanation,
// unit context, example and task from the reviewed A2 curriculum.
export const a2LessonContent: Record<string, A2LessonContent> = Object.fromEntries(
  curriculumLessons.filter(lesson => lesson.level === 'A2').map((lesson, index) => {
    const explain: [string, string] = [
      lesson.detail,
      lesson.unitOverview + ' هدف این درس آن است که این ساختار را در بافت واقعی تشخیص بدهی و در گفتار یا نوشتار خودت به کار ببری.'
    ]
    const task = index === 39
      ? 'پروژه نهایی: یک موقعیت واقعی سفر را انتخاب کن؛ برنامه، تجربه گذشته، یک شرط محتمل و یک درخواست مؤدبانه را در متن و گفتار خود ترکیب کن.'
      : lesson.detail + ' یک نمونه تازه از زندگی خودت بساز، آن را با صدای بلند بیان کن و سپس در چند جمله بنویس.'
    const selfCheck: [string, string, string] = [
      'آیا می‌توانم مفهوم این درس را بدون نگاه‌کردن به توضیح، با زبان خودم شرح بدهم؟',
      'آیا می‌توانم مثال درس را تغییر بدهم و درباره زندگی خودم جمله‌ای درست بسازم؟',
      'آیا می‌توانم خطای رایج این مبحث را تشخیص بدهم و دلیل اصلاح آن را توضیح بدهم؟'
    ]
    return [lesson.id, {
      explain,
      pattern: lesson.unitGoal,
      example: lesson.example,
      translation: 'به معنی و موقعیت مثال توجه کن؛ سپس همان پیام را با اطلاعات واقعی خودت بازنویسی کن.',
      commonError: 'از ترجمه کلمه‌به‌کلمه فارسی به انگلیسی پرهیز کن. ترتیب جمله، شکل فعل و کاربرد ساختار را بر اساس الگوی همین درس بررسی کن.',
      task,
      selfCheck
    }]
  })
)
