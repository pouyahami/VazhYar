export type AuthoredSampleLesson = {
  id:string; level:string; title:string; objective:string; explanation:string[];
  pattern:string; commonError:string; examples:{en:string;fa:string}[];
  situation:string; dialogue:{speaker:string;en:string;fa:string}[];
  reading:{title:string;text:string}; listening:{title:string;script:string;instruction:string};
  questions:{skill:string;prompt:string;options:string[];answer:number;feedback:string}[];
  production:{title:string;prompt:string;scaffold:string;model:string};
  speaking:{prompt:string;model:string}; mastery:string[]; review:string[];
  alphabet?:{upper:string;lower:string;name:string;word:string;meaning:string;sound:string}[];
}
const alphabet = [
["A","a","اِی","apple","سیب"],["B","b","بی","book","کتاب"],["C","c","سی","cat","گربه"],["D","d","دی","dog","سگ"],["E","e","ای","egg","تخم‌مرغ"],["F","f","اِف","fish","ماهی"],["G","g","جی","go","رفتن"],["H","h","اِیچ","hat","کلاه"],["I","i","آی","igloo","خانه برفی"],["J","j","جِی","jam","مربا"],["K","k","کِی","kite","بادبادک"],["L","l","اِل","leg","پا"],["M","m","اِم","milk","شیر"],["N","n","اِن","nose","بینی"],["O","o","اُو","orange","پرتقال"],["P","p","پی","pen","خودکار"],["Q","q","کیو","queen","ملکه"],["R","r","آر","red","قرمز"],["S","s","اِس","sun","خورشید"],["T","t","تی","ten","ده"],["U","u","یو","umbrella","چتر"],["V","v","وی","van","ون"],["W","w","دابِل‌یو","water","آب"],["X","x","اِکس","box","جعبه"],["Y","y","وای","yes","بله"],["Z","z","زِد","zoo","باغ‌وحش"]
]
const alphabetSounds=["/æ/ در cat","/b/","/k/ در cat؛ /s/ در city","/d/","/e/ در bed","/f/","/g/ در go؛ /dʒ/ در giant","/h/","/ɪ/ در sit","/dʒ/","/k/","/l/","/m/","/n/","/ɒ/ در hot؛ /oʊ/ در home","/p/","/kw/ همراه u","/r/ انگلیسی","/s/؛ گاهی /z/","/t/","/ʌ/ در cup؛ /uː/ در blue","/v/","/w/","/ks/","/j/ در yes؛ گاهی واکه","/z/"];
export const authoredSampleLessons:Record<string,AuthoredSampleLesson> = {
"a0-01-01":{id:"a0-01-01",level:"A0",title:"۲۶ حرف انگلیسی",objective:"در پایان این درس می‌توانی چند حرف انگلیسی را تشخیص بدهی، شکل بزرگ و کوچکشان را جفت کنی و تفاوت نام حرف و صدای آن را بفهمی.",explanation:["الفبای انگلیسی ۲۶ حرف دارد. این حروف از چپ به راست نوشته می‌شوند؛ درست مثل وقتی که این جمله را می‌خوانی، از سمت چپ شروع می‌کنی و به سمت راست می‌روی.","هر حرف دو شکل دارد: یک شکل بزرگ و یک شکل کوچک. مثلاً A و a دو حرف جدا نیستند؛ هر دو یک حرف‌اند، فقط ظاهرشان فرق می‌کند.","یک نکته مهم: نام حرف با صدایی که در کلمه می‌دهد همیشه یکی نیست. فعلاً فقط این تفاوت را با مثال A و apple ببین؛ لازم نیست همه صداها را حفظ کنی."],pattern:"A = a  |  B = b  |  English: left → right",commonError:"A و a را دو حرف جدا حساب نکن. این دو فقط شکل بزرگ و کوچک یک حرف هستند.",examples:[{en:"A is the first letter.",fa:"A اولین حرف است."},{en:"Apple begins with A.",fa:"apple با A شروع می‌شود."},{en:"B and b are the same letter.",fa:"B و b یک حرف با دو شکل‌اند."}],situation:"کلاس الفبا؛ معلم حرفی را نشان می‌دهد و زبان‌آموز آن را پیدا می‌کند و نام می‌برد.",dialogue:[{speaker:"Teacher",en:"What letter is this?",fa:"این چه حرفی است؟"},{speaker:"Learner",en:"It is A.",fa:"این حرف A است."}],reading:{title:"اولین نگاه به الفبا",text:"The English alphabet has 26 letters. A is the first letter and Z is the last letter. Every letter has a name. Many letters have more than one sound. We write English from left to right."},listening:{title:"شنیدن نام حروف",script:"A, B, C, D, E. F, G, H, I, J. K, L, M, N, O. P, Q, R, S, T. U, V, W, X, Y, Z.",instruction:"هر بار یک گروه پنج‌حرفی را پخش کن و بعد از گوینده تکرار کن."},questions:[{skill:"reading",prompt:"How many letters are in the English alphabet?",options:["Twenty-six","Twenty-five","Thirty"],answer:0,feedback:"الفبای انگلیسی ۲۶ حرف دارد؛ از A تا Z."},{skill:"language",prompt:"کدام گزینه شکل بزرگ و کوچک یک حرف است؟",options:["G و g","G و q","G و C"],answer:0,feedback:"G و g دو شکل از یک حرف هستند؛ نام حرف عوض نمی‌شود."},{skill:"reading",prompt:"Which letter comes first in the English alphabet?",options:["Z","A","M"],answer:1,feedback:"A نخستین حرف الفبای انگلیسی است."},{skill:"reading",prompt:"In the word apple, which letter do you see at the beginning?",options:["A","P","E"],answer:0,feedback:"واژه apple با حرف A شروع می‌شود؛ نام حرف و صدای آن را با هم یکی ندان."},{skill:"language",prompt:"کدام عبارت جهت درست نوشتن انگلیسی را نشان می‌دهد؟",options:["Right to left","Top to bottom","Left to right"],answer:2,feedback:"انگلیسی از چپ به راست نوشته و خوانده می‌شود."}],production:{title:"تمرین تشخیص و نوشتن",prompt:"نام خودت را بنویس. سه حرف اول نامت را با صدای بلند نام ببر و شکل بزرگ و کوچکشان را بنویس.",scaffold:"Name: ____\nFirst: __ / __\nSecond: __ / __\nThird: __ / __",model:"Sara → S s · A a · R r · A a"},speaking:{prompt:"الفبا را در سه گروه A تا I، J تا R و S تا Z بخوان.",model:"A, B, C, D, E, F, G, H, I."},mastery:["می‌توانم ترتیب ۲۶ حرف را دنبال کنم.","می‌توانم شکل بزرگ و کوچک را جفت کنم.","می‌دانم نام حرف همیشه با صدای آن یکسان نیست."],review:["a0-01-02","a0-02-01"],alphabet:alphabet.map((x,i)=>({upper:x[0],lower:x[1],name:x[2],word:x[3],meaning:x[4],sound:alphabetSounds[i]}))},
"a0-01-02":{id:"a0-01-02",level:"A0",title:"حروف بزرگ و کوچک",objective:"شکل بزرگ و کوچک حروف را جفت کنی و کاربرد حرف بزرگ را در جمله و نام خاص بشناسی.",explanation:["هر حرف انگلیسی دو شکل دارد: uppercase یا capital letter و lowercase یا small letter. A و a یک حرف‌اند.","حرف اول جمله بزرگ نوشته می‌شود. نام افراد، کشورها، شهرها و روزهای هفته نیز با حرف بزرگ آغاز می‌شوند.","در بیشتر واژه‌های معمولی از حروف کوچک استفاده می‌کنیم. همه حروف یک کلمه را بزرگ ننویس."],pattern:"A → a | Sara lives in Iran.",commonError:"نام شخص و مکان را با حرف کوچک شروع نکن: Iran درست است، iran نادرست.",examples:[{en:"My name is Ali.",fa:"نام من علی است."},{en:"I live in Tehran.",fa:"من در تهران زندگی می‌کنم."},{en:"This is a book.",fa:"این یک کتاب است."}],situation:"فرم ثبت‌نام کلاس؛ نام، شهر و کشور را وارد می‌کنی.",dialogue:[{speaker:"Teacher",en:"Please write your first name.",fa:"لطفاً نامت را بنویس."},{speaker:"Learner",en:"My name is Ali.",fa:"نام من علی است."}],reading:{title:"فرم کوتاه",text:"Hello. My name is Neda. I live in Tabriz. I am from Iran. I study English. My teacher is Mr Brown."},listening:{title:"شنیدن شکل حروف",script:"Capital A, small a. Capital B, small b. Capital M, small m. Capital S, small s.",instruction:"به نام حرف گوش بده و شکل بزرگ یا کوچک آن را پیدا کن."},questions:[{skill:"reading",prompt:"کدام واژه‌ها نام خاص هستند؟",options:["Neda, Tabriz, Iran, English","live, study, teacher","my, from, is"],answer:0,feedback:"نام شخص، شهر، کشور و زبان با حرف بزرگ آغاز می‌شوند."},{skill:"language",prompt:"کدام جمله درست است؟",options:["i live in iran.","I live in Iran.","I Live in iran."],answer:1,feedback:"I و Iran باید بزرگ باشند؛ live حرف بزرگ نمی‌گیرد."}],production:{title:"اصلاح فرم",prompt:"فرم را با اطلاعات واقعی یا فرضی کامل کن.",scaffold:"My name is ____.\nI live in ____.\nI am from ____.\nI study ____.",model:"My name is Neda. I live in Tabriz. I am from Iran. I study English."},speaking:{prompt:"نام، شهر و کشور خودت را بگو و جمله‌ها را روان بخوان.",model:"My name is Ali. I live in Tabriz. I am from Iran."},mastery:["می‌توانم A و a را یک حرف تشخیص بدهم.","ابتدای جمله را با حرف بزرگ می‌نویسم.","نام افراد و مکان‌ها را با حرف بزرگ شروع می‌کنم."],review:["a0-01-01","a0-02-01"],alphabet:alphabet.map((x,i)=>({upper:x[0],lower:x[1],name:x[2],word:x[3],meaning:x[4],sound:alphabetSounds[i]}))},
"a0-02-01":{id:"a0-02-01",level:"A0",title:"حروف صدادار و بی‌صدا",objective:"پنج حرف صدادار اصلی را پیدا کنی و واکه و همخوان را در واژه کوتاه تشخیص بدهی.",explanation:["پنج حرف اصلی صدادار A, E, I, O, U هستند؛ به آن‌ها vowel می‌گوییم. بیشتر حروف دیگر consonant یا همخوان‌اند.","واکه صدایی است که مسیر هوا در دهان با بسته‌شدن کامل مسدود نمی‌شود. همخوان‌هایی مانند /m/ و /t/ با تماس اندام‌های گفتار ساخته می‌شوند.","هر واژه الزاماً فقط یک صدای واکه ندارد و حرف نوشتاری هم همیشه یک صدای ثابت نمی‌دهد. فعلاً واکه را در واژه ساده پیدا کن."],pattern:"Vowels: A, E, I, O, U | Consonants: B, C, D …",commonError:"vowel را با صدای بلند یا پرقدرت اشتباه نگیر؛ این اصطلاح یک دسته آوایی است.",examples:[{en:"cat → a is the vowel",fa:"در cat حرف a واکه است."},{en:"pen → e is the vowel",fa:"در pen حرف e واکه است."},{en:"fish → i is the vowel",fa:"در fish حرف i واکه است."}],situation:"کلاس کارت واژه؛ معلم چند کلمه نشان می‌دهد و تو باید واکه را پیدا کنی.",dialogue:[{speaker:"Teacher",en:"What is the vowel in cat?",fa:"حرف صدادار در cat کدام است؟"},{speaker:"Learner",en:"The letter A.",fa:"حرف A."}],reading:{title:"پنج واکه",text:"A, E, I, O and U are the five main vowel letters. Look at these words: cat, pen, fish, dog and sun. The other letters are consonants."},listening:{title:"شنیدن واکه‌ها",script:"A in cat. E in pen. I in fish. O in dog. U in sun. Listen and repeat: cat, pen, fish, dog, sun.",instruction:"واژه را تکرار کن و حرف صدادار را انتخاب کن."},questions:[{skill:"reading",prompt:"کدام گروه فقط واکه‌های اصلی را دارد؟",options:["A, E, I, O, U","A, B, C, D, E","E, F, G, H, I"],answer:0,feedback:"پنج واکه اصلی A، E، I، O و U هستند."},{skill:"language",prompt:"در fish کدام حرف واکه است؟",options:["f","i","sh"],answer:1,feedback:"حرف i واکه است."}],production:{title:"کشف واکه‌ها",prompt:"در cat, pen, fish, dog, sun حرف واکه را بنویس و دو واژه دیگر اضافه کن.",scaffold:"cat → __\npen → __\nfish → __\ndog → __\nsun → __",model:"cat → a; pen → e; fish → i; dog → o; sun → u."},speaking:{prompt:"پنج واژه را تکرار کن و نام واکه هرکدام را بگو.",model:"Cat — A. Pen — E. Fish — I. Dog — O. Sun — U."},mastery:["می‌توانم پنج واکه اصلی را نام ببرم.","می‌توانم واکه را در واژه کوتاه پیدا کنم.","می‌دانم Y گاهی نقش واکه دارد."],review:["a0-01-01","a0-01-02"]},
"a1-18-01":{id:"a1-18-01",level:"A1",title:"سفارش غذا و نوشیدنی",objective:"در کافه غذا و نوشیدنی را مؤدبانه سفارش بدهی و سفارش را تأیید کنی.",explanation:["برای درخواست مؤدبانه از I’d like استفاده می‌کنیم؛ از I want نرم‌تر است. پس از آن اسم یا to + فعل می‌آید.","پرسش‌های رایج Are you ready to order? و Would you like something to drink? هستند. پاسخ Yes, please و No, thank you طبیعی است.","برای اقلام شمارش‌پذیر از a/an یا عدد استفاده کن؛ برای آب می‌گوییم a bottle of water."],pattern:"I’d like + noun | Could I have + noun, please?",commonError:"I want در هر موقعیتی مناسب نیست؛ برای سفارش I’d like و Could I have مؤدبانه‌ترند.",examples:[{en:"I’d like a chicken sandwich, please.",fa:"یک ساندویچ مرغ می‌خواهم، لطفاً."},{en:"Could I have a glass of water?",fa:"می‌توانم یک لیوان آب داشته باشم؟"},{en:"Would you like fries with that?",fa:"کنارش سیب‌زمینی می‌خواهید؟"}],situation:"در کافه سفارش می‌دهی و پیشخدمت نوشیدنی و غذای اصلی را می‌پرسد.",dialogue:[{speaker:"Server",en:"Are you ready to order?",fa:"آماده‌اید سفارش بدهید؟"},{speaker:"Customer",en:"I’d like a chicken sandwich, please.",fa:"یک ساندویچ مرغ می‌خواهم."},{speaker:"Server",en:"Would you like something to drink?",fa:"نوشیدنی میل دارید؟"},{speaker:"Customer",en:"Could I have an orange juice?",fa:"می‌توانم آب‌پرتقال داشته باشم؟"}],reading:{title:"سفارش ندا",text:"Neda is at a small café. She orders a cheese sandwich and a cup of tea. She asks for the tea without sugar. The server repeats the order and tells her the total."},listening:{title:"گفت‌وگو در کافه",script:"Server: What would you like? Customer: I’d like a cheese sandwich and a cup of tea, please. Server: Would you like sugar? Customer: No, thank you.",instruction:"بار اول موضوع را بفهم؛ بار دوم سفارش غذا و نوشیدنی را یادداشت کن."},questions:[{skill:"reading",prompt:"What does Neda order?",options:["A cheese sandwich and tea","A salad and coffee","A burger and water"],answer:0,feedback:"Neda یک ساندویچ پنیر و چای سفارش می‌دهد."},{skill:"listening",prompt:"Does the customer want sugar?",options:["Yes","No, thank you","Milk"],answer:1,feedback:"مشتری می‌گوید No, thank you."}],production:{title:"کارت سفارش",prompt:"یک سفارش دو یا سه‌قلمی بنویس: غذای اصلی، نوشیدنی و یک تغییر کوچک.",scaffold:"I’d like ____.\nCould I also have ____?\nNo ____, please.",model:"I’d like a vegetable sandwich, please. Could I have water? No ice, please."},speaking:{prompt:"نقش مشتری را بازی کن و سفارش خودت را بدون خواندن متن اجرا کن.",model:"I’d like a chicken sandwich, please. Could I have some water?"},mastery:["می‌توانم با I’d like سفارش بدهم.","می‌توانم نوشیدنی یا تغییر سفارش را مشخص کنم.","می‌توانم با please و thank you مکالمه را تمام کنم."],review:["a1-11-01","a1-19-01"]},
"a1-19-01":{id:"a1-19-01",level:"A1",title:"فرودگاه و خرید بلیت",objective:"مقصد و زمان پرواز را بپرسی و اطلاعات ساده بلیت و گیت را بفهمی.",explanation:["در فرودگاه می‌پرسی Where is the check-in desk? یا What time is the flight?","برای مقصد می‌گوییم a ticket to London؛ برای زمان پرواز از at استفاده می‌کنیم: at 6:30.","اگر عددی را متوجه نشدی حدس نزن: Could you repeat that, please? و برای تأیید بپرس Is that gate fifteen?"],pattern:"A ticket to + destination | What time does the flight leave?",commonError:"برای مقصد در این الگوی ساده از to استفاده کن؛ ساعت پرواز با at می‌آید.",examples:[{en:"I need a ticket to Istanbul.",fa:"یک بلیت به استانبول لازم دارم."},{en:"The flight leaves at 8:15.",fa:"پرواز ساعت ۸:۱۵ حرکت می‌کند."},{en:"Where is gate twelve?",fa:"گیت شماره دوازده کجاست؟"}],situation:"در باجه اطلاعات فرودگاه مقصد، ساعت و گیت پرواز را تأیید می‌کنی.",dialogue:[{speaker:"Passenger",en:"Is this the check-in desk for Flight 208?",fa:"این پیشخوان پرواز ۲۰۸ است؟"},{speaker:"Staff",en:"May I see your passport, please?",fa:"ممکن است گذرنامه‌تان را ببینم؟"},{speaker:"Passenger",en:"What time does the flight leave?",fa:"پرواز چه ساعتی حرکت می‌کند؟"},{speaker:"Staff",en:"At 8:15. Your gate is number twelve.",fa:"ساعت ۸:۱۵؛ گیت دوازده."}],reading:{title:"اطلاعات پرواز",text:"Flight 208 to Istanbul departs at 8:15 p.m. Check-in opens at 5:15 p.m. The boarding gate is number 12. Please arrive at the gate thirty minutes before departure."},listening:{title:"اعلام پرواز",script:"Attention please. Flight two zero eight to Istanbul will depart at eight fifteen p.m. Please go to gate twelve. Boarding begins at seven forty-five.",instruction:"به مقصد، ساعت حرکت و شماره گیت گوش بده."},questions:[{skill:"reading",prompt:"What is the gate number?",options:["8","12","20"],answer:1,feedback:"گیت شماره ۱۲ است."},{skill:"listening",prompt:"When does boarding begin?",options:["7:45 p.m.","8:15 p.m.","5:15 p.m."],answer:0,feedback:"boarding at seven forty-five آغاز می‌شود."}],production:{title:"برنامه پرواز",prompt:"یک کارت پرواز فرضی بساز و سه جمله درباره مقصد، ساعت و گیت بنویس.",scaffold:"Destination: ____\nDeparture: ____\nGate: ____",model:"My flight to Dubai leaves at 9:20 a.m. The gate is number 6."},speaking:{prompt:"از مسئول فرودگاه درباره مقصد، ساعت و گیت سؤال کن.",model:"What time does the flight leave? Which gate is it?"},mastery:["می‌توانم مقصد را با to بیان کنم.","می‌توانم ساعت و گیت را از اعلان پیدا کنم.","می‌توانم درخواست تکرار کنم."],review:["a1-16-01","a1-20-01"]},
"a1-20-01":{id:"a1-20-01",level:"A1",title:"گفت‌وگوی موقعیت‌محور",objective:"مکالمه را آغاز کنی، سؤال متقابل بپرسی و درباره کار و برنامه روزانه صحبت کنی.",explanation:["مکالمه طبیعی فقط پاسخ‌دادن نیست. پس از پاسخ کوتاه سؤال متقابل بپرس: What about you?","برای عادت از حال ساده استفاده کن: I start work at nine. برای فعالیت همین لحظه از حال استمراری استفاده کن: I’m waiting for a friend.","اگر سؤال را نفهمیدی، بگو Sorry, could you say that again? و سپس پاسخ بده."],pattern:"Answer + extra detail + follow-up question",commonError:"پاسخ تک‌کلمه‌ای Yes یا No مکالمه را می‌بندد؛ یک جزئیات و سؤال متقابل اضافه کن.",examples:[{en:"I work in a shop. What do you do?",fa:"در فروشگاه کار می‌کنم. تو چه‌کار می‌کنی؟"},{en:"I usually walk to work, but today I’m taking a taxi.",fa:"معمولاً پیاده می‌روم اما امروز تاکسی می‌گیرم."},{en:"I’m from Iran. How about you?",fa:"من اهل ایران هستم؛ تو چطور؟"}],situation:"در کلاس زبان با زبان‌آموز جدید آشنا می‌شوی و باید مکالمه را ادامه بدهی.",dialogue:[{speaker:"Mina",en:"Is this your first English class?",fa:"این اولین کلاس انگلیسی توست؟"},{speaker:"Omid",en:"Yes, it is. I work in a bank.",fa:"بله؛ در بانک کار می‌کنم."},{speaker:"Mina",en:"Where do you live?",fa:"کجا زندگی می‌کنی؟"},{speaker:"Omid",en:"I live near the city centre. What about you?",fa:"نزدیک مرکز شهر زندگی می‌کنم؛ تو چطور؟"}],reading:{title:"آشنایی در کلاس",text:"Omid is new to the English class. He works in a bank and lives near the city centre. Mina asks about his daily routine. Omid usually starts work at eight, but today he is going to class early."},listening:{title:"معرفی کوتاه",script:"Hello, my name is Reza. I live in a small town. I work in a bookshop from Monday to Friday. I usually finish at five. After work, I play football with my friends.",instruction:"محل زندگی، شغل، ساعت پایان کار و فعالیت بعد از کار را یادداشت کن."},questions:[{skill:"reading",prompt:"Where does Omid work?",options:["In a bank","In a bookshop","At a school"],answer:0,feedback:"Omid در بانک کار می‌کند."},{skill:"listening",prompt:"What does Reza do after work?",options:["Studies English","Plays football","Cooks dinner"],answer:1,feedback:"او بعد از کار فوتبال بازی می‌کند."}],production:{title:"معرفی پنج‌جمله‌ای",prompt:"خودت را معرفی کن: نام، محل زندگی، کار یا تحصیل، برنامه معمول و علاقه.",scaffold:"My name is ____.\nI live in ____.\nI work/study ____.\nI usually ____.\nI like ____.",model:"My name is Omid. I live in Tabriz. I work in a bank. I usually finish at five. I like football."},speaking:{prompt:"بدون خواندن متن خودت را معرفی کن و دو سؤال از مخاطب بپرس.",model:"Hi, I’m Omid. I live in Tabriz. What do you do? Where do you live?"},mastery:["می‌توانم خودم را با چند جمله معرفی کنم.","می‌توانم سؤال متقابل بپرسم.","می‌توانم عادت را از فعالیت امروز جدا کنم."],review:["a1-02-01","a1-19-01"]},
"a2-17-01":{id:"a2-17-01",level:"A2",title:"بیان علائم و درد",objective:"علائم را توضیح بدهی، زمان شروع را بگویی و به پرسش‌های اولیه درمانگاه پاسخ بدهی.",explanation:["برای درد از have استفاده می‌کنیم: I have a headache. برای وضعیت جسمی می‌گوییم I feel dizzy.","اگر علامت شروع شده و ادامه دارد، حال کامل مناسب است: I’ve had a cough for three days. زمان شروع مشخص: It started on Monday.","شدت و مدت را دقیق بگو. این درس تمرین زبان است و جایگزین ارزیابی پزشکی نیست."],pattern:"I have + symptom | I feel + adjective | I’ve had + symptom + for/since",commonError:"نگوییم I am headache؛ شکل درست I have a headache است.",examples:[{en:"I have a sore throat and a cough.",fa:"گلودرد و سرفه دارم."},{en:"I’ve had a fever since yesterday.",fa:"از دیروز تب داشته‌ام."},{en:"I feel dizzy when I stand up.",fa:"وقتی می‌ایستم سرگیجه دارم."}],situation:"در پذیرش درمانگاه، پرستار درباره مشکل و مدت آن سؤال می‌کند.",dialogue:[{speaker:"Nurse",en:"What seems to be the problem?",fa:"مشکلتان چیست؟"},{speaker:"Patient",en:"I have a sore throat and a cough.",fa:"گلودرد و سرفه دارم."},{speaker:"Nurse",en:"How long have you had them?",fa:"چه مدت است؟"},{speaker:"Patient",en:"I’ve had them for three days.",fa:"سه روز است."}],reading:{title:"یادداشت پذیرش",text:"Daniel visits a clinic because he has a sore throat and a dry cough. The symptoms started three days ago. He has not had a fever, but he feels tired."},listening:{title:"گفت‌وگوی بیمار",script:"Nurse: How can I help you? Patient: I have a headache and feel tired. Nurse: When did it start? Patient: Yesterday morning. Nurse: Have you had a fever? Patient: No, I haven’t.",instruction:"نوع علامت و زمان شروع را یادداشت کن."},questions:[{skill:"reading",prompt:"How long has Daniel had symptoms?",options:["One day","Three days","One week"],answer:1,feedback:"علائم سه روز پیش شروع شده‌اند."},{skill:"language",prompt:"کدام جمله درست است؟",options:["I am a headache.","I have a headache.","I feel a headache."],answer:1,feedback:"برای سردرد از have a headache استفاده می‌کنیم."}],production:{title:"فرم شرح علائم",prompt:"شرح ۴ تا ۶ جمله‌ای بنویس: علامت، شدت، زمان شروع و علائم دیگر.",scaffold:"I have ____.\nI feel ____.\nIt started ____.\nI’ve had it for/since ____.",model:"I have a sore throat and a dry cough. It started on Monday. I’ve had it for three days. I don’t have a fever, but I feel tired."},speaking:{prompt:"نقش بیمار را بازی کن و مشکل، زمان شروع و مدت را توضیح بده.",model:"I have a sore throat. It started yesterday. I’ve had it for one day."},mastery:["می‌توانم علامت را با have یا feel بیان کنم.","می‌توانم مدت یا زمان شروع را توضیح بدهم.","می‌توانم به پرسش‌های اولیه پاسخ بدهم."],review:["a2-02-01","a2-03-01"]},
"a2-18-01":{id:"a2-18-01",level:"A2",title:"شرح کار و تحصیل",objective:"مسئولیت‌های شغلی یا درسی، برنامه و هدف نزدیک را در گفت‌وگویی توضیح بدهی.",explanation:["برای شغل از حال ساده استفاده کن: I work as a designer. برای مسئولیت‌ها manage، prepare و organise مفیدند.","برای فعالیت موقت این روزها از حال استمراری استفاده کن: I’m working on a new project this month.","اطلاعات را به ترتیب نقش، مسئولیت، برنامه و هدف بیان کن؛ از because برای دلیل استفاده کن."],pattern:"I work as/in … | I’m currently working on … | I’d like to …",commonError:"برای شغل مفرد معمولاً a/an لازم است: I’m an engineer، نه I’m engineer.",examples:[{en:"I work as an accountant.",fa:"به‌عنوان حسابدار کار می‌کنم."},{en:"I’m preparing for an exam.",fa:"برای امتحانی آماده می‌شوم."},{en:"I’d like to improve my presentation skills.",fa:"می‌خواهم مهارت ارائه را بهتر کنم."}],situation:"در جلسه آشنایی کاری، همکار جدید درباره شغل و مسئولیت‌هایت می‌پرسد.",dialogue:[{speaker:"Colleague",en:"What do you do?",fa:"چه‌کار می‌کنی؟"},{speaker:"Sara",en:"I work as a project assistant.",fa:"دستیار پروژه هستم."},{speaker:"Colleague",en:"What are you working on now?",fa:"الان روی چه چیزی کار می‌کنی؟"},{speaker:"Sara",en:"I’m preparing a report.",fa:"دارم گزارشی آماده می‌کنم."}],reading:{title:"معرفی حرفه‌ای",text:"Arman works as a civil engineer. He usually checks project plans and visits building sites. This month, he is helping his team prepare a safety report. He is also taking an online course to improve his project-management skills."},listening:{title:"شرح یک هفته کاری",script:"I work as a graphic designer. I usually meet clients on Mondays. At the moment, I’m working on a website project. I’m studying English because I want an international job.",instruction:"به شغل، مسئولیت معمول، فعالیت فعلی و دلیل یادگیری زبان گوش بده."},questions:[{skill:"reading",prompt:"Why is Arman taking an online course?",options:["Improve project-management skills","Change company","Learn design"],answer:0,feedback:"او می‌خواهد مهارت مدیریت پروژه را تقویت کند."},{skill:"language",prompt:"کدام جمله درست است؟",options:["I am engineer.","I work as an engineer.","I work like engineer."],answer:1,feedback:"ساختار طبیعی work as an engineer است."}],production:{title:"پروفایل کاری",prompt:"پاراگراف ۵ تا ۶ جمله‌ای بنویس: نقش، دو مسئولیت، فعالیت فعلی و هدف.",scaffold:"I work as ____.\nI usually ____ and ____.\nAt the moment, I’m ____.\nI’m learning ____ because ____.",model:"I work as a civil engineer. I check plans and visit sites. At the moment, I’m preparing a report. I’m learning English because I want to work with international teams."},speaking:{prompt:"در معرفی ۶۰ ثانیه‌ای درباره شغل یا تحصیل خود صحبت کن.",model:"I work as a project assistant. I usually organise documents. This month, I’m helping with a new project."},mastery:["می‌توانم نقش و مسئولیت‌ها را معرفی کنم.","می‌توانم عادت را از فعالیت موقت جدا کنم.","می‌توانم دلیل و هدفم را توضیح بدهم."],review:["a2-01-01","a2-06-01"]},
"a2-19-02":{id:"a2-19-02",level:"A2",title:"نوشتن و گفتن تجربه شخصی",objective:"تجربه‌ای را با ترتیب زمانی تعریف کنی و گذشته ساده و استمراری را ترکیب کنی.",explanation:["داستان کوتاه سه بخش دارد: زمینه، اتفاق اصلی و پایان. گذشته استمراری زمینه را می‌سازد و گذشته ساده اتفاق اصلی را جلو می‌برد.","از when برای رویدادی که فعالیت دیگری را قطع می‌کند و از while برای دو فعالیت هم‌زمان استفاده کن. first، then و finally ترتیب را روشن می‌کنند.","فقط رویدادها را فهرست نکن؛ احساس و نتیجه را هم اضافه کن: I was nervous, but everything went well."],pattern:"Background: was/were + -ing | Main event: past simple | first / then / finally",commonError:"فعالیت در جریان با گذشته استمراری و اتفاق اصلی معمولاً با گذشته ساده می‌آید.",examples:[{en:"I was waiting when it started to rain.",fa:"منتظر بودم که باران شروع شد."},{en:"While we were driving, we saw a lake.",fa:"هنگام رانندگی دریاچه‌ای دیدیم."},{en:"Finally, we arrived home safely.",fa:"در نهایت سالم به خانه رسیدیم."}],situation:"دوستت می‌خواهد اتفاق جالبی را که در سفر برایت افتاده تعریف کنی.",dialogue:[{speaker:"Friend",en:"Did anything interesting happen?",fa:"اتفاق جالبی افتاد؟"},{speaker:"You",en:"We were driving when our car stopped.",fa:"در حال رانندگی بودیم که ماشین متوقف شد."},{speaker:"Friend",en:"What did you do?",fa:"چه‌کار کردید؟"},{speaker:"You",en:"We called for help.",fa:"درخواست کمک کردیم."}],reading:{title:"اتفاق غیرمنتظره",text:"Last summer, my friends and I were travelling to the coast. We were listening to music when we heard a strange noise. The car suddenly stopped. We were worried because it was getting dark. Then a local driver helped us. Finally, we reached our hotel safely."},listening:{title:"خاطره سفر",script:"Last year, I was walking in an old town when I lost my phone. I looked everywhere. Then a shop owner called my number. A tourist had found the phone and left it in the shop. I was very relieved.",instruction:"زمینه، اتفاق ناگهانی و احساس گوینده را تشخیص بده."},questions:[{skill:"reading",prompt:"What happened while they were listening to music?",options:["The car stopped","They reached the hotel","It snowed"],answer:0,feedback:"هنگام گوش‌دادن به موسیقی ماشین متوقف شد."},{skill:"language",prompt:"کدام جمله درست است؟",options:["I was walk when it rained.","I was walking when it started to rain.","I walked when it was start raining."],answer:1,feedback:"was walking زمینه و started رویداد اصلی را نشان می‌دهد."}],production:{title:"داستان شش‌جمله‌ای",prompt:"تجربه‌ای را بنویس: زمان و مکان، فعالیت در جریان، اتفاق اصلی، واکنش، نتیجه و احساس.",scaffold:"Last ____, I was ____.\nWhile I was ____, ____ happened.\nThen I ____.\nFinally, ____.\nI felt ____ because ____.",model:"Last Friday, I was walking home. It started to rain. I ran into a shop and called my brother. Finally, he picked me up. I felt relieved."},speaking:{prompt:"داستان را در ۶۰ تا ۹۰ ثانیه تعریف کن و از پیونددهنده زمانی استفاده کن.",model:"I was walking home when it started to rain. Then I ran into a shop. Finally, my brother picked me up."},mastery:["می‌توانم زمینه و رویداد اصلی را جدا کنم.","می‌توانم داستان را با پیونددهنده مرتب کنم.","می‌توانم نتیجه و احساس را توضیح بدهم."],review:["a2-04-02","a2-05-02"]},
"b1-16-02":{id:"b1-16-02",level:"B1",title:"موافقت، مخالفت و پشتیبانی از ادعا",objective:"موضع بگیری، با دلیل و مثال حمایت کنی و محترمانه مخالفت کنی.",explanation:["در B1 فقط I agree کافی نیست؛ باید دلیل و نمونه بیاوری. پاسخ روشن شامل موضع، دلیل و مثال است.","برای مخالفت بگو I see your point, but… یا I’m not sure I agree. این‌ها از You are wrong نرم‌ترند.","ابتدا دیدگاه طرف مقابل را بازتاب بده و سپس نظر خودت را اضافه کن تا بحث به جدل تبدیل نشود."],pattern:"Position → Reason → Example | I see your point, but …",commonError:"You are wrong ممکن است تهاجمی باشد؛ به ادعا پاسخ بده، نه به شخص.",examples:[{en:"I agree because it reduces traffic.",fa:"موافقم چون ترافیک را کم می‌کند."},{en:"I see your point, but the cost may be high.",fa:"منظورت را می‌فهمم، اما هزینه ممکن است بالا باشد."},{en:"For example, our town needs reliable buses.",fa:"شهر ما به اتوبوس قابل‌اعتماد نیاز دارد."}],situation:"در جلسه گروهی بحث می‌کنید: آیا شرکت‌ها باید دورکاری را فراهم کنند؟",dialogue:[{speaker:"Maya",en:"Working from home saves time.",fa:"دورکاری در زمان صرفه‌جویی می‌کند."},{speaker:"Reza",en:"I agree because people avoid commuting.",fa:"موافقم چون رفت‌وآمد کم می‌شود."},{speaker:"Maya",en:"It can make people feel isolated.",fa:"ممکن است باعث انزوا شود."},{speaker:"Reza",en:"That’s true. However, team meetings can help.",fa:"درست است؛ جلسات تیمی کمک می‌کند."}],reading:{title:"دو دیدگاه درباره دورکاری",text:"Some employees prefer working from home because it saves commuting time. Others believe office work makes teamwork easier. A balanced policy may offer remote days while keeping regular in-person meetings. The best solution depends on the work and the team."},listening:{title:"بحث تیمی",script:"Remote work gives employees flexibility. They can organise their day and avoid long journeys. I understand that, but new employees may need face-to-face support. Perhaps a hybrid schedule would work better.",instruction:"موضع، دلیل و راه‌حل پیشنهادی را یادداشت کن."},questions:[{skill:"reading",prompt:"What is the balanced policy?",options:["Only remote work","Remote days plus in-person meetings","Close offices"],answer:1,feedback:"متن روزهای دورکاری همراه جلسات حضوری را پیشنهاد می‌کند."},{skill:"language",prompt:"کدام عبارت مخالفت محترمانه است؟",options:["You are wrong.","I see your point, but…","That makes no sense."],answer:1,feedback:"این عبارت دیدگاه مقابل را به رسمیت می‌شناسد."}],production:{title:"پاسخ استدلالی",prompt:"در ۱۰۰ تا ۱۲۰ کلمه درباره دورکاری موضع بگیر؛ دلیل، مثال و نکته مخالف را مطرح کن.",scaffold:"I believe ____.\nOne reason is ____.\nFor example ____.\nSome people argue ____.\nHowever ____.\nOverall ____.",model:"I believe a hybrid schedule is useful. Employees save commuting time. Some argue remote workers communicate less. However, regular meetings can help. Overall, flexibility benefits both sides."},speaking:{prompt:"دو دقیقه از موضع خود دفاع کن و یک بار نظر مخالف را بازتاب بده.",model:"I see your point about teamwork. However, I think a hybrid schedule offers a good balance because…"},mastery:["می‌توانم موضع خود را روشن بیان کنم.","می‌توانم دلیل و مثال بیاورم.","می‌توانم محترمانه مخالفت کنم."],review:["b1-14-01","b1-15-01"]},
"b1-17-02":{id:"b1-17-02",level:"B1",title:"مدیریت گفت‌وگو و نوبت‌گیری",objective:"وارد بحث شوی، نوبت صحبت را بگیری، نظر بخواهی و گفت‌وگو را جمع‌بندی کنی.",explanation:["برای ورود به بحث بگو Can I add something? و برای دعوت از دیگری What do you think?","برای روشن‌سازی از Just to clarify… و برای ادامه نکته از Just to finish my point… استفاده کن.","برای جمع‌بندی بگو So, we seem to agree that… . اگر توافق کامل نیست، موارد مشترک و حل‌نشده را جدا کن."],pattern:"Can I add something? | What do you think? | Just to clarify… | So, we agree that…",commonError:"قطع‌کردن با Wait یا No ممکن است بی‌ادبانه باشد؛ ابتدا اجازه ورود بگیر.",examples:[{en:"Can I add one point before we move on?",fa:"می‌توانم یک نکته اضافه کنم؟"},{en:"What do you think about this option?",fa:"درباره این گزینه چه فکر می‌کنی؟"},{en:"Just to clarify, do we have the room?",fa:"برای روشن‌شدن، اتاق را داریم؟"}],situation:"تیمتان باید برای یک رویداد آموزشی زمان و مکان تعیین کند.",dialogue:[{speaker:"Leila",en:"I suggest Thursday.",fa:"پنجشنبه را پیشنهاد می‌کنم."},{speaker:"Amir",en:"Can I add something? Thursday may be difficult.",fa:"می‌توانم نکته‌ای اضافه کنم؟ پنجشنبه دشوار است."},{speaker:"Leila",en:"What do you think, Sara?",fa:"سارا، تو چه فکر می‌کنی؟"},{speaker:"Sara",en:"Friday morning could work. Do we have the room?",fa:"صبح جمعه مناسب است. اتاق داریم؟"}],reading:{title:"یادداشت جلسه",text:"The team discussed a training event. Leila suggested Thursday, but Amir raised a concern about student availability. Sara proposed Friday morning and asked the group to check the room. The team agreed to confirm the room and send a final message."},listening:{title:"جلسه برنامه‌ریزی",script:"We have two options for the event. Does anyone want to add something? Can I make a suggestion? Friday morning may be easier. I agree, but we need to check the room first. So, we agree to check the room before confirming the date.",instruction:"عبارت ورود به بحث، پیشنهاد و جمع‌بندی را تشخیص بده."},questions:[{skill:"reading",prompt:"What did the team agree to do?",options:["Send invitations","Check the room","Cancel"],answer:1,feedback:"ابتدا اتاق را بررسی می‌کنند."},{skill:"language",prompt:"چطور از دیگری نظر می‌خواهی؟",options:["Be quiet.","What do you think?","You must agree."],answer:1,feedback:"این عبارت محترمانه نظر فرد دیگر را می‌پرسد."}],production:{title:"صورت‌جلسه کوتاه",prompt:"گفت‌وگویی شش‌نوبتی بنویس: دو پیشنهاد، سؤال روشن‌کننده و تصمیم نهایی.",scaffold:"A: I suggest ____.\nB: Can I add something? ____.\nC: Just to clarify, ____?\nA: So, we agree to ____.",model:"A: I suggest Monday. B: Monday is busy. C: Could we meet Tuesday? A: So, we agree to meet Tuesday."},speaking:{prompt:"در نقش رئیس جلسه از دو نفر نظر بخواه و تصمیم را خلاصه کن.",model:"What do you think? Can you explain that point? So, we agree to…"},mastery:["می‌توانم وارد بحث شوم.","می‌توانم از دیگران نظر بخواهم.","می‌توانم تصمیم را خلاصه کنم."],review:["b1-14-02","b1-16-02"]},
"b1-18-01":{id:"b1-18-01",level:"B1",title:"ایمیل دوستانه و رسمی",objective:"هدف ایمیل را روشن کنی، لحن را با مخاطب هماهنگ کنی و ایمیلی کامل بنویسی.",explanation:["پیش از نوشتن، مخاطب و هدف را مشخص کن. ایمیل به دوست می‌تواند با Hi آغاز شود؛ ایمیل سازمانی به آغاز رسمی‌تر نیاز دارد.","بدنه را به دلیل تماس، جزئیات و درخواست تقسیم کن. برای درخواست مؤدبانه از Could you…? استفاده کن.","پایان را متناسب با رابطه انتخاب کن: Best wishes دوستانه و Kind regards حرفه‌ای است. عنوان باید هدف را روشن کند."],pattern:"Subject → Greeting → Purpose → Details / Request → Closing",commonError:"به‌جای Send me the file در موقعیت رسمی بنویس Could you please send me the file?",examples:[{en:"I’m writing to ask about the course schedule.",fa:"برای پرس‌وجو درباره برنامه دوره ایمیل می‌نویسم."},{en:"Could you please confirm the meeting time?",fa:"ممکن است زمان جلسه را تأیید کنید؟"},{en:"Kind regards,",fa:"با احترام،"}],situation:"می‌خواهی از مسئول دوره درباره زمان شروع و مدارک لازم سؤال کنی.",dialogue:[{speaker:"Student",en:"I need to email the course office.",fa:"باید به دفتر دوره ایمیل بزنم."},{speaker:"Friend",en:"What do you need to ask?",fa:"چه چیزی می‌خواهی بپرسی؟"},{speaker:"Student",en:"I want to confirm the start date and documents.",fa:"تاریخ شروع و مدارک را تأیید کنم."}],reading:{title:"نمونه ایمیل",text:"Subject: Course start date\n\nDear Course Team,\nI am writing to ask when the next course begins. Could you let me know which documents I need to bring? I would appreciate your help.\n\nKind regards,\nMina"},listening:{title:"درخواست اطلاعات",script:"Hello, I’m calling about the evening English course. Could you tell me when it starts? I’d also like to know whether I need to bring any documents. Thank you.",instruction:"هدف تماس و دو اطلاعات درخواستی را مشخص کن."},questions:[{skill:"reading",prompt:"What does Mina ask about?",options:["Start date and documents","Teacher and exam","Price and location"],answer:0,feedback:"او زمان شروع و مدارک لازم را می‌پرسد."},{skill:"language",prompt:"کدام درخواست رسمی‌تر است؟",options:["Send me details.","Could you please send the details?","You send details now."],answer:1,feedback:"Could you please درخواست را مؤدبانه می‌کند."}],production:{title:"ایمیل ۸۰ تا ۱۰۰ کلمه‌ای",prompt:"به مسئول دوره درباره زمان شروع، مدارک و شیوه ثبت‌نام ایمیل بنویس.",scaffold:"Subject: ____\nDear ____\nI am writing to ____.\nCould you please tell me ____?\nKind regards, ____",model:"Subject: English course\nDear Course Team, I am writing to ask when the next course starts and which documents are required. Could you also tell me how to register? Kind regards, Mina."},speaking:{prompt:"در پیام صوتی هدف ایمیل و سه سؤال اصلی را مطرح کن.",model:"I’m calling to ask about the course. When does it start? Which documents do I need? How can I register?"},mastery:["می‌توانم لحن را با مخاطب هماهنگ کنم.","می‌توانم درخواست مؤدبانه بنویسم.","می‌توانم ایمیل را کامل ساختاربندی کنم."],review:["b1-14-01","b1-15-02"]},
"b2-10-02":{id:"b2-10-02",level:"B2",title:"احتیاط در نوشتار تحلیلی",objective:"میزان قطعیت ادعا را متناسب با شواهد تنظیم کنی و از نتیجه‌گیری بیش از حد قطعی پرهیز کنی.",explanation:["Hedging یعنی انتخاب واژه و ساختاری که دامنه و میزان اطمینان ادعا را دقیق نشان دهد؛ همه شواهد برای نتیجه قطعی کافی نیستند.","به‌جای This proves that… بنویس This suggests that… یا The findings may indicate… . این عبارت‌ها میزان قطعیت را تغییر می‌دهند.","از generally، potentially، appear و tend استفاده کن، اما متن را آن‌قدر محتاط نکن که پیام اصلی مبهم شود."],pattern:"Strong: demonstrates | Moderate: suggests | Limited: may / might / appears to",commonError:"افراط در perhaps و possibly متن را مردد می‌کند؛ فقط بخش نامطمئن را محدود کن.",examples:[{en:"The results suggest a link between sleep and concentration.",fa:"نتایج از ارتباط خواب و تمرکز حکایت دارند."},{en:"This may be partly explained by age differences.",fa:"این موضوع ممکن است با تفاوت سن توضیح داده شود."},{en:"The evidence does not establish causation.",fa:"شواهد رابطه علّی را اثبات نمی‌کنند."}],situation:"گزارش اولیه از بهبود عملکرد می‌گوید، اما گروه نمونه کوچک است.",dialogue:[{speaker:"Editor",en:"Can we say the programme improved performance?",fa:"می‌توانیم بگوییم برنامه عملکرد را بهتر کرد؟"},{speaker:"Analyst",en:"The results suggest an improvement, but the sample was small.",fa:"نتایج از بهبود حکایت دارند اما نمونه کوچک بود."},{speaker:"Editor",en:"Should we avoid a strong causal claim?",fa:"از ادعای علّی قوی پرهیز کنیم؟"}],reading:{title:"نتیجه‌گیری با شواهد محدود",text:"The pilot programme was associated with higher test scores in two classes. These findings suggest that the approach may support learning; however, the small sample and absence of a control group limit the conclusions. Further research is needed to determine whether the programme caused the improvement."},listening:{title:"بازبینی ادعا",script:"The early results appear promising. Students in the pilot group achieved higher scores. However, we cannot conclude that the programme caused the improvement, because the study did not include a control group. A larger study may provide stronger evidence.",instruction:"ادعای اصلی و دو محدودیت شواهد را یادداشت کن."},questions:[{skill:"reading",prompt:"Why are conclusions limited?",options:["Small sample and no control group","Test was too easy","Programme unused"],answer:0,feedback:"نمونه کوچک و نبود گروه کنترل نتیجه را محدود می‌کند."},{skill:"language",prompt:"کدام بازنویسی دقیق‌تر است؟",options:["It definitely caused it.","Results suggest it may have helped.","It always works."],answer:1,feedback:"جمله با شواهد اولیه متناسب است."}],production:{title:"بازنویسی تحلیلی",prompt:"این ادعا را بازنویسی کن: The new policy has solved the problem for all employees. فرض کن داده‌ها از یک نظرسنجی محدودند.",scaffold:"The survey findings suggest ____.\nHowever, ____ limits the conclusion.",model:"The survey findings suggest that the policy may have improved employees’ experience. However, the limited sample means results cannot be generalised to all employees."},speaking:{prompt:"در ارائه یک‌دقیقه‌ای یافته فرضی و دو محدودیت را بیان کن.",model:"The initial findings suggest a positive trend. However, the sample was limited, so further research may be needed."},mastery:["می‌توانم قطعیت را با قدرت شواهد هماهنگ کنم.","می‌توانم ادعای قطعی را بازنویسی کنم.","می‌توانم محدودیت را روشن بیان کنم."],review:["b2-10-01","b2-14-01"]},
"b2-15-02":{id:"b2-15-02",level:"B2",title:"پاسخ به مخالفت و مصالحه",objective:"مخالفت را دقیق بازگو کنی، به شواهد پاسخ بدهی و راه‌حلی برای منافع دو طرف پیشنهاد کنی.",explanation:["پاسخ مؤثر با تکرار نظر خودت شروع نمی‌شود؛ ابتدا نگرانی را بازتاب بده: I understand your concern about the cost.","سپس به بخش مشخصی پاسخ بده: While the initial cost is high, long-term savings could be significant.","مصالحه می‌تواند اجرای مرحله‌ای یا دوره آزمایشی باشد. توافق باید مسئولیت، زمان و معیار موفقیت داشته باشد."],pattern:"Acknowledge concern → Respond with evidence → Offer a compromise",commonError:"به‌جای That’s not true به ادعا یا معیار پاسخ بده، نه به شخص.",examples:[{en:"I understand your concern about the initial cost.",fa:"نگرانی شما درباره هزینه اولیه را درک می‌کنم."},{en:"The investment could reduce maintenance costs.",fa:"سرمایه‌گذاری ممکن است هزینه نگهداری را کاهش دهد."},{en:"Could we test the proposal in one department first?",fa:"می‌توانیم ابتدا در یک واحد آزمایش کنیم؟"}],situation:"در جلسه بودجه مدیر مالی نگران هزینه اولیه سامانه جدید است.",dialogue:[{speaker:"Manager",en:"The system is too expensive this year.",fa:"سامانه امسال گران است."},{speaker:"Lead",en:"I understand your concern. The initial cost is high.",fa:"نگرانی شما را درک می‌کنم."},{speaker:"Manager",en:"We need evidence that it will save time.",fa:"به شواهد صرفه‌جویی زمان نیاز داریم."},{speaker:"Lead",en:"Could we run a three-month pilot and review the results?",fa:"می‌توانیم اجرای آزمایشی سه‌ماهه داشته باشیم؟"}],reading:{title:"پیشنهاد مرحله‌ای",text:"A company considered replacing its paper process with a digital system. The finance team questioned the investment and asked for evidence. The project team proposed a three-month pilot in one department. They agreed to measure processing time, error rates and staff feedback before expanding."},listening:{title:"مذاکره درباره بودجه",script:"We cannot approve the full investment now. What if we begin with a smaller pilot? That could work, provided we agree on clear measures. We can report on cost, processing time and user feedback after three months.",instruction:"نگرانی، پیشنهاد جایگزین و معیارهای ارزیابی را استخراج کن."},questions:[{skill:"reading",prompt:"What will the company measure?",options:["Processing time, errors and staff feedback","Only purchase price","Office visitors"],answer:0,feedback:"سه معیار زمان پردازش، نرخ خطا و بازخورد کارکنان‌اند."},{skill:"language",prompt:"کدام پاسخ مصالحه می‌دهد؟",options:["Your concern is wrong.","I understand. Could we test it first?","We will do it anyway."],answer:1,feedback:"نگرانی پذیرفته می‌شود و گزینه آزمایشی پیشنهاد می‌شود."}],production:{title:"یادداشت توافق",prompt:"در ۱۲۰ تا ۱۵۰ کلمه نگرانی، مصالحه، معیار موفقیت و تاریخ بازبینی را بنویس.",scaffold:"Concern: ____\nCompromise: ____\nMeasures: ____\nReview date: ____",model:"The team proposes a three-month pilot. Success will be measured by processing time, error rates and staff feedback. Results will be reviewed at the end of September."},speaking:{prompt:"در نقش ارائه‌دهنده نگرانی مدیر را بپذیر و مصالحه مرحله‌ای پیشنهاد بده.",model:"I understand your concern about the cost. Could we begin with a limited pilot and review the results after three months?"},mastery:["می‌توانم نگرانی را بدون تحریف بازگو کنم.","می‌توانم به دلیل مشخص پاسخ بدهم.","می‌توانم مصالحه با معیار روشن پیشنهاد کنم."],review:["b2-10-02","b2-15-01"]},
"b2-17-01":{id:"b2-17-01",level:"B2",title:"مقاله استدلالی",objective:"موضع قابل‌دفاع بسازی، شواهد را تحلیل کنی و به دیدگاه مخالف پاسخ بدهی.",explanation:["مقاله استدلالی باید thesis روشن داشته باشد؛ ادعای مرکزی که در متن از آن دفاع می‌کنی.","هر پاراگراف یک ایده اصلی دارد: ادعا، دلیل یا شاهد، و تحلیل اینکه چرا شاهد از ادعا پشتیبانی می‌کند.","دیدگاه مخالف را منصفانه بازگو و پاسخ بده. نتیجه‌گیری باید مسیر شواهد تا پاسخ نهایی را نشان دهد."],pattern:"Thesis → Claim + evidence + analysis → Counterargument → Conclusion",commonError:"فهرست‌کردن دلایل بدون توضیح رابطه شاهد و ادعا، استدلال قوی نمی‌سازد.",examples:[{en:"Online learning should complement classroom interaction.",fa:"آموزش آنلاین باید مکمل تعامل کلاسی باشد."},{en:"Direct discussion helps clarify complex ideas.",fa:"بحث مستقیم ایده‌های پیچیده را روشن می‌کند."},{en:"A blended model may be more effective.",fa:"مدل ترکیبی ممکن است مؤثرتر باشد."}],situation:"برای مجله آموزشی پاسخ می‌نویسی: آیا آموزش آنلاین باید جایگزین کلاس حضوری شود؟",dialogue:[{speaker:"Editor",en:"What is your main argument?",fa:"استدلال اصلی تو چیست؟"},{speaker:"Writer",en:"Online learning should expand access, but not replace classroom teaching.",fa:"آموزش آنلاین باید دسترسی را گسترش دهد، نه جایگزین کلاس شود."},{speaker:"Editor",en:"How will you support that?",fa:"چطور حمایت می‌کنی؟"}],reading:{title:"طرح استدلال",text:"Online education can make learning more accessible. However, access alone does not guarantee effective learning. Classroom interaction can provide immediate feedback and collaborative problem-solving. A blended model may combine online flexibility with direct interaction."},listening:{title:"ارائه یک موضع",script:"Online courses reduce geographical barriers. Nevertheless, some subjects require practical demonstration and immediate feedback. Institutions should select a model based on learning outcomes and student needs.",instruction:"موضع سخنران و دو مزیت یا محدودیت را یادداشت کن."},questions:[{skill:"reading",prompt:"What is the central recommendation?",options:["Use a blended model","Close centres","Replace teachers"],answer:0,feedback:"متن از ترکیب انعطاف آنلاین و تعامل حضوری حمایت می‌کند."},{skill:"language",prompt:"کدام thesis متوازن‌تر است؟",options:["Online learning is perfect.","It should expand access but not replace every classroom.","Classrooms are useless."],answer:1,feedback:"این موضع روشن است اما مطلق نیست."}],production:{title:"طرح مقاله ۲۵۰ کلمه‌ای",prompt:"مقاله‌ای ۲۲۰ تا ۲۵۰ کلمه‌ای درباره آموزش آنلاین بنویس؛ thesis، دو استدلال، دیدگاه مخالف و نتیجه داشته باش.",scaffold:"Thesis: ____\nReason + evidence: ____\nCounterargument: ____\nResponse: ____\nConclusion: ____",model:"A balanced position is that online learning should widen access while classroom interaction remains available where it adds value. The choice should depend on the subject and learner needs."},speaking:{prompt:"در دو دقیقه thesis خود را معرفی کن، دو دلیل بیاور و به دیدگاه مخالف پاسخ بده.",model:"My position is that online learning should complement classroom teaching. One reason is… A possible objection is… However…"},mastery:["می‌توانم thesis روشن بنویسم.","می‌توانم شاهد را تحلیل کنم.","می‌توانم به دیدگاه مخالف پاسخ بدهم."],review:["b2-10-02","b2-15-02"]},
"c1-05-02":{id:"c1-05-02",level:"C1",title:"نشانگرهای تعامل و اصلاح",objective:"در بحث پیشرفته ابهام را روشن کنی، گفته را اصلاح کنی و به موضوع اصلی بازگردی.",explanation:["نشانگرهای گفتمانی نشان می‌دهند گوینده در حال اصلاح، محدودکردن یا بازگشت به موضوع است. What I mean is و to put it another way برای بازبیان‌اند.","برای اصلاح گفته از or rather و more precisely استفاده کن. برای بازگشت به موضوع coming back to the point مناسب است.","انتخاب نشانگر به register و رابطه اجتماعی بستگی دارد. در بحث رسمی on reflection ممکن است مناسب‌تر از anyway باشد."],pattern:"Reformulate: what I mean is | Refine: more precisely | Return: coming back to the point",commonError:"انباشت however و nevertheless بدون تفاوت معنایی متن را سنگین می‌کند؛ هر نشانگر باید کارکرد مشخص داشته باشد.",examples:[{en:"More precisely, the proposal requires a staffing change.",fa:"دقیق‌تر بگویم، پیشنهاد به تغییر نیروی انسانی نیاز دارد."},{en:"What I mean is that the policy needs clearer criteria.",fa:"منظورم این است که سیاست به معیار روشن‌تری نیاز دارد."},{en:"Coming back to the original question, evidence is inconclusive.",fa:"اگر به پرسش اصلی برگردیم، شواهد قطعی نیستند."}],situation:"در میزگرد دانشگاهی ادعایی بیش از حد کلی مطرح شده؛ باید آن را دقیق کنی و بحث را برگردانی.",dialogue:[{speaker:"Chair",en:"Does the evidence prove the policy works everywhere?",fa:"آیا شواهد ثابت می‌کنند سیاست همه‌جا کار می‌کند؟"},{speaker:"Researcher",en:"More precisely, evidence supports it in the settings studied.",fa:"دقیق‌تر بگویم، شواهد در محیط‌های بررسی‌شده از آن حمایت می‌کنند."},{speaker:"Participant",en:"So it may not apply to every context?",fa:"پس در هر زمینه‌ای کاربرد ندارد؟"}],reading:{title:"بازنگری در ادعا",text:"The report initially describes the intervention as successful. On closer inspection, evidence is limited: the strongest results were observed in two settings. More precisely, the intervention appears promising under certain conditions, although wider applicability remains uncertain."},listening:{title:"بحث تخصصی",script:"The findings are encouraging. That said, I would avoid describing the intervention as universally effective. More precisely, it appears to work in the contexts examined. Coming back to the main issue, we need to identify which conditions matter.",instruction:"تعدیل ادعا، دقیق‌سازی و بازگشت به موضوع اصلی را تشخیص بده."},questions:[{skill:"reading",prompt:"What limitation is identified?",options:["Results from two settings","Never tested","No question"],answer:0,feedback:"نتایج قوی‌تر فقط در دو محیط مشاهده شده‌اند."},{skill:"language",prompt:"برای دقیق‌کردن ادعا کدام مناسب است؟",options:["More precisely","Anyway","By the way"],answer:0,feedback:"More precisely گفته را دقیق‌تر می‌کند."}],production:{title:"ویرایش متن تحلیلی",prompt:"متن را در ۱۲۰ تا ۱۵۰ کلمه بازنویسی کن و سه نشانگر با کارکرد متفاوت به کار ببر.",scaffold:"Position: ____\nQualification: ____\nReformulation: ____\nReturn to issue: ____",model:"The plan appears promising. More precisely, it has produced positive results in several settings, although evidence remains limited. Coming back to the central question, further comparative evidence is needed."},speaking:{prompt:"در دو دقیقه ادعایی را مطرح کن، دقیق‌تر و محدودتر کن و به پرسش اصلی برگرد.",model:"I would qualify that statement. More precisely… Coming back to the central question…"},mastery:["می‌توانم نشانگر را بر اساس کارکرد انتخاب کنم.","می‌توانم ادعای کلی را دقیق کنم.","می‌توانم بحث را به موضوع اصلی بازگردانم."],review:["c1-05-01","c1-06-01"]},
"c1-07-02":{id:"c1-07-02",level:"C1",title:"بازنویسی میان سبک‌ها",objective:"یک پیام را برای مخاطب دوستانه، حرفه‌ای و دانشگاهی بازنویسی کنی و معنا را حفظ کنی.",explanation:["Register فقط انتخاب واژه دشوار نیست؛ رابطه با مخاطب، هدف و فاصله اجتماعی تعیین می‌کنند چه ساختاری طبیعی است.","در بازنویسی محتوای ثابت را مشخص کن: چه اتفاقی افتاده، چه چیزی لازم است و مخاطب چه کاری باید انجام دهد؛ سپس لحن را تغییر بده.","سبک رسمی الزاماً طولانی نیست. پیام حرفه‌ای می‌تواند کوتاه و روشن باشد؛ مهم هماهنگی با مخاطب است."],pattern:"Same purpose + audience-aware vocabulary, tone and structure",commonError:"جایگزین‌کردن واژه‌های ساده با واژه‌های پیچیده متن را مصنوعی می‌کند؛ تغییر register باید هدفمند باشد.",examples:[{en:"Can you send me the file today?",fa:"می‌توانی امروز فایل را بفرستی؟"},{en:"Could you send me the file by the end of the day?",fa:"ممکن است فایل را تا پایان امروز ارسال کنید؟"},{en:"I would be grateful if you could share the document by close of business.",fa:"سپاسگزار می‌شوم سند را تا پایان وقت اداری ارسال کنید."}],situation:"گزارش را دیر دریافت کرده‌ای و باید برای دوست، همکار و استاد پیام بفرستی.",dialogue:[{speaker:"Colleague",en:"We need the final report today.",fa:"امروز به گزارش نهایی نیاز داریم."},{speaker:"You",en:"I’ll ask the team to send it before 5 p.m.",fa:"از تیم می‌خواهم پیش از پنج ارسال کند."},{speaker:"Colleague",en:"Would you use the same wording with the professor?",fa:"با استاد همین عبارت را به کار می‌بری؟"}],reading:{title:"سه نسخه از یک درخواست",text:"Informal: Send me the final draft when you can. Professional: Could you please share the final draft by 5 p.m.? Formal: I would appreciate it if you could provide the final draft by 5 p.m., if possible. All request the same document but differ in tone."},listening:{title:"انتخاب لحن",script:"For a close colleague, say: Can you send me the draft today? For a client: Could you please send me the draft by the end of the day? In a formal academic context: I would be grateful if you could share the draft at your earliest convenience.",instruction:"سه نسخه را به دوست، مشتری و موقعیت دانشگاهی نسبت بده."},questions:[{skill:"reading",prompt:"What remains the same?",options:["The communicative purpose","The formality","The length"],answer:0,feedback:"هر سه نسخه یک سند را درخواست می‌کنند."},{skill:"language",prompt:"اصل مهم در بازنویسی چیست؟",options:["Use harder words","Preserve purpose and adapt tone","Make sentences longer"],answer:1,feedback:"هدف ثابت می‌ماند و لحن با مخاطب هماهنگ می‌شود."}],production:{title:"سه بازنویسی",prompt:"این پیام را برای دوست، همکار و استاد بازنویسی کن: «فایل را بفرست؛ باید امروز بررسی‌اش کنم.»",scaffold:"Informal: ____\nProfessional: ____\nFormal academic: ____",model:"Informal: Can you send me the file? I need to check it today. Professional: Could you send the file today? I need to review it. Formal: I would appreciate it if you could share the file today."},speaking:{prompt:"یک درخواست واحد را سه بار با سه register اجرا کن و تفاوت را توضیح بده.",model:"Could you send me the report? / Would you mind sharing the report? / I would be grateful if you could provide the report."},mastery:["می‌توانم مخاطب و هدف را مشخص کنم.","می‌توانم لحن را تغییر بدهم و معنا را حفظ کنم.","می‌توانم تناسب هر نسخه را توضیح بدهم."],review:["c1-07-01","c1-08-02"]},
"c1-17-02":{id:"c1-17-02",level:"C1",title:"حل اختلاف و مصالحه",objective:"مواضع را از منافع اصلی جدا کنی، گزینه جایگزین بسازی و توافقی قابل اجرا تنظیم کنی.",explanation:["موضع اعلام‌شده با منفعت واقعی یکسان نیست. اصرار بر زمان تحویل ممکن است در اصل نگرانی درباره ریسک عملیاتی باشد.","به‌جای دفاع فوری از موضع خود، گزینه‌های چندگانه بساز: اجرای مرحله‌ای، دوره آزمایشی، تقسیم مسئولیت یا تاریخ بازبینی.","توافق را دقیق جمع‌بندی کن: چه کسی، چه کاری، تا چه زمانی و با چه معیار موفقیتی؟ موارد حل‌نشده را هم ثبت کن."],pattern:"Positions → Interests → Options → Criteria → Explicit agreement",commonError:"توافق مبهم مانند We will try to improve things قابل پیگیری نیست؛ مسئول، موعد، خروجی و معیار را مشخص کن.",examples:[{en:"Could you clarify which operational risk concerns you most?",fa:"کدام ریسک عملیاتی نگران‌تان می‌کند؟"},{en:"One option is to introduce the change in two phases.",fa:"یک گزینه اجرای تغییر در دو مرحله است."},{en:"We will review the pilot against agreed targets on 30 June.",fa:"۳۰ ژوئن اجرای آزمایشی را بررسی می‌کنیم."}],situation:"تأمین‌کننده زمان بیشتر می‌خواهد؛ شرکت تو تحویل سریع می‌خواهد اما کیفیت نباید کاهش یابد.",dialogue:[{speaker:"Client",en:"We need the full delivery by the end of May.",fa:"کل محموله را تا پایان مه می‌خواهیم."},{speaker:"Supplier",en:"The schedule creates an inspection risk.",fa:"زمان‌بندی ریسک بازرسی دارد."},{speaker:"Client",en:"Would phased delivery address that concern?",fa:"آیا تحویل مرحله‌ای کمک می‌کند؟"},{speaker:"Supplier",en:"We could deliver critical items first and inspect the rest in June.",fa:"اقلام حیاتی را ابتدا تحویل می‌دهیم و بقیه را ژوئن بازرسی می‌کنیم."}],reading:{title:"خلاصه مذاکره",text:"The client required early delivery, while the supplier warned that the schedule could compromise inspection quality. Both parties considered phased delivery: critical items would arrive first and the remaining batch would be inspected in June. The agreement specified quality criteria, contacts and a review meeting."},listening:{title:"مذاکره درباره تحویل",script:"We need the materials before May ends. The main risk is rushed inspection. Could we prioritise essential items? Yes, provided we agree on inspection standards and a review date. Please send the revised schedule in writing.",instruction:"منافع هر طرف، گزینه مصالحه و شرط نهایی را استخراج کن."},questions:[{skill:"reading",prompt:"What was the supplier's concern?",options:["Inspection quality","Office location","Product colour"],answer:0,feedback:"نگرانی کیفیت بازرسی بود."},{skill:"language",prompt:"کدام توافق دقیق‌تر است؟",options:["We will try soon.","Deliver critical items by 25 May and inspect the rest by 10 June.","Everyone is happy."],answer:1,feedback:"گزینه دوم مسئولیت و موعد روشن دارد."}],production:{title:"صورت‌جلسه رسمی",prompt:"صورت‌جلسه ۱۵۰ تا ۱۸۰ کلمه‌ای بنویس: منفعت هر طرف، مصالحه، مسئولیت، تاریخ و معیار بازبینی.",scaffold:"Issue: ____\nParty A interest: ____\nParty B interest: ____\nAgreed option: ____\nResponsibilities/deadlines: ____\nReview date: ____",model:"The parties agreed to phased delivery: critical items by 25 May and the remaining batch after inspection by 10 June. The supplier will provide inspection records; the client will confirm priorities by 15 May. Both parties will review performance on 15 June."},speaking:{prompt:"در نقش میانجی از هر طرف درباره منفعت اصلی سؤال کن، گزینه پیشنهاد بده و توافق را جمع‌بندی کن.",model:"Could you clarify your main concern? One option would be… To summarise, the supplier will… by…"},mastery:["می‌توانم موضع را از منفعت جدا کنم.","می‌توانم گزینه مصالحه‌ای قابل سنجش پیشنهاد کنم.","می‌توانم توافق را با مسئول و موعد روشن جمع‌بندی کنم."],review:["c1-05-02","c1-16-02"]},
"a0-01-03":{
    "id": "a0-01-03",
    "level": "A0",
    "title": "نام حروف و هجی‌کردن",
    "objective": "در پایان درس می‌توانی نام حروف را هنگام هجی‌کردن درست بگویی و نام کوتاه یا واژه آشنا را حرف‌به‌حرف بیان کنی.",
    "explanation": [
      "هر حرف انگلیسی یک نام دارد؛ برای نمونه نام A «اِی»، نام M «اِم» و نام T «تی» است. هنگام هجی‌کردن، نام حروف را جداگانه و به ترتیب می‌گوییم.",
      "برای پرسیدن املای یک واژه از عبارت How do you spell it? استفاده می‌کنیم. برای پاسخ، حروف را با مکث کوتاه می‌خوانیم: M–I–N–A.",
      "نام حرف را با صدای آن در واژه اشتباه نگیر. وقتی CAT را هجی می‌کنی، می‌گویی C–A–T؛ اما وقتی خود واژه را می‌خوانی، صداها را به هم وصل می‌کنی."
    ],
    "pattern": "How do you spell …? — M – I – N – A.",
    "commonError": "برای هجی‌کردن cat، نام حروف C-A-T را بگو؛ صدای /kæt/ را به‌جای نام حروف نگو.",
    "examples": [
      {
        "en": "How do you spell your name?",
        "fa": "اسمت را چطور هجی می‌کنی؟"
      },
      {
        "en": "My name is Mina: M-I-N-A.",
        "fa": "اسم من میناست: اِم، آی، اِن، اِی."
      },
      {
        "en": "Can you spell “book”?",
        "fa": "می‌توانی book را هجی کنی؟"
      }
    ],
    "situation": "در کلاس زبان، هم‌کلاسی‌ات نامت را درست نشنیده و از تو می‌خواهد آن را هجی کنی.",
    "dialogue": [
      {
        "speaker": "Nora",
        "en": "What’s your name?",
        "fa": "اسمت چیست؟"
      },
      {
        "speaker": "Reza",
        "en": "I’m Reza.",
        "fa": "من رضا هستم."
      },
      {
        "speaker": "Nora",
        "en": "How do you spell it?",
        "fa": "آن را چطور هجی می‌کنی؟"
      },
      {
        "speaker": "Reza",
        "en": "R-E-Z-A.",
        "fa": "آر، ای، زِد، اِی."
      }
    ],
    "reading": {
      "title": "نامی روی برگه",
      "text": "Hello. My name is Sara. S-A-R-A. This is my name card. My friend is Ali. A-L-I."
    },
    "listening": {
      "title": "گوش کن و حروف را مرتب کن",
      "script": "M. I. N. A. / A. L. I. / S. A. R. A.",
      "instruction": "هر نام را بشنو، حروف را به ترتیب روی کاغذ بنویس و سپس با متن نمونه مقایسه کن."
    },
    "questions": [
      {
        "skill": "listening",
        "prompt": "Which letters spell ALI?",
        "options": [
          "A-L-I",
          "A-I-L",
          "E-L-A"
        ],
        "answer": 0,
        "feedback": "ترتیب درست نام Ali برابر A سپس L و بعد I است."
      },
      {
        "skill": "language",
        "prompt": "برای پرسیدن املای یک نام کدام عبارت درست است؟",
        "options": [
          "How old is it?",
          "How do you spell it?",
          "Where do you spell?"
        ],
        "answer": 1,
        "feedback": "How do you spell it? یعنی «آن را چطور هجی می‌کنی؟»"
      }
    ],
    "production": {
      "title": "کارت نام شخصی",
      "prompt": "نام خودت را با حروف انگلیسی بنویس. سپس آن را حرف‌به‌حرف هجی کن و برای یک دوست هم همین سؤال را بپرس.",
      "scaffold": "My name: ____\nSpelling: __ – __ – __ – __\nQuestion: How do you spell your name?\nFriend’s spelling: ____",
      "model": "My name is Sara. S-A-R-A. My friend is Ali. A-L-I."
    },
    "speaking": {
      "prompt": "ابتدا سؤال How do you spell your name? را بپرس؛ سپس نام خودت را آهسته و واضح هجی کن.",
      "model": "How do you spell your name? My name is Reza: R-E-Z-A."
    },
    "mastery": [
      "می‌توانم نام حرف را هنگام هجی‌کردن بگویم.",
      "می‌توانم یک نام کوتاه را بدون جابه‌جایی حروف هجی کنم.",
      "می‌توانم سؤال How do you spell it? را در مکالمه به کار ببرم."
    ],
    "review": [
      "a0-01-01",
      "a0-01-02",
      "a0-01-04"
    ]
  },
"a0-01-04":{
    "id": "a0-01-04",
    "level": "A0",
    "title": "نوشتن و تشخیص حروف",
    "objective": "در پایان درس می‌توانی حروف شبیه را از هم تشخیص بدهی، آن‌ها را با جهت درست بنویسی و نام‌ها و جمله‌های کوتاه را با حروف بزرگ‌گذاری مناسب ثبت کنی.",
    "explanation": [
      "برخی حروف کوچک از نظر شکل به هم شبیه‌اند؛ مانند b و d یا p و q. برای تشخیص، به سمت خط عمودی و جهت حلقه دقت کن.",
      "در b خط عمودی در سمت چپ حلقه است؛ در d خط عمودی سمت راست حلقه قرار می‌گیرد. در p و q نیز جهت خط و حلقه را با دقت بررسی کن.",
      "هنگام نوشتن جمله، از چپ به راست پیش برو، بین کلمات فاصله بگذار و در پایان جمله نقطه بگذار. ابتدای جمله و نام اشخاص و مکان‌ها با حرف بزرگ نوشته می‌شوند."
    ],
    "pattern": "b ≠ d · p ≠ q | Capital letter + sentence + full stop",
    "commonError": "حروف b و d را وارونه ننویس و نام‌هایی مانند Ali و مکان‌هایی مانند Iran را با حرف کوچک شروع نکن.",
    "examples": [
      {
        "en": "This is a big bag.",
        "fa": "این یک کیف بزرگ است."
      },
      {
        "en": "Dad has a red pen.",
        "fa": "بابا یک خودکار قرمز دارد."
      },
      {
        "en": "I live in Iran.",
        "fa": "من در ایران زندگی می‌کنم."
      }
    ],
    "situation": "در کلاس، معلم چند کارت حروف و یک فرم ساده به تو می‌دهد. باید حروف شبیه را تشخیص بدهی و نام و شهر را درست بنویسی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "Is this b or d?",
        "fa": "این b است یا d؟"
      },
      {
        "speaker": "Learner",
        "en": "It is b.",
        "fa": "این b است."
      },
      {
        "speaker": "Teacher",
        "en": "Write your city, please.",
        "fa": "لطفاً نام شهرت را بنویس."
      },
      {
        "speaker": "Learner",
        "en": "Nahavand.",
        "fa": "نهاوند."
      }
    ],
    "reading": {
      "title": "فرم کلاس",
      "text": "Name: Ali. City: Tabriz. Country: Iran. Ali has a blue bag and a red pen. He is in an English class."
    },
    "listening": {
      "title": "شنیدن و انتخاب حرف",
      "script": "B, D, P, Q. Big. Dog. Pen. Queen. B, D, P, Q.",
      "instruction": "نام حروف را گوش کن. سپس شکل بزرگ و کوچک هر حرف را بنویس و واژه نمونه را با صدای بلند تکرار کن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "Which word is a person’s name and needs a capital letter?",
        "options": [
          "teacher",
          "sara",
          "book"
        ],
        "answer": 1,
        "feedback": "Sara نام شخص است؛ حرف اول نام خاص باید بزرگ باشد: Sara."
      },
      {
        "skill": "language",
        "prompt": "در حرف کوچک b، خط عمودی کجاست؟",
        "options": [
          "سمت چپ حلقه",
          "سمت راست حلقه",
          "زیر حلقه"
        ],
        "answer": 0,
        "feedback": "در b خط عمودی سمت چپ حلقه قرار دارد؛ در d سمت راست آن است."
      }
    ],
    "production": {
      "title": "فرم را کامل و اصلاح کن",
      "prompt": "این فرم را با اطلاعات فرضی کامل کن و حروف بزرگ، فاصله‌ها و نقطه‌ها را بررسی کن.",
      "scaffold": "name: ali\ncity: nahavand\ncountry: iran\nsentence: i have a pen",
      "model": "Name: Ali\nCity: Nahavand\nCountry: Iran\nI have a pen."
    },
    "speaking": {
      "prompt": "چهار جفت b/B، d/D، p/P و q/Q را نام ببر؛ سپس جمله I live in Iran را با صدای بلند بخوان.",
      "model": "B and b. D and d. P and p. Q and q. I live in Iran."
    },
    "mastery": [
      "می‌توانم b و d و p و q را از نظر شکل تشخیص بدهم.",
      "می‌توانم ابتدای جمله و نام خاص را با حرف بزرگ بنویسم.",
      "می‌توانم بین کلمات فاصله بگذارم و نقطه پایانی قرار بدهم."
    ],
    "review": [
      "a0-01-02",
      "a0-01-03",
      "a0-02-01"
    ]
  },
"a0-02-02":{
    "id": "a0-02-02",
    "level": "A0",
    "title": "واکه‌های کوتاه و بلند",
    "objective": "در پایان درس می‌توانی تفاوت صدای کوتاه و بلند واکه‌ها را در واژه‌های آشنا بشنوی و چند جفت واژه را با تلفظ قابل‌فهم بخوانی.",
    "explanation": [
      "واکه‌ها در انگلیسی فقط یک صدا ندارند. برای نمونه a در cat صدای کوتاه /æ/ دارد؛ اما در name معمولاً صدای بلند /eɪ/ شنیده می‌شود.",
      "در الگوی رایج واکه + همخوان + e پایانی، e معمولاً خوانده نمی‌شود و صدای واکه قبلی را تغییر می‌دهد: cap → cape و kit → kite.",
      "این الگو یک راهنمای پرکاربرد است، نه قانونی بدون استثنا. بهترین روش، مقایسه شنیداری واژه‌ها و تمرین آن‌ها در جمله است."
    ],
    "pattern": "cap → cape · kit → kite · hop → hope",
    "commonError": "e پایانی در name معمولاً صدای جداگانه ندارد؛ آن را به‌صورت یک هجای اضافی نخوان.",
    "examples": [
      {
        "en": "The cap is red.",
        "fa": "کلاه قرمز است."
      },
      {
        "en": "The cape is blue.",
        "fa": "شنل آبی است."
      },
      {
        "en": "I ride a bike.",
        "fa": "من دوچرخه‌سواری می‌کنم."
      }
    ],
    "situation": "در تمرین شنیداری کلاس، دو واژه نزدیک به هم را می‌شنوی و باید تشخیص بدهی واکه کوتاه است یا بلند.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "Listen: cap, cape.",
        "fa": "گوش کن: cap و cape."
      },
      {
        "speaker": "Learner",
        "en": "The first vowel is short.",
        "fa": "واکه اول کوتاه است."
      },
      {
        "speaker": "Teacher",
        "en": "And in cape?",
        "fa": "و در cape؟"
      },
      {
        "speaker": "Learner",
        "en": "It is long: /eɪ/.",
        "fa": "بلند است: /eɪ/."
      }
    ],
    "reading": {
      "title": "دو کارت واژه",
      "text": "Sam has a cap. The cap is red. Kate has a cape. The cape is blue. Sam rides a bike."
    },
    "listening": {
      "title": "مقایسه واژه‌ها",
      "script": "cap, cape. hat, hate. kit, kite. hop, hope. cut, cute.",
      "instruction": "هر جفت را گوش کن. واژه اول را با واکه کوتاه و واژه دوم را با واکه بلند تکرار کن."
    },
    "questions": [
      {
        "skill": "listening",
        "prompt": "Which word usually has the long A sound /eɪ/?",
        "options": [
          "hat",
          "cap",
          "name"
        ],
        "answer": 2,
        "feedback": "در name الگوی a_e معمولاً صدای بلند /eɪ/ می‌دهد."
      },
      {
        "skill": "language",
        "prompt": "در کدام جفت، واژه دوم با الگوی واکه بلند ساخته شده است؟",
        "options": [
          "cap → cape",
          "bed → bag",
          "sit → sun"
        ],
        "answer": 0,
        "feedback": "در cape، e پایانی معمولاً صدای a را به /eɪ/ تغییر می‌دهد."
      }
    ],
    "production": {
      "title": "جفت‌های کوتاه و بلند",
      "prompt": "دو جفت واژه از الگوهای درس انتخاب کن. آن‌ها را بنویس و تفاوت صدای واکه را با فارسی توضیح بده.",
      "scaffold": "Short vowel: ____\nLong vowel: ____\nShort vowel: ____\nLong vowel: ____",
      "model": "cap / cape — در cape صدای a بلندتر و شبیه /eɪ/ است. kit / kite — در kite صدای i به /aɪ/ تغییر می‌کند."
    },
    "speaking": {
      "prompt": "جفت‌های cap/cape و kit/kite را با مکث کوتاه بخوان و تفاوت صدای واکه را واضح نشان بده.",
      "model": "cap, cape. kit, kite. The cap is red. I ride a bike."
    },
    "mastery": [
      "می‌توانم صدای کوتاه و بلند را در چند واژه آشنا مقایسه کنم.",
      "می‌دانم الگوی a_e و i_e می‌تواند صدای واکه را تغییر دهد.",
      "می‌توانم واژه‌ها را در جمله کوتاه بخوانم."
    ],
    "review": [
      "a0-02-01",
      "a0-02-03",
      "a0-03-01"
    ]
  },
"a0-02-03":{
    "id": "a0-02-03",
    "level": "A0",
    "title": "ترکیب‌های sh، ch و th",
    "objective": "در پایان درس می‌توانی ترکیب‌های sh و ch و دو صدای رایج th را در ابتدای واژه تشخیص بدهی و نمونه‌های ساده را واضح تکرار کنی.",
    "explanation": [
      "ترکیب sh معمولاً صدای /ʃ/ مانند «ش» می‌دهد: ship. ترکیب ch معمولاً صدای /tʃ/ مانند «چ» می‌دهد: chair.",
      "ترکیب th دو صدای رایج دارد. در think صدای بی‌واک /θ/ و در this صدای واک‌دار /ð/ شنیده می‌شود. برای تولید هر دو، نوک زبان را کمی بین دندان‌ها قرار بده.",
      "به جای حفظ‌کردن فقط شکل دو حرف، به صدای کل ترکیب گوش بده و آن را در چند واژه و جمله تمرین کن."
    ],
    "pattern": "sh → ship · ch → chair · th → think / this",
    "commonError": "صدای th در think و this یکسان نیست؛ در think بی‌واک و در this واک‌دار است.",
    "examples": [
      {
        "en": "The ship is big.",
        "fa": "کشتی بزرگ است."
      },
      {
        "en": "This is my chair.",
        "fa": "این صندلی من است."
      },
      {
        "en": "I think this is good.",
        "fa": "فکر می‌کنم این خوب است."
      }
    ],
    "situation": "در کلاس تلفظ، معلم سه کارت ship، chair و this را نشان می‌دهد و از تو می‌خواهد صدای آغازین هر کلمه را مشخص کنی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "What is the first sound in ship?",
        "fa": "صدای اول ship چیست؟"
      },
      {
        "speaker": "Learner",
        "en": "/ʃ/ — sh.",
        "fa": "صدای /ʃ/، یعنی sh."
      },
      {
        "speaker": "Teacher",
        "en": "And in chair?",
        "fa": "و در chair؟"
      },
      {
        "speaker": "Learner",
        "en": "/tʃ/ — ch.",
        "fa": "صدای /tʃ/، یعنی ch."
      }
    ],
    "reading": {
      "title": "در کلاس تلفظ",
      "text": "This is a ship. The ship is near the shore. A child has a chair. I think the chair is nice."
    },
    "listening": {
      "title": "تشخیص صدای آغازین",
      "script": "ship, shop, chair, cheese, think, three, this, mother.",
      "instruction": "واژه‌ها را گوش کن و آن‌ها را در سه گروه sh، ch و th قرار بده. سپس دو صدای th را مقایسه کن."
    },
    "questions": [
      {
        "skill": "listening",
        "prompt": "Which word begins with /ʃ/?",
        "options": [
          "chair",
          "ship",
          "this"
        ],
        "answer": 1,
        "feedback": "ship با ترکیب sh و صدای /ʃ/ شروع می‌شود."
      },
      {
        "skill": "language",
        "prompt": "کدام واژه صدای واک‌دار /ð/ دارد؟",
        "options": [
          "think",
          "three",
          "this"
        ],
        "answer": 2,
        "feedback": "this با صدای واک‌دار /ð/ شروع می‌شود؛ think و three صدای بی‌واک /θ/ دارند."
      }
    ],
    "production": {
      "title": "جدول سه صدایی",
      "prompt": "برای هر ترکیب دو واژه بنویس و یک جمله با یکی از آن‌ها بساز.",
      "scaffold": "sh: ____ / ____\nch: ____ / ____\nth /θ/: ____ / ____\nth /ð/: ____ / ____\nMy sentence: ____",
      "model": "sh: ship, shop. ch: chair, cheese. th /θ/: think, three. th /ð/: this, mother. My sentence: This is my chair."
    },
    "speaking": {
      "prompt": "ship، chair، think و this را آهسته بخوان. هنگام th نوک زبان را کمی بین دندان‌ها قرار بده.",
      "model": "ship — chair — think — this. I think this is good."
    },
    "mastery": [
      "می‌توانم sh و ch را از نظر صدا تشخیص بدهم.",
      "می‌توانم تفاوت دو صدای th را در think و this توضیح بدهم.",
      "می‌توانم واژه‌های نمونه را در جمله کوتاه بخوانم."
    ],
    "review": [
      "a0-02-01",
      "a0-02-02",
      "a0-02-04"
    ]
  },
"a0-02-04":{
    "id": "a0-02-04",
    "level": "A0",
    "title": "بخش‌بندی و ترکیب صداها",
    "objective": "در پایان درس می‌توانی صدای واژه‌های کوتاه را به اجزای سازنده تقسیم کنی و با ترکیب دوباره صداها، واژه را بخوانی.",
    "explanation": [
      "برای خواندن واژه، صداهای آن را از چپ به راست به هم وصل می‌کنیم. این کار blending نام دارد؛ برای مثال /s/ + /ʌ/ + /n/ به sun تبدیل می‌شود.",
      "در بخش‌بندی یا segmenting، مسیر برعکس است: واژه را می‌شنوی و صداهای سازنده آن را جدا می‌کنی. برای sun سه صدای /s/، /ʌ/ و /n/ را می‌شنوی.",
      "نام حروف را پشت سر هم نگو؛ در خواندن، صدای هر حرف را ترکیب کن. بعضی ترکیب‌ها مانند sh یک صدای واحد دارند و نباید آن‌ها را دو صدای جدا حساب کنی."
    ],
    "pattern": "/s/ + /ʌ/ + /n/ → sun | /p/ + /e/ + /n/ → pen",
    "commonError": "هنگام ترکیب صداها، نام حروف S-U-N را نگو؛ صداهای /s/، /ʌ/ و /n/ را پیوسته کن.",
    "examples": [
      {
        "en": "The sun is hot.",
        "fa": "خورشید داغ است."
      },
      {
        "en": "I have a red pen.",
        "fa": "من یک خودکار قرمز دارم."
      },
      {
        "en": "A cat can sit.",
        "fa": "یک گربه می‌تواند بنشیند."
      }
    ],
    "situation": "در تمرین خواندن، معلم سه صدای جداگانه را می‌گوید و تو باید آن‌ها را به یک واژه تبدیل کنی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "Listen: /p/ — /e/ — /n/.",
        "fa": "گوش کن: /p/، /e/، /n/."
      },
      {
        "speaker": "Learner",
        "en": "Pen!",
        "fa": "pen!"
      },
      {
        "speaker": "Teacher",
        "en": "Good. Now say the sounds in cat.",
        "fa": "خوب است. حالا صداهای cat را بگو."
      },
      {
        "speaker": "Learner",
        "en": "/k/ — /æ/ — /t/.",
        "fa": "/k/، /æ/، /t/."
      }
    ],
    "reading": {
      "title": "از صدا تا واژه",
      "text": "Sam has a pen. The pen is red. A cat is on the bed. The sun is hot. Sam can see the cat."
    },
    "listening": {
      "title": "صداها را ترکیب کن",
      "script": "/m/ /æ/ /p/ — map. /p/ /e/ /n/ — pen. /s/ /ʌ/ /n/ — sun. /d/ /ɒ/ /g/ — dog.",
      "instruction": "ابتدا فقط صداها را گوش کن و حدس بزن چه واژه‌ای می‌سازند؛ سپس پاسخ کامل را تکرار کن."
    },
    "questions": [
      {
        "skill": "listening",
        "prompt": "What word do these sounds make: /p/ + /e/ + /n/?",
        "options": [
          "pan",
          "pen",
          "pin"
        ],
        "answer": 1,
        "feedback": "ترکیب /p/ + /e/ + /n/ واژه pen را می‌سازد."
      },
      {
        "skill": "language",
        "prompt": "Blending یعنی چه؟",
        "options": [
          "جداکردن واژه به صداها",
          "ترکیب صداها برای ساخت واژه",
          "نوشتن نام حروف با حروف بزرگ"
        ],
        "answer": 1,
        "feedback": "Blending یعنی صداهای جدا را به هم وصل کنیم تا واژه ساخته شود."
      }
    ],
    "production": {
      "title": "آزمایش صداها",
      "prompt": "سه واژه کوتاه انتخاب کن. برای هرکدام صداها را جدا بنویس و سپس آن‌ها را به هم وصل کن.",
      "scaffold": "Word 1: ____ → /__/ + /__/ + /__/\nWord 2: ____ → /__/ + /__/ + /__/\nWord 3: ____ → /__/ + /__/ + /__/",
      "model": "sun → /s/ + /ʌ/ + /n/; pen → /p/ + /e/ + /n/; map → /m/ + /æ/ + /p/."
    },
    "speaking": {
      "prompt": "واژه‌های sun، pen و map را یک بار بخش‌بندی و یک بار روان و پیوسته بخوان.",
      "model": "/s/ /ʌ/ /n/ — sun. /p/ /e/ /n/ — pen. /m/ /æ/ /p/ — map."
    },
    "mastery": [
      "می‌توانم صدای واژه کوتاه را به اجزای آن تقسیم کنم.",
      "می‌توانم صداها را بدون گفتن نام حروف به هم وصل کنم.",
      "می‌توانم واژه ساخته‌شده را در یک جمله ساده بخوانم."
    ],
    "review": [
      "a0-02-02",
      "a0-02-03",
      "a0-03-01"
    ]
  },
"a0-03-01":{
    "id": "a0-03-01",
    "level": "A0",
    "title": "الگوی CVC و خواندن واژه‌های کوتاه",
    "objective": "در پایان درس می‌توانی الگوی همخوان-واکه-همخوان را در واژه‌های کوتاه تشخیص بدهی و صداهای آن را به یک واژه قابل‌فهم تبدیل کنی.",
    "explanation": [
      "CVC کوتاه‌شده سه واژه است: Consonant، Vowel، Consonant؛ یعنی یک همخوان، یک واکه و یک همخوان. واژه cat نمونه‌ای از این الگوست.",
      "در بسیاری از واژه‌های ساده CVC، هر حرف یک صدای کوتاه دارد: /k/ + /æ/ + /t/ می‌شود cat. نمونه‌های دیگر pen، map و sun هستند.",
      "این الگو برای شروع خواندن مفید است، اما همه واژه‌های انگلیسی CVC نیستند؛ واژه‌هایی مانند tree یا play ساختار دیگری دارند."
    ],
    "pattern": "C + V + C → /k/ + /æ/ + /t/ → cat",
    "commonError": "CVC نام سه صدای دلخواه نیست؛ جایگاه همخوان، واکه و همخوان را نشان می‌دهد. واژه tree الگوی CVC ندارد.",
    "examples": [
      {
        "en": "The cat is on the bed.",
        "fa": "گربه روی تخت است."
      },
      {
        "en": "I have a red pen.",
        "fa": "من یک خودکار قرمز دارم."
      },
      {
        "en": "The sun is hot.",
        "fa": "خورشید داغ است."
      }
    ],
    "situation": "در کلاس خواندن، کارت‌های سه‌حرفی می‌بینی. باید صدای هر حرف را بگویی و آن‌ها را به یک واژه تبدیل کنی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "What word is this: /m/ /æ/ /p/?",
        "fa": "این صداها چه واژه‌ای می‌سازند؟"
      },
      {
        "speaker": "Learner",
        "en": "Map.",
        "fa": "map."
      },
      {
        "speaker": "Teacher",
        "en": "How many sounds do you hear?",
        "fa": "چند صدا می‌شنوی؟"
      },
      {
        "speaker": "Learner",
        "en": "Three sounds.",
        "fa": "سه صدا."
      }
    ],
    "reading": {
      "title": "کارت‌های واژه",
      "text": "A cat is on a bed. A dog has a red hat. The sun is hot. Sam has a pen and a map."
    },
    "listening": {
      "title": "سه صدا، یک واژه",
      "script": "/k/ /æ/ /t/ — cat. /p/ /e/ /n/ — pen. /m/ /æ/ /p/ — map. /s/ /ʌ/ /n/ — sun.",
      "instruction": "ابتدا صداها را بدون دیدن واژه گوش کن و حدس بزن؛ سپس واژه کامل را تکرار کن."
    },
    "questions": [
      {
        "skill": "language",
        "prompt": "Which word has the CVC pattern?",
        "options": [
          "cat",
          "tree",
          "school"
        ],
        "answer": 0,
        "feedback": "cat سه حرف با الگوی همخوان، واکه و همخوان دارد."
      },
      {
        "skill": "reading",
        "prompt": "در واژه pen، کدام حرف واکه است؟",
        "options": [
          "p",
          "e",
          "n"
        ],
        "answer": 1,
        "feedback": "حرف e واکه میانی واژه pen است."
      }
    ],
    "production": {
      "title": "ساخت سه واژه",
      "prompt": "سه واژه CVC بنویس. زیر هر حرف، صدای آن را ثبت کن و در پایان واژه را در یک جمله کوتاه به کار ببر.",
      "scaffold": "Word: ____\nSounds: /__/ + /__/ + /__/\nSentence: ____",
      "model": "cat → /k/ + /æ/ + /t/ → The cat is big. pen → /p/ + /e/ + /n/ → I have a pen."
    },
    "speaking": {
      "prompt": "واژه‌های cat، pen و sun را ابتدا با صداهای جدا و سپس پیوسته بخوان.",
      "model": "/k/ /æ/ /t/ — cat. /p/ /e/ /n/ — pen. /s/ /ʌ/ /n/ — sun."
    },
    "mastery": [
      "می‌توانم جایگاه همخوان و واکه را در CVC تشخیص بدهم.",
      "می‌توانم سه صدای ساده را به یک واژه وصل کنم.",
      "می‌توانم واژه CVC را در جمله کوتاه بخوانم."
    ],
    "review": [
      "a0-02-04",
      "a0-03-02",
      "a0-03-03"
    ]
  },
"a0-03-02":{
    "id": "a0-03-02",
    "level": "A0",
    "title": "کلمات پرتکرار و استثناها",
    "objective": "در پایان درس می‌توانی چند واژه پرتکرار را در جمله تشخیص بدهی و بدانی که بعضی واژه‌ها از الگوی ساده صداخوانی پیروی نمی‌کنند.",
    "explanation": [
      "در متن‌های ساده، واژه‌هایی مانند I، the، is، are، one و two بارها دیده می‌شوند. شناخت سریع این واژه‌ها خواندن جمله را آسان‌تر می‌کند.",
      "بعضی واژه‌ها املایی دارند که از روی صدا به‌راحتی حدس زده نمی‌شود؛ برای نمونه one و two را باید با دیدن، شنیدن و استفاده در جمله یاد گرفت.",
      "واژه پرتکرار را تنها به‌صورت فهرست حفظ نکن. آن را در یک عبارت یا جمله بخوان تا هم شکل نوشتاری و هم کاربردش در ذهنت بماند."
    ],
    "pattern": "I · the · is · are · one · two",
    "commonError": "the را با یک تلفظ ثابت در همه موقعیت‌ها حفظ نکن؛ صدای آن ممکن است با توجه به واژه بعدی و لهجه کمی تغییر کند.",
    "examples": [
      {
        "en": "I see the sun.",
        "fa": "من خورشید را می‌بینم."
      },
      {
        "en": "It is one book.",
        "fa": "این یک کتاب است."
      },
      {
        "en": "Two cats are here.",
        "fa": "دو گربه اینجا هستند."
      }
    ],
    "situation": "هنگام خواندن یک کتاب تصویری، واژه‌های کوتاه و پرتکرار را سریع تشخیص می‌دهی تا بتوانی روی معنی جمله تمرکز کنی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "Read this: I see the cat.",
        "fa": "این را بخوان: I see the cat."
      },
      {
        "speaker": "Learner",
        "en": "I see the cat.",
        "fa": "من گربه را می‌بینم."
      },
      {
        "speaker": "Teacher",
        "en": "How many cats?",
        "fa": "چند گربه؟"
      },
      {
        "speaker": "Learner",
        "en": "Two cats.",
        "fa": "دو گربه."
      }
    ],
    "reading": {
      "title": "در اتاق",
      "text": "I am in the room. I see one book and two pens. The book is red. The pens are blue."
    },
    "listening": {
      "title": "واژه را در جمله پیدا کن",
      "script": "I see the sun. It is hot. I have one pen and two books. The books are on the desk.",
      "instruction": "جمله‌ها را گوش کن و هر بار که I، the، is، are، one یا two را شنیدی، آن را یادداشت کن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "How many pens are in the text?",
        "options": [
          "One",
          "Two",
          "Three"
        ],
        "answer": 1,
        "feedback": "در متن گفته شده است: two pens؛ یعنی دو خودکار."
      },
      {
        "skill": "language",
        "prompt": "کدام گزینه یک واژه پرتکرار دستوری است؟",
        "options": [
          "the",
          "elephant",
          "beautifully"
        ],
        "answer": 0,
        "feedback": "the حرف تعریف بسیار پرتکراری است که در متن‌های ساده زیاد دیده می‌شود."
      }
    ],
    "production": {
      "title": "جمله با واژه‌های پرتکرار",
      "prompt": "با دست‌کم چهار واژه از فهرست درس، سه جمله کوتاه بساز.",
      "scaffold": "Sentence 1: I ____ the ____.\nSentence 2: It is ____.\nSentence 3: I have one ____ and two ____.",
      "model": "I see the sun. It is hot. I have one pen and two books."
    },
    "speaking": {
      "prompt": "متن کوتاه را با صدای بلند بخوان و واژه‌های I، the، is، are، one و two را واضح ادا کن.",
      "model": "I am in the room. I see one book and two pens. The book is red."
    },
    "mastery": [
      "می‌توانم واژه‌های I، the، is و are را در جمله تشخیص بدهم.",
      "می‌توانم one و two را درست بخوانم و به کار ببرم.",
      "می‌توانم واژه‌های پرتکرار را در متن کوتاه سریع‌تر تشخیص بدهم."
    ],
    "review": [
      "a0-03-01",
      "a0-03-03",
      "a0-03-04"
    ]
  },
"a0-03-03":{
    "id": "a0-03-03",
    "level": "A0",
    "title": "هجی‌کردن و دیکته",
    "objective": "در پایان درس می‌توانی واژه‌های آشنای کوتاه را از روی شنیدن بنویسی، املای آن‌ها را بررسی کنی و اشتباه را اصلاح کنی.",
    "explanation": [
      "دیکته یعنی واژه را می‌شنوی و شکل نوشتاری آن را ثبت می‌کنی. ابتدا به کل واژه گوش بده، سپس صداهای آن را جدا کن و حروف مناسب را بنویس.",
      "پس از نوشتن، املای خود را با نمونه درست مقایسه کن. ترتیب حروف مهم است؛ جابه‌جایی دو حرف می‌تواند واژه دیگری بسازد یا واژه را ناخوانا کند.",
      "همه واژه‌های انگلیسی دقیقاً همان‌طور که شنیده می‌شوند نوشته نمی‌شوند؛ در سطح آغازین با واژه‌های آشنا شروع کن و شکل نوشتاری آن‌ها را بارها در متن ببین."
    ],
    "pattern": "Listen → Segment → Write → Check",
    "commonError": "برای نوشتن dog، حروف D-O-G را به ترتیب ثبت کن؛ صدای واژه را با حروف فارسی جایگزین نکن.",
    "examples": [
      {
        "en": "Please spell “cat”.",
        "fa": "لطفاً cat را هجی کن."
      },
      {
        "en": "I have a pen.",
        "fa": "من یک خودکار دارم."
      },
      {
        "en": "The dog is big.",
        "fa": "سگ بزرگ است."
      }
    ],
    "situation": "معلم سه واژه آشنا را می‌خواند. تو آن‌ها را بدون نگاه‌کردن می‌نویسی و سپس با کارت پاسخ مقایسه می‌کنی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "Listen and write: dog.",
        "fa": "گوش کن و بنویس: dog."
      },
      {
        "speaker": "Learner",
        "en": "D-O-G.",
        "fa": "D-O-G."
      },
      {
        "speaker": "Teacher",
        "en": "Check the letters.",
        "fa": "حروف را بررسی کن."
      },
      {
        "speaker": "Learner",
        "en": "The spelling is correct.",
        "fa": "املای آن درست است."
      }
    ],
    "reading": {
      "title": "فهرست خرید کوتاه",
      "text": "Please buy a pen, a map and a red bag. Write the words on your list. Check each word before you go."
    },
    "listening": {
      "title": "دیکته سه واژه",
      "script": "Cat. Pen. Dog. Cat. Pen. Dog.",
      "instruction": "بدون دیدن متن، سه واژه را بنویس. سپس متن شنیداری را دوباره پخش کن و ترتیب حروف را بررسی کن."
    },
    "questions": [
      {
        "skill": "listening",
        "prompt": "Which spelling is correct for the word you hear: “pen”?",
        "options": [
          "P-E-N",
          "P-A-N",
          "P-N-E"
        ],
        "answer": 0,
        "feedback": "املای درست pen برابر P-E-N است."
      },
      {
        "skill": "language",
        "prompt": "پس از نوشتن واژه از روی شنیدن، چه کاری انجام می‌دهی؟",
        "options": [
          "ترتیب حروف را بررسی می‌کنم",
          "یک حرف تصادفی اضافه می‌کنم",
          "واژه را به فارسی می‌نویسم"
        ],
        "answer": 0,
        "feedback": "در مرحله Check املای نوشته‌شده را با نمونه درست مقایسه می‌کنی."
      }
    ],
    "production": {
      "title": "دفترچه دیکته",
      "prompt": "از یک نفر بخواه cat، pen و dog را بخواند. آن‌ها را بنویس، سپس املایت را بررسی و هر خطا را اصلاح کن.",
      "scaffold": "1. ____ → corrected: ____\n2. ____ → corrected: ____\n3. ____ → corrected: ____",
      "model": "cat → C-A-T; pen → P-E-N; dog → D-O-G."
    },
    "speaking": {
      "prompt": "هر سه واژه را هجی کن و سپس خود واژه را یک‌بار روان بخوان.",
      "model": "C-A-T, cat. P-E-N, pen. D-O-G, dog."
    },
    "mastery": [
      "می‌توانم واژه آشنا را از روی شنیدن بنویسم.",
      "می‌توانم ترتیب حروف را با نمونه درست مقایسه کنم.",
      "می‌توانم خطای املایی را پیدا و اصلاح کنم."
    ],
    "review": [
      "a0-01-03",
      "a0-03-02",
      "a0-03-04"
    ]
  },
"a0-03-04":{
    "id": "a0-03-04",
    "level": "A0",
    "title": "خواندن عبارت و جمله",
    "objective": "در پایان درس می‌توانی واژه‌های آموخته‌شده را در عبارت و جمله کوتاه کنار هم بخوانی و معنی کلی جمله را درک کنی.",
    "explanation": [
      "پس از شناخت حرف و واژه، باید کلمات را در یک عبارت یا جمله بخوانی. جمله انگلیسی معمولاً از چپ به راست خوانده می‌شود و کلمات با فاصله از هم جدا هستند.",
      "در جمله ساده، ترتیب پایه اغلب فاعل + فعل + ادامه جمله است: The cat is big. ابتدا مشخص کن جمله درباره چه کسی یا چه چیزی است.",
      "برای فهم معنی، فقط واژه‌ها را جداگانه ترجمه نکن؛ رابطه آن‌ها را هم ببین. در عبارت a red pen، صفت red پیش از اسم pen می‌آید."
    ],
    "pattern": "Subject + Verb + Complement | a + adjective + noun",
    "commonError": "در انگلیسی صفت معمولاً پیش از اسم می‌آید: a red pen، نه a pen red.",
    "examples": [
      {
        "en": "The cat is big.",
        "fa": "گربه بزرگ است."
      },
      {
        "en": "I see a red pen.",
        "fa": "من یک خودکار قرمز می‌بینم."
      },
      {
        "en": "A dog is on the bed.",
        "fa": "یک سگ روی تخت است."
      }
    ],
    "situation": "در کتاب تصویری، یک تصویر و زیر آن جمله‌ای کوتاه می‌بینی. باید جمله را بخوانی و تصویر درست را انتخاب کنی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "What can you see?",
        "fa": "چه چیزی می‌بینی؟"
      },
      {
        "speaker": "Learner",
        "en": "I see a red bag.",
        "fa": "یک کیف قرمز می‌بینم."
      },
      {
        "speaker": "Teacher",
        "en": "Where is the bag?",
        "fa": "کیف کجاست؟"
      },
      {
        "speaker": "Learner",
        "en": "It is on the bed.",
        "fa": "روی تخت است."
      }
    ],
    "reading": {
      "title": "یک اتاق ساده",
      "text": "This is my room. I have a red bag and a blue pen. The bag is on the bed. The pen is on the desk. I see a small cat."
    },
    "listening": {
      "title": "جمله را بشنو و دنبال کن",
      "script": "This is my room. I have a red bag. The bag is on the bed. I see a small cat.",
      "instruction": "هنگام شنیدن، متن را با چشم دنبال کن. بعد هر جمله را جداگانه تکرار کن و شیء یا مکان آن را مشخص کن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "Where is the red bag?",
        "options": [
          "On the bed",
          "On the desk",
          "Under the chair"
        ],
        "answer": 0,
        "feedback": "در متن آمده است: The bag is on the bed."
      },
      {
        "skill": "language",
        "prompt": "کدام عبارت ترتیب طبیعی صفت و اسم را دارد؟",
        "options": [
          "a pen red",
          "a red pen",
          "red a pen"
        ],
        "answer": 1,
        "feedback": "صفت در انگلیسی معمولاً پیش از اسم می‌آید: a red pen."
      }
    ],
    "production": {
      "title": "توصیف تصویر یا اتاق",
      "prompt": "سه جمله درباره اتاق یا وسایل اطرافت بنویس. در دست‌کم یک جمله از صفت رنگ استفاده کن.",
      "scaffold": "This is my ____.\nI have a ____ ____.\nThe ____ is on the ____.",
      "model": "This is my room. I have a blue bag. The bag is on the bed."
    },
    "speaking": {
      "prompt": "متن کوتاه را با صدای بلند بخوان و سپس سه جمله تازه درباره وسایل اطرافت بساز.",
      "model": "This is my room. I have a red bag. The bag is on the bed."
    },
    "mastery": [
      "می‌توانم عبارت کوتاه را از چپ به راست بخوانم.",
      "می‌توانم فاعل و فعل را در یک جمله ساده پیدا کنم.",
      "می‌توانم معنی کلی جمله را با توجه به ترتیب واژه‌ها بفهمم."
    ],
    "review": [
      "a0-03-01",
      "a0-03-02",
      "a0-04-01"
    ]
  },
"a0-04-01":{
    "id": "a0-04-01",
    "level": "A0",
    "title": "سلام و خداحافظی",
    "objective": "در پایان درس می‌توانی با توجه به زمان روز و میزان صمیمیت، سلام و خداحافظی مناسب را انتخاب و در گفت‌وگوی کوتاه استفاده کنی.",
    "explanation": [
      "برای شروع مکالمه در موقعیت‌های مختلف می‌توانی از Hello یا Hi استفاده کنی. Hi دوستانه‌تر و غیررسمی‌تر است؛ Hello در موقعیت‌های رسمی و روزمره کاربرد دارد.",
      "برای سلام‌کردن در زمان‌های مختلف از Good morning، Good afternoon و Good evening استفاده می‌کنیم. این عبارت‌ها برای شروع ملاقات‌اند.",
      "برای پایان مکالمه از Goodbye، Bye یا See you استفاده کن. Good night معمولاً هنگام خداحافظی در شب یا پیش از خواب گفته می‌شود، نه برای سلام‌کردن."
    ],
    "pattern": "Hello / Hi → Good morning / afternoon / evening → Bye / See you / Good night",
    "commonError": "Good night را برای سلام‌کردن به کسی که تازه می‌بینی به کار نبر؛ برای سلام عصرگاهی از Good evening استفاده کن.",
    "examples": [
      {
        "en": "Good morning, Sara.",
        "fa": "صبح بخیر، سارا."
      },
      {
        "en": "Hi, Ali! How are you?",
        "fa": "سلام علی! حالت چطور است؟"
      },
      {
        "en": "See you tomorrow. Good night!",
        "fa": "فردا می‌بینمت. شب بخیر!"
      }
    ],
    "situation": "صبح وارد کلاس می‌شوی، به معلم سلام می‌کنی و پس از پایان کلاس با دوستت خداحافظی می‌کنی.",
    "dialogue": [
      {
        "speaker": "Mina",
        "en": "Good morning, Reza.",
        "fa": "صبح بخیر، رضا."
      },
      {
        "speaker": "Reza",
        "en": "Good morning, Mina.",
        "fa": "صبح بخیر، مینا."
      },
      {
        "speaker": "Mina",
        "en": "See you after class.",
        "fa": "بعد از کلاس می‌بینمت."
      },
      {
        "speaker": "Reza",
        "en": "See you. Bye!",
        "fa": "می‌بینمت. خداحافظ!"
      }
    ],
    "reading": {
      "title": "یک روز در کلاس",
      "text": "Good morning! Sara is at school. She says hello to her teacher. After class, she says, “Goodbye. See you tomorrow.” At night, she says good night to her family."
    },
    "listening": {
      "title": "سلام مناسب را انتخاب کن",
      "script": "Good morning, teacher. Hello, Ali. Good evening, Sara. Goodbye. See you tomorrow. Good night.",
      "instruction": "عبارت‌ها را گوش کن و مشخص کن هرکدام برای شروع مکالمه‌اند یا پایان آن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "What does Sara say after class?",
        "options": [
          "Good night",
          "Goodbye. See you tomorrow.",
          "Good morning"
        ],
        "answer": 1,
        "feedback": "پس از کلاس می‌گوید Goodbye. See you tomorrow؛ یعنی خداحافظ، فردا می‌بینمت."
      },
      {
        "skill": "language",
        "prompt": "برای سلام‌کردن در یک ملاقات عصرگاهی کدام عبارت مناسب است؟",
        "options": [
          "Good night",
          "Good evening",
          "Goodbye"
        ],
        "answer": 1,
        "feedback": "Good evening برای سلام‌کردن در عصر یا اوایل شب به کار می‌رود."
      }
    ],
    "production": {
      "title": "سه موقعیت، سه عبارت",
      "prompt": "برای شروع کلاس در صبح، دیدار با دوست و پایان یک ملاقات شبانه، عبارت مناسب بنویس.",
      "scaffold": "Morning greeting: ____\nFriendly greeting: ____\nNight farewell: ____",
      "model": "Good morning, teacher. Hi, Ali! Good night. See you tomorrow."
    },
    "speaking": {
      "prompt": "یک بار سلام صبحگاهی، یک سلام دوستانه و یک خداحافظی شبانه را با آهنگ طبیعی صدا تمرین کن.",
      "model": "Good morning! Hi, Sara! Goodbye. See you tomorrow. Good night."
    },
    "mastery": [
      "می‌توانم سلام و خداحافظی را از هم تشخیص بدهم.",
      "می‌توانم Good evening را برای سلام عصرگاهی به کار ببرم.",
      "می‌دانم Good night معمولاً عبارت خداحافظی شبانه است."
    ],
    "review": [
      "a0-01-01",
      "a0-04-02",
      "a0-04-03"
    ]
  },
"a0-04-02":{
    "id": "a0-04-02",
    "level": "A0",
    "title": "احوال‌پرسی و پاسخ طبیعی",
    "objective": "در پایان درس می‌توانی حال یک نفر را بپرسی، با چند پاسخ طبیعی جواب بدهی و با یک سؤال متقابل مکالمه را ادامه بدهی.",
    "explanation": [
      "پرسش How are you? برای پرسیدن حال فرد است. پاسخ‌های رایج عبارت‌اند از I’m fine, thanks، I’m good و Not bad.",
      "برای پاسخ کامل از فعل be استفاده می‌کنیم: I am fine یا شکل کوتاه آن I’m fine. در مکالمه روزمره شکل کوتاه بسیار رایج است.",
      "برای ادامه مکالمه می‌توانی پس از پاسخ بپرسی And you? یا How about you? تا طرف مقابل هم فرصت پاسخ داشته باشد."
    ],
    "pattern": "How are you? — I’m fine, thanks. And you?",
    "commonError": "برای پاسخ به How are you? از I’m fine استفاده کن؛ My name is… پاسخ این پرسش نیست.",
    "examples": [
      {
        "en": "How are you?",
        "fa": "حالت چطور است؟"
      },
      {
        "en": "I’m fine, thank you.",
        "fa": "خوبم، ممنون."
      },
      {
        "en": "Not bad. And you?",
        "fa": "بد نیستم. تو چطور؟"
      }
    ],
    "situation": "پیش از شروع کلاس، هم‌کلاسی‌ات حالت را می‌پرسد و تو پاسخ می‌دهی و حال او را هم می‌پرسی.",
    "dialogue": [
      {
        "speaker": "Neda",
        "en": "Hi, Amir. How are you?",
        "fa": "سلام امیر. حالت چطور است؟"
      },
      {
        "speaker": "Amir",
        "en": "I’m good, thanks. And you?",
        "fa": "خوبم، ممنون. تو چطور؟"
      },
      {
        "speaker": "Neda",
        "en": "I’m fine, thank you.",
        "fa": "من خوبم، ممنون."
      },
      {
        "speaker": "Amir",
        "en": "Great!",
        "fa": "عالی!"
      }
    ],
    "reading": {
      "title": "دیدار دو دوست",
      "text": "Neda meets Amir at school. She says, “Hi! How are you?” Amir is fine. He says, “I’m good, thanks. And you?” Neda is fine, too."
    },
    "listening": {
      "title": "پاسخ‌های کوتاه",
      "script": "How are you? I’m fine, thanks. How about you? I’m good. Not bad, thank you.",
      "instruction": "پرسش را گوش کن و پس از هر مکث یکی از پاسخ‌های طبیعی را با صدای بلند تکرار کن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "How does Amir feel in the text?",
        "options": [
          "He is fine.",
          "He is angry.",
          "He is tired."
        ],
        "answer": 0,
        "feedback": "Amir می‌گوید I’m good, thanks؛ یعنی حالش خوب است."
      },
      {
        "skill": "language",
        "prompt": "کدام پاسخ برای How are you? طبیعی است؟",
        "options": [
          "I’m fine, thanks.",
          "I’m from Iran.",
          "My name is Neda."
        ],
        "answer": 0,
        "feedback": "I’m fine, thanks یک پاسخ طبیعی به پرسش درباره حال است."
      }
    ],
    "production": {
      "title": "گفت‌وگوی چهارخطی",
      "prompt": "یک گفت‌وگوی کوتاه بنویس که در آن دو نفر به هم سلام کنند، حال هم را بپرسند و پاسخ دهند.",
      "scaffold": "A: Hi! ____\nB: I’m ____, thanks. And you?\nA: I’m ____.\nB: Great!",
      "model": "A: Hi! How are you? B: I’m fine, thanks. And you? A: I’m good. B: Great!"
    },
    "speaking": {
      "prompt": "نقش هر دو نفر را اجرا کن. پرسش How are you? را با آهنگ پرسشی و پاسخ I’m fine را با آهنگ طبیعی بگو.",
      "model": "Hi! How are you? I’m fine, thanks. And you? I’m good, thank you."
    },
    "mastery": [
      "می‌توانم How are you? را درست بپرسم.",
      "می‌توانم دست‌کم دو پاسخ طبیعی به آن بدهم.",
      "می‌توانم با And you? مکالمه را ادامه بدهم."
    ],
    "review": [
      "a0-04-01",
      "a0-05-01",
      "a0-06-01"
    ]
  },
"a0-04-03":{
    "id": "a0-04-03",
    "level": "A0",
    "title": "تشکر و عذرخواهی",
    "objective": "در پایان درس می‌توانی برای درخواست مؤدبانه، تشکر، عذرخواهی و جلب توجه عبارت مناسب را در موقعیت واقعی انتخاب کنی.",
    "explanation": [
      "Please درخواست را مؤدبانه‌تر می‌کند: A glass of water, please. برای تشکر از Thank you یا شکل کوتاه Thanks استفاده می‌کنیم.",
      "در پاسخ به تشکر می‌توانی بگویی You’re welcome یا No problem. برای عذرخواهی از Sorry استفاده می‌کنیم.",
      "Excuse me معمولاً برای جلب توجه، شروع پرسش از فرد غریبه یا عبور مؤدبانه به کار می‌رود. کاربرد آن همیشه با Sorry یکسان نیست."
    ],
    "pattern": "Please = درخواست مؤدبانه · Thank you = تشکر · Sorry = عذرخواهی · Excuse me = جلب توجه",
    "commonError": "برای جلب توجه پیش از پرسیدن آدرس، Excuse me طبیعی‌تر است؛ Sorry بیشتر برای عذرخواهی بابت یک اشتباه یا مزاحمت به کار می‌رود.",
    "examples": [
      {
        "en": "A coffee, please.",
        "fa": "لطفاً یک قهوه."
      },
      {
        "en": "Thank you for your help.",
        "fa": "از کمکت ممنونم."
      },
      {
        "en": "Excuse me, where is the bus stop?",
        "fa": "ببخشید، ایستگاه اتوبوس کجاست؟"
      }
    ],
    "situation": "در یک کافه سفارش می‌دهی، از فروشنده تشکر می‌کنی و وقتی ناخواسته به کسی برخورد می‌کنی عذرخواهی می‌کنی.",
    "dialogue": [
      {
        "speaker": "Customer",
        "en": "A tea, please.",
        "fa": "لطفاً یک چای."
      },
      {
        "speaker": "Server",
        "en": "Here you are.",
        "fa": "بفرمایید."
      },
      {
        "speaker": "Customer",
        "en": "Thank you.",
        "fa": "ممنونم."
      },
      {
        "speaker": "Server",
        "en": "You’re welcome.",
        "fa": "خواهش می‌کنم."
      }
    ],
    "reading": {
      "title": "در کافه",
      "text": "Ali is in a café. He says, “A tea, please.” The server gives him tea. Ali says, “Thank you.” Later, he bumps into a person and says, “Sorry.”"
    },
    "listening": {
      "title": "عبارت مناسب را بشنو",
      "script": "Please. Thank you. You’re welcome. Excuse me. Sorry. No problem.",
      "instruction": "هر عبارت را گوش کن و کنار آن بنویس: درخواست، تشکر، پاسخ تشکر، جلب توجه یا عذرخواهی."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "What does Ali say when the server gives him tea?",
        "options": [
          "Thank you.",
          "Good night.",
          "I’m from Iran."
        ],
        "answer": 0,
        "feedback": "Ali پس از دریافت چای می‌گوید Thank you."
      },
      {
        "skill": "language",
        "prompt": "برای جلب توجه مؤدبانه یک فرد غریبه کدام عبارت مناسب است؟",
        "options": [
          "Excuse me.",
          "You’re welcome.",
          "Good night."
        ],
        "answer": 0,
        "feedback": "Excuse me برای جلب توجه و شروع یک پرسش مؤدبانه مناسب است."
      }
    ],
    "production": {
      "title": "عبارت مناسب در موقعیت",
      "prompt": "برای هر موقعیت یک عبارت انگلیسی بنویس: درخواست آب، تشکر از کمک، برخورد ناخواسته و جلب توجه برای پرسیدن سؤال.",
      "scaffold": "Request: ____\nThanks: ____\nApology: ____\nGet attention: ____",
      "model": "Water, please. / Thank you for your help. / Sorry. / Excuse me."
    },
    "speaking": {
      "prompt": "چهار موقعیت را با صدای بلند اجرا کن و عبارت درست را با لحن مؤدبانه بگو.",
      "model": "A glass of water, please. Thank you. You’re welcome. Excuse me. Sorry."
    },
    "mastery": [
      "می‌توانم درخواست را با please مؤدبانه کنم.",
      "می‌توانم Thank you و You’re welcome را در جای درست به کار ببرم.",
      "می‌توانم تفاوت کاربرد Excuse me و Sorry را تشخیص بدهم."
    ],
    "review": [
      "a0-04-01",
      "a0-04-02",
      "a0-04-04"
    ]
  },
"a0-04-04":{
    "id": "a0-04-04",
    "level": "A0",
    "title": "درخواست تکرار و کمک",
    "objective": "در پایان درس می‌توانی وقتی چیزی را نمی‌شنوی یا نمی‌فهمی، مؤدبانه درخواست تکرار، آهسته‌تر صحبت‌کردن یا کمک کنی.",
    "explanation": [
      "در مکالمه طبیعی ممکن است واژه‌ای را نشنوی. به جای سکوت یا حدس‌زدن، بگو Could you repeat that, please? یعنی «ممکن است لطفاً تکرار کنید؟»",
      "اگر سرعت صحبت زیاد است از Could you speak more slowly, please? استفاده کن. برای درخواست کمک هم می‌توانی بگویی Can you help me, please?",
      "بعد از could از شکل پایه فعل استفاده می‌کنیم: Could you repeat…? و نه Could you repeats…? واژه please لحن درخواست را مؤدبانه‌تر می‌کند."
    ],
    "pattern": "Could you + base verb …, please? | Can you help me, please?",
    "commonError": "بعد از could فعل را به شکل پایه بیاور: Could you repeat that? نه Could you repeats that?",
    "examples": [
      {
        "en": "Could you repeat that, please?",
        "fa": "ممکن است لطفاً آن را تکرار کنید؟"
      },
      {
        "en": "Could you speak more slowly?",
        "fa": "ممکن است آهسته‌تر صحبت کنید؟"
      },
      {
        "en": "Can you help me, please?",
        "fa": "می‌توانی لطفاً به من کمک کنی؟"
      }
    ],
    "situation": "در ایستگاه، مسئول با سرعت زیاد آدرس را می‌گوید. تو از او می‌خواهی آهسته‌تر صحبت کند و نام خیابان را تکرار کند.",
    "dialogue": [
      {
        "speaker": "Visitor",
        "en": "Excuse me. Where is the station?",
        "fa": "ببخشید. ایستگاه کجاست؟"
      },
      {
        "speaker": "Local",
        "en": "Go straight and turn left.",
        "fa": "مستقیم برو و به چپ بپیچ."
      },
      {
        "speaker": "Visitor",
        "en": "Could you repeat that, please?",
        "fa": "ممکن است لطفاً تکرار کنید؟"
      },
      {
        "speaker": "Local",
        "en": "Go straight. Then turn left.",
        "fa": "مستقیم برو. سپس به چپ بپیچ."
      }
    ],
    "reading": {
      "title": "وقتی متوجه نمی‌شوی",
      "text": "Mina is in an English class. The teacher speaks quickly. Mina says, “Could you speak more slowly, please?” The teacher repeats the sentence. Mina understands and says, “Thank you.”"
    },
    "listening": {
      "title": "عبارت‌های نجات‌بخش",
      "script": "Could you repeat that, please? Could you speak more slowly? Can you help me, please? I don’t understand.",
      "instruction": "هر جمله را گوش کن و آن را با صدای بلند تکرار کن. سپس موقعیت مناسب استفاده از آن را بگو."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "Why does Mina ask the teacher to speak more slowly?",
        "options": [
          "The teacher speaks quickly.",
          "She wants to leave.",
          "She is asking the time."
        ],
        "answer": 0,
        "feedback": "معلم سریع صحبت می‌کند؛ بنابراین Mina درخواست می‌کند آهسته‌تر صحبت کند."
      },
      {
        "skill": "language",
        "prompt": "کدام جمله از نظر ساختار بعد از could درست است؟",
        "options": [
          "Could you repeats that?",
          "Could you repeat that?",
          "Could you repeating that?"
        ],
        "answer": 1,
        "feedback": "بعد از could شکل پایه فعل می‌آید: repeat."
      }
    ],
    "production": {
      "title": "عبارت مناسب را کامل کن",
      "prompt": "برای سه مشکل زیر درخواست مناسب بساز: نشنیدن واژه، سریع‌بودن صحبت و نیاز به کمک.",
      "scaffold": "I didn’t hear: Could you ____?\nToo fast: Could you ____?\nI need help: Can you ____?",
      "model": "Could you repeat that, please? Could you speak more slowly? Can you help me, please?"
    },
    "speaking": {
      "prompt": "فرض کن در کلاس چیزی را متوجه نشده‌ای. درخواست تکرار و آهسته‌تر صحبت‌کردن را با لحن مؤدبانه اجرا کن.",
      "model": "Sorry, I don’t understand. Could you repeat that, please? Could you speak more slowly?"
    },
    "mastery": [
      "می‌توانم درخواست تکرار را بیان کنم.",
      "می‌توانم از طرف مقابل بخواهم آهسته‌تر صحبت کند.",
      "می‌توانم بعد از could فعل را به شکل پایه به کار ببرم."
    ],
    "review": [
      "a0-04-02",
      "a0-04-03",
      "a0-05-01"
    ]
  },
"a0-05-01":{
    "id": "a0-05-01",
    "level": "A0",
    "title": "پرسیدن و گفتن نام",
    "objective": "در پایان درس می‌توانی نام خودت را با دو ساختار رایج معرفی کنی و نام فرد دیگری را با پرسش مناسب بپرسی.",
    "explanation": [
      "برای معرفی نام می‌توانی بگویی My name is Sara یا I’m Sara. عبارت دوم کوتاه‌تر و در مکالمه روزمره بسیار رایج است.",
      "برای پرسیدن نام از What is your name? یا شکل کوتاه What’s your name? استفاده می‌کنیم. در پاسخ می‌توانی فقط نامت را بگویی یا جمله کامل بسازی.",
      "در انگلیسی جمله به فعل نیاز دارد؛ بنابراین I’m Sara درست است، اما I Sara جمله کامل نیست. هنگام معرفی، نام شخص را با حرف بزرگ آغاز کن."
    ],
    "pattern": "What’s your name? — My name is … / I’m …",
    "commonError": "نگو I Ali؛ فعل be را فراموش نکن: I am Ali یا I’m Ali.",
    "examples": [
      {
        "en": "What is your name?",
        "fa": "نام تو چیست؟"
      },
      {
        "en": "My name is Neda.",
        "fa": "نام من ندا است."
      },
      {
        "en": "I’m Reza.",
        "fa": "من رضا هستم."
      }
    ],
    "situation": "در روز اول کلاس، هم‌کلاسی جدیدت را می‌بینی و نام یکدیگر را می‌پرسید.",
    "dialogue": [
      {
        "speaker": "Mina",
        "en": "Hello! What’s your name?",
        "fa": "سلام! اسمت چیست؟"
      },
      {
        "speaker": "Ali",
        "en": "I’m Ali. And you?",
        "fa": "من علی هستم. تو چطور؟"
      },
      {
        "speaker": "Mina",
        "en": "My name is Mina.",
        "fa": "نام من میناست."
      },
      {
        "speaker": "Ali",
        "en": "Nice to meet you, Mina.",
        "fa": "از آشنایی با تو خوشحالم، مینا."
      }
    ],
    "reading": {
      "title": "دو هم‌کلاسی جدید",
      "text": "Hello. My name is Mina. I am in English class. This is Ali. His name is Ali. We are classmates."
    },
    "listening": {
      "title": "نام را بشنو",
      "script": "What is your name? My name is Sara. I’m Reza. What’s your name? I’m Mina.",
      "instruction": "پرسش‌ها و پاسخ‌ها را گوش کن. سپس نام‌هایی را که شنیدی یادداشت کن و جمله‌ها را تکرار کن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "What is the girl’s name in the text?",
        "options": [
          "Mina",
          "Ali",
          "Sara"
        ],
        "answer": 0,
        "feedback": "در متن آمده است: My name is Mina."
      },
      {
        "skill": "language",
        "prompt": "کدام جمله برای معرفی نام درست است؟",
        "options": [
          "I name Ali.",
          "I’m Ali.",
          "I is Ali."
        ],
        "answer": 1,
        "feedback": "I’m شکل کوتاه I am است و برای معرفی نام درست به کار می‌رود."
      }
    ],
    "production": {
      "title": "معرفی نام",
      "prompt": "نام خودت را با My name is و I’m معرفی کن. سپس یک سؤال برای پرسیدن نام دوستت بنویس.",
      "scaffold": "My name is ____.\nI’m ____.\nQuestion: ____",
      "model": "My name is Sara. I’m Sara. What’s your name?"
    },
    "speaking": {
      "prompt": "نقش دو زبان‌آموز را اجرا کن؛ نام بپرس، خودت را معرفی کن و با Nice to meet you مکالمه را ادامه بده.",
      "model": "Hello! What’s your name? I’m Reza. Nice to meet you."
    },
    "mastery": [
      "می‌توانم نام خودم را با My name is معرفی کنم.",
      "می‌توانم از I’m برای معرفی کوتاه استفاده کنم.",
      "می‌توانم نام فرد دیگر را با What’s your name? بپرسم."
    ],
    "review": [
      "a0-04-02",
      "a0-05-02",
      "a0-05-04"
    ]
  },
"a0-05-02":{
    "id": "a0-05-02",
    "level": "A0",
    "title": "سن و اعداد شخصی",
    "objective": "در پایان درس می‌توانی سن خود و دیگران را با فعل be بیان کنی و سن را با پرسش How old are you? بپرسی.",
    "explanation": [
      "برای گفتن سن در انگلیسی از فعل be استفاده می‌کنیم: I am 20 years old یا شکل کوتاه I’m 20. برخلاف فارسی، در این ساختار از have استفاده نمی‌کنیم.",
      "برای پرسیدن سن می‌گوییم How old are you? پاسخ می‌تواند I’m 20 یا I’m 20 years old باشد.",
      "اعداد را با تلفظ و نوشتار تمرین کن. به تفاوت اعداد نزدیک مانند thirteen و thirty توجه ویژه داشته باش."
    ],
    "pattern": "How old are you? — I’m + number (+ years old).",
    "commonError": "برای گفتن سن نگو I have 20 years؛ در انگلیسی از be استفاده کن: I’m 20 years old.",
    "examples": [
      {
        "en": "How old are you?",
        "fa": "چند سال داری؟"
      },
      {
        "en": "I’m 20 years old.",
        "fa": "من ۲۰ سال دارم."
      },
      {
        "en": "She is 18.",
        "fa": "او ۱۸ سال دارد."
      }
    ],
    "situation": "در فرم ثبت‌نام کلاس، سن خودت را می‌نویسی و مسئول ثبت‌نام برای تأیید آن را می‌پرسد.",
    "dialogue": [
      {
        "speaker": "Staff",
        "en": "How old are you?",
        "fa": "چند سال داری؟"
      },
      {
        "speaker": "Student",
        "en": "I’m 19 years old.",
        "fa": "من ۱۹ سال دارم."
      },
      {
        "speaker": "Staff",
        "en": "Thank you.",
        "fa": "ممنون."
      },
      {
        "speaker": "Student",
        "en": "You’re welcome.",
        "fa": "خواهش می‌کنم."
      }
    ],
    "reading": {
      "title": "فرم ثبت‌نام",
      "text": "Name: Amir. Age: 19. Amir is nineteen years old. His sister is 16. She is sixteen years old."
    },
    "listening": {
      "title": "سن‌ها را تشخیص بده",
      "script": "I’m thirteen. She is thirty. He is fifteen. My brother is twenty.",
      "instruction": "عددهای شنیده‌شده را یادداشت کن. به تفاوت پایان -teen و -ty دقت کن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "How old is Amir?",
        "options": [
          "Sixteen",
          "Nineteen",
          "Thirty"
        ],
        "answer": 1,
        "feedback": "در فرم سن Amir برابر 19 است؛ یعنی nineteen."
      },
      {
        "skill": "language",
        "prompt": "کدام جمله سن را درست بیان می‌کند؟",
        "options": [
          "I have 20 years.",
          "I am 20 years old.",
          "I am have 20."
        ],
        "answer": 1,
        "feedback": "ساختار درست برای بیان سن I am … years old است."
      }
    ],
    "production": {
      "title": "اطلاعات سنی",
      "prompt": "سن خودت و سن یک نفر از اعضای خانواده را با جمله کامل بنویس.",
      "scaffold": "I’m ____ years old.\nMy ____ is ____ years old.",
      "model": "I’m 20 years old. My brother is 25 years old."
    },
    "speaking": {
      "prompt": "سن خودت را بگو و از یک نفر دیگر با How old are you? سؤال کن. عددها را واضح تلفظ کن.",
      "model": "How old are you? I’m twenty-nine years old."
    },
    "mastery": [
      "می‌توانم How old are you? را بپرسم.",
      "می‌توانم سن را با am/is بیان کنم.",
      "می‌دانم برای بیان سن از have استفاده نمی‌کنیم."
    ],
    "review": [
      "a0-05-01",
      "a0-05-03",
      "a0-06-01"
    ]
  },
"a0-05-03":{
    "id": "a0-05-03",
    "level": "A0",
    "title": "کشور، شهر و ملیت",
    "objective": "در پایان درس می‌توانی درباره کشور مبدأ، شهر محل زندگی و ملیت خود با from و live in جمله بسازی.",
    "explanation": [
      "برای گفتن اینکه اهل کجا هستی از I’m from + country استفاده می‌کنیم: I’m from Iran. نام کشور با حرف بزرگ شروع می‌شود.",
      "برای بیان محل زندگی از I live in + city/country استفاده می‌کنیم: I live in Shiraz. حرف اضافه in پیش از نام شهر یا کشور می‌آید.",
      "نام کشور و ملیت یکی نیستند: Iran نام کشور و Iranian نام ملیت است. می‌توانی بگویی I’m Iranian یا I’m from Iran."
    ],
    "pattern": "I’m from + country. | I live in + city. | I’m + nationality.",
    "commonError": "پس از I’m from نام کشور می‌آید: Iran؛ برای ملیت می‌گوییم Iranian، نه I’m Iran.",
    "examples": [
      {
        "en": "I’m from Iran.",
        "fa": "من اهل ایران هستم."
      },
      {
        "en": "I live in Shiraz.",
        "fa": "من در نهاوند زندگی می‌کنم."
      },
      {
        "en": "I’m Iranian.",
        "fa": "من ایرانی هستم."
      }
    ],
    "situation": "در یک کلاس آنلاین، زبان‌آموزان از کشورهای مختلف خودشان را معرفی می‌کنند و درباره شهر محل زندگی سؤال می‌پرسند.",
    "dialogue": [
      {
        "speaker": "Alex",
        "en": "Where are you from?",
        "fa": "اهل کجا هستی؟"
      },
      {
        "speaker": "Neda",
        "en": "I’m from Iran.",
        "fa": "من اهل ایران هستم."
      },
      {
        "speaker": "Alex",
        "en": "Where do you live?",
        "fa": "کجا زندگی می‌کنی؟"
      },
      {
        "speaker": "Neda",
        "en": "I live in Tabriz. I’m Iranian.",
        "fa": "در تبریز زندگی می‌کنم. ایرانی هستم."
      }
    ],
    "reading": {
      "title": "زبان‌آموزان کلاس",
      "text": "Neda is from Iran. She lives in Tabriz. She is Iranian. Tom is from Canada. He lives in Toronto. He is Canadian."
    },
    "listening": {
      "title": "کشور و شهر را بشنو",
      "script": "I’m from Iran. I live in Tehran. She is from Canada. She lives in Toronto. He is Turkish.",
      "instruction": "برای هر نفر کشور، شهر و ملیت را که شنیدی یادداشت کن؛ اگر شهر گفته نشد، آن را خالی بگذار."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "Where does Neda live?",
        "options": [
          "Toronto",
          "Tabriz",
          "Tehran"
        ],
        "answer": 1,
        "feedback": "در متن آمده است: She lives in Tabriz."
      },
      {
        "skill": "language",
        "prompt": "کدام عبارت برای گفتن «من اهل ایران هستم» درست است؟",
        "options": [
          "I’m from Iran.",
          "I’m from Iranian.",
          "I live from Iran."
        ],
        "answer": 0,
        "feedback": "پس از from نام کشور می‌آید: I’m from Iran."
      }
    ],
    "production": {
      "title": "کارت کشور و شهر",
      "prompt": "کشور، شهر و ملیت خودت را در سه جمله بنویس.",
      "scaffold": "I’m from ____.\nI live in ____.\nI’m ____.",
      "model": "I’m from Iran. I live in Shiraz. I’m Iranian."
    },
    "speaking": {
      "prompt": "خودت را معرفی کن و سپس از شنونده بپرس اهل کجاست و کجا زندگی می‌کند.",
      "model": "I’m from Iran. I live in Shiraz. I’m Iranian. Where are you from? Where do you live?"
    },
    "mastery": [
      "می‌توانم از I’m from برای بیان کشور مبدأ استفاده کنم.",
      "می‌توانم محل زندگی را با I live in بیان کنم.",
      "می‌توانم تفاوت نام کشور و ملیت را تشخیص بدهم."
    ],
    "review": [
      "a0-05-01",
      "a0-05-02",
      "a0-05-04"
    ]
  },
"a0-05-04":{
    "id": "a0-05-04",
    "level": "A0",
    "title": "معرفی کوتاه کامل",
    "objective": "در پایان درس می‌توانی نام، سن، کشور، شهر و یک اطلاعات ساده دیگر را در یک معرفی منسجم بیان کنی و به پرسش‌های پایه پاسخ بدهی.",
    "explanation": [
      "برای معرفی کامل، اطلاعات را به ترتیب ساده بیان کن: نام، کشور یا شهر، سن و یک نکته درباره خودت. هر اطلاعات را در جمله کامل قرار بده.",
      "از ساختارهای آموخته‌شده استفاده کن: My name is…، I’m from…، I live in… و I’m … years old. برای افزودن علاقه یا شغل، از I like… یا I’m a… استفاده کن.",
      "معرفی خوب لازم نیست طولانی باشد. جمله‌ها را کوتاه، درست و مرتبط نگه دار و برای هر جمله از فعل مناسب استفاده کن."
    ],
    "pattern": "My name is … · I’m from … · I live in … · I’m … years old.",
    "commonError": "اطلاعات را به شکل فهرست واژه‌ها ننویس؛ هر بخش را به جمله کامل با فاعل و فعل تبدیل کن.",
    "examples": [
      {
        "en": "My name is Mina.",
        "fa": "نام من میناست."
      },
      {
        "en": "I’m from Iran and I live in Shiraz.",
        "fa": "اهل ایران هستم و در شیراز زندگی می‌کنم."
      },
      {
        "en": "I’m 22 years old. I like music.",
        "fa": "۲۲ سال دارم. موسیقی دوست دارم."
      }
    ],
    "situation": "در اولین جلسه یک دوره زبان، مدرس از تو می‌خواهد خودت را معرفی کنی و به چند پرسش ساده پاسخ بدهی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "Can you introduce yourself?",
        "fa": "می‌توانی خودت را معرفی کنی؟"
      },
      {
        "speaker": "Learner",
        "en": "My name is Sara. I’m from Iran.",
        "fa": "نام من سارا است. اهل ایران هستم."
      },
      {
        "speaker": "Teacher",
        "en": "Where do you live?",
        "fa": "کجا زندگی می‌کنی؟"
      },
      {
        "speaker": "Learner",
        "en": "I live in Shiraz. I’m 22 years old.",
        "fa": "در شیراز زندگی می‌کنم. ۲۲ سال دارم."
      }
    ],
    "reading": {
      "title": "معرفی یک زبان‌آموز",
      "text": "Hello! My name is Sara. I’m from Iran and I live in Shiraz. I’m 22 years old. I’m a student. I like music and English."
    },
    "listening": {
      "title": "به معرفی گوش کن",
      "script": "Hello. My name is Amir. I’m from Iran. I live in Mashhad. I’m twenty-five years old. I’m a student.",
      "instruction": "پس از شنیدن، نام، کشور، شهر، سن و شغل گوینده را یادداشت کن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "How old is Sara?",
        "options": [
          "Twenty",
          "Twenty-two",
          "Twenty-five"
        ],
        "answer": 1,
        "feedback": "Sara می‌گوید I’m 22 years old."
      },
      {
        "skill": "language",
        "prompt": "کدام گزینه یک معرفی منسجم و درست است؟",
        "options": [
          "Name Sara, from Iran, live Shiraz.",
          "My name is Sara. I’m from Iran. I live in Shiraz.",
          "I Sara. Iran from. Shiraz live."
        ],
        "answer": 1,
        "feedback": "گزینه دوم جمله‌های کامل با فاعل و فعل مناسب دارد."
      }
    ],
    "production": {
      "title": "معرفی ۵ جمله‌ای",
      "prompt": "خودت را در ۴ تا ۶ جمله معرفی کن. از نام، کشور، شهر، سن و یک علاقه یا شغل استفاده کن.",
      "scaffold": "1. My name is ____.\n2. I’m from ____.\n3. I live in ____.\n4. I’m ____ years old.\n5. I like ____.",
      "model": "My name is Reza. I’m from Iran. I live in Shiraz. I’m 20 years old. I like music."
    },
    "speaking": {
      "prompt": "یک معرفی ۳۰ تا ۴۵ ثانیه‌ای انجام بده. بعد از معرفی، به دو پرسش What’s your name? و Where do you live? پاسخ بده.",
      "model": "Hello! My name is Reza. I’m from Iran. I live in Shiraz. I’m 20 years old. I like music."
    },
    "mastery": [
      "می‌توانم اطلاعات شخصی را در جمله‌های کامل بیان کنم.",
      "می‌توانم دست‌کم چهار جمله مرتبط را به ترتیب بگویم.",
      "می‌توانم به پرسش‌های پایه درباره نام، کشور و شهر پاسخ بدهم."
    ],
    "review": [
      "a0-05-01",
      "a0-05-02",
      "a0-05-03",
      "a0-06-01"
    ]
  },
"a0-06-01":{
    "id": "a0-06-01",
    "level": "A0",
    "title": "am، is و are",
    "objective": "در پایان درس می‌توانی با توجه به فاعل، شکل درست فعل be را در جمله خبری ساده انتخاب کنی.",
    "explanation": [
      "فعل be در زمان حال سه شکل اصلی دارد: am، is و are. با I از am، با he/she/it و اسم مفرد از is و با you/we/they و اسم جمع از are استفاده می‌کنیم.",
      "پس از فاعل، فعل be می‌آید و سپس اطلاعاتی مانند نام، شغل، حالت یا مکان قرار می‌گیرد: She is happy. They are students.",
      "شکل کوتاه در گفتار رایج است: I am → I’m، he is → he’s و we are → we’re. ابتدا شکل کامل را یاد بگیر و سپس شکل کوتاه را تمرین کن."
    ],
    "pattern": "I am · He/She/It is · You/We/They are",
    "commonError": "با I از is استفاده نکن؛ شکل درست I am است. با they نیز are می‌آید، نه is.",
    "examples": [
      {
        "en": "I am a student.",
        "fa": "من دانش‌آموز هستم."
      },
      {
        "en": "She is happy.",
        "fa": "او خوشحال است."
      },
      {
        "en": "They are friends.",
        "fa": "آن‌ها دوست هستند."
      }
    ],
    "situation": "در کلاس، مدرس از زبان‌آموزان می‌خواهد خود و دوستانشان را با یک جمله کوتاه معرفی کنند.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "Are you a student?",
        "fa": "آیا دانش‌آموز هستی؟"
      },
      {
        "speaker": "Ali",
        "en": "Yes, I am.",
        "fa": "بله."
      },
      {
        "speaker": "Teacher",
        "en": "Is Sara a student?",
        "fa": "آیا سارا دانش‌آموز است؟"
      },
      {
        "speaker": "Ali",
        "en": "Yes, she is.",
        "fa": "بله، او هست."
      }
    ],
    "reading": {
      "title": "اعضای یک کلاس",
      "text": "I am Ali. Sara is my friend. We are students. Our teacher is kind. The students are happy."
    },
    "listening": {
      "title": "فاعل را بشنو و be را انتخاب کن",
      "script": "I am Ali. She is Sara. They are students. We are friends. It is a book.",
      "instruction": "پس از شنیدن هر جمله، فاعل را مشخص کن و بگو چرا am، is یا are به کار رفته است."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "Who is kind in the text?",
        "options": [
          "The teacher",
          "Ali",
          "The students"
        ],
        "answer": 0,
        "feedback": "در متن آمده است: Our teacher is kind."
      },
      {
        "skill": "language",
        "prompt": "کدام گزینه درست است؟",
        "options": [
          "I is ready.",
          "They are friends.",
          "She am happy."
        ],
        "answer": 1,
        "feedback": "با they از are استفاده می‌کنیم: They are friends."
      }
    ],
    "production": {
      "title": "سه جمله با سه شکل be",
      "prompt": "یک جمله با I am، یک جمله با he/she is و یک جمله با we/they are بنویس.",
      "scaffold": "I am ____.\nHe/She is ____.\nWe/They are ____.",
      "model": "I am Reza. She is my sister. They are students."
    },
    "speaking": {
      "prompt": "خودت، یک نفر دیگر و یک گروه را با شکل مناسب فعل be معرفی کن.",
      "model": "I am Reza. She is my friend. We are students."
    },
    "mastery": [
      "می‌توانم am را با I به کار ببرم.",
      "می‌توانم is را با he/she/it و اسم مفرد به کار ببرم.",
      "می‌توانم are را با you/we/they و اسم جمع به کار ببرم."
    ],
    "review": [
      "a0-05-04",
      "a0-06-02",
      "a0-06-03"
    ]
  },
"a0-06-02":{
    "id": "a0-06-02",
    "level": "A0",
    "title": "جمله منفی با To Be",
    "objective": "در پایان درس می‌توانی با افزودن not جمله‌های دارای am، is و are را منفی کنی و شکل‌های کوتاه رایج را تشخیص بدهی.",
    "explanation": [
      "برای منفی‌کردن جمله‌ای که فعل be دارد، not را پس از am، is یا are قرار می‌دهیم: I am not tired.",
      "برای is و are شکل کوتاه منفی هم رایج است: is not → isn’t و are not → aren’t. شکل I am not معمولاً به صورت I’m not کوتاه می‌شود.",
      "در جمله منفی با be به فعل کمکی do یا does نیاز نداریم. فقط not را پس از خود be قرار بده."
    ],
    "pattern": "Subject + am/is/are + not + complement",
    "commonError": "برای منفی‌کردن She is happy نگو She doesn’t is happy؛ درست آن She isn’t happy است.",
    "examples": [
      {
        "en": "I am not tired.",
        "fa": "من خسته نیستم."
      },
      {
        "en": "He isn’t a teacher.",
        "fa": "او معلم نیست."
      },
      {
        "en": "We aren’t late.",
        "fa": "ما دیر نکرده‌ایم / دیر نیستیم."
      }
    ],
    "situation": "دوستت درباره وضعیت کلاس سؤال می‌کند و تو توضیح می‌دهی چه کسی حاضر یا آماده نیست.",
    "dialogue": [
      {
        "speaker": "Mina",
        "en": "Is Ali at school?",
        "fa": "آیا علی در مدرسه است؟"
      },
      {
        "speaker": "Sara",
        "en": "No, he isn’t.",
        "fa": "نه، نیست."
      },
      {
        "speaker": "Mina",
        "en": "Are you tired?",
        "fa": "آیا خسته‌ای؟"
      },
      {
        "speaker": "Sara",
        "en": "No, I’m not.",
        "fa": "نه، خسته نیستم."
      }
    ],
    "reading": {
      "title": "صبح در خانه",
      "text": "It is Monday. Ali is not at school. He is sick. His parents are not angry. They are at home with him."
    },
    "listening": {
      "title": "جمله مثبت یا منفی",
      "script": "I am not ready. She isn’t at home. They aren’t late. He is happy. We are not tired.",
      "instruction": "جمله‌ها را گوش کن و مشخص کن کدام منفی‌اند. سپس شکل کوتاه را با شکل کامل مقایسه کن."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "Why is Ali not at school?",
        "options": [
          "He is sick.",
          "He is late.",
          "He is happy."
        ],
        "answer": 0,
        "feedback": "متن می‌گوید He is sick؛ او بیمار است."
      },
      {
        "skill": "language",
        "prompt": "شکل منفی درست They are کدام است؟",
        "options": [
          "They not are",
          "They aren’t",
          "They doesn’t are"
        ],
        "answer": 1,
        "feedback": "شکل منفی are برابر are not یا aren’t است."
      }
    ],
    "production": {
      "title": "جمله‌ها را منفی کن",
      "prompt": "سه جمله مثبت بساز و آن‌ها را با not به جمله منفی تبدیل کن.",
      "scaffold": "I am ____ → I am not ____.\nShe is ____ → She isn’t ____.\nThey are ____ → They aren’t ____.",
      "model": "I am ready → I am not ready. She is tired → She isn’t tired. They are late → They aren’t late."
    },
    "speaking": {
      "prompt": "سه جمله منفی درباره خودت یا موقعیت فرضی بساز و شکل کوتاه isn’t و aren’t را تمرین کن.",
      "model": "I’m not tired. My brother isn’t at home. We aren’t late."
    },
    "mastery": [
      "می‌توانم not را پس از فعل be قرار بدهم.",
      "می‌توانم isn’t و aren’t را تشخیص بدهم.",
      "می‌دانم برای منفی‌کردن be از don’t/doesn’t استفاده نمی‌کنم."
    ],
    "review": [
      "a0-06-01",
      "a0-06-03",
      "a0-06-04"
    ]
  },
"a0-06-03":{
    "id": "a0-06-03",
    "level": "A0",
    "title": "سؤال و پاسخ کوتاه با To Be",
    "objective": "در پایان درس می‌توانی با جابه‌جایی am/is/are سؤال بله یا خیر بسازی و با پاسخ کوتاه درست جواب بدهی.",
    "explanation": [
      "برای ساخت سؤال بله/خیر با be، فعل را پیش از فاعل می‌آوریم: You are ready → Are you ready?",
      "در پاسخ کوتاه، از همان فعل be استفاده می‌کنیم: Yes, I am یا No, I’m not. با he/she از is و با they/we از are استفاده کن.",
      "در پاسخ مثبت کوتاه معمولاً شکل کامل فعل را می‌آوریم: Yes, she is. در پاسخ منفی می‌توانیم از شکل کوتاه استفاده کنیم: No, she isn’t."
    ],
    "pattern": "Am/Is/Are + subject + …? — Yes, … / No, … not.",
    "commonError": "برای سؤال با be از do استفاده نکن؛ Are you ready? درست است، نه Do you are ready?",
    "examples": [
      {
        "en": "Are you a student? — Yes, I am.",
        "fa": "آیا دانش‌آموز هستی؟ — بله."
      },
      {
        "en": "Is she at home? — No, she isn’t.",
        "fa": "آیا او خانه است؟ — نه."
      },
      {
        "en": "Are they friends? — Yes, they are.",
        "fa": "آیا آن‌ها دوست هستند؟ — بله."
      }
    ],
    "situation": "در یک گفت‌وگوی کوتاه، درباره شغل، مکان و حال دوستت سؤال می‌کنی و پاسخ کوتاه می‌دهی.",
    "dialogue": [
      {
        "speaker": "Amir",
        "en": "Are you ready?",
        "fa": "آماده‌ای؟"
      },
      {
        "speaker": "Neda",
        "en": "Yes, I am.",
        "fa": "بله."
      },
      {
        "speaker": "Amir",
        "en": "Is Sara here?",
        "fa": "سارا اینجاست؟"
      },
      {
        "speaker": "Neda",
        "en": "No, she isn’t.",
        "fa": "نه، نیست."
      }
    ],
    "reading": {
      "title": "پرسش‌های کلاس",
      "text": "The teacher asks, “Are you ready?” The students say, “Yes, we are.” The teacher asks, “Is Ali here?” The students say, “No, he isn’t.”"
    },
    "listening": {
      "title": "سؤال و پاسخ کوتاه",
      "script": "Are you ready? Yes, I am. Is she a teacher? No, she isn’t. Are they at home? Yes, they are.",
      "instruction": "پس از شنیدن هر سؤال، پاسخ کوتاه را تکرار کن و فاعل و فعل را با هم هماهنگ نگه دار."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "Are the students ready?",
        "options": [
          "Yes, they are.",
          "No, they aren’t.",
          "Yes, he is."
        ],
        "answer": 0,
        "feedback": "دانش‌آموزان پاسخ می‌دهند: Yes, we are؛ یعنی بله، آماده‌ایم."
      },
      {
        "skill": "language",
        "prompt": "کدام سؤال با be درست ساخته شده است؟",
        "options": [
          "Do you are happy?",
          "Are you happy?",
          "You are happy?"
        ],
        "answer": 1,
        "feedback": "در سؤال بله/خیر با be، فعل پیش از فاعل می‌آید: Are you happy?"
      }
    ],
    "production": {
      "title": "چهار سؤال و پاسخ",
      "prompt": "دو سؤال با is و دو سؤال با are بساز و برای هرکدام یک پاسخ کوتاه مثبت یا منفی بنویس.",
      "scaffold": "Is ____? — Yes, ____.\nIs ____? — No, ____.\nAre ____? — Yes, ____.\nAre ____? — No, ____.",
      "model": "Is Sara at home? — Yes, she is. Is Ali tired? — No, he isn’t. Are they friends? — Yes, they are. Are you late? — No, I’m not."
    },
    "speaking": {
      "prompt": "نقش پرسشگر و پاسخ‌دهنده را اجرا کن. فعل be را در ابتدای سؤال بیاور و پاسخ کوتاه هماهنگ بده.",
      "model": "Are you ready? Yes, I am. Is he a student? Yes, he is. Are they here? No, they aren’t."
    },
    "mastery": [
      "می‌توانم am/is/are را برای ساخت سؤال به ابتدای جمله بیاورم.",
      "می‌توانم پاسخ کوتاه مثبت و منفی بسازم.",
      "می‌توانم فعل پاسخ کوتاه را با فاعل هماهنگ کنم."
    ],
    "review": [
      "a0-06-01",
      "a0-06-02",
      "a0-06-04"
    ]
  },
"a0-06-04":{
    "id": "a0-06-04",
    "level": "A0",
    "title": "کاربردهای To Be در توصیف",
    "objective": "در پایان درس می‌توانی با am/is/are هویت، شغل، مکان و حالت افراد را توصیف کنی و جمله مثبت، منفی و پرسشی را از هم تشخیص بدهی.",
    "explanation": [
      "فعل be برای معرفی هویت و شغل به کار می‌رود: I am a student. برای بیان حالت یا ویژگی نیز استفاده می‌شود: She is happy.",
      "برای بیان مکان، be را با عبارت مکانی می‌آوریم: They are at home. برای شغل مفرد معمولاً a یا an پیش از نام شغل لازم است.",
      "در هر جمله ابتدا فاعل را پیدا کن و سپس am، is یا are را انتخاب کن. برای سؤال، be را جلو بیاور؛ برای منفی، not را پس از آن قرار بده."
    ],
    "pattern": "Subject + be + identity / job / adjective / place",
    "commonError": "پیش از شغل مفرد معمولاً a/an لازم است: He is a teacher، نه He is teacher.",
    "examples": [
      {
        "en": "I am a student.",
        "fa": "من دانش‌آموز هستم."
      },
      {
        "en": "She is happy.",
        "fa": "او خوشحال است."
      },
      {
        "en": "They are at home.",
        "fa": "آن‌ها در خانه هستند."
      }
    ],
    "situation": "در یک فرم کلاس، شغل و محل حضور افراد را می‌پرسی و درباره حالت آن‌ها توضیح می‌دهی.",
    "dialogue": [
      {
        "speaker": "Teacher",
        "en": "Is Reza a student?",
        "fa": "آیا رضا دانش‌آموز است؟"
      },
      {
        "speaker": "Mina",
        "en": "Yes, he is.",
        "fa": "بله."
      },
      {
        "speaker": "Teacher",
        "en": "Is he at home now?",
        "fa": "آیا او اکنون خانه است؟"
      },
      {
        "speaker": "Mina",
        "en": "No, he is at school.",
        "fa": "نه، او در مدرسه است."
      }
    ],
    "reading": {
      "title": "اعضای یک خانواده",
      "text": "My father is a driver. My mother is a teacher. They are at work. My sister is a student. She is at school. I am at home."
    },
    "listening": {
      "title": "هویت، حالت یا مکان",
      "script": "I am a student. She is happy. They are at home. He is a doctor. We are ready.",
      "instruction": "هر جمله را گوش کن و مشخص کن درباره هویت یا شغل، حالت یا مکان صحبت می‌کند."
    },
    "questions": [
      {
        "skill": "reading",
        "prompt": "Where is the sister?",
        "options": [
          "At home",
          "At school",
          "At work"
        ],
        "answer": 1,
        "feedback": "در متن آمده است: She is at school."
      },
      {
        "skill": "language",
        "prompt": "کدام جمله شغل را درست بیان می‌کند؟",
        "options": [
          "He is teacher.",
          "He are a teacher.",
          "He is a teacher."
        ],
        "answer": 2,
        "feedback": "برای شغل مفرد، a/an و شکل درست be لازم است: He is a teacher."
      }
    ],
    "production": {
      "title": "توصیف سه نفر",
      "prompt": "درباره خودت و دو نفر دیگر، شغل یا نقش، حالت یا مکان را با be بنویس.",
      "scaffold": "I am ____.\nMy ____ is a/an ____.\nThey are ____.",
      "model": "I am a student. My father is a driver. My parents are at work."
    },
    "speaking": {
      "prompt": "یک معرفی کوتاه از خودت و دو نفر از خانواده‌ات انجام بده. دست‌کم یک شغل، یک حالت و یک مکان را با be بیان کن.",
      "model": "I am Reza. I am a student. My mother is a teacher. She is at school. We are happy."
    },
    "mastery": [
      "می‌توانم be را برای هویت و شغل به کار ببرم.",
      "می‌توانم حالت و مکان را با be بیان کنم.",
      "می‌توانم در جمله‌های مثبت، منفی و پرسشی شکل درست be را انتخاب کنم."
    ],
    "review": [
      "a0-06-01",
      "a0-06-02",
      "a0-06-03",
      "a0-07-01"
    ]
  }
}
export const authoredSampleLessonCount=Object.keys(authoredSampleLessons).length
