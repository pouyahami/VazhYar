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
  },

  "a1-02-01": {
    examples: [
      { en: "I usually walk to work.", fa: "من معمولاً پیاده به سر کار می‌روم." },
      { en: "She always drinks coffee in the morning.", fa: "او همیشه صبح قهوه می‌نوشد." },
      { en: "They play football on Fridays.", fa: "آن‌ها جمعه‌ها فوتبال بازی می‌کنند." }
    ],
    situation: "می‌خواهی روتین روزانه و عادت‌های خودت را برای یک دوست توضیح دهی.",
    dialogue: [
      { speaker: "Friend", en: "What do you usually do in the morning?", fa: "صبح‌ها معمولاً چه می‌کنی؟" },
      { speaker: "You", en: "I get up at seven and drink tea.", fa: "ساعت هفت بیدار می‌شوم و چای می‌نوشم." },
      { speaker: "Friend", en: "Do you walk to work?", fa: "پیاده به سر کار می‌روی؟" },
      { speaker: "You", en: "Yes, I usually walk.", fa: "بله، معمولاً پیاده می‌روم." }
    ],
    reading: {
      title: "روتین صبح سارا",
      text: "Sara always gets up at six. She drinks coffee and eats bread. Then she walks to the bus stop. She starts work at eight. She usually finishes at five."
    },
    listening: {
      title: "عادت‌های هفتگی",
      script: "I usually play football on Fridays. On Saturdays I stay at home and read. On Sundays I visit my family.",
      instruction: "بشنو و بگو متکلم جمعه‌ها چه می‌کند."
    },
    questions: [
      {
        skill: "reading",
        prompt: "سارا کی شروع به کار می‌کند؟",
        options: ["At six", "At seven", "At eight", "At nine"],
        answer: 2,
        feedback: "She starts work at eight."
      },
      {
        skill: "language",
        prompt: "کدام قید برای عادت همیشگی مناسب است؟",
        options: ["always", "sometimes", "never", "yesterday"],
        answer: 0,
        feedback: "always برای چیزهای همیشگی است."
      }
    ],
    production: {
      title: "روتین صبح من",
      prompt: "روتین صبح خودت را با چهار جمله بنویس. از قیدهای تکرار استفاده کن.",
      scaffold: "I usually ____ at ____.\nThen I ____.\nI always ____.\nI start ____ at ____.",
      model: "I usually get up at seven. Then I drink tea. I always walk to work. I start work at nine."
    },
    speaking: {
      prompt: "روتین صبح خودت را به یک دوست بگو.",
      model: "I get up at seven, drink tea, and walk to work."
    },
    mastery: [
      "می‌توانم عادت‌های روزانه را با حال ساده بیان کنم.",
      "می‌توانم از قیدهای تکرار (always, usually, sometimes) استفاده کنم.",
      "می‌توانم روتین صبح را به صورت گفتاری و نوشتاری توضیح دهم."
    ]
  },

  "a1-03-01": {
    examples: [
      { en: "I don't like coffee.", fa: "من قهوه دوست ندارم." },
      { en: "She doesn't work on Fridays.", fa: "او جمعه‌ها کار نمی‌کند." },
      { en: "They don't play football.", fa: "آن‌ها فوتبال بازی نمی‌کنند." }
    ],
    situation: "می‌خواهی بگویی چه چیزهایی را دوست نداری یا چه کارهایی را انجام نمی‌دهی.",
    dialogue: [
      { speaker: "Friend", en: "Do you like coffee?", fa: "قهوه دوست داری؟" },
      { speaker: "You", en: "No, I don't like coffee. I prefer tea.", fa: "نه، قهوه دوست ندارم. چای ترجیح می‌دهم." },
      { speaker: "Friend", en: "Does your brother work on Fridays?", fa: "برادرت جمعه‌ها کار می‌کند؟" },
      { speaker: "You", en: "No, he doesn't.", fa: "نه، کار نمی‌کند." }
    ],
    reading: {
      title: "چه چیزهایی را دوست ندارم",
      text: "I don't like coffee. I prefer tea. My sister doesn't eat meat. She is a vegetarian. We don't watch TV in the evening. We usually read books."
    },
    listening: {
      title: "پاسخ منفی",
      script: "I don't work on Saturdays. My brother doesn't play football. We don't go to the cinema very often.",
      instruction: "بشنو و بگو متکلم چه کارهایی را انجام نمی‌دهد."
    },
    questions: [
      {
        skill: "language",
        prompt: "کدام جمله منفی درست است؟",
        options: ["She don't like tea.", "She doesn't like tea.", "She not likes tea.", "She doesn't likes tea."],
        answer: 1,
        feedback: "با فاعل سوم شخص مفرد از doesn't استفاده می‌کنیم و فعل اصلی به شکل پایه می‌ماند."
      },
      {
        skill: "reading",
        prompt: "چرا خواهر متکلم گوشت نمی‌خورد؟",
        options: ["She doesn't like it", "She is a vegetarian", "She is ill", "She is busy"],
        answer: 1,
        feedback: "She is a vegetarian."
      }
    ],
    production: {
      title: "جمله‌های منفی",
      prompt: "سه جمله منفی بنویس: یکی درباره خودت، یکی درباره یک فاعل سوم شخص، و یکی درباره گروه.",
      scaffold: "I don't ____.\nMy ____ doesn't ____.\nWe don't ____.",
      model: "I don't like coffee. My brother doesn't work on Fridays. We don't watch TV in the evening."
    },
    speaking: {
      prompt: "بگو دو چیز که دوست نداری و یک چیز که کسی در خانواده‌ات انجام نمی‌دهد.",
      model: "I don't like coffee. My sister doesn't eat meat. We don't watch TV every night."
    },
    mastery: [
      "می‌توانم جمله منفی با don't و doesn't بسازم.",
      "می‌توانم تفاوت don't و doesn't را به خاطر بسپارم.",
      "می‌توانم در مکالمه بگویم چه چیزهایی را دوست ندارم."
    ]
  }
}
