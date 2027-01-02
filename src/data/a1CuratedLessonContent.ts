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
  },
  "a1-03-02": {
    examples: [
      { en: "Do you like tea?", fa: "چای دوست داری؟" },
      { en: "Does she work on Mondays?", fa: "او دوشنبه‌ها کار می‌کند؟" },
      { en: "Yes, I do. / No, she doesn't.", fa: "بله، دوست دارم. / نه، کار نمی‌کند." }
    ],
    situation: "می‌خواهی درباره عادت‌ها یا واقعیت‌ها سؤال بپرسی و پاسخ کوتاه بدهی.",
    dialogue: [
      { speaker: "A", en: "Do you drink coffee in the morning?", fa: "صبح قهوه می‌نوشی؟" },
      { speaker: "B", en: "Yes, I do. What about you?", fa: "بله. تو چطور؟" },
      { speaker: "A", en: "Does your brother like football?", fa: "برادرت فوتبال دوست دارد؟" },
      { speaker: "B", en: "No, he doesn't. He likes basketball.", fa: "نه. بسکتبال دوست دارد." }
    ],
    reading: {
      title: "سؤالات ساده",
      text: "Do you live in Tehran? Yes, I do. Does Mina speak English? Yes, she does. Do they play tennis? No, they don't."
    },
    listening: {
      title: "پاسخ‌های کوتاه",
      script: "Do you work here? Yes, I do. Does Ali study at night? No, he doesn't.",
      instruction: "بشنو و بگو آیا علی شب درس می‌خواند."
    },
    questions: [
      {
        skill: "reading",
        prompt: "آیا مینا انگلیسی حرف می‌زند؟",
        options: ["Yes, she does", "No, she doesn't", "Yes, she do", "We don't know"],
        answer: 0,
        feedback: "متن می‌گوید: Yes, she does."
      },
      {
        skill: "language",
        prompt: "کدام سؤال درست است؟",
        options: ["Does you like tea?", "Do she like tea?", "Do you like tea?", "You do like tea?"],
        answer: 2,
        feedback: "برای you از Do استفاده می‌کنیم."
      }
    ],
    production: {
      title: "سؤالات و پاسخ",
      prompt: "دو سؤال با Do/Does بساز و برای هر کدام یک پاسخ کوتاه بنویس.",
      scaffold: "Do you ____? — Yes, I do. / No, I don't.\\nDoes she ____? — Yes, she does. / No, she doesn't.",
      model: "Do you live in Isfahan? — Yes, I do. Does your sister work? — No, she doesn't."
    },
    speaking: {
      prompt: "از دوستت یک سؤال با Do بپرس و پاسخ او را با پاسخ کوتاه بده.",
      model: "Do you like music? — Yes, I do."
    },
    mastery: [
      "می‌توانم سؤال بله/خیر با Do و Does بسازم.",
      "می‌توانم پاسخ کوتاه درست (Yes, I do / No, she doesn't) بدهم.",
      "می‌توانم تفاوت Do و Does را بر اساس فاعل تشخیص دهم."
    ]
  },
  "a1-04-01": {
    examples: [
      { en: "I get up at seven o'clock.", fa: "من ساعت هفت بیدار می‌شوم." },
      { en: "She studies in the evening.", fa: "او عصر درس می‌خواند." },
      { en: "We meet on Fridays.", fa: "ما جمعه‌ها همدیگر را می‌بینیم." }
    ],
    situation: "می‌خواهی زمان دقیق فعالیت‌های روزانه را بگویی.",
    dialogue: [
      { speaker: "A", en: "What time do you start work?", fa: "کی کار را شروع می‌کنی؟" },
      { speaker: "B", en: "I start at nine in the morning.", fa: "ساعت نه صبح شروع می‌کنم." },
      { speaker: "A", en: "Do you work on Saturdays?", fa: "شنبه‌ها کار می‌کنی؟" },
      { speaker: "B", en: "No, I rest on Saturdays.", fa: "نه، شنبه‌ها استراحت می‌کنم." }
    ],
    reading: {
      title: "برنامه روزانه علی",
      text: "Ali gets up at 6:30. He has breakfast at seven. He works in the morning and studies in the evening. He sleeps at eleven at night."
    },
    listening: {
      title: "ساعت‌ها",
      script: "The class starts at eight. We have a break at ten. School finishes at one o'clock.",
      instruction: "بشنو و بگو کلاس کی شروع می‌شود."
    },
    questions: [
      {
        skill: "reading",
        prompt: "علی کی صبحانه می‌خورد؟",
        options: ["At 6:30", "At seven", "At nine", "At eleven"],
        answer: 1,
        feedback: "متن می‌گوید: He has breakfast at seven."
      },
      {
        skill: "language",
        prompt: "کدام عبارت درست است؟",
        options: ["at Monday", "in Monday", "on Monday", "of Monday"],
        answer: 2,
        feedback: "برای روزهای هفته از on استفاده می‌کنیم."
      }
    ],
    production: {
      title: "برنامه با زمان",
      prompt: "چهار فعالیت خودت را با at / in / on بنویس.",
      scaffold: "I ____ at ____.\\\\nShe ____ in the ____.\\\\nWe ____ on ____.",
      model: "I get up at seven. She studies in the evening. We play football on Fridays."
    },
    speaking: {
      prompt: "بگو که معمولاً کی بیدار می‌شوی و کی می‌خوابی.",
      model: "I get up at seven in the morning and go to bed at eleven at night."
    },
    mastery: [
      "می‌توانم at را برای ساعت، in را برای بخش روز و on را برای روز هفته به کار ببرم.",
      "می‌توانم برنامه روزانه را با عبارت‌های زمانی بگویم.",
      "می‌توانم خطاهای رایج at/in/on را تشخیص دهم."
    ]
  },
  "a1-04-02": {
    examples: [
      { en: "On Monday I go to work. Then I study in the evening.", fa: "دوشنبه به کار می‌روم. بعد عصر درس می‌خوانم." },
      { en: "First I have breakfast, then I leave the house.", fa: "اول صبحانه می‌خورم، بعد از خانه خارج می‌شوم." },
      { en: "After work I usually go to the gym.", fa: "بعد از کار معمولاً به باشگاه می‌روم." }
    ],
    situation: "می‌خواهی برنامه هفتگی یا ترتیب فعالیت‌ها را توصیف کنی.",
    dialogue: [
      { speaker: "A", en: "What do you do on weekdays?", fa: "روزهای هفته چه‌کار می‌کنی؟" },
      { speaker: "B", en: "I work in the morning. After that, I go home and cook.", fa: "صبح کار می‌کنم. بعد به خانه می‌روم و غذا می‌پزم." },
      { speaker: "A", en: "And at the weekend?", fa: "و آخر هفته؟" },
      { speaker: "B", en: "On Friday I visit my family.", fa: "جمعه به خانواده‌ام سر می‌زنم." }
    ],
    reading: {
      title: "هفته من",
      text: "From Monday to Thursday I work. On Friday I rest. On Saturday I clean the house and go shopping. On Sunday I study for my class."
    },
    listening: {
      title: "ترتیب کارها",
      script: "First I get up. Then I brush my teeth. After that I have breakfast and leave.",
      instruction: "بشنو و بگو بعد از مسواک زدن چه می‌کند."
    },
    questions: [
      {
        skill: "reading",
        prompt: "گوینده جمعه‌ها چه می‌کند؟",
        options: ["Works", "Rests", "Cleans the house", "Studies"],
        answer: 1,
        feedback: "متن می‌گوید: On Friday I rest."
      },
      {
        skill: "language",
        prompt: "کدام کلمه برای ترتیب مناسب است؟",
        options: ["But", "Then", "Because", "Or"],
        answer: 1,
        feedback: "Then برای نشان دادن ترتیب استفاده می‌شود."
      }
    ],
    production: {
      title: "برنامه هفتگی",
      prompt: "برنامه سه روز خودت را با ترتیب بنویس.",
      scaffold: "On Monday I ____. Then I ____.\\\\nOn Friday I ____.",
      model: "On Monday I go to work. Then I study at night. On Friday I visit friends."
    },
    speaking: {
      prompt: "برنامه یک روز معمولی خودت را با then و after that بگو.",
      model: "First I get up at seven. Then I have breakfast. After that I go to work."
    },
    mastery: [
      "می‌توانم برنامه روزانه یا هفتگی را با ترتیب منطقی توصیف کنم.",
      "می‌توانم از then، after that و first استفاده کنم.",
      "می‌توانم فعالیت‌ها را به روزهای هفته مرتبط کنم."
    ]
  },
"a1-05-01": {
    examples: [
      { en: "I am studying English now.", fa: "من الان دارم انگلیسی می‌خوانم." },
      { en: "She is writing an email.", fa: "او در حال نوشتن ایمیل است." },
      { en: "They are playing football outside.", fa: "آن‌ها بیرون دارند فوتبال بازی می‌کنند." }
    ],
    situation: "می‌خواهی بگویی همین لحظه چه کاری در جریان است.",
    dialogue: [
      { speaker: "A", en: "What are you doing?", fa: "داری چه کار می‌کنی؟" },
      { speaker: "B", en: "I am studying for the test.", fa: "دارم برای آزمون درس می‌خوانم." },
      { speaker: "A", en: "Is your brother studying too?", fa: "برادرت هم دارد درس می‌خواند؟" },
      { speaker: "B", en: "No, he is watching TV.", fa: "نه، دارد تلویزیون می‌بیند." }
    ],
    reading: {
      title: "همین حالا",
      text: "It is eight o’clock in the evening. Mina is studying in her room. Her brother is playing a game on his phone. Their mother is cooking dinner in the kitchen. Everyone is busy."
    },
    listening: {
      title: "در خانه",
      script: "Right now, I am reading a book. My sister is listening to music. We are both at home.",
      instruction: "بشنو و بگو گوینده الان چه کار می‌کند."
    },
    questions: [
      {
        skill: "reading",
        prompt: "مادر مینا کجاست و چه کار می‌کند؟",
        options: ["In the garden, reading", "In the kitchen, cooking", "In the room, studying", "Outside, playing"],
        answer: 1,
        feedback: "متن می‌گوید: Their mother is cooking dinner in the kitchen."
      },
      {
        skill: "language",
        prompt: "کدام جمله حال استمراری درست است؟",
        options: ["I studying now.", "I am studying now.", "I am study now.", "I studies now."],
        answer: 1,
        feedback: "ساختار: am/is/are + فعل با -ing."
      }
    ],
    production: {
      title: "سه کار جاری",
      prompt: "سه جمله بنویس که نشان دهد همین لحظه چه اتفاقی در اطرافت در جریان است.",
      scaffold: "I am ____ now.\\nMy ____ is ____ing.\\nThey are ____ outside.",
      model: "I am writing an email now. My sister is listening to music. The children are playing outside."
    },
    speaking: {
      prompt: "به دوستت بگو همین حالا چه کار می‌کنی.",
      model: "I am sitting at my desk and studying English."
    },
    mastery: [
      "می‌توانم حال استمراری را با am/is/are + -ing بسازم.",
      "می‌توانم فعالیت‌های در جریان همین لحظه را توصیف کنم.",
      "می‌توانم تفاوت حال ساده و استمراری را در سطح پایه تشخیص دهم."
    ]
  },
  "a1-05-02": {
    examples: [
      { en: "She is wearing a blue jacket today.", fa: "او امروز ژاکت آبی پوشیده است." },
      { en: "We are staying with friends this week.", fa: "این هفته پیش دوستانمان می‌مانیم." },
      { en: "It is raining outside right now.", fa: "الان بیرون دارد باران می‌بارد." }
    ],
    situation: "می‌خواهی موقعیت موقت یا کاری که همین حالا در جریان است را از عادت همیشگی جدا کنی.",
    dialogue: [
      { speaker: "A", en: "Where are you staying?", fa: "کجا اقامت داری؟" },
      { speaker: "B", en: "I am staying with my cousin this month.", fa: "این ماه پیش پسرعمو/دخترعمویم می‌مانم." },
      { speaker: "A", en: "Do you usually stay with him?", fa: "معمولاً پیش او می‌مانی؟" },
      { speaker: "B", en: "No, I usually stay at home. This is temporary.", fa: "نه، معمولاً خانه می‌مانم. این موقت است." }
    ],
    reading: {
      title: "هفتهٔ خاص",
      text: "This week Mina is working from home. She is not going to the office. Her usual routine is different because the office is closed for repairs."
    },
    listening: {
      title: "وضعیت موقت",
      script: "I usually walk to work, but today I am taking the bus because it is raining.",
      instruction: "بشنو و بگو چرا گوینده امروز اتوبوس سوار می‌شود."
    },
    questions: [
      {
        skill: "reading",
        prompt: "چرا مینا این هفته از خانه کار می‌کند؟",
        options: ["She is on holiday", "The office is closed", "She is sick", "She prefers it"],
        answer: 1,
        feedback: "متن می‌گوید the office is closed for repairs."
      },
      {
        skill: "language",
        prompt: "کدام جمله موقعیت موقت را نشان می‌دهد؟",
        options: ["I work every day.", "I am working from home this week.", "I always work from home.", "I work at nine."],
        answer: 1,
        feedback: "this week و am working وضعیت موقت را نشان می‌دهد."
      }
    ],
    production: {
      title: "عادت در برابر امروز",
      prompt: "دو جمله بنویس: یکی عادت همیشگی و یکی وضعیت موقت امروز یا این هفته.",
      scaffold: "I usually ____.\\nBut today/this week I am ____.",
      model: "I usually study in the library. But this week I am studying at home."
    },
    speaking: {
      prompt: "بگو که معمولاً چه می‌کنی و امروز چه تفاوتی دارد.",
      model: "I usually drink tea in the morning, but today I am drinking coffee."
    },
    mastery: [
      "می‌توانم موقعیت‌های موقت را با حال استمراری بیان کنم.",
      "می‌توانم عادت همیشگی را از وضعیت جاری جدا کنم.",
      "می‌توانم از نشانه‌های زمانی مثل today و this week درست استفاده کنم."
    ]
  },
  "a1-06-01": {
    examples: [
      { en: "I drink coffee every morning, but right now I am drinking tea.", fa: "هر صبح قهوه می‌نوشم، اما الان چای می‌نوشم." },
      { en: "She works in a bank, but today she is working from home.", fa: "او در بانک کار می‌کند، اما امروز از خانه کار می‌کند." },
      { en: "They usually play football on Fridays. Today they are studying.", fa: "معمولاً جمعه‌ها فوتبال بازی می‌کنند. امروز دارند درس می‌خوانند." }
    ],
    situation: "باید بر اساس معنی و نشانهٔ زمانی، بین حال ساده و استمراری انتخاب کنی.",
    dialogue: [
      { speaker: "A", en: "What do you usually do in the evening?", fa: "معمولاً عصرها چه کار می‌کنی؟" },
      { speaker: "B", en: "I usually watch TV. But tonight I am studying.", fa: "معمولاً تلویزیون می‌بینم. اما امشب دارم درس می‌خوانم." },
      { speaker: "A", en: "Why?", fa: "چرا؟" },
      { speaker: "B", en: "Because I have a test tomorrow.", fa: "چون فردا آزمون دارم." }
    ],
    reading: {
      title: "دو نوع زمان",
      text: "Ali usually goes to the gym after work. Today he is not going because he is tired. He is resting at home and reading a book."
    },
    listening: {
      title: "انتخاب زمان",
      script: "I always have breakfast at seven, but this morning I am having it at eight because I woke up late.",
      instruction: "بشنو و بگو امروز صبحانه را کی می‌خورد."
    },
    questions: [
      {
        skill: "reading",
        prompt: "امروز علی بعد از کار چه کار می‌کند؟",
        options: ["Goes to the gym", "Rests at home", "Plays football", "Works late"],
        answer: 1,
        feedback: "متن می‌گوید he is resting at home."
      },
      {
        skill: "language",
        prompt: "کدام جمله برای عادت درست است؟",
        options: ["I am drinking coffee every morning.", "I drink coffee every morning.", "I drinking coffee every morning.", "I am drink coffee every morning."],
        answer: 1,
        feedback: "every morning عادت است؛ حال ساده مناسب است."
      }
    ],
    production: {
      title: "جمله‌های متضاد",
      prompt: "دو جمله بنویس که یکی عادت همیشگی و دیگری وضعیت فعلی یا امروز را نشان دهد.",
      scaffold: "I usually ____.\\nBut today/right now I am ____.",
      model: "I usually walk to school. But today I am taking the bus."
    },
    speaking: {
      prompt: "یک عادت خودت و یک تفاوت امروز را بگو.",
      model: "I usually study at night, but tonight I am watching a film."
    },
    mastery: [
      "می‌توانم با توجه به نشانهٔ زمانی، حال ساده یا استمراری را انتخاب کنم.",
      "می‌توانم عادت را از وضعیت موقت یا جاری جدا کنم.",
      "می‌توانم جمله‌های متضاد با دو زمان بسازم."
    ]
  },
  "a1-06-02": {
    examples: [
      { en: "I know the answer.", fa: "جواب را می‌دانم." },
      { en: "She likes classical music.", fa: "او موسیقی کلاسیک دوست دارد." },
      { en: "They want a new phone.", fa: "آن‌ها یک گوشی جدید می‌خواهند." }
    ],
    situation: "می‌خواهی از افعال حالتی مثل know، like، want و understand درست استفاده کنی و آن‌ها را استمراری نکنی.",
    dialogue: [
      { speaker: "A", en: "Do you understand the question?", fa: "سؤال را متوجه می‌شوی؟" },
      { speaker: "B", en: "Yes, I understand it now.", fa: "بله، الان متوجه شدم." },
      { speaker: "A", en: "Are you knowing the answer?", fa: "جواب را می‌دانی؟ (اشتباه)" },
      { speaker: "B", en: "No, we say ‘Do you know the answer?’", fa: "نه، می‌گوییم Do you know the answer?" }
    ],
    reading: {
      title: "افعال حالتی",
      text: "I know many English words. I like learning new ones. I want to speak better. These verbs are usually in the simple form, not continuous."
    },
    listening: {
      title: "درست و نادرست",
      script: "I am knowing the answer. No, that is not correct. We say: I know the answer.",
      instruction: "بشنو و بگو شکل درست فعل چیست."
    },
    questions: [
      {
        skill: "reading",
        prompt: "کدام فعل در متن حالتی است؟",
        options: ["learning", "know", "speak", "better"],
        answer: 1,
        feedback: "know، like و want افعال حالتی هستند."
      },
      {
        skill: "language",
        prompt: "کدام جمله در کاربرد معمول درست است؟",
        options: ["I am knowing him.", "I know him.", "I knowing him.", "I am know him."],
        answer: 1,
        feedback: "know فعل حالتی است و معمولاً با حال ساده می‌آید."
      }
    ],
    production: {
      title: "جمله‌های حالتی",
      prompt: "چهار جمله با know، like، want و understand بنویس.",
      scaffold: "I know ____.\\nShe likes ____.\\nWe want ____.\\nThey understand ____.",
      model: "I know the rules. She likes tea. We want to travel. They understand the lesson."
    },
    speaking: {
      prompt: "بگو که چه چیزی را می‌دانی یا دوست داری و از شکل درست استفاده کن.",
      model: "I know a little English and I like speaking with friends."
    },
    mastery: [
      "می‌توانم افعال حالتی رایج را تشخیص دهم.",
      "می‌توانم از استمراری‌کردن نادرست آن‌ها پرهیز کنم.",
      "می‌توانم جمله‌های ساده با know، like و want بسازم."
    ]
  }
,
  "a1-07-01": {
    examples: [
      { en: "They live in a beautiful old house.", fa: "آن‌ها در خانه‌ای زیبا و قدیمی زندگی می‌کنند." },
      { en: "She has a small black cat.", fa: "او یک گربه سیاه کوچک دارد." },
      { en: "The weather is nice today.", fa: "هوا امروز خوب است." }
    ],
    situation: "می‌خواهی اسم‌ها را با صفت توصیف کنی و جای درست صفت را یاد بگیری.",
    dialogue: [
      { speaker: "A", en: "What kind of house do they live in?", fa: "آن‌ها در چه خانه‌ای زندگی می‌کنند؟" },
      { speaker: "B", en: "They live in a beautiful old house.", fa: "در خانه‌ای زیبا و قدیمی زندگی می‌کنند." },
      { speaker: "A", en: "Is the cat big?", fa: "گربه بزرگ است؟" },
      { speaker: "B", en: "No, it's a small black cat.", fa: "نه، یک گربه سیاه کوچک است." }
    ],
    reading: {
      title: "خانه زیبا",
      text: "Mina lives in a small white apartment. She has a big friendly dog. The apartment is quiet and clean. She likes the old wooden table in the kitchen."
    },
    listening: {
      title: "توصیف اشیا",
      script: "I have a new red bag. It is big and useful. My sister has a small blue phone.",
      instruction: "بشنو و بگو کیف چه رنگی است."
    },
    questions: [
      {
        skill: "reading",
        prompt: "آپارتمان مینا چه ویژگی‌هایی دارد؟",
        options: ["Big and noisy", "Small, white, quiet and clean", "Old and dark", "Red and blue"],
        answer: 1,
        feedback: "متن می‌گوید: small white apartment ... quiet and clean."
      },
      {
        skill: "language",
        prompt: "کدام عبارت درست است؟",
        options: ["a house beautiful", "beautiful house a", "a beautiful house", "house a beautiful"],
        answer: 2,
        feedback: "صفت معمولاً قبل از اسم می‌آید: a beautiful house."
      }
    ],
    production: {
      title: "توصیف با صفت",
      prompt: "چهار عبارت یا جمله با صفت بنویس: دو تا با صفت قبل از اسم و دو تا با be + adjective.",
      scaffold: "a ____ ____\\nThe ____ is ____.\\nShe has a ____ ____.\\nIt is ____.",
      model: "a big red car. The weather is nice. She has a small black bag. It is useful."
    },
    speaking: {
      prompt: "یک شیء یا مکان آشنا را با دو صفت توصیف کن.",
      model: "I have a small black phone. It is new and useful."
    },
    mastery: [
      "می‌توانم صفت را قبل از اسم قرار دهم.",
      "می‌توانم با be + adjective جمله بسازم.",
      "می‌توانم چند صفت را به ترتیب درست برای توصیف اسم به کار ببرم."
    ]
  },
  "a1-07-02": {
    examples: [
      { en: "My cousin is friendly and has curly hair.", fa: "پسرعموی من مهربان است و موهای مجعد دارد." },
      { en: "She is tall and has blue eyes.", fa: "او قدبلند است و چشم‌های آبی دارد." },
      { en: "He is quiet but kind.", fa: "او ساکت اما مهربان است." }
    ],
    situation: "می‌خواهی ظاهر و شخصیت کسی را توصیف کنی.",
    dialogue: [
      { speaker: "A", en: "What does your cousin look like?", fa: "پسرعمویت چه شکلی است؟" },
      { speaker: "B", en: "He is tall and has curly hair.", fa: "قدبلند است و موهای مجعد دارد." },
      { speaker: "A", en: "Is he friendly?", fa: "مهربان است؟" },
      { speaker: "B", en: "Yes, he is very friendly and kind.", fa: "بله، خیلی مهربان و خوب است." }
    ],
    reading: {
      title: "دوست من",
      text: "Ali is tall and thin. He has short black hair and brown eyes. He is quiet but very kind. Everyone likes him."
    },
    listening: {
      title: "توصیف شخصیت",
      script: "My sister is short and has long hair. She is friendly and always smiles.",
      instruction: "بشنو و بگو خواهر چه شخصیتی دارد."
    },
    questions: [
      {
        skill: "reading",
        prompt: "علی چه شخصیتی دارد؟",
        options: ["Loud and angry", "Quiet but kind", "Very short", "Unfriendly"],
        answer: 1,
        feedback: "متن می‌گوید: quiet but very kind."
      },
      {
        skill: "language",
        prompt: "کدام جمله درست است؟",
        options: ["She is brown eyes.", "She has brown eyes.", "She brown eyes is.", "She has eyes brown."],
        answer: 1,
        feedback: "برای چشم و مو از has/have استفاده می‌کنیم."
      }
    ],
    production: {
      title: "توصیف یک نفر",
      prompt: "یک نفر (دوست، خانواده یا خودت) را از نظر ظاهر و شخصیت توصیف کن.",
      scaffold: "____ is ____ and has ____.\\nHe/She is ____ but ____.",
      model: "My friend is tall and has short hair. She is quiet but very kind."
    },
    speaking: {
      prompt: "ظاهر و یک ویژگی شخصیتی خودت یا دوستت را بگو.",
      model: "I am medium height and have dark hair. I am friendly."
    },
    mastery: [
      "می‌توانم ظاهر کسی را با has/have توصیف کنم.",
      "می‌توانم شخصیت را با be + adjective بیان کنم.",
      "می‌توانم ظاهر و شخصیت را در یک توصیف کوتاه ترکیب کنم."
    ]
  },
  "a1-08-01": {
    examples: [
      { en: "This exercise is easier than the last one.", fa: "این تمرین از تمرین قبلی آسان‌تر است." },
      { en: "Tehran is bigger than Isfahan.", fa: "تهران از اصفهان بزرگ‌تر است." },
      { en: "This book is more interesting than the film.", fa: "این کتاب از فیلم جالب‌تر است." }
    ],
    situation: "می‌خواهی دو چیز را با هم مقایسه کنی.",
    dialogue: [
      { speaker: "A", en: "Is this exercise difficult?", fa: "این تمرین سخت است؟" },
      { speaker: "B", en: "No, it is easier than the last one.", fa: "نه، از قبلی آسان‌تر است." },
      { speaker: "A", en: "Which city is bigger?", fa: "کدام شهر بزرگ‌تر است؟" },
      { speaker: "B", en: "Tehran is bigger than Isfahan.", fa: "تهران از اصفهان بزرگ‌تر است." }
    ],
    reading: {
      title: "مقایسه",
      text: "My new phone is smaller than my old one, but it is faster. The new one is more expensive, but it is better."
    },
    listening: {
      title: "آسان‌تر یا سخت‌تر",
      script: "This lesson is easier than the previous one. The exercises are shorter and clearer.",
      instruction: "بشنو و بگو درس جدید نسبت به قبلی چگونه است."
    },
    questions: [
      {
        skill: "reading",
        prompt: "گوشی جدید نسبت به قدیمی چگونه است؟",
        options: ["Bigger and slower", "Smaller and faster", "Cheaper", "Worse"],
        answer: 1,
        feedback: "متن می‌گوید: smaller than my old one, but it is faster."
      },
      {
        skill: "language",
        prompt: "کدام مقایسه درست است؟",
        options: ["more easy", "easier", "easiler", "more easier"],
        answer: 1,
        feedback: "صفت کوتاه easy به -er تبدیل می‌شود: easier."
      }
    ],
    production: {
      title: "مقایسه‌ها",
      prompt: "سه مقایسه بنویس: یکی با صفت کوتاه و یکی با صفت بلند.",
      scaffold: "____ is ____er than ____.\\n____ is more ____ than ____.",
      model: "This book is easier than the other one. Tehran is bigger than Shiraz. This film is more interesting than the book."
    },
    speaking: {
      prompt: "دو شهر یا دو درس را با هم مقایسه کن.",
      model: "This exercise is easier than the last one."
    },
    mastery: [
      "می‌توانم صفت‌های کوتاه را با -er مقایسه کنم.",
      "می‌توانم صفت‌های بلند را با more + adjective مقایسه کنم.",
      "می‌توانم از than در مقایسه استفاده کنم."
    ]
  },
  "a1-08-02": {
    examples: [
      { en: "Mount Damavand is the highest mountain in Iran.", fa: "دماوند بلندترین کوه ایران است." },
      { en: "This is the most interesting book I have.", fa: "این جالب‌ترین کتابی است که دارم." },
      { en: "She is the best student in the class.", fa: "او بهترین دانش‌آموز کلاس است." }
    ],
    situation: "می‌خواهی بگویی چیزی بهترین، بلندترین یا جالب‌ترین است.",
    dialogue: [
      { speaker: "A", en: "What is the highest mountain in Iran?", fa: "بلندترین کوه ایران کدام است؟" },
      { speaker: "B", en: "Mount Damavand is the highest.", fa: "دماوند بلندترین است." },
      { speaker: "A", en: "Is this the best restaurant here?", fa: "این بهترین رستوران اینجاست؟" },
      { speaker: "B", en: "Yes, it is the best one.", fa: "بله، بهترین است." }
    ],
    reading: {
      title: "بهترین‌ها",
      text: "Damavand is the highest mountain in Iran. Tehran is the largest city. This is the most beautiful park in the town."
    },
    listening: {
      title: "بهترین درس",
      script: "This is the easiest lesson this week. It is also the most useful one for beginners.",
      instruction: "بشنو و بگو این درس نسبت به بقیه چگونه است."
    },
    questions: [
      {
        skill: "reading",
        prompt: "بلندترین کوه ایران کدام است؟",
        options: ["Tehran", "Damavand", "Isfahan", "Shiraz"],
        answer: 1,
        feedback: "متن می‌گوید: Damavand is the highest mountain in Iran."
      },
      {
        skill: "language",
        prompt: "کدام شکل عالی درست است؟",
        options: ["the most high", "the highest", "the highst", "most highest"],
        answer: 1,
        feedback: "برای high از the highest استفاده می‌کنیم."
      }
    ],
    production: {
      title: "جمله‌های عالی",
      prompt: "سه جمله با صفت عالی بنویس.",
      scaffold: "____ is the ____est ____.\\nThis is the most ____ ____.",
      model: "Damavand is the highest mountain. This is the most interesting lesson. She is the best teacher."
    },
    speaking: {
      prompt: "یک چیز را به عنوان بهترین یا بلندترین معرفی کن.",
      model: "Damavand is the highest mountain in Iran."
    },
    mastery: [
      "می‌توانم صفت عالی با the + -est بسازم.",
      "می‌توانم از the most + adjective برای صفت‌های بلند استفاده کنم.",
      "می‌توانم بهترین یا عالی‌ترین چیزی را در یک گروه معرفی کنم."
    ]
  }
\n,
  "a1-09-01": {
    examples: [
      { en: "I was tired yesterday.", fa: "من دیروز خسته بودم." },
      { en: "She was at home last night.", fa: "او دیشب در خانه بود." },
      { en: "We were happy after the trip.", fa: "ما بعد از سفر خوشحال بودیم." }
    ],
    situation: "می‌خواهی درباره وضعیت یا مکان خودت یا دیگران در گذشته صحبت کنی.",
    dialogue: [
      { speaker: "A", en: "Where were you yesterday?", fa: "دیروز کجا بودی؟" },
      { speaker: "B", en: "I was at school.", fa: "من در مدرسه بودم." },
      { speaker: "A", en: "Was your sister with you?", fa: "خواهرت با تو بود؟" },
      { speaker: "B", en: "No, she was at home.", fa: "نه، او در خانه بود." }
    ],
    reading: { title: "دیروز", text: "Yesterday I was very busy. My brother was at the park. We were tired in the evening." },
    listening: { title: "وضعیت دیروز", script: "Mina was happy yesterday. Her friends were at the party. It was a nice day.", instruction: "بشنو و بگو مینا دیروز چه حالی داشت." },
    questions: [
      { skill: "reading", prompt: "گوینده دیروز چه حالی داشت؟", options: ["Happy", "Busy", "Tired", "Sad"], answer: 1, feedback: "متن می‌گوید: Yesterday I was very busy." },
      { skill: "language", prompt: "کدام جمله درست است؟", options: ["They was late.", "She were at home.", "We were happy.", "I were tired."], answer: 2, feedback: "برای we از were استفاده می‌کنیم." }
    ],
    production: { title: "جمله‌های گذشته با be", prompt: "سه جمله درباره دیروز خودت یا خانواده‌ات با was/were بنویس.", scaffold: "I was ____ yesterday.\nShe was ____.\nWe were ____.", model: "I was at the library yesterday. My sister was tired. We were happy." },
    speaking: { prompt: "بگو دیروز کجا بودی و چه حالی داشتی.", model: "I was at home. I was tired." },
    mastery: ["می‌توانم was را با I/he/she/it به کار ببرم.", "می‌توانم were را با you/we/they به کار ببرم.", "می‌توانم وضعیت یا مکان گذشته را توصیف کنم."]
  },
  "a1-09-02": {
    examples: [
      { en: "Was the shop open?", fa: "مغازه باز بود؟" },
      { en: "She wasn’t at school.", fa: "او در مدرسه نبود." },
      { en: "Were they happy?", fa: "آن‌ها خوشحال بودند؟" }
    ],
    situation: "می‌خواهی درباره گذشته سؤال کنی یا بگویی چیزی درست نبود.",
    dialogue: [
      { speaker: "A", en: "Were you at home last night?", fa: "دیشب در خانه بودی؟" },
      { speaker: "B", en: "No, I wasn’t. I was at a friend’s house.", fa: "نه، نبودم. پیش دوستم بودم." },
      { speaker: "A", en: "Was the film good?", fa: "فیلم خوب بود؟" },
      { speaker: "B", en: "Yes, it was.", fa: "بله، بود." }
    ],
    reading: { title: "سؤالات درباره دیروز", text: "Was the weather nice? Yes, it was. Were the children at school? No, they weren’t." },
    listening: { title: "پاسخ‌های کوتاه", script: "Was Mina late? No, she wasn’t. Were you tired? Yes, I was.", instruction: "بشنو و بگو آیا مینا دیر کرده بود." },
    questions: [
      { skill: "reading", prompt: "آیا بچه‌ها در مدرسه بودند؟", options: ["Yes, they were", "No, they weren’t", "Yes, they was", "We don’t know"], answer: 1, feedback: "متن می‌گوید: No, they weren’t." },
      { skill: "language", prompt: "کدام سؤال درست است؟", options: ["Did he was busy?", "Was he busy?", "Was busy he?", "Were he busy?"], answer: 1, feedback: "در سؤال با be، was پیش از فاعل می‌آید." }
    ],
    production: { title: "سؤال و منفی", prompt: "دو سؤال با was/were بساز و یک جمله منفی بنویس.", scaffold: "Was ____ ____? — Yes, ____. / No, ____.\nShe wasn’t ____.", model: "Was the shop open? — No, it wasn’t. She wasn’t happy." },
    speaking: { prompt: "از دوستت بپرس دیروز کجا بود و پاسخ کوتاه بده.", model: "Where were you yesterday? — I was at school." },
    mastery: ["می‌توانم سؤال بله/خیر با was/were بسازم.", "می‌توانم جمله منفی با wasn’t و weren’t بسازم.", "می‌توانم پاسخ کوتاه با was/were بدهم."]
  },
  "a1-10-01": {
    examples: [
      { en: "I walked to school yesterday.", fa: "من دیروز پیاده به مدرسه رفتم." },
      { en: "She played football last week.", fa: "او هفته گذشته فوتبال بازی کرد." },
      { en: "They watched a film.", fa: "آن‌ها یک فیلم تماشا کردند." }
    ],
    situation: "می‌خواهی درباره کاری که دیروز یا هفته گذشته انجام دادی صحبت کنی.",
    dialogue: [
      { speaker: "A", en: "What did you do yesterday?", fa: "دیروز چه‌کار کردی؟" },
      { speaker: "B", en: "I walked to the park and played with my friends.", fa: "پیاده به پارک رفتم و با دوستانم بازی کردم." },
      { speaker: "A", en: "Did you watch TV?", fa: "تلویزیون تماشا کردی؟" },
      { speaker: "B", en: "Yes, I watched a film in the evening.", fa: "بله، عصر یک فیلم تماشا کردم." }
    ],
    reading: { title: "دیروز رضا", text: "Reza finished work at five. He walked home. Then he cooked dinner and watched TV." },
    listening: { title: "فعالیت‌های گذشته", script: "I cleaned my room yesterday. My sister played the piano. We talked for an hour.", instruction: "بشنو و بگو گوینده دیروز چه کرد." },
    questions: [
      { skill: "reading", prompt: "رضا بعد از کار چه کرد؟", options: ["He drove home", "He walked home", "He stayed at work", "He called a friend"], answer: 1, feedback: "متن می‌گوید: He walked home." },
      { skill: "language", prompt: "شکل گذشته play کدام است؟", options: ["playd", "played", "plaied", "playyed"], answer: 1, feedback: "به فعل play حرف ed اضافه می‌شود: played." }
    ],
    production: { title: "سه کار دیروز", prompt: "سه جمله درباره کارهایی که دیروز انجام دادی با گذشته ساده بنویس.", scaffold: "I ____ed ____ yesterday.\nShe ____ed ____.\nWe ____ed ____.", model: "I walked to school yesterday. My brother played football. We watched a film." },
    speaking: { prompt: "بگو دیروز دو کاری که انجام دادی.", model: "I cleaned my room and cooked dinner." },
    mastery: ["می‌توانم به افعال باقاعده ed اضافه کنم.", "می‌توانم رویدادهای گذشته را با گذشته ساده بگویم.", "می‌توانم تفاوت حال ساده و گذشته ساده را تشخیص دهم."]
  },
  "a1-10-02": {
    examples: [
      { en: "I visited my grandmother last weekend.", fa: "من آخر هفته گذشته به دیدن مادربزرگم رفتم." },
      { en: "She finished her homework yesterday.", fa: "او دیروز تکالیفش را تمام کرد." },
      { en: "They arrived at eight.", fa: "آن‌ها ساعت هشت رسیدند." }
    ],
    situation: "می‌خواهی درباره زمان‌های گذشته با قیدهای زمانی صحبت کنی.",
    dialogue: [
      { speaker: "A", en: "When did you finish the project?", fa: "پروژه را کی تمام کردی؟" },
      { speaker: "B", en: "I finished it yesterday evening.", fa: "دیروز عصر تمام کردم." },
      { speaker: "A", en: "Did you visit anyone last week?", fa: "هفته گذشته کسی را ملاقات کردی؟" },
      { speaker: "B", en: "Yes, I visited my aunt.", fa: "بله، به دیدن عمه‌ام رفتم." }
    ],
    reading: { title: "آخر هفته", text: "Last weekend we visited the museum. We stayed there for two hours. Then we walked in the park." },
    listening: { title: "زمان‌نماها", script: "I called my friend yesterday. She arrived last night. We talked for a long time.", instruction: "بشنو و بگو دوست گوینده کی رسید." },
    questions: [
      { skill: "reading", prompt: "آن‌ها آخر هفته کجا رفتند؟", options: ["The cinema", "The museum", "The park only", "School"], answer: 1, feedback: "متن می‌گوید: we visited the museum." },
      { skill: "language", prompt: "کدام قید زمانی با گذشته مناسب است؟", options: ["every day", "yesterday", "usually", "always"], answer: 1, feedback: "yesterday زمان گذشته را نشان می‌دهد." }
    ],
    production: { title: "جمله‌های با زمان‌نما", prompt: "سه جمله با yesterday، last week و last night بنویس.", scaffold: "I ____ yesterday.\nShe ____ last week.\nWe ____ last night.", model: "I finished my homework yesterday. She visited her friend last week. We watched a film last night." },
    speaking: { prompt: "بگو هفته گذشته چه کردی.", model: "Last week I visited my grandmother and finished a project." },
    mastery: ["می‌توانم قیدهای زمانی گذشته را درست به کار ببرم.", "می‌توانم رویدادهای گذشته را با ترتیب زمانی بگویم.", "می‌توانم تفاوت قیدهای حال و گذشته را تشخیص دهم."]
  }
}