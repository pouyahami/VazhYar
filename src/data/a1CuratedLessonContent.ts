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
      scaffold: "I ____ every day.\\nMy ____ ____ after school.\\nThe ____ ____ near the ____.",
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
  "a1-01-02": {
    examples: [
      { en: "Sara likes music.", fa: "سارا موسیقی دوست دارد." },
      { en: "The children opened the window.", fa: "بچه‌ها پنجره را باز کردند." },
      { en: "My friend lives in Tehran.", fa: "دوست من در تهران زندگی می‌کند." }
    ],
    situation: "می‌خواهی در جمله، فاعل، فعل و مفعول را تشخیص دهی و جمله ناقص را کامل کنی.",
    dialogue: [
      { speaker: "Teacher", en: "What is the subject in 'Sara likes music'?", fa: "فاعل در جمله Sara likes music چیست؟" },
      { speaker: "Learner", en: "Sara.", fa: "سارا." },
      { speaker: "Teacher", en: "And the object?", fa: "و مفعول؟" },
      { speaker: "Learner", en: "Music.", fa: "موسیقی." }
    ],
    reading: {
      title: "دوستان من",
      text: "Ali likes football. His sister plays the piano. They live in a small house. Every evening, Ali watches a match and his sister practices music."
    },
    listening: {
      title: "معرفی کوتاه",
      script: "My name is Reza. I like tea. My brother likes coffee. We live in Isfahan.",
      instruction: "بشنو و بگو رضا چه چیزی را دوست دارد."
    },
    questions: [
      {
        skill: "reading",
        prompt: "خواهر علی چه می‌کند؟",
        options: ["Plays football", "Plays the piano", "Watches TV", "Lives alone"],
        answer: 1,
        feedback: "متن می‌گوید: His sister plays the piano."
      },
      {
        skill: "language",
        prompt: "در جمله «The children opened the window» مفعول کدام است؟",
        options: ["The children", "opened", "the window", "هیچ‌کدام"],
        answer: 2,
        feedback: "window چیزی است که باز شد؛ پس مفعول است."
      }
    ],
    production: {
      title: "تشخیص اجزا",
      prompt: "دو جمله بنویس. در هر کدام فاعل، فعل و مفعول را مشخص کن.",
      scaffold: "Subject: ____ Verb: ____ Object: ____",
      model: "Subject: Sara Verb: likes Object: music"
    },
    speaking: {
      prompt: "یک جمله درباره خودت بگو و فاعل و مفعول را نام ببر.",
      model: "I like tea. Subject is I, object is tea."
    },
    mastery: [
      "می‌توانم فاعل، فعل و مفعول را در جمله تشخیص دهم.",
      "می‌توانم جمله ناقص را با اجزای درست کامل کنم.",
      "می‌توانم تفاوت فعل‌هایی که مفعول می‌گیرند و نمی‌گیرند را بگویم."
    ]
  },
  "a1-02-01": {
    examples: [
      { en: "I drink coffee every morning.", fa: "من هر صبح قهوه می‌نوشم." },
      { en: "She works in a hospital.", fa: "او در بیمارستان کار می‌کند." },
      { en: "They live in Shiraz.", fa: "آن‌ها در شیراز زندگی می‌کنند." }
    ],
    situation: "درباره عادت‌های روزانه و واقعیت‌های زندگی صحبت می‌کنی.",
    dialogue: [
      { speaker: "A", en: "What do you do every morning?", fa: "هر صبح چه‌کار می‌کنی؟" },
      { speaker: "B", en: "I drink coffee and read the news.", fa: "قهوه می‌نوشم و اخبار می‌خوانم." },
      { speaker: "A", en: "Does your sister work?", fa: "خواهرت کار می‌کند؟" },
      { speaker: "B", en: "Yes, she works in a hospital.", fa: "بله، او در بیمارستان کار می‌کند." }
    ],
    reading: {
      title: "عادت‌های روزانه",
      text: "Mina gets up at seven. She drinks tea and goes to school. Her father works in an office. They live in a quiet street."
    },
    listening: {
      title: "کار پدر",
      script: "My father works in a hospital. He starts at eight and finishes at five. He likes his job.",
      instruction: "بشنو و بگو پدر کجا کار می‌کند."
    },
    questions: [
      {
        skill: "reading",
        prompt: "مینا کی بیدار می‌شود؟",
        options: ["At six", "At seven", "At eight", "At nine"],
        answer: 1,
        feedback: "متن می‌گوید: Mina gets up at seven."
      },
      {
        skill: "language",
        prompt: "کدام جمله درست است؟",
        options: ["She work in a bank.", "She works in a bank.", "She working in a bank.", "She is work in a bank."],
        answer: 1,
        feedback: "برای she در حال ساده، works درست است."
      }
    ],
    production: {
      title: "سه عادت",
      prompt: "سه عادت روزانه خودت را با حال ساده بنویس. یکی درباره شخص دیگری باشد.",
      scaffold: "I ____ every day.\\nShe ____ in the ____.\\nWe ____ on Fridays.",
      model: "I drink tea every morning. My brother works in an office. We watch TV on Fridays."
    },
    speaking: {
      prompt: "به دوستت بگو هر صبح چه می‌کنی.",
      model: "I usually get up at seven and drink coffee."
    },
    mastery: [
      "می‌توانم عادت‌ها را با حال ساده بیان کنم.",
      "می‌توانم s را برای he/she/it درست به کار ببرم.",
      "می‌توانم واقعیت‌های ساده را با حال ساده بگویم."
    ]
  },
  "a1-02-02": {
    examples: [
      { en: "I always drink tea in the morning.", fa: "من همیشه صبح چای می‌نوشم." },
      { en: "She usually walks to school.", fa: "او معمولاً پیاده به مدرسه می‌رود." },
      { en: "They never eat fast food.", fa: "آن‌ها هرگز فست‌فود نمی‌خورند." }
    ],
    situation: "می‌خواهی بگویی چقدر یک کار را انجام می‌دهی (همیشه، معمولاً، گاهی).",
    dialogue: [
      { speaker: "A", en: "Do you always get up early?", fa: "همیشه زود بیدار می‌شوی؟" },
      { speaker: "B", en: "No, I usually get up at eight.", fa: "نه، معمولاً ساعت هشت بیدار می‌شوم." },
      { speaker: "A", en: "What about your brother?", fa: "برادرت چطور؟" },
      { speaker: "B", en: "He never gets up before nine.", fa: "او هرگز قبل از نه بیدار نمی‌شود." }
    ],
    reading: {
      title: "برنامه من",
      text: "I usually study in the evening. I often drink coffee while studying. I sometimes watch a film, but I never stay up after midnight."
    },
    listening: {
      title: "عادت‌های مختلف",
      script: "Mina always walks to work. Ali usually takes the bus. They sometimes meet for lunch.",
      instruction: "بشنو و بگو مینا چطور به کار می‌رود."
    },
    questions: [
      {
        skill: "reading",
        prompt: "گوینده چه چیزی را هرگز انجام نمی‌دهد؟",
        options: ["Study in the evening", "Drink coffee", "Watch a film", "Stay up after midnight"],
        answer: 3,
        feedback: "متن می‌گوید: I never stay up after midnight."
      },
      {
        skill: "language",
        prompt: "جای درست قید تکرار کجاست؟",
        options: ["Always I drink tea.", "I always drink tea.", "I drink always tea.", "I drink tea always."],
        answer: 1,
        feedback: "قید تکرار معمولاً قبل از فعل اصلی می‌آید."
      }
    ],
    production: {
      title: "جمله‌های با قید",
      prompt: "چهار جمله با always، usually، sometimes و never بنویس.",
      scaffold: "I always ____.\\nShe usually ____.\\nWe sometimes ____.\\nThey never ____.",
      model: "I always drink water. She usually studies at night. We sometimes go to the park. They never smoke."
    },
    speaking: {
      prompt: "بگو که معمولاً چه می‌کنی و چه چیزی را هرگز انجام نمی‌دهی.",
      model: "I usually read at night. I never eat breakfast."
    },
    mastery: [
      "می‌توانم قیدهای تکرار را در جای درست جمله بگذارم.",
      "می‌توانم تفاوت always، usually، sometimes و never را بگویم.",
      "می‌توانم عادت‌ها را با قید توصیف کنم."
    ]
  },
  "a1-03-01": {
    examples: [
      { en: "I don't like coffee.", fa: "من قهوه دوست ندارم." },
      { en: "She doesn't work on Fridays.", fa: "او جمعه‌ها کار نمی‌کند." },
      { en: "They don't live here.", fa: "آن‌ها اینجا زندگی نمی‌کنند." }
    ],
    situation: "می‌خواهی بگویی کاری را انجام نمی‌دهی یا چیزی درست نیست.",
    dialogue: [
      { speaker: "A", en: "Do you like tea?", fa: "چای دوست داری؟" },
      { speaker: "B", en: "No, I don't like tea. I like coffee.", fa: "نه، چای دوست ندارم. قهوه دوست دارم." },
      { speaker: "A", en: "Does your sister work on weekends?", fa: "خواهرت آخر هفته کار می‌کند؟" },
      { speaker: "B", en: "No, she doesn't work on weekends.", fa: "نه، او آخر هفته کار نمی‌کند." }
    ],
    reading: {
      title: "چیزهایی که دوست نداریم",
      text: "Reza doesn't like cold weather. He doesn't go swimming in winter. His sister doesn't eat meat. They don't watch the news every day."
    },
    listening: {
      title: "منفی‌ها",
      script: "I don't speak French. My brother doesn't play football. We don't live in a big city.",
      instruction: "بشنو و بگو گوینده چه زبانی را حرف نمی‌زند."
    },
    questions: [
      {
        skill: "reading",
        prompt: "رضا در زمستان چه کاری انجام نمی‌دهد؟",
        options: ["Likes cold weather", "Goes swimming", "Eats meat", "Watches news"],
        answer: 1,
        feedback: "متن می‌گوید: He doesn't go swimming in winter."
      },
      {
        skill: "language",
        prompt: "کدام منفی درست است؟",
        options: ["She don't work.", "She doesn't work.", "She doesn't works.", "She not work."],
        answer: 1,
        feedback: "برای she از doesn't استفاده می‌کنیم و فعل پایه می‌ماند."
      }
    ],
    production: {
      title: "جمله‌های منفی",
      prompt: "سه جمله منفی درباره خودت یا خانواده‌ات بنویس.",
      scaffold: "I don't ____.\\nShe doesn't ____.\\nWe don't ____.",
      model: "I don't like cold weather. My sister doesn't eat meat. We don't watch TV every night."
    },
    speaking: {
      prompt: "بگو دو چیزی که دوست نداری یا انجام نمی‌دهی.",
      model: "I don't like coffee and I don't work on Fridays."
    },
    mastery: [
      "می‌توانم جمله منفی با don't و doesn't بسازم.",
      "می‌توانم فعل را بعد از don't/doesn't به شکل پایه نگه دارم.",
      "می‌توانم تفاوت don't و doesn't را بر اساس فاعل تشخیص دهم."
    ]
  }
}
