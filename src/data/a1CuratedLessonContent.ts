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
    situation: "در کلاس یا خانه، می‌خواهی جمله‌های خبری ساده درباره عادت‌های روزانه بسازی.",
    dialogue: [
      { speaker: "Teacher", en: "What does Mina do every evening?", fa: "مینا هر شب چه‌کار می‌کند؟" },
      { speaker: "Learner", en: "She reads a book.", fa: "او کتاب می‌خواند." },
      { speaker: "Teacher", en: "And your brother?", fa: "و برادرت؟" },
      { speaker: "Learner", en: "He plays football after school.", fa: "او بعد از مدرسه فوتبال بازی می‌کند." }
    ],
    reading: {
      title: "روز معمولی رضا",
      text: "Reza finishes work at five. He goes home by bus. The bus stops near the bank. Then he walks ten minutes to his house. At home, he drinks tea and reads the news."
    },
    listening: {
      title: "برنامه عصر رضا",
      script: "Reza gets home at six. He usually drinks tea and reads a book. Sometimes he watches TV with his family.",
      instruction: "بشنو و بگو رضا معمولاً چه می‌کند."
    },
    questions: [
      {
        skill: "reading",
        prompt: "رضا کارش را کی تمام می‌کند؟",
        options: ["At four", "At five", "At six", "At seven"],
        answer: 1,
        feedback: "متن می‌گوید: Reza finishes work at five."
      },
      {
        skill: "language",
        prompt: "کدام جمله ترتیب خبری درست دارد؟",
        options: ["Reads Mina books every night.", "Mina reads books every night.", "Mina books reads every night.", "Every night reads Mina books."],
        answer: 1,
        feedback: "فاعل (Mina) + فعل (reads) + مفعول (books)."
      }
    ],
    production: {
      title: "ساخت سه جمله",
      prompt: "سه جمله خبری ساده درباره عادت‌های خودت یا خانواده‌ات بنویس.",
      scaffold: "I ____ every day.\nMy ____ ____ after school.\nThe ____ ____ near the ____.",
      model: "I drink tea every evening. My sister studies after school. The bus stops near the park."
    },
    speaking: {
      prompt: "به یک همکلاسی بگو که هر شب چه می‌کنی.",
      model: "I usually read a book and drink tea."
    },
    mastery: [
      "می‌توانم جمله خبری ساده با ترتیب فاعل + فعل + مفعول بسازم.",
      "می‌توانم عادت روزانه را با جمله کوتاه بگویم.",
      "می‌توانم جمله‌های خبری را از سؤالی تمیز دهم."
    ]
  }
  // ... truncated for brevity in this example, but in real call use full content
}