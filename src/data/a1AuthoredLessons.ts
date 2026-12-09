import { a1LessonContent } from "./a1LessonContent"
import { curatedA1Lessons } from "./a1CuratedLessonContent"
import { curriculumLessons } from "./curriculum"
import type { AuthoredSampleLesson } from "./authoredSampleLessons"

function buildLesson(lesson:typeof curriculumLessons[number]):AuthoredSampleLesson|undefined {
  const core=a1LessonContent[lesson.id]
  const authored=curatedA1Lessons[lesson.id]
  if(!core||!authored)return

  const a1Lessons=curriculumLessons.filter(item=>item.level==="A1")
  const lessonIndex=a1Lessons.findIndex(item=>item.id===lesson.id)
  const previousId=a1Lessons[lessonIndex-1]?.id
  const nextId=a1Lessons[lessonIndex+1]?.id

  return {
    id:lesson.id,
    level:"A1",
    title:lesson.title,
    objective:lesson.detail,
    explanation:core.explain,
    pattern:core.pattern,
    commonError:core.commonError,
    ...authored,
    questions:[...authored.questions,{skill:"language",prompt:core.question,options:[...core.options],answer:core.answer,feedback:core.feedback}],
    review:[previousId,nextId].filter((value):value is string=>!!value)
  }
}

const a1Lessons=curriculumLessons.filter(lesson=>lesson.level==="A1")
export const a1AuthoredLessons:Record<string,AuthoredSampleLesson>=Object.fromEntries(
  a1Lessons
    .map(lesson=>[lesson.id,buildLesson(lesson)] as const)
    .filter((entry):entry is readonly [string,AuthoredSampleLesson]=>!!entry[1])
)
