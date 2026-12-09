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
      { speaker: "Learner", en: "She reads a book.", fa: "او کتاب می‌خواند." },
      { speaker: "Teacher", en: "What comes first in this sentence?", fa: "در این جمله چه چیزی اول می‌آید؟" },
      { speaker: "Learner", en: "The subject: she.", fa: "فاعل: she." }
    ],
    reading: {
      title: "یک بعدازظهر معمولی",
      text: "Reza finishes work at five. He takes the bus home. At home, he makes tea and reads a book. His sister listens to music. They have dinner together at eight."
    },
    listening: {
      title: "برنامه عصر رضا",
      script: "Reza gets home at six. He feeds the cat and makes dinner. His wife sets the table. They eat together at seven.",
      instruction: "بار اول فقط بفهم چه کسانی چه کاری انجام می‌دهند. بار دوم فاعل و فعل هر جمله را پیدا کن. در پایان، ترتیب دو فعالیت را یادداشت کن."
    },
    questions: [
      { skill: "reading", prompt: "What does Reza do after he gets home?", options: ["He makes tea and reads.", "He goes to the gym.", "He watches a film."], answer: 0, feedback: "در متن آمده است که رضا در خانه چای درست می‌کند و کتاب می‌خواند." },
      { skill: "listening", prompt: "Who sets the table?", options: ["Reza", "His wife", "His sister"], answer: 1, feedback: "در متن شنیداری گفته می‌شود: His wife sets the table." },
      {"skill":"reading","prompt":"When does Reza finish work?","options":["At five","At six","At eight"],"answer":0,"feedback":"متن می‌گوید رضا ساعت پنج کارش را تمام می‌کند."},
      {"skill":"listening","prompt":"What does Reza do before dinner?","options":["He feeds the cat and makes dinner.","He reads a book.","He takes the bus to work."],"answer":0,"feedback":"در فایل شنیداری، رضا ابتدا به گربه غذا می‌دهد و شام درست می‌کند."}
    ],
    production: {
      title: "ساخت جمله از واژه‌ها",
      prompt: "سه جمله درباره زندگی واقعی خودت بنویس. در هر جمله فاعل را مشخص کن و فعل را بلافاصله پس از آن قرار بده.",
      scaffold: "Subject + Verb + (Object / other information)\nI ____ ____ every day.\nMy ____ ____ in the ____.\nOn weekends, ____ ____.",
      model: "I drink tea every morning. My brother studies English at home. On weekends, we visit our parents."
    },
    speaking: {
      prompt: "بدون خواندن متن، سه فعالیت روزانه خودت را با جمله کامل بگو. پس از هر جمله، فاعل و فعل را نام ببر.",
      model: "I get up at seven. I have breakfast at home. I start work at nine."
    },
    mastery: [
      "می‌توانم فاعل و فعل را در یک جمله ساده پیدا کنم.",
      "می‌توانم جمله خبری را با ترتیب فاعل سپس فعل بسازم.",
      "می‌توانم دست‌کم سه جمله تازه درباره زندگی خودم تولید کنم."
    ]
  },
  "a1-01-02": {
    examples: [
      { en: "Sara (subject) likes (verb) music (object).", fa: "سارا (فاعل) موسیقی (مفعول) را دوست دارد (فعل)." },
      { en: "The baby is sleeping.", fa: "نوزاد خوابیده است. این جمله مفعول ندارد." },
      { en: "We opened the window.", fa: "ما پنجره را باز کردیم." }
    ],
    situation: "در تمرین دستور زبان، اجزای جمله را رنگ‌بندی می‌کنی و تشخیص می‌دهی کدام فعل به مفعول نیاز دارد.",
    dialogue: [
      { speaker: "Teacher", en: "In “The children play football”, what is the subject?", fa: "در جمله The children play football فاعل چیست؟" },
      { speaker: "Learner", en: "The children.", fa: "The children." },
      { speaker: "Teacher", en: "And what is the object?", fa: "و مفعول چیست؟" },
      { speaker: "Learner", en: "Football.", fa: "Football." }
    ],
    reading: {
      title: "کارهای خانواده",
      text: "Neda cooks dinner on Fridays. Her father washes the dishes. Her little brother draws pictures in his room. After dinner, the family watches a film. The baby sleeps early."
    },
    listening: {
      title: "چه کسی چه کاری انجام می‌دهد؟",
      script: "Ali repairs bicycles. His sister teaches English. Their mother works in a hospital. In the evening, Ali calls his friend.",
      instruction: "به هر جمله گوش بده و برای هر شخص، فعل را پیدا کن. سپس بررسی کن آیا جمله مفعول دارد یا نه."
    },
    questions: [
      { skill: "reading", prompt: "What does Neda's father do?", options: ["He cooks dinner.", "He washes the dishes.", "He draws pictures."], answer: 1, feedback: "پدر ندا ظرف‌ها را می‌شوید: washes the dishes." },
      { skill: "language", prompt: "Which sentence has no direct object?", options: ["Ali repairs bicycles.", "We opened the door.", "The baby sleeps."], answer: 2, feedback: "sleep در این جمله بدون مفعول مستقیم کامل است." },
      {"skill":"reading","prompt":"Who draws pictures?","options":["Neda","Her father","Her little brother"],"answer":2,"feedback":"برادر کوچک ندا در اتاقش نقاشی می‌کشد."},
      {"skill":"listening","prompt":"Who teaches English?","options":["Ali","His sister","His mother"],"answer":1,"feedback":"جمله شنیداری می‌گوید: His sister teaches English."}
    ],
    production: {
      title: "تشخیص نقش‌ها",
      prompt: "چهار جمله بساز. در دو جمله مفعول داشته باش و در دو جمله از فعلی استفاده کن که در این معنی به مفعول مستقیم نیاز ندارد.",
      scaffold: "Subject: ____ | Verb: ____ | Object (if any): ____\n1. ____ ____ ____.\n2. ____ ____.\n3. ____ ____ ____.\n4. ____ ____.",
      model: "My sister reads novels. The dog sleeps. We play volleyball. The baby cries."
    },
    speaking: {
      prompt: "دو جمله را با صدای بلند بخوان و پس از هر جمله بگو فاعل، فعل و در صورت وجود مفعول کدام است.",
      model: "My sister reads novels: subject, my sister; verb, reads; object, novels. The baby sleeps: subject, the baby; verb, sleeps; no object."
    },
    mastery: [
      "می‌توانم فاعل، فعل و مفعول را از هم تشخیص بدهم.",
      "می‌دانم همه فعل‌ها به مفعول نیاز ندارند.",
      "می‌توانم نقش اجزای جمله را با مثال توضیح بدهم."
    ]
  },
  "a1-02-01": {
    examples: [
      { en: "I work in a small office.", fa: "من در یک دفتر کوچک کار می‌کنم." },
      { en: "My sister studies medicine.", fa: "خواهرم پزشکی می‌خواند." },
      { en: "Water boils at 100°C at sea level.", fa: "آب در سطح دریا در ۱۰۰ درجه می‌جوشد." }
    ],
    situation: "در گفت‌وگو با همکلاسی، درباره شغل، درس و عادت‌های همیشگی صحبت می‌کنی.",
    dialogue: [
      { speaker: "A", en: "Where do you work?", fa: "کجا کار می‌کنی؟" },
      { speaker: "B", en: "I work at a construction company.", fa: "در یک شرکت ساختمانی کار می‌کنم." },
      { speaker: "A", en: "What does your brother do?", fa: "برادرت چه‌کار می‌کند؟" },
      { speaker: "B", en: "He drives a truck.", fa: "او کامیون می‌راند." }
    ],
    reading: {
      title: "زندگی کاری امیر",
      text: "Amir lives in a small town. He works for a transport company. He starts work at eight and finishes at five. He drives to different cities, but he usually returns home in the evening. He enjoys his job."
    },
    listening: {
      title: "عادت‌های روزانه",
      script: "Maya is a nurse. She works at a hospital. She starts her shift at seven in the morning. She helps patients and talks to their families. She does not work on Fridays.",
      instruction: "بار اول شغل و محل کار را تشخیص بده. بار دوم ساعت شروع کار و روز تعطیل را یادداشت کن. به تفاوت work و works هم توجه کن."
    },
    questions: [
      { skill: "reading", prompt: "Where does Amir work?", options: ["At a school", "For a transport company", "At a hospital"], answer: 1, feedback: "متن می‌گوید Amir works for a transport company." },
      { skill: "listening", prompt: "When does Maya start work?", options: ["At seven in the morning", "At eight in the evening", "On Fridays"], answer: 0, feedback: "Maya شیفتش را ساعت هفت صبح شروع می‌کند." },
      {"skill":"reading","prompt":"What does Amir enjoy?","options":["His job","Cooking dinner","Studying at school"],"answer":0,"feedback":"در پایان متن آمده است: He enjoys his job."},
      {"skill":"listening","prompt":"Where does Maya work?","options":["At a school","At a hospital","At a bank"],"answer":1,"feedback":"مایا پرستار است و در بیمارستان کار می‌کند."}
    ],
    production: {
      title: "عادت یا واقعیت؟",
      prompt: "چهار جمله درباره شغل، تحصیل یا عادت‌های ثابت خودت بنویس. حداقل یک جمله درباره he یا she باشد و به s سوم‌شخص دقت کن.",
      scaffold: "I ____ every day.\nI usually ____ after work.\nMy friend ____ (verb + s).\nHe/She ____ at ____.",
      model: "I work from Monday to Thursday. I usually read after work. My friend studies English. She lives near the city centre."
    },
    speaking: {
      prompt: "خودت را در چهار جمله معرفی کن و درباره یک نفر دیگر نیز دو جمله بگو. زمان حال ساده را برای عادت‌ها و واقعیت‌ها به کار ببر.",
      model: "I work in an office. I start at nine. My brother works in a shop. He finishes at six."
    },
    mastery: [
      "می‌توانم حال ساده را برای عادت و واقعیت به کار ببرم.",
      "برای he، she و it در جمله مثبت شکل درست فعل را انتخاب می‌کنم.",
      "می‌توانم درباره کار یا برنامه ثابت خودم چند جمله پیوسته بگویم."
    ]
  },
  "a1-02-02": {
    examples: [
      { en: "I often walk to work.", fa: "من اغلب پیاده به محل کار می‌روم." },
      { en: "She is usually tired after work.", fa: "او معمولاً بعد از کار خسته است." },
      { en: "We never eat dinner very late.", fa: "ما هرگز شام را خیلی دیر نمی‌خوریم." }
    ],
    situation: "دو نفر عادت‌هایشان را مقایسه می‌کنند و درباره میزان تکرار کارها سؤال می‌پرسند.",
    dialogue: [
      { speaker: "A", en: "Do you exercise every day?", fa: "هر روز ورزش می‌کنی؟" },
      { speaker: "B", en: "No, but I usually go to the gym three times a week.", fa: "نه، اما معمولاً هفته‌ای سه بار به باشگاه می‌روم." },
      { speaker: "A", en: "Are you often tired after training?", fa: "بعد از تمرین اغلب خسته‌ای؟" },
      { speaker: "B", en: "Sometimes. I am usually fine after a short rest.", fa: "گاهی. معمولاً بعد از کمی استراحت حالم خوب است." }
    ],
    reading: {
      title: "عادت‌های سارا",
      text: "Sara usually gets up at six thirty. She always has breakfast at home. She sometimes takes the bus to work, but she often walks. She never drinks coffee at night. On weekends, she visits her parents."
    },
    listening: {
      title: "چند بار در هفته؟",
      script: "Tom plays football twice a week. He usually trains on Tuesday and Thursday. He sometimes goes swimming on Sunday, but he never exercises late at night.",
      instruction: "بار اول فعالیت‌های تام را پیدا کن. بار دوم واژه‌های نشان‌دهنده تکرار را یادداشت کن و جای آن‌ها را نسبت به فعل بررسی کن."
    },
    questions: [
      { skill: "reading", prompt: "How does Sara often go to work?", options: ["By taxi", "On foot", "By train"], answer: 1, feedback: "متن می‌گوید she often walks؛ یعنی اغلب پیاده می‌رود." },
      { skill: "listening", prompt: "When does Tom usually train?", options: ["Monday and Friday", "Tuesday and Thursday", "Every night"], answer: 1, feedback: "او معمولاً سه‌شنبه و پنج‌شنبه تمرین می‌کند." },
      {"skill":"reading","prompt":"What does Sara never do at night?","options":["Read books","Drink coffee","Visit her parents"],"answer":1,"feedback":"متن می‌گوید: She never drinks coffee at night."},
      {"skill":"listening","prompt":"How often does Tom play football?","options":["Once a week","Twice a week","Every day"],"answer":1,"feedback":"تام هفته‌ای دو بار فوتبال بازی می‌کند."}
    ],
    production: {
      title: "نقشه عادت‌های من",
      prompt: "پنج عادت خودت را بنویس و از always، usually، often، sometimes یا never استفاده کن. یک جمله با فعل be هم داشته باش.",
      scaffold: "I always ____.\nI usually ____.\nI often ____.\nI sometimes ____.\nI am usually ____.",
      model: "I always have breakfast. I usually study in the evening. I often walk to work. I sometimes play volleyball. I am usually busy on Mondays."
    },
    speaking: {
      prompt: "سه عادت را با قید تکرار بیان کن. سپس یک جمله با am/is/are بساز و تفاوت جای قید را نشان بده.",
      model: "I usually get up early. I often read at night. I never drink coffee late. I am sometimes tired after work."
    },
    mastery: [
      "می‌توانم قید تکرار مناسب را با توجه به معنی انتخاب کنم.",
      "قید را پیش از فعل اصلی و پس از فعل be قرار می‌دهم.",
      "می‌توانم درباره دفعات انجام فعالیت‌ها صحبت کنم."
    ]
  },
  "a1-03-01": {
    examples: [
      { en: "I don't eat meat.", fa: "من گوشت نمی‌خورم." },
      { en: "He doesn't drive to work.", fa: "او با ماشین به محل کار نمی‌رود." },
      { en: "They don't live near the station.", fa: "آن‌ها نزدیک ایستگاه زندگی نمی‌کنند." }
    ],
    situation: "در گفت‌وگو درباره عادت‌ها، می‌گویی چه کارهایی انجام نمی‌دهی و دلیل کوتاهی اضافه می‌کنی.",
    dialogue: [
      { speaker: "A", en: "Does your brother drink coffee?", fa: "برادرت قهوه می‌نوشد؟" },
      { speaker: "B", en: "No, he doesn't. He doesn't like it.", fa: "نه. او قهوه دوست ندارد." },
      { speaker: "A", en: "Do you drink tea?", fa: "تو چای می‌نوشی؟" },
      { speaker: "B", en: "Yes, but I don't drink it at night.", fa: "بله، اما شب‌ها آن را نمی‌نوشم." }
    ],
    reading: {
      title: "چیزهایی که خانواده انجام نمی‌دهد",
      text: "The Rahimi family has a busy week. They don't eat out on weekdays. Mr Rahimi doesn't drive to work; he takes the bus. Their daughter doesn't watch TV before school. They usually have dinner together."
    },
    listening: {
      title: "برنامه‌ای که تغییر نمی‌کند",
      script: "Lena doesn't work on Sundays. She doesn't get up early on that day. Her parents don't live nearby, so she calls them every Sunday afternoon.",
      instruction: "به جمله‌های منفی گوش بده. مشخص کن چه کسی کاری را انجام نمی‌دهد و آیا از don't استفاده شده یا doesn't."
    },
    questions: [
      { skill: "reading", prompt: "How does Mr Rahimi go to work?", options: ["By bus", "By car", "On foot"], answer: 0, feedback: "او رانندگی نمی‌کند؛ با اتوبوس به محل کار می‌رود." },
      { skill: "listening", prompt: "When does Lena call her parents?", options: ["Every Sunday afternoon", "Every morning", "On Saturday night"], answer: 0, feedback: "او هر یکشنبه بعدازظهر با والدینش تماس می‌گیرد." },
      {"skill":"reading","prompt":"Do the Rahimi family eat out on weekdays?","options":["Yes, every day","No, they don't","Only on Mondays"],"answer":1,"feedback":"متن صریحاً می‌گوید آن‌ها در روزهای کاری بیرون غذا نمی‌خورند."},
      {"skill":"listening","prompt":"Does Lena work on Sundays?","options":["Yes, she does","No, she doesn't","Only in the morning"],"answer":1,"feedback":"جمله اول شنیداری: Lena doesn't work on Sundays."}
    ],
    production: {
      title: "منفی‌کردن عادت‌ها",
      prompt: "سه جمله مثبت درباره عادت‌های فرضی بنویس و سپس آن‌ها را با don't یا doesn't منفی کن. در جمله سوم از he یا she استفاده کن.",
      scaffold: "I ____ coffee. → I don't ____ coffee.\nWe ____ on Fridays. → We don't ____ on Fridays.\nShe ____ late. → She doesn't ____ late.",
      model: "I drink coffee. → I don't drink coffee. We work on Fridays. → We don't work on Fridays. She drives to work. → She doesn't drive to work."
    },
    speaking: {
      prompt: "دو عادت خودت را که انجام نمی‌دهی بیان کن. سپس درباره یکی از اعضای خانواده یک جمله منفی بساز.",
      model: "I don't smoke. I don't work on Sundays. My brother doesn't drink coffee."
    },
    mastery: [
      "برای I/you/we/they از don't استفاده می‌کنم.",
      "برای he/she/it از doesn't استفاده می‌کنم.",
      "پس از don't و doesn't فعل را به شکل پایه می‌آورم."
    ]
  },
  "a1-03-02": {
    examples: [
      { en: "Do you work near here?", fa: "نزدیک اینجا کار می‌کنی؟" },
      { en: "Does she speak English?", fa: "آیا او انگلیسی صحبت می‌کند؟" },
      { en: "Where do they live?", fa: "آن‌ها کجا زندگی می‌کنند؟" }
    ],
    situation: "برای شناخت همکلاسی جدید، سؤال‌های کوتاه درباره محل زندگی، کار و زبان‌ها می‌پرسی.",
    dialogue: [
      { speaker: "A", en: "Do you live near the school?", fa: "نزدیک مدرسه زندگی می‌کنی؟" },
      { speaker: "B", en: "No, I don't. I live near the park.", fa: "نه. نزدیک پارک زندگی می‌کنم." },
      { speaker: "A", en: "Does your sister study here?", fa: "خواهرت اینجا درس می‌خواند؟" },
      { speaker: "B", en: "Yes, she does. She studies in the morning.", fa: "بله. او صبح‌ها درس می‌خواند." }
    ],
    reading: {
      title: "مصاحبه کوتاه با همکلاسی",
      text: "Mina asks her new classmate, Arman, five questions. He lives near the park. He studies English after work. He doesn't drive to class; he walks. His sister studies at the same school."
    },
    listening: {
      title: "پرسش درباره زندگی روزمره",
      script: "Interviewer: Do you work or study? Arman: I work in a bank. Interviewer: Does your sister work there too? Arman: No, she doesn't. She studies at university.",
      instruction: "به پرسش‌ها و پاسخ‌ها گوش بده. بار دوم مشخص کن کدام سؤال با Do و کدام با Does آغاز می‌شود و پاسخ کوتاه منفی چیست."
    },
    questions: [
      { skill: "reading", prompt: "How does Arman get to class?", options: ["He drives.", "He walks.", "He takes a taxi."], answer: 1, feedback: "در متن آمده است که او پیاده به کلاس می‌رود." },
      { skill: "listening", prompt: "Does Arman's sister work in the bank?", options: ["Yes, she does.", "No, she doesn't.", "The text doesn't say."], answer: 1, feedback: "آرمان پاسخ می‌دهد: No, she doesn't. خواهرش در دانشگاه درس می‌خواند." },
      {"skill":"reading","prompt":"Where does Arman live?","options":["Near the park","Near the airport","Near the school"],"answer":0,"feedback":"آرمان نزدیک پارک زندگی می‌کند."},
      {"skill":"listening","prompt":"Where does Arman's sister study?","options":["At the bank","At school","At university"],"answer":2,"feedback":"آرمان می‌گوید خواهرش در دانشگاه درس می‌خواند."}
    ],
    production: {
      title: "مصاحبه‌گر شو",
      prompt: "چهار سؤال بساز: دو سؤال بله/خیر با Do یا Does و دو سؤال اطلاعاتی با where یا what. برای دست‌کم دو سؤال پاسخ کوتاه بنویس.",
      scaffold: "Do you ____? — Yes, I do. / No, I don't.\nDoes your ____? — Yes, he/she does. / No, he/she doesn't.\nWhere do you ____?\nWhat does your ____ do?",
      model: "Do you work here? No, I don't. Does your brother drive? Yes, he does. Where do you live? What does your sister study?"
    },
    speaking: {
      prompt: "با یک همکلاسی یا با صدای بلند نقش مصاحبه‌گر را اجرا کن. سؤال را کامل بپرس و پاسخ کوتاه مناسب بده.",
      model: "Do you study English? Yes, I do. Does your friend study English? No, she doesn't. Where do you work?"
    },
    mastery: [
      "می‌توانم در سؤال حال ساده Do یا Does را درست انتخاب کنم.",
      "پس از Do/Does فعل اصلی را به شکل پایه می‌آورم.",
      "می‌توانم پاسخ کوتاه مثبت و منفی بسازم."
    ]
  },
  "a1-04-01": {
    examples: [
      { en: "The meeting starts at nine.", fa: "جلسه ساعت نه شروع می‌شود." },
      { en: "I have English class on Tuesday.", fa: "سه‌شنبه کلاس انگلیسی دارم." },
      { en: "My birthday is in October.", fa: "تولد من در ماه اکتبر است." }
    ],
    situation: "در حال هماهنگ‌کردن زمان یک قرار هستی و باید ساعت، روز و ماه را دقیق بگویی.",
    dialogue: [
      { speaker: "A", en: "When is the meeting?", fa: "جلسه چه زمانی است؟" },
      { speaker: "B", en: "It's on Thursday at ten.", fa: "پنج‌شنبه ساعت ده است." },
      { speaker: "A", en: "And when is the next class?", fa: "کلاس بعدی چه زمانی است؟" },
      { speaker: "B", en: "It's in September.", fa: "در ماه سپتامبر است." }
    ],
    reading: {
      title: "تقویم کلاس‌ها",
      text: "The English course starts in September. Classes are on Mondays and Wednesdays. Each class starts at 6:30 p.m. The final test is on December 12. Students should arrive ten minutes early."
    },
    listening: {
      title: "قرار ملاقات",
      script: "The appointment is on Friday at half past two. The next meeting is in November. Please arrive at the office at two fifteen.",
      instruction: "سه نوع اطلاعات را جدا کن: روز هفته، ساعت دقیق و ماه. بار دوم هر کدام را در جای درست یادداشت کن."
    },
    questions: [
      { skill: "reading", prompt: "What time do the English classes start?", options: ["At 6:30 p.m.", "At 12:30 p.m.", "At 10:00 a.m."], answer: 0, feedback: "کلاس‌ها ساعت ۶:۳۰ عصر شروع می‌شوند." },
      { skill: "listening", prompt: "What day is the appointment?", options: ["Thursday", "Friday", "Saturday"], answer: 1, feedback: "قرار ملاقات روز جمعه است: on Friday." },
      {"skill":"reading","prompt":"When is the final test?","options":["On September 12","On December 12","On December 2"],"answer":1,"feedback":"آزمون پایانی در ۱۲ دسامبر برگزار می‌شود."},
      {"skill":"listening","prompt":"What time should the person arrive at the office?","options":["At 2:15","At 2:30","At 3:15"],"answer":0,"feedback":"در اعلان گفته می‌شود ساعت ۲:۱۵ به دفتر برسید."}
    ],
    production: {
      title: "برنامه هفتگی من",
      prompt: "سه رویداد واقعی یا فرضی در تقویمت بنویس: یک مورد با ساعت، یک مورد با روز و یک مورد با ماه. حرف اضافه مناسب را مشخص کن.",
      scaffold: "My class is at ____.\nI play ____ on ____.\nMy holiday is in ____.",
      model: "My class is at 8:00. I play volleyball on Friday. My holiday is in August."
    },
    speaking: {
      prompt: "برنامه سه قرار را با صدای بلند بگو. در هر مورد از at، on یا in درست استفاده کن.",
      model: "My meeting is at ten. My English class is on Monday. My birthday is in May."
    },
    mastery: [
      "برای ساعت مشخص از at استفاده می‌کنم.",
      "برای روز و تاریخ از on و برای ماه و سال از in استفاده می‌کنم.",
      "می‌توانم زمان یک قرار را بدون اشتباه بیان کنم."
    ]
  },
  "a1-04-02": {
    examples: [
      { en: "I start work at eight and finish at four.", fa: "من ساعت هشت کار را شروع می‌کنم و ساعت چهار تمام می‌کنم." },
      { en: "On Saturdays, we visit our grandparents.", fa: "شنبه‌ها به دیدن پدربزرگ و مادربزرگمان می‌رویم." },
      { en: "After dinner, I usually study English.", fa: "بعد از شام معمولاً انگلیسی می‌خوانم." }
    ],
    situation: "برای یک دوست خارجی برنامه معمول هفته‌ات را توضیح می‌دهی و درباره تفاوت روزهای کاری و تعطیل حرف می‌زنی.",
    dialogue: [
      { speaker: "A", en: "What do you usually do after work?", fa: "معمولاً بعد از کار چه‌کار می‌کنی؟" },
      { speaker: "B", en: "I go home, have dinner and study English.", fa: "به خانه می‌روم، شام می‌خورم و انگلیسی می‌خوانم." },
      { speaker: "A", en: "What about the weekend?", fa: "آخر هفته چطور؟" },
      { speaker: "B", en: "I usually visit my family on Fridays.", fa: "معمولاً جمعه‌ها به دیدن خانواده‌ام می‌روم." }
    ],
    reading: {
      title: "هفته کاری مریم",
      text: "Mary works from Sunday to Thursday. She gets up at seven and leaves home at eight. She has lunch at work. In the evening, she cooks dinner and studies English for thirty minutes. On Fridays, she visits her family. On Saturdays, she rests."
    },
    listening: {
      title: "روزهای کاری و تعطیل",
      script: "David works from Monday to Friday. He gets up at six thirty. He starts work at eight and finishes at four. On Saturday, he plays football with his friends. On Sunday, he visits his parents.",
      instruction: "بار اول روزهای کاری دیوید را پیدا کن. بار دوم ساعت شروع و پایان کار و فعالیت شنبه و یکشنبه را یادداشت کن."
    },
    questions: [
      { skill: "reading", prompt: "What does Mary do on Saturdays?", options: ["She works.", "She rests.", "She studies at the office."], answer: 1, feedback: "مریم شنبه‌ها استراحت می‌کند: she rests." },
      { skill: "listening", prompt: "What does David do on Sunday?", options: ["He plays football.", "He visits his parents.", "He works until four."], answer: 1, feedback: "دیوید یکشنبه‌ها به دیدن والدینش می‌رود." },
      {"skill":"reading","prompt":"Which days does Mary work?","options":["Monday to Friday","Sunday to Thursday","Only at weekends"],"answer":1,"feedback":"مریم از یکشنبه تا پنج‌شنبه کار می‌کند."},
      {"skill":"listening","prompt":"What does David do on Saturday?","options":["He visits his parents.","He plays football.","He works until four."],"answer":1,"feedback":"دیوید شنبه‌ها با دوستانش فوتبال بازی می‌کند."}
    ],
    production: {
      title: "نوشتن برنامه منظم",
      prompt: "روال یک روز کاری و یک روز تعطیل خودت را در شش جمله بنویس. از زمان، روز هفته و عبارت‌های first، then یا after that برای مرتب‌کردن فعالیت‌ها استفاده کن.",
      scaffold: "On weekdays, I ____.\nI start ____ at ____.\nAfter that, I ____.\nIn the evening, I ____.\nOn ____, I ____.\nAt weekends, I ____.",
      model: "On weekdays, I get up at seven. I start work at nine. After that, I have lunch at one. In the evening, I study English. On Fridays, I visit my family. At weekends, I play volleyball."
    },
    speaking: {
      prompt: "بدون خواندن متن، برنامه معمول هفته‌ات را توضیح بده. حداقل یک روز کاری و یک روز تعطیل را مقایسه کن.",
      model: "I work from Sunday to Thursday. I start at eight. On Fridays, I visit my family. On Saturdays, I usually rest."
    },
    mastery: [
      "می‌توانم فعالیت‌های روزانه را با ترتیب منطقی توضیح بدهم.",
      "می‌توانم ساعت و روز هفته را درست به کار ببرم.",
      "می‌توانم یک متن کوتاه درباره برنامه هفتگی خودم بنویسم."
    ]
  }
}
