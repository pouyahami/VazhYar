export type A2LessonActivity = { question:string; options:[string,string,string,string]; answer:number; feedback:string; example:string; translation:string; speaking:string }
const rows: A2LessonActivity[] = [
  {
    "question": "کدام جمله عادت را بیان می‌کند؟",
    "options": [
      "He usually takes the bus.",
      "I’m staying here this week.",
      "They’re eating now.",
      "We’re studying at the moment."
    ],
    "answer": 0,
    "feedback": "usually عادت تکراری را نشان می‌دهد.",
    "example": "I usually drive to work, but this week I’m taking the bus.",
    "translation": "من معمولاً با ماشین به محل کار می‌روم، اما این هفته با اتوبوس می‌روم.",
    "speaking": "Describe one routine and one temporary change."
  },
  {
    "question": "کدام سؤال در گذشته ساده درست است؟",
    "options": [
      "Where did they stay?",
      "Did you went home?",
      "I didn’t understood.",
      "She didn’t called me."
    ],
    "answer": 0,
    "feedback": "پس از did شکل پایه فعل می‌آید.",
    "example": "Where did you stay during your last holiday?",
    "translation": "تعطیلات قبلی کجا اقامت داشتی؟",
    "speaking": "Talk about a past trip using positive, negative and question forms."
  },
  {
    "question": "کدام جمله حال کامل درست دارد؟",
    "options": [
      "She have finished.",
      "They has gone.",
      "I have seen that film.",
      "He has went abroad."
    ],
    "answer": 2,
    "feedback": "I با have می‌آید و seen شکل سوم see است.",
    "example": "My parents have visited Turkey twice.",
    "translation": "والدینم دو بار به ترکیه سفر کرده‌اند.",
    "speaking": "Talk about two experiences you have had."
  },
  {
    "question": "کدام جمله نتیجه فعلی را نشان می‌دهد؟",
    "options": [
      "I lost my phone yesterday.",
      "I have broken my glasses, so I can’t read.",
      "We travelled last summer.",
      "She called at six."
    ],
    "answer": 1,
    "feedback": "شکستن عینک باعث مشکل فعلی در خواندن شده است.",
    "example": "I’ve broken my glasses, so I can’t read the small print.",
    "translation": "عینکم را شکسته‌ام، بنابراین نمی‌توانم نوشته ریز را بخوانم.",
    "speaking": "Describe a problem you have had and its result now."
  },
  {
    "question": "کدام جمله درست است؟",
    "options": [
      "I have visited Rome last year.",
      "I saw her yesterday.",
      "He has arrived two hours ago.",
      "We have met in 2020."
    ],
    "answer": 1,
    "feedback": "yesterday زمان مشخص و تمام‌شده است؛ saw گذشته ساده است.",
    "example": "I saw that film in 2022, but I have never read the book.",
    "translation": "آن فیلم را در سال ۲۰۲۲ دیدم، اما هرگز کتابش را نخوانده‌ام.",
    "speaking": "Compare a specific past event with a life experience."
  },
  {
    "question": "جایگاه yet کدام است؟",
    "options": [
      "I haven’t finished yet.",
      "I yet haven’t finished.",
      "Yet I finished already.",
      "I have yet finish."
    ],
    "answer": 0,
    "feedback": "yet در پایان جمله منفی آمده است.",
    "example": "Have you finished your homework yet?",
    "translation": "آیا تکلیفت را تمام کرده‌ای؟",
    "speaking": "Ask and answer questions about things you have ever done."
  },
  {
    "question": "کدام جمله گذشته استمراری درست دارد؟",
    "options": [
      "They was watching.",
      "I were driving.",
      "We were waiting outside.",
      "She waiting for us."
    ],
    "answer": 2,
    "feedback": "فاعل we با were می‌آید.",
    "example": "At nine last night, I was studying for my exam.",
    "translation": "دیشب ساعت نه مشغول درس‌خواندن برای امتحانم بودم.",
    "speaking": "Describe what you were doing at a particular time yesterday."
  },
  {
    "question": "در جمله I was walking when I saw an accident، رویداد کوتاه کدام است؟",
    "options": [
      "was walking",
      "saw",
      "home",
      "I"
    ],
    "answer": 1,
    "feedback": "saw رویداد کوتاه است؛ was walking فعالیت ادامه‌دار است.",
    "example": "I was walking home when I saw an accident.",
    "translation": "داشتم به خانه می‌رفتم که تصادفی دیدم.",
    "speaking": "Tell a short story about an interruption."
  },
  {
    "question": "کدام جمله دو فعالیت هم‌زمان را نشان می‌دهد؟",
    "options": [
      "While I was reading, he was cooking.",
      "When I was read, he cooks.",
      "While I read, he was cook.",
      "I was read while he cooking."
    ],
    "answer": 0,
    "feedback": "هر دو فعالیت در جریان‌اند؛ گذشته استمراری در دو بند مناسب است.",
    "example": "While I was cooking, my brother was setting the table.",
    "translation": "وقتی آشپزی می‌کردم، برادرم میز را می‌چید.",
    "speaking": "Describe two things happening at the same time in the past."
  },
  {
    "question": "کدام جمله پس‌زمینه داستان را نشان می‌دهد؟",
    "options": [
      "The lights suddenly went out.",
      "I was waiting for the bus in the rain.",
      "Then the bus arrived.",
      "Finally, we got home."
    ],
    "answer": 1,
    "feedback": "was waiting فعالیت در جریان و تصویر پس‌زمینه را می‌سازد.",
    "example": "It was getting dark when we finally found the road.",
    "translation": "هوا داشت تاریک می‌شد که بالاخره جاده را پیدا کردیم.",
    "speaking": "Tell a story with a background, event and ending."
  },
  {
    "question": "برای قصدی که از قبل درباره آن تصمیم گرفته‌ای کدام مناسب‌تر است؟",
    "options": [
      "I’m going to take a course.",
      "I’ll answer the phone.",
      "I’ll help you now.",
      "I think it will be sunny."
    ],
    "answer": 0,
    "feedback": "قصد قبلی با going to بیان می‌شود.",
    "example": "I’ve decided to learn Spanish next year.",
    "translation": "تصمیم گرفته‌ام سال آینده اسپانیایی یاد بگیرم.",
    "speaking": "Talk about a plan you have already made."
  },
  {
    "question": "کدام جمله قرار آینده هماهنگ‌شده است؟",
    "options": [
      "I’m seeing the dentist at 4 tomorrow.",
      "I meet him every Friday.",
      "I saw him yesterday.",
      "I may see him."
    ],
    "answer": 0,
    "feedback": "زمان و قرار مشخص برای فردا نشان می‌دهد ملاقات هماهنگ شده است.",
    "example": "We’re meeting the project manager at 10 tomorrow.",
    "translation": "فردا ساعت ۱۰ با مدیر پروژه ملاقات می‌کنیم.",
    "speaking": "Describe two appointments you have arranged."
  },
  {
    "question": "کدام جمله مقایسه را درست می‌سازد؟",
    "options": [
      "My car is as faster as yours.",
      "This room is not as bright as that one.",
      "He is as taller as me.",
      "The test is more easy as before."
    ],
    "answer": 1,
    "feedback": "در as…as صفت به شکل پایه می‌آید.",
    "example": "This route is almost as fast as the highway.",
    "translation": "این مسیر تقریباً به‌اندازه بزرگراه سریع است.",
    "speaking": "Compare two places, products or routes."
  },
  {
    "question": "کدام عبارت درست است؟",
    "options": [
      "enough warm",
      "warm enough",
      "too enough warm",
      "enough too warm"
    ],
    "answer": 1,
    "feedback": "enough پس از صفت می‌آید.",
    "example": "The box is too heavy for me to lift.",
    "translation": "جعبه برای من بیش از حد سنگین است که بلندش کنم.",
    "speaking": "Describe something too difficult and something good enough."
  },
  {
    "question": "کدام جمله قید را درست به کار می‌برد؟",
    "options": [
      "She speaks English fluently.",
      "He drives careful.",
      "The baby sleeps quiet.",
      "He did good."
    ],
    "answer": 0,
    "feedback": "fluently قید حالت است و speaks را توصیف می‌کند.",
    "example": "She explained the rules clearly.",
    "translation": "او قوانین را به‌روشنی توضیح داد.",
    "speaking": "Explain how you do three everyday tasks."
  },
  {
    "question": "کدام ترکیب طبیعی‌تر است؟",
    "options": [
      "absolutely impossible",
      "very completely",
      "extremely perfect",
      "quite entirely finished"
    ],
    "answer": 0,
    "feedback": "absolutely با صفت مطلق impossible طبیعی است.",
    "example": "The instructions were quite clear, but the final step was extremely confusing.",
    "translation": "دستورالعمل‌ها نسبتاً روشن بودند، اما مرحله آخر بسیار گیج‌کننده بود.",
    "speaking": "Describe an easy and a difficult experience."
  },
  {
    "question": "look after یعنی چه؟",
    "options": [
      "مراقبت کردن",
      "جست‌وجو کردن",
      "خاموش کردن",
      "کشف کردن"
    ],
    "answer": 0,
    "feedback": "look after یعنی از کسی یا چیزی مراقبت کردن.",
    "example": "Could you look after my dog this weekend?",
    "translation": "می‌توانی این آخر هفته از سگم مراقبت کنی؟",
    "speaking": "Describe how you look after a person, pet or object."
  },
  {
    "question": "جایگاه درست ضمیر در فعل عبارتی کدام است؟",
    "options": [
      "Turn it off.",
      "Turn off it.",
      "Look your brother after.",
      "Look after your brother him."
    ],
    "answer": 0,
    "feedback": "در فعل جداشدنی turn off، ضمیر میان فعل و ذره می‌آید.",
    "example": "Please turn the television off. Please turn it off.",
    "translation": "لطفاً تلویزیون را خاموش کن. لطفاً آن را خاموش کن.",
    "speaking": "Give instructions using turn off and pick up."
  },
  {
    "question": "کدام جمله gerund را درست به کار می‌برد؟",
    "options": [
      "We are interested in learning.",
      "I enjoy to cook.",
      "He avoids to speak.",
      "She suggested to go."
    ],
    "answer": 0,
    "feedback": "پس از حرف اضافه in، فعل ingدار می‌آید.",
    "example": "She avoids driving at night because it is stressful.",
    "translation": "او شب‌ها از رانندگی پرهیز می‌کند چون پراسترس است.",
    "speaking": "Talk about activities you enjoy and avoid."
  },
  {
    "question": "کدام جمله مصدر با to را درست به کار می‌برد؟",
    "options": [
      "They decided to leave early.",
      "She hopes getting a job.",
      "I want going home.",
      "He plans study abroad."
    ],
    "answer": 0,
    "feedback": "decide با to + شکل پایه فعل می‌آید.",
    "example": "They decided to move to another city.",
    "translation": "آن‌ها تصمیم گرفتند به شهر دیگری نقل مکان کنند.",
    "speaking": "Describe three goals you hope to achieve."
  },
  {
    "question": "کدام درخواست مؤدبانه و درست است؟",
    "options": [
      "Could you help me, please?",
      "Could you to help me?",
      "May you helping me?",
      "Can you helped me?"
    ],
    "answer": 0,
    "feedback": "پس از could شکل پایه فعل می‌آید.",
    "example": "Could you possibly send me the address?",
    "translation": "ممکن است لطفاً نشانی را برایم بفرستید؟",
    "speaking": "Make a friendly request and a formal request."
  },
  {
    "question": "کدام جمله احتمال را درست بیان می‌کند؟",
    "options": [
      "They could be late.",
      "It might rains.",
      "She may to come.",
      "He might coming."
    ],
    "answer": 0,
    "feedback": "پس از could شکل پایه فعل be می‌آید.",
    "example": "We might miss the train if we leave after six.",
    "translation": "اگر بعد از ساعت شش حرکت کنیم، ممکن است قطار را از دست بدهیم.",
    "speaking": "Describe three possibilities for the weekend."
  },
  {
    "question": "کدام جمله توصیه درست دارد؟",
    "options": [
      "You should rest.",
      "You should to rest.",
      "You ought rest.",
      "You should resting."
    ],
    "answer": 0,
    "feedback": "بعد از should شکل پایه فعل می‌آید.",
    "example": "You should back up your files regularly.",
    "translation": "بهتر است مرتب از فایل‌هایت نسخه پشتیبان بگیری.",
    "speaking": "Give three practical pieces of advice."
  },
  {
    "question": "اگر حضور در جلسه اختیاری است، کدام جمله درست است؟",
    "options": [
      "You don’t have to attend.",
      "You mustn’t attend.",
      "You have to not attend.",
      "You must attend."
    ],
    "answer": 0,
    "feedback": "don’t have to یعنی لازم نیست؛ mustn’t یعنی ممنوع است.",
    "example": "You don’t have to wear a tie, but you must arrive on time.",
    "translation": "لازم نیست کراوات بزنی، اما باید به‌موقع برسی.",
    "speaking": "Explain rules and things that are not necessary."
  },
  {
    "question": "کدام جمله شرطی صفر است؟",
    "options": [
      "If you heat water to 100°C, it boils.",
      "If it rains tomorrow, we’ll stay home.",
      "If I had time, I would travel.",
      "If she calls, tell me."
    ],
    "answer": 0,
    "feedback": "شرطی صفر یک حقیقت عمومی را با حال ساده در هر دو بخش بیان می‌کند.",
    "example": "If you mix blue and yellow, you get green.",
    "translation": "اگر آبی و زرد را ترکیب کنی، سبز به دست می‌آید.",
    "speaking": "Explain two general facts using zero conditional."
  },
  {
    "question": "کدام جمله شرطی نوع اول درست است؟",
    "options": [
      "If she comes, I’ll call you.",
      "If she will come, I call you.",
      "If she came, I’ll call you.",
      "If she come, I will called you."
    ],
    "answer": 0,
    "feedback": "بند if با حال ساده و نتیجه با will ساخته می‌شود.",
    "example": "If the weather is good, we’ll have a picnic.",
    "translation": "اگر هوا خوب باشد، پیک‌نیک خواهیم رفت.",
    "speaking": "Say what you will do if the weather changes."
  },
  {
    "question": "برای توصیف یک شخص کدام ضمیر موصولی مناسب است؟",
    "options": [
      "who",
      "which",
      "where",
      "when"
    ],
    "answer": 0,
    "feedback": "who برای اشاره به شخص به کار می‌رود.",
    "example": "The woman who lives next door is a doctor.",
    "translation": "زنی که خانه کناری زندگی می‌کند پزشک است.",
    "speaking": "Describe a person who has influenced you."
  },
  {
    "question": "کدام جمله where را برای مکان درست به کار می‌برد؟",
    "options": [
      "That is the hotel where we stayed.",
      "This is the town who I was born.",
      "I know the person where called.",
      "The park which we met there."
    ],
    "answer": 0,
    "feedback": "where به مکان hotel اشاره می‌کند.",
    "example": "That’s the café where we first met.",
    "translation": "آن همان کافه‌ای است که اولین بار آنجا همدیگر را دیدیم.",
    "speaking": "Describe a place where you like spending time."
  },
  {
    "question": "کدام جمله مجهول حال ساده است؟",
    "options": [
      "Cars are made here.",
      "They make cars here.",
      "Cars made here.",
      "Cars are making here."
    ],
    "answer": 0,
    "feedback": "are + made ساخت مجهول حال ساده است.",
    "example": "These products are made in Iran.",
    "translation": "این محصولات در ایران ساخته می‌شوند.",
    "speaking": "Explain how a familiar product is made."
  },
  {
    "question": "کدام جمله مجهول گذشته درست است؟",
    "options": [
      "The letters were sent yesterday.",
      "The letters was sent yesterday.",
      "The letter were sent yesterday.",
      "The letters sent yesterday."
    ],
    "answer": 0,
    "feedback": "letters جمع است و با were هماهنگ می‌شود.",
    "example": "The bridge was built in 1985.",
    "translation": "این پل در سال ۱۹۸۵ ساخته شد.",
    "speaking": "Describe an old building or invention using passive voice."
  },
  {
    "question": "کدام جمله say و tell را درست به کار می‌برد؟",
    "options": [
      "She told me the truth.",
      "She said me the truth.",
      "She told that me the truth.",
      "She say me the truth."
    ],
    "answer": 0,
    "feedback": "tell me ساختار درست tell همراه با شخص است.",
    "example": "He told me that the meeting had been cancelled.",
    "translation": "او به من گفت جلسه لغو شده بود.",
    "speaking": "Report two things someone told you recently."
  },
  {
    "question": "گزارش گذشته جمله I am busy کدام است؟",
    "options": [
      "He said he was busy.",
      "He said he is busy.",
      "He told he busy.",
      "He said I was busy."
    ],
    "answer": 0,
    "feedback": "در گزارش گذشته am به was تبدیل می‌شود و I با توجه به گوینده به he تغییر می‌کند.",
    "example": "Sara said she was tired.",
    "translation": "سارا گفت که خسته بود.",
    "speaking": "Report something a friend said yesterday."
  },
  {
    "question": "کدام عبارت مدت زمان را درست بیان می‌کند؟",
    "options": [
      "for three days",
      "since three days",
      "for Monday",
      "since two weeks"
    ],
    "answer": 0,
    "feedback": "for با بازه زمانی و since با نقطه شروع می‌آید.",
    "example": "I’ve had a sore throat for two days.",
    "translation": "دو روز است گلودرد دارم.",
    "speaking": "Describe a symptom and how long you have had it."
  },
  {
    "question": "برای پرسیدن تعداد دفعات مصرف دارو کدام عبارت مناسب است؟",
    "options": [
      "How often should I take it?",
      "How much often I take it?",
      "When many should I take?",
      "How long times take it?"
    ],
    "answer": 0,
    "feedback": "How often درباره دفعات تکرار در یک بازه می‌پرسد.",
    "example": "Could you tell me how often I should take this medicine?",
    "translation": "ممکن است بگویید این دارو را هر چند وقت یک‌بار باید مصرف کنم؟",
    "speaking": "Explain a health problem and ask follow-up questions."
  },
  {
    "question": "کدام عبارت مدت کارکردن را درست می‌گوید؟",
    "options": [
      "for three years",
      "since three years",
      "for 2021",
      "since two months"
    ],
    "answer": 0,
    "feedback": "for سه years یک بازه زمانی را بیان می‌کند.",
    "example": "I’ve worked as an engineer for three years.",
    "translation": "سه سال است که به‌عنوان مهندس کار می‌کنم.",
    "speaking": "Describe your job or studies and how long you have done them."
  },
  {
    "question": "کدام عبارت برای پیشنهاد فعالیت درست است؟",
    "options": [
      "How about watching a film?",
      "How about to watch a film?",
      "How about watch a film?",
      "How about watched a film?"
    ],
    "answer": 0,
    "feedback": "پس از How about از gerund استفاده می‌شود.",
    "example": "Would you like to join us for dinner on Friday?",
    "translation": "دوست داری جمعه برای شام به ما ملحق شوی؟",
    "speaking": "Invite someone, accept and politely suggest another date."
  },
  {
    "question": "کدام واژه اتفاق ناگهانی را معرفی می‌کند؟",
    "options": [
      "Suddenly",
      "Meanwhile",
      "Usually",
      "For example"
    ],
    "answer": 0,
    "feedback": "Suddenly اتفاقی غیرمنتظره را معرفی می‌کند.",
    "example": "While we were driving, we heard a strange noise.",
    "translation": "وقتی در حال رانندگی بودیم، صدای عجیبی شنیدیم.",
    "speaking": "Tell a personal story with a surprising event."
  },
  {
    "question": "کدام مجموعه عبارت‌ها ترتیب زمانی روایت را روشن می‌کند؟",
    "options": [
      "First, then, after that, finally",
      "Because, although, unless, whereas",
      "Who, which, where, whose",
      "Much, many, few, little"
    ],
    "answer": 0,
    "feedback": "این پیونددهنده‌ها ترتیب رویدادها را برای شنونده روشن می‌کنند.",
    "example": "First we missed the bus. After that, we found another way home.",
    "translation": "اول اتوبوس را از دست دادیم. بعد راه دیگری برای برگشت پیدا کردیم.",
    "speaking": "Retell an experience in four stages using sequence markers."
  },
  {
    "question": "در پروژه سفر، کدام جمله شرطی نوع اول درست است؟",
    "options": [
      "If it is sunny, we’ll go.",
      "If it will be sunny, we go.",
      "If it sunny, we went.",
      "If it was sunny, we’ll going."
    ],
    "answer": 0,
    "feedback": "بند if با حال ساده و نتیجه با will ساخته می‌شود.",
    "example": "I’ve booked a room. If the weather is good, we’ll visit the old town.",
    "translation": "اتاقی رزرو کرده‌ام. اگر هوا خوب باشد، از بخش قدیمی شهر دیدن می‌کنیم.",
    "speaking": "Give a short presentation about a trip with a past experience and future plan."
  },
  {
    "question": "در آزمون جامع A2 کدام کار نشانه ارزیابی کامل‌تر است؟",
    "options": [
      "فقط حفظ‌کردن یک پاسخ",
      "ترکیب درک، گفتار، نوشتار و تحلیل خطا در موضوع تازه",
      "تکرار یک مثال بدون تغییر",
      "انتخاب پاسخ تصادفی"
    ],
    "answer": 1,
    "feedback": "آزمون جامع باید انتقال یادگیری را در مهارت‌ها و بافت تازه بسنجد؛ حفظ پاسخ به‌تنهایی کافی نیست.",
    "example": "I can explain my experience, compare options and justify my travel plan.",
    "translation": "می‌توانم تجربه‌ام را توضیح بدهم، گزینه‌ها را مقایسه کنم و از برنامه سفرم دفاع کنم.",
    "speaking": "Summarise an experience, compare two options and explain your decision."
  }
]
export const a2LessonActivities: Record<string,A2LessonActivity> = Object.fromEntries(rows.map((item,index)=>[`a2-${String(Math.floor(index/2)+1).padStart(2,'0')}-${String(index%2+1).padStart(2,'0')}`,item]))
