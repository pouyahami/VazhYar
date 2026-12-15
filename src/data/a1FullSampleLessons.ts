// سه درس نمونه کامل A1 — بازنویسی‌شده طبق استاندارد درس
// این فایل محتوای کامل برای سه درس اول A1 را فراهم می‌کند.

export type FullA1Lesson = {
  id: string
  title: string
  objective: string
  explain: string[]
  pattern: string
  examples: { en: string; fa: string; note?: string }[]
  vocabulary: [string, string, string][] // word, phonetic, meaning
  dialogue: [string, string][]
  reading: string
  readingTranslation: string
  writingTask: string
  questions: { prompt: string; options: string[]; answer: number; explain: string }[]
}

export const a1FullSampleLessons: FullA1Lesson[] = [
  {
    id: 'a1-01-01',
    title: 'معرفی خود با جزئیات بیشتر',
    objective: 'بتوانی خود را با نام، سن، شغل یا وضعیت تحصیلی و محل زندگی معرفی کنی و درباره دیگران بپرسی.',
    explain: [
      'در A1 علاوه بر «My name is...» می‌توانی اطلاعات بیشتری بدهی: سن، شغل، و اینکه کجا زندگی می‌کنی.',
      'برای پرسیدن از دیگران از What do you do? و Where do you live? استفاده کن.',
      'فعل to be برای سن و توصیف وضعیت به کار می‌رود: I am 25. I am a student.'
    ],
    pattern: 'I am [name/age/job]. I live in [place]. What do you do?',
    examples: [
      { en: 'My name is Reza. I am 28 years old. I am a teacher.', fa: 'نام من رضا است. ۲۸ سال دارم. معلم هستم.' },
      { en: 'I live in Tehran. What do you do?', fa: 'من در تهران زندگی می‌کنم. تو چه کار می‌کنی؟' },
      { en: 'She is a student. She lives in Shiraz.', fa: 'او دانش‌آموز است. او در شیراز زندگی می‌کند.' }
    ],
    vocabulary: [
      ['teacher', 'تیچِر', 'معلم'],
      ['student', 'استیودِنت', 'دانش‌آموز / دانشجو'],
      ['engineer', 'اِنجینیِر', 'مهندس'],
      ['live', 'لیو', 'زندگی کردن'],
      ['work', 'وُرک', 'کار کردن'],
      ['years old', 'یِرز اُلد', 'سال سن']
    ],
    dialogue: [
      ['A: Hi! What’s your name?', 'سلام! اسمت چیست؟'],
      ['B: My name is Leila. I am 22. I am a student.', 'نام من لیلا است. ۲۲ سال دارم. دانشجو هستم.'],
      ['A: Where do you live?', 'کجا زندگی می‌کنی؟'],
      ['B: I live in Isfahan. What about you?', 'من در اصفهان زندگی می‌کنم. تو چطور؟']
    ],
    reading: 'Hello! My name is Amir. I am 30 years old. I am an engineer. I live in Mashhad with my family. I work in a company. I like my job.',
    readingTranslation: 'سلام! نام من امیر است. ۳۰ سال دارم. مهندس هستم. با خانواده‌ام در مشهد زندگی می‌کنم. در یک شرکت کار می‌کنم. شغلم را دوست دارم.',
    writingTask: 'یک پاراگراف کوتاه (۴–۵ جمله) درباره خودت بنویس: نام، سن، شغل یا وضعیت تحصیلی، محل زندگی و یک علاقه.',
    questions: [
      { prompt: 'کدام جمله برای گفتن سن درست است؟', options: ['I am 25 years.', 'I am 25 years old.', 'I have 25 years.', 'I age 25.'], answer: 1, explain: 'ساختار درست «I am + number + years old» است.' },
      { prompt: 'برای پرسیدن شغل از کدام عبارت استفاده می‌کنیم؟', options: ['What is your name?', 'Where do you live?', 'What do you do?', 'How are you?'], answer: 2, explain: 'What do you do? برای پرسیدن شغل به کار می‌رود.' },
      { prompt: 'She ___ in Tehran.', options: ['live', 'lives', 'living', 'is live'], answer: 1, explain: 'برای she در حال ساده از lives استفاده می‌کنیم.' }
    ]
  },
  {
    id: 'a1-01-02',
    title: 'خانواده و توصیف اعضای خانواده',
    objective: 'بتوانی اعضای خانواده را نام ببری و یک توصیف ساده از آن‌ها بدهی.',
    explain: [
      'واژگان خانواده: mother, father, brother, sister, parents, children.',
      'برای توصیف از صفت‌ها استفاده کن: tall, short, young, old, kind.',
      'ساختار possessives: my mother, his sister, their parents.'
    ],
    pattern: 'This is my [family member]. She/He is [adjective].',
    examples: [
      { en: 'This is my mother. She is very kind.', fa: 'این مادر من است. او خیلی مهربان است.' },
      { en: 'I have one brother and two sisters.', fa: 'یک برادر و دو خواهر دارم.' },
      { en: 'My father is a doctor. He works in a hospital.', fa: 'پدرم پزشک است. او در بیمارستان کار می‌کند.' }
    ],
    vocabulary: [
      ['mother', 'مادِر', 'مادر'],
      ['father', 'فادِر', 'پدر'],
      ['brother', 'برادِر', 'برادر'],
      ['sister', 'سیستِر', 'خواهر'],
      ['parents', 'پِرِنتس', 'والدین'],
      ['family', 'فَمیلی', 'خانواده']
    ],
    dialogue: [
      ['A: Do you have any brothers or sisters?', 'برادر یا خواهر داری؟'],
      ['B: Yes, I have one sister. She is 18.', 'بله، یک خواهر دارم. ۱۸ سال دارد.'],
      ['A: What does she do?', 'او چه کار می‌کند؟'],
      ['B: She is a student.', 'او دانش‌آموز است.']
    ],
    reading: 'My family is small. I have a mother, a father and one brother. My mother is a teacher. My father works in an office. My brother is 15 years old. We live together in a house.',
    readingTranslation: 'خانواده من کوچک است. مادر، پدر و یک برادر دارم. مادرم معلم است. پدرم در یک دفتر کار می‌کند. برادرم ۱۵ سال دارد. ما با هم در یک خانه زندگی می‌کنیم.',
    writingTask: 'درباره خانواده خودت ۳–۴ جمله بنویس. حداقل دو عضو را نام ببر و یکی را توصیف کن.',
    questions: [
      { prompt: 'کدام واژه به معنی «خواهر» است؟', options: ['brother', 'sister', 'mother', 'father'], answer: 1, explain: 'sister یعنی خواهر.' },
      { prompt: 'My parents ___ very kind.', options: ['is', 'are', 'am', 'be'], answer: 1, explain: 'parents جمع است پس از are استفاده می‌کنیم.' },
      { prompt: 'How do you say «من یک برادر دارم»?', options: ['I has one brother.', 'I have one brother.', 'I am one brother.', 'I one brother.'], answer: 1, explain: 'ساختار درست I have + noun است.' }
    ]
  },
  {
    id: 'a1-02-01',
    title: 'اعداد، قیمت و خرید ساده',
    objective: 'بتوانی اعداد را تا ۱۰۰ بگویی، قیمت بپرسی و یک خرید ساده انجام دهی.',
    explain: [
      'اعداد ۱۱–۱۹ پسوند -teen دارند، ۲۰–۹۰ پسوند -ty.',
      'برای پرسیدن قیمت: How much is it? / How much are they?',
      'پاسخ: It is 15 dollars. / They are 20 dollars.'
    ],
    pattern: 'How much is the [item]? — It is [number] [currency].',
    examples: [
      { en: 'How much is this shirt?', fa: 'این پیراهن چند است؟' },
      { en: 'It is 25 dollars.', fa: '۲۵ دلار است.' },
      { en: 'I would like two coffees, please.', fa: 'لطفاً دو قهوه می‌خواهم.' }
    ],
    vocabulary: [
      ['how much', 'هاو ماچ', 'چقدر / چند'],
      ['price', 'پرایس', 'قیمت'],
      ['dollar', 'دالِر', 'دلار'],
      ['cheap', 'چیپ', 'ارزان'],
      ['expensive', 'اِکسپِنسیو', 'گران'],
      ['buy', 'بای', 'خریدن']
    ],
    dialogue: [
      ['A: How much is this book?', 'این کتاب چند است؟'],
      ['B: It is 12 dollars.', '۱۲ دلار است.'],
      ['A: Okay, I will buy it.', 'باشه، آن را می‌خرم.']
    ],
    reading: 'Sara is in a shop. She wants to buy a notebook. The notebook is 8 dollars. She also buys a pen. The pen is 2 dollars. She pays 10 dollars.',
    readingTranslation: 'سارا در یک فروشگاه است. او می‌خواهد یک دفتر بخرد. دفتر ۸ دلار است. او همچنین یک خودکار می‌خرد. خودکار ۲ دلار است. او ۱۰ دلار می‌پردازد.',
    writingTask: 'یک گفتگوی کوتاه خرید بنویس (۴ خط): بپرس قیمت، پاسخ بده، و بگو که می‌خری.',
    questions: [
      { prompt: 'کدام جمله برای پرسیدن قیمت درست است؟', options: ['How many is it?', 'How much is it?', 'What is it price?', 'How is the price?'], answer: 1, explain: 'How much is it? عبارت استاندارد برای پرسیدن قیمت است.' },
      { prompt: 'They ___ 30 dollars.', options: ['is', 'are', 'am', 'be'], answer: 1, explain: 'برای they از are استفاده می‌کنیم.' },
      { prompt: 'عدد ۴۵ را چگونه می‌نویسیم؟', options: ['fourty-five', 'forty-five', 'fortee-five', 'fourty five'], answer: 1, explain: 'املای درست forty-five است.' }
    ]
  }
]
