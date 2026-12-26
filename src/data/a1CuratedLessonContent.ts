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
  },

  "a1-03-02": {
    examples: [
      { en: "Do you like tea?", fa: "چای دوست داری؟" },
      { en: "Does she work on Mondays?", fa: "او دوشنبه‌ها کار می‌کند؟" },
      { en: "Do they live near the park?", fa: "آن‌ها نزدیک پارک زندگی می‌کنند؟" }
    ],
    situation: "می‌خواهی از یک دوست درباره عادت‌هایش سؤال کنی و پاسخ کوتاه بدهی.",
    dialogue: [
      { speaker: "You", en: "Do you play football?", fa: "فوتبال بازی می‌کنی؟" },
      { speaker: "Friend", en: "Yes, I do. I play every Friday.", fa: "بله. هر جمعه بازی می‌کنم." },
      { speaker: "You", en: "Does your sister like coffee?", fa: "خواهرت قهوه دوست دارد؟" },
      { speaker: "Friend", en: "No, she doesn't. She prefers tea.", fa: "نه. چای ترجیح می‌دهد." }
    ],
    reading: {
      title: "سؤال از همکلاسی",
      text: "Ali asks his classmate: Do you live near the school? Yes, I do. Does your brother come to school by bus? No, he doesn't. He walks."
    },
    listening: {
      title: "پاسخ کوتاه",
      script: "Do you like football? Yes, I do. Does Mina speak English? Yes, she does. Do they study on Saturdays? No, they don't.",
      instruction: "بشنو و بگو مینا آیا انگلیسی صحبت می‌کند."
    },
    questions: [
      {
        skill: "language",
        prompt: "کدام سؤال درست است؟",
        options: ["Does he lives here?", "Do she live here?", "Does he live here?", "He does live here?"],
        answer: 2,
        feedback: "پس از Does فاعل و شکل پایه فعل می‌آید."
      },
      {
        skill: "reading",
        prompt: "برادر همکلاسی چطور به مدرسه می‌آید؟",
        options: ["By bus", "He walks", "By car", "By train"],
        answer: 1,
        feedback: "He walks."
      }
    ],
    production: {
      title: "چهار سؤال",
      prompt: "چهار سؤال بله/خیر درباره عادت‌های یک دوست بساز و برای دو تای آن‌ها پاسخ کوتاه بنویس.",
      scaffold: "Do you ____?\nDoes he ____?\nYes, ____.\nNo, ____.",
      model: "Do you like tea? Does your brother play football? Yes, I do. No, he doesn't."
    },
    speaking: {
      prompt: "از یک دوست دو سؤال بپرس و پاسخ کوتاه بده.",
      model: "Do you walk to work? Yes, I do. Does your sister like coffee? No, she doesn't."
    },
    mastery: [
      "می‌توانم سؤال بله/خیر با Do و Does بسازم.",
      "می‌توانم پاسخ کوتاه درست بدهم.",
      "می‌توانم در مکالمه سؤال کنم و پاسخ بدهم."
    ]
  },

  "a1-04-01": {
    examples: [
      { en: "The class starts at eight.", fa: "کلاس ساعت هشت شروع می‌شود." },
      { en: "We have English on Mondays.", fa: "ما دوشنبه‌ها انگلیسی داریم." },
      { en: "I usually study in the evening.", fa: "من معمولاً عصرها مطالعه می‌کنم." }
    ],
    situation: "می‌خواهی برنامه یک هفته خودت را با حروف اضافه زمانی توضیح دهی.",
    dialogue: [
      { speaker: "Teacher", en: "When do you have English?", fa: "کی انگلیسی داری؟" },
      { speaker: "Learner", en: "On Mondays and Wednesdays.", fa: "دوشنبه‌ها و چهارشنبه‌ها." },
      { speaker: "Teacher", en: "What time does the class start?", fa: "کلاس کی شروع می‌شود؟" },
      { speaker: "Learner", en: "It starts at nine in the morning.", fa: "ساعت نه صبح شروع می‌شود." }
    ],
    reading: {
      title: "برنامه هفتگی مینا",
      text: "Mina has English on Mondays. The class starts at nine. She studies in the evening. On Fridays she plays football after school. She usually goes to bed at eleven at night."
    },
    listening: {
      title: "زمان فعالیت‌ها",
      script: "I start work at eight in the morning. I finish at five. On Saturdays I stay at home. I usually read in the afternoon.",
      instruction: "بشنو و بگو متکلم کی کار شروع می‌کند."
    },
    questions: [
      {
        skill: "language",
        prompt: "جای خالی را کامل کن: The meeting is ___ Friday.",
        options: ["at", "in", "on", "to"],
        answer: 2,
        feedback: "برای روزهای هفته از on استفاده می‌کنیم."
      },
      {
        skill: "reading",
        prompt: "مینا کی می‌خوابد؟",
        options: ["At nine", "At five", "At eleven at night", "In the morning"],
        answer: 2,
        feedback: "She usually goes to bed at eleven at night."
      }
    ],
    production: {
      title: "برنامه یک هفته",
      prompt: "برنامه یک هفته خودت را با at، on و in بنویس.",
      scaffold: "I start work ___ ____.\nI have English ___ ____.\nI study ___ the ____.\nI go to bed ___ ____.",
      model: "I start work at nine. I have English on Mondays. I study in the evening. I go to bed at eleven."
    },
    speaking: {
      prompt: "بگو کی کار شروع می‌کنی و کی انگلیسی داری.",
      model: "I start work at eight. I have English on Mondays and Wednesdays."
    },
    mastery: [
      "می‌توانم at را برای ساعت، on را برای روز و in را برای بخش‌های روز به کار ببرم.",
      "می‌توانم برنامه هفتگی را با حروف اضافه زمانی توضیح دهم.",
      "می‌توانم تفاوت at، in و on را به خاطر بسپارم."
    ]
  },

  "a1-04-02": {
    examples: [
      { en: "First I get up, then I have breakfast.", fa: "اول بیدار می‌شوم، بعد صبحانه می‌خورم." },
      { en: "After that I go to work.", fa: "بعد از آن به سر کار می‌روم." },
      { en: "On Fridays I usually finish early.", fa: "جمعه‌ها معمولاً زود تمام می‌کنم." }
    ],
    situation: "می‌خواهی روتین هفتگی خودت را با ترتیب زمانی برای یک دوست توضیح دهی.",
    dialogue: [
      { speaker: "Friend", en: "What do you do on a typical day?", fa: "در یک روز معمولی چه می‌کنی؟" },
      { speaker: "You", en: "First I get up at seven. Then I have breakfast and go to work.", fa: "اول ساعت هفت بیدار می‌شوم. بعد صبحانه می‌خورم و به سر کار می‌روم." },
      { speaker: "Friend", en: "And after work?", fa: "و بعد از کار؟" },
      { speaker: "You", en: "After that I usually go home and rest.", fa: "بعد از آن معمولاً به خانه می‌روم و استراحت می‌کنم." }
    ],
    reading: {
      title: "یک روز معمولی",
      text: "First I get up at six. Then I take a shower and have breakfast. After that I go to work. I finish at five. In the evening I cook dinner and watch TV."
    },
    listening: {
      title: "ترتیب فعالیت‌ها",
      script: "First I study. Then I have lunch. After that I meet my friends. In the evening I go home.",
      instruction: "بشنو و بگو متکلم اول چه می‌کند."
    },
    questions: [
      {
        skill: "language",
        prompt: "کدام عبارت برای مرحله بعد طبیعی است؟",
        options: ["Because", "Then", "Although", "Unless"],
        answer: 1,
        feedback: "Then برای نشان‌دادن مرحله بعد مناسب است."
      },
      {
        skill: "reading",
        prompt: "متکلم کی کار تمام می‌کند؟",
        options: ["At six", "At five", "In the evening", "After breakfast"],
        answer: 1,
        feedback: "I finish at five."
      }
    ],
    production: {
      title: "روتین روزانه با ترتیب",
      prompt: "روتین یک روز خودت را با First، Then و After that بنویس.",
      scaffold: "First I ____.\nThen I ____.\nAfter that I ____.\nIn the evening I ____.",
      model: "First I get up at seven. Then I have breakfast. After that I go to work. In the evening I rest."
    },
    speaking: {
      prompt: "روتین صبح تا عصر خودت را با ترتیب بگو.",
      model: "First I get up, then I have breakfast, and after that I go to work."
    },
    mastery: [
      "می‌توانم فعالیت‌ها را با First، Then و After that مرتب کنم.",
      "می‌توانم روتین روزانه را به صورت متن کوتاه توضیح دهم.",
      "می‌توانم ترتیب زمانی را روشن بیان کنم."
    ]
  },

  "a1-05-01": {
    examples: [
      { en: "I am reading a book now.", fa: "من الان کتاب می‌خوانم." },
      { en: "She is cooking dinner at the moment.", fa: "او در حال حاضر شام می‌پزد." },
      { en: "They are playing football outside.", fa: "آن‌ها بیرون فوتبال بازی می‌کنند." }
    ],
    situation: "می‌خواهی بگویی چه کاری الان در حال انجام است.",
    dialogue: [
      { speaker: "Friend", en: "What are you doing now?", fa: "الان چه کار می‌کنی؟" },
      { speaker: "You", en: "I am reading a book.", fa: "کتاب می‌خوانم." },
      { speaker: "Friend", en: "Is your sister cooking?", fa: "خواهرت دارد غذا می‌پزد؟" },
      { speaker: "You", en: "Yes, she is cooking dinner.", fa: "بله، دارد شام می‌پزد." }
    ],
    reading: {
      title: "الان چه می‌کنند",
      text: "It is seven o'clock. Mina is reading a book. Her brother is playing football outside. Their mother is cooking dinner in the kitchen."
    },
    listening: {
      title: "فعالیت فعلی",
      script: "I am studying English now. My friend is listening to music. We are not watching TV.",
      instruction: "بشنو و بگو متکلم الان چه می‌کند."
    },
    questions: [
      {
        skill: "language",
        prompt: "کدام جمله حال استمراری درست است؟",
        options: ["She is cook dinner.", "She is cooking dinner.", "She cooking is dinner.", "She are cooking dinner."],
        answer: 1,
        feedback: "فعل be + فعل با ing. برای she از is استفاده می‌کنیم."
      },
      {
        skill: "reading",
        prompt: "مادر چه کار می‌کند؟",
        options: ["Reading", "Playing football", "Cooking dinner", "Studying"],
        answer: 2,
        feedback: "Their mother is cooking dinner."
      }
    ],
    production: {
      title: "چه کار می‌کنید",
      prompt: "سه جمله حال استمراری بنویس: یکی درباره خودت، یکی درباره یک دوست، و یکی درباره گروه.",
      scaffold: "I am ____ now.\nMy friend is ____.\nThey are ____.",
      model: "I am studying English now. My friend is listening to music. They are playing football."
    },
    speaking: {
      prompt: "بگو الان چه کار می‌کنی و کسی در خانه چه می‌کند.",
      model: "I am reading a book. My mother is cooking dinner."
    },
    mastery: [
      "می‌توانم جمله حال استمراری با am/is/are + ing بسازم.",
      "می‌توانم قواعد املایی افزودن ing را رعایت کنم.",
      "می‌توانم فعالیت فعلی را بیان کنم."
    ]
  },

  "a1-05-02": {
    examples: [
      { en: "I am working from home this week.", fa: "من این هفته از خانه کار می‌کنم." },
      { en: "She is living with her parents at the moment.", fa: "او در حال حاضر با والدینش زندگی می‌کند." },
      { en: "We are not watching TV right now.", fa: "ما الان تلویزیون نمی‌بینیم." }
    ],
    situation: "می‌خواهی موقعیت موقت یا کار همین لحظه را توضیح دهی.",
    dialogue: [
      { speaker: "Friend", en: "Are you busy this week?", fa: "این هفته سرت هستی؟" },
      { speaker: "You", en: "Yes, I am working from home.", fa: "بله، از خانه کار می‌کنم." },
      { speaker: "Friend", en: "Is your sister still living with your parents?", fa: "خواهرت هنوز با والدینت زندگی می‌کند؟" },
      { speaker: "You", en: "Yes, she is living with them at the moment.", fa: "بله، در حال حاضر با آن‌ها زندگی می‌کند." }
    ],
    reading: {
      title: "این هفته",
      text: "Ali is working from home this week. His sister is living with their parents. They are not going to the office."
    },
    listening: {
      title: "موقعیت موقت",
      script: "I am staying with my friend this month. She is studying for an exam. We are not going out much.",
      instruction: "بشنو و بگو متکلم این ماه کجا مانده است."
    },
    questions: [
      {
        skill: "language",
        prompt: "کدام جمله برای موقعیت موقت مناسب است؟",
        options: ["I work from home.", "I am working from home this week.", "I am work from home.", "I working from home."],
        answer: 1,
        feedback: "برای موقعیت موقت از حال استمراری استفاده می‌کنیم."
      },
      {
        skill: "reading",
        prompt: "علی این هفته کجا کار می‌کند؟",
        options: ["At the office", "From home", "At school", "In the park"],
        answer: 1,
        feedback: "Ali is working from home this week."
      }
    ],
    production: {
      title: "موقعیت موقت",
      prompt: "دو جمله درباره موقعیت موقت خودت یا خانواده‌ات بنویس.",
      scaffold: "I am ____ this week.\nMy ____ is ____ at the moment.",
      model: "I am working from home this week. My sister is living with our parents at the moment."
    },
    speaking: {
      prompt: "بگو این هفته چه کار می‌کنی و چرا.",
      model: "I am working from home this week because the office is closed."
    },
    mastery: [
      "می‌توانم کارهای همین لحظه و موقعیت موقت را با حال استمراری بیان کنم.",
      "می‌توانم تفاوت حال ساده و استمراری را درک کنم.",
      "می‌توانم جمله منفی حال استمراری بسازم."
    ]
  },

  "a1-06-01": {
    examples: [
      { en: "I usually work at the office, but today I am working from home.", fa: "من معمولاً در اداره کار می‌کنم، اما امروز از خانه کار می‌کنم." },
      { en: "She is reading now. She usually reads in the evening.", fa: "او الان می‌خواند. او معمولاً عصرها می‌خواند." },
      { en: "They are not playing football today. They play on Fridays.", fa: "آن‌ها امروز فوتبال بازی نمی‌کنند. آن‌ها جمعه‌ها بازی می‌کنند." }
    ],
    situation: "می‌خواهی تفاوت عادت همیشگی و کار فعلی را توضیح دهی.",
    dialogue: [
      { speaker: "Friend", en: "What are you doing now?", fa: "الان چه کار می‌کنی؟" },
      { speaker: "You", en: "I am reading. I usually read in the evening.", fa: "می‌خوانم. معمولاً عصرها می‌خوانم." },
      { speaker: "Friend", en: "Do you usually work from home?", fa: "معمولاً از خانه کار می‌کنی؟" },
      { speaker: "You", en: "No, I usually work at the office, but today I am working from home.", fa: "نه، معمولاً در اداره کار می‌کنم، اما امروز از خانه کار می‌کنم." }
    ],
    reading: {
      title: "امروز و همیشه",
      text: "Sara usually walks to work. Today she is taking the bus because it is raining. She is not walking now."
    },
    listening: {
      title: "انتخاب زمان",
      script: "I usually study in the morning, but right now I am watching TV. My brother is studying at the moment.",
      instruction: "بشنو و بگو متکلم معمولاً کی مطالعه می‌کند."
    },
    questions: [
      {
        skill: "language",
        prompt: "کدام جمله ترکیب درست حال ساده و استمراری است؟",
        options: ["I am usually working at the office.", "I usually work at the office, but today I am working from home.", "I work from home today.", "I am work from home usually."],
        answer: 1,
        feedback: "عادت با حال ساده، کار فعلی با استمراری."
      },
      {
        skill: "reading",
        prompt: "چرا سارا امروز پیاده نمی‌رود؟",
        options: ["She is tired", "It is raining", "She is late", "The bus is free"],
        answer: 1,
        feedback: "Because it is raining."
      }
    ],
    production: {
      title: "مقایسه زمان‌ها",
      prompt: "دو جمله بنویس: یکی عادت همیشگی و یکی کار فعلی امروز.",
      scaffold: "I usually ____, but today I am ____.",
      model: "I usually walk to work, but today I am taking the bus."
    },
    speaking: {
      prompt: "بگو معمولاً چه می‌کنی و امروز چه کار می‌کنی.",
      model: "I usually study in the morning, but right now I am watching TV."
    },
    mastery: [
      "می‌توانم حال ساده و استمراری را در یک جمله ترکیب کنم.",
      "می‌توانم بر اساس نشانه زمانی زمان مناسب را انتخاب کنم.",
      "می‌توانم تفاوت عادت و موقعیت موقت را بیان کنم."
    ]
  },

  "a1-06-02": {
    examples: [
      { en: "I know the answer.", fa: "من جواب را می‌دانم." },
      { en: "She likes coffee.", fa: "او قهوه دوست دارد." },
      { en: "They understand the question.", fa: "آن‌ها سؤال را می‌فهمند." }
    ],
    situation: "می‌خواهی از افعال حالتی به درستی استفاده کنی و آن‌ها را استمراری نکنی.",
    dialogue: [
      { speaker: "Teacher", en: "Do you know the answer?", fa: "جواب را می‌دانی؟" },
      { speaker: "Learner", en: "Yes, I know it.", fa: "بله، می‌دانم." },
      { speaker: "Teacher", en: "Are you understanding the question?", fa: "داری سؤال را می‌فهمی؟" },
      { speaker: "Learner", en: "Yes, I understand it. (Not: I am understanding.)", fa: "بله، می‌فهمم. (نه: دارم می‌فهمم.)" }
    ],
    reading: {
      title: "افعال حالتی",
      text: "I know my neighbor. She likes music. They understand the problem. We do not need help now."
    },
    listening: {
      title: "اشتباه رایج",
      script: "I am knowing the answer. No, that is wrong. We say: I know the answer. She is liking coffee? No, she likes coffee.",
      instruction: "بشنو و بگو جمله درست چیست."
    },
    questions: [
      {
        skill: "language",
        prompt: "کدام جمله درست است؟",
        options: ["I am knowing the answer.", "I know the answer.", "I am know the answer.", "I knowing the answer."],
        answer: 1,
        feedback: "افعال حالتی مانند know، like، understand استمراری نمی‌شوند."
      },
      {
        skill: "reading",
        prompt: "کدام فعل حالتی است؟",
        options: ["know", "read", "play", "cook"],
        answer: 0,
        feedback: "know یک فعل حالتی است."
      }
    ],
    production: {
      title: "اصلاح خطا",
      prompt: "این جمله‌های اشتباه را اصلاح کن: I am knowing. She is liking. They are understanding.",
      scaffold: "I ____ the answer.\nShe ____ coffee.\nThey ____ the question.",
      model: "I know the answer. She likes coffee. They understand the question."
    },
    speaking: {
      prompt: "بگو چه چیزی را می‌دانی و چه چیزی را دوست داری.",
      model: "I know the answer. I like tea."
    },
    mastery: [
      "می‌توانم افعال حالتی پرکاربرد را بشناسم.",
      "می‌توانم از استمراری‌کردن نادرست آن‌ها پرهیز کنم.",
      "می‌توانم جمله درست با افعال حالتی بسازم."
    ]
  }
}
