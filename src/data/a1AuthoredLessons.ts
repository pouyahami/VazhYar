import { a1LessonContent } from "./a1LessonContent"
import { curriculumLessons } from "./curriculum"
import type { AuthoredSampleLesson } from "./authoredSampleLessons"

function uniqueSentences(items:string[]) {
  const seen=new Set<string>()
  return items.map(item=>item.trim()).filter(item=>{
    const key=item.toLowerCase()
    if(!key||seen.has(key))return false
    seen.add(key)
    return true
  })
}

function buildLesson(lesson:typeof curriculumLessons[number],index:number):AuthoredSampleLesson|undefined {
  const content=a1LessonContent[lesson.id]
  if(!content)return

  const topic=lesson.title
  const first=content.example.trim()
  const second=lesson.example.trim()
  const examples=uniqueSentences([first,second]).slice(0,2).map((en,i)=>({
    en,
    fa:i===0?content.translation:"ابتدا معنی این جمله را خودت حدس بزن و سپس ساختار آن را با مثال اول مقایسه کن."
  }))
  const readingText=uniqueSentences([first,second]).join("\n\n")
  const dialogue=[
    {speaker:"Teacher",en:"Can you use this pattern in your own sentence?",fa:"می‌توانی این الگو را در جمله‌ای از خودت به کار ببری؟"},
    {speaker:"Learner",en:first,fa:content.translation},
    {speaker:"Teacher",en:"Can you give one more example?",fa:"می‌توانی یک مثال دیگر هم بزنی؟"},
    {speaker:"Learner",en:second,fa:"حالا یک نمونه دیگر از همین مبحث می‌شنوی."}
  ].filter(line=>line.en)
  const listeningScript=uniqueSentences([first,second]).join(" ... ")
  const a1Lessons=curriculumLessons.filter(item=>item.level==="A1")
  const lessonIndex=a1Lessons.findIndex(item=>item.id===lesson.id)
  const nextId=a1Lessons[lessonIndex+1]?.id
  const previousId=a1Lessons[lessonIndex-1]?.id

  return {
    id:lesson.id,
    level:"A1",
    title:topic,
    objective:"خروجی قابل سنجش: "+lesson.detail,
    explanation:[
      ...content.explain,
      "حالا الگو را در مثال‌ها پیدا کن: ابتدا نقش واژه‌ها و معنی جمله را مشخص کن، سپس بدون نگاه‌کردن به نمونه یک جمله تازه درباره زندگی خودت بساز."
    ],
    pattern:content.pattern,
    commonError:content.commonError,
    examples,
    situation:"کاربرد این مبحث در ارتباط روزمره: "+lesson.detail+" ابتدا نمونه‌ها را بخوان و سپس همان کارکرد را در یک جمله شخصی اجرا کن.",
    dialogue,
    reading:{
      title:"خواندن و مقایسه مثال‌های واقعی درس · "+topic,
      text:readingText
    },
    listening:{
      title:"شنیدن و تشخیص الگوی درس · "+topic,
      script:listeningScript,
      instruction:"جمله‌ها با صدای مصنوعی مرورگر پخش می‌شوند، نه فایل ضبط‌شده گوینده بومی. بار اول فقط معنی کلی را دنبال کن؛ بار دوم به ترتیب واژه‌ها و الگوی «"+content.pattern+"» گوش بده و سپس جمله‌ها را با صدای بلند تکرار کن."
    },
    questions:[
      {skill:"language",prompt:content.question,options:[...content.options],answer:content.answer,feedback:content.feedback}
    ],
    production:{
      title:"تولید جمله مستقل · "+topic,
      prompt:content.task+" سپس یک جمله تازه بساز و توضیح بده چرا این الگو برای منظورت مناسب است.",
      scaffold:"My example: ____\nOne more sentence: ____\nKey pattern: "+content.pattern+"\nCheck my sentence: ____",
      model:first
    },
    speaking:{
      prompt:"بدون خواندن متن، درباره موضوع «"+topic+"» یک پاسخ کوتاه بده. سپس یک مثال از زندگی خودت بساز و آن را با جمله نمونه مقایسه کن.",
      model:first
    },
    mastery:[
      "می‌توانم مفهوم اصلی «"+topic+"» را با زبان خودم توضیح بدهم.",
      "می‌توانم الگوی کلیدی را در یک جمله تازه و درست به کار ببرم.",
      "می‌توانم خطای رایج این درس را تشخیص بدهم و اصلاح کنم."
    ],
    review:[previousId,nextId].filter((value):value is string=>!!value&&value!==lesson.id)
  }
}

const a1Lessons=curriculumLessons.filter(lesson=>lesson.level==="A1")
export const a1AuthoredLessons:Record<string,AuthoredSampleLesson>=Object.fromEntries(
  a1Lessons.map((lesson,index)=>[lesson.id,buildLesson(lesson,index)]).filter((entry):entry is [string,AuthoredSampleLesson]=>!!entry[1])
)
