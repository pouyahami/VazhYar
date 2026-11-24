import { a1LessonContent } from "./a1LessonContent"
import { curriculumLessons } from "./curriculum"
import type { AuthoredSampleLesson } from "./authoredSampleLessons"

function uniqueExamples(items:{en:string;fa:string}[]) {
  const seen=new Set<string>()
  return items.filter(item=>{
    const key=item.en.trim().toLowerCase()
    if(!key||seen.has(key))return false
    seen.add(key);return true
  }).slice(0,3)
}

function buildLesson(lesson:typeof curriculumLessons[number],index:number):AuthoredSampleLesson|undefined {
  const content=a1LessonContent[lesson.id]
  if(!content)return
  const topic=lesson.title
  const first=content.example
  const second=lesson.example
  const correct=content.options[content.answer]
  const examples=uniqueExamples([
    {en:first,fa:content.translation},
    {en:second,fa:"نمونه‌ای از کاربرد این موضوع در یک موقعیت روزمره."},
    ...( /[A-Za-z].*[.!?]/.test(correct) ? [{en:correct,fa:"نمونه درست برای تمرین ساختار همین درس."}] : [])
  ])
  const readingText=[
    "Mina is talking about a familiar situation.",
    first,
    second,
    "She reads both sentences again and notices how the language pattern helps her express the meaning clearly."
  ].join(" ")
  const dialogue=[
    {speaker:"Teacher",en:"Can you give me an example?",fa:"می‌توانی یک مثال بزنی؟"},
    {speaker:"Learner",en:first,fa:content.translation},
    {speaker:"Teacher",en:"Can you give me one more?",fa:"می‌توانی یک مثال دیگر هم بزنی؟"},
    {speaker:"Learner",en:second,fa:"نمونه دوم برای نشان‌دادن همین ساختار در بافتی دیگر."}
  ]
  const listeningScript=dialogue.map(line=>line.speaker+": "+line.en).join(" ")
  const questions=[
    {skill:"language",prompt:content.question,options:[...content.options],answer:content.answer,feedback:content.feedback},
    {skill:"reading",prompt:"What does Mina notice when she reads the two sentences again?",options:["How the language pattern expresses meaning","The colour of the sentences","The number of pages in the book"],answer:0,feedback:"متن می‌گوید Mina notices how the language pattern helps her express the meaning clearly."}
  ]
  const nextId=curriculumLessons.filter(item=>item.level==="A1")[Math.min(index+1,39)]?.id
  const previousId=curriculumLessons.filter(item=>item.level==="A1")[Math.max(index-1,0)]?.id
  return {
    id:lesson.id,level:"A1",title:topic,
    objective:"خروجی مورد انتظار: "+lesson.detail,
    explanation:[
      ...content.explain,
      "برای استفاده واقعی از این نکته، ابتدا فاعل و زمان یا موقعیت جمله را مشخص کن؛ سپس الگوی بالا را انتخاب و جمله را با صدای بلند بخوان. در پایان یک مثال تازه از زندگی خودت بساز."
    ],
    pattern:content.pattern,commonError:content.commonError,examples,
    situation:"در کلاس یا یک موقعیت روزمره، باید از موضوع «"+topic+"» برای رساندن یک پیام روشن استفاده کنی. ابتدا نمونه را بررسی کن و سپس همان الگو را در پاسخ خودت به کار ببر.",
    dialogue,
    reading:{title:"Reading · "+topic,text:readingText},
    listening:{title:"Listening · guided example",script:listeningScript,instruction:"گفت‌وگو را یک بار برای فهم موضوع و بار دوم برای تشخیص الگوی کلیدی گوش کن. سپس جمله آخر را با صدای بلند تکرار کن."},
    questions,
    production:{
      title:"تمرین تولیدی · "+topic,
      prompt:content.task+" سپس یک جمله دیگر بساز و آن را با الگوی کلیدی و خطای رایج مقایسه کن.",
      scaffold:"My example: ____\nOne more sentence: ____\nKey pattern: "+content.pattern+"\nCheck: ____",
      model:first
    },
    speaking:{
      prompt:"موضوع «"+topic+"» را با زبان ساده توضیح بده، الگوی کلیدی را نام ببر و یک مثال از خودت بساز. سپس نمونه زیر را با صدای بلند تکرار کن.",
      model:"The key pattern is "+content.pattern+". For example, "+first
    },
    mastery:[
      "می‌توانم مفهوم اصلی «"+topic+"» را بدون نگاه‌کردن به متن توضیح بدهم.",
      "می‌توانم الگوی کلیدی را در یک مثال تازه به کار ببرم.",
      "می‌توانم خطای رایج این درس را تشخیص بدهم و اصلاح کنم."
    ],
    review:[previousId,nextId].filter((value):value is string=>!!value&&value!==lesson.id)
  }
}

const a1Lessons=curriculumLessons.filter(lesson=>lesson.level==="A1")
export const a1AuthoredLessons:Record<string,AuthoredSampleLesson>=Object.fromEntries(
  a1Lessons.map((lesson,index)=>[lesson.id,buildLesson(lesson,index)]).filter((entry):entry is [string,AuthoredSampleLesson]=>!!entry[1])
)
