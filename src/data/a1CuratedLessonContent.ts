import type { AuthoredSampleLesson } from "./authoredSampleLessons"

type CuratedA1Extension = Pick<AuthoredSampleLesson,
  "examples" | "situation" | "dialogue" | "reading" | "listening" |
  "questions" | "production" | "speaking" | "mastery"
>

export const curatedA1Lessons: Record<string, CuratedA1Extension> = {
  "a1-01-01": {
    examples: [
      { en: "Mina reads a book every evening.", fa: "مینا هر شب کتاب می‌خواند." },
      { en: "My brother plays football after school.", fa: "برادرم بعد از مدرسه فوتبال بازی می‌کند." },
      { en: "The bus stops near the bank.", fa: "اتوبوس نزدیک بانک توقف می‌کند." }
    ],
    situation: "در کلاس، چند واژه را مرتب می‌کنی تا جمله خبری درست بسازی.",
    dialogue: [
      { speaker: "Teacher", en: "What does Mina do every evening?", fa: "مینا هر شب چه‌کار می‌کند؟" },
      { speaker: "Learner", en: "She reads a book.", fa: "او کتاب می‌خواند." }
    ],
    reading: { title: "یک بعدازظهر معمولی", text: "Reza finishes work at five." },
    listening: { title: "برنامه عصر رضا", script: "Reza gets home at six.", instruction: "بشنو." },
    questions: [{ skill: "reading", prompt: "Test", options: ["A", "B", "C"], answer: 0, feedback: "ok" }],
    production: { title: "ساخت جمله", prompt: "بنویس.", scaffold: "I ____.", model: "I drink tea." },
    speaking: { prompt: "بگو.", model: "I get up at seven." },
    mastery: ["می‌توانم جمله بسازم."]
  }
}