import { useMemo, useState } from 'react'
import { CheckCircle2, Award, Volume2 , BookOpen, Ear, ArrowLeftRight, RotateCcw } from 'lucide-react'

type Letter = { upper:string; lower:string; name:string; ipa:string; sound:string; word:string; meaning:string; tip:string }
const letters: Letter[] = [
{upper:'A',lower:'a',name:'اِی',ipa:'/eɪ/',sound:'/æ/ مثل اَ کوتاه',word:'apple',meaning:'سیب',tip:'نام حرف «اِی» است؛ در apple صدای کوتاه /æ/ می‌دهد.'},
{upper:'B',lower:'b',name:'بی',ipa:'/biː/',sound:'/b/ مثل ب',word:'ball',meaning:'توپ',tip:'لب‌ها را ببند و با باز کردن آن‌ها صدای /b/ بساز.'},
{upper:'C',lower:'c',name:'سی',ipa:'/siː/',sound:'/k/ یا /s/',word:'cat',meaning:'گربه',tip:'در cat صدای /k/ دارد؛ در city معمولاً /s/ دارد.'},
{upper:'D',lower:'d',name:'دی',ipa:'/diː/',sound:'/d/ مثل د',word:'dog',meaning:'سگ',tip:'نوک زبان پشت دندان‌های بالایی قرار می‌گیرد.'},
{upper:'E',lower:'e',name:'ای',ipa:'/iː/',sound:'/e/ مثل اِ کوتاه',word:'egg',meaning:'تخم‌مرغ',tip:'نام حرف با صدای آن فرق دارد؛ در egg صدای کوتاه /e/ می‌شنوی.'},
{upper:'F',lower:'f',name:'اِف',ipa:'/ɛf/',sound:'/f/ مثل ف',word:'fish',meaning:'ماهی',tip:'دندان‌های بالا را آرام روی لب پایین بگذار و هوا را عبور بده.'},
{upper:'G',lower:'g',name:'جی',ipa:'/dʒiː/',sound:'/g/ یا /dʒ/',word:'goat',meaning:'بز',tip:'در goat صدای /g/ دارد؛ در giant معمولاً /dʒ/ دارد.'},
{upper:'H',lower:'h',name:'اِیچ',ipa:'/eɪtʃ/',sound:'/h/ مثل هِ ملایم',word:'hat',meaning:'کلاه',tip:'هوا را بدون بستن کامل گلو بیرون بده.'},
{upper:'I',lower:'i',name:'آی',ipa:'/aɪ/',sound:'/ɪ/ مثل ایِ کوتاه',word:'igloo',meaning:'خانهٔ برفی',tip:'در igloo صدای کوتاه /ɪ/ دارد؛ نام حرف «آی» است.'},
{upper:'J',lower:'j',name:'جِی',ipa:'/dʒeɪ/',sound:'/dʒ/ مثل ج',word:'jam',meaning:'مربا',tip:'صدای آغازین آن شبیه «ج» است.'},
{upper:'K',lower:'k',name:'کِی',ipa:'/keɪ/',sound:'/k/ مثل ک',word:'kite',meaning:'بادبادک',tip:'صدای /k/ با برخورد کوتاه پشت زبان به سقف دهان ساخته می‌شود.'},
{upper:'L',lower:'l',name:'اِل',ipa:'/ɛl/',sound:'/l/ مثل ل',word:'lion',meaning:'شیر',tip:'نوک زبان پشت دندان‌های بالایی را لمس می‌کند.'},
{upper:'M',lower:'m',name:'اِم',ipa:'/ɛm/',sound:'/m/ مثل م',word:'moon',meaning:'ماه',tip:'لب‌ها بسته‌اند و صدا از بینی خارج می‌شود.'},
{upper:'N',lower:'n',name:'اِن',ipa:'/ɛn/',sound:'/n/ مثل ن',word:'nose',meaning:'بینی',tip:'نوک زبان پشت دندان‌های بالایی قرار می‌گیرد و صدا از بینی می‌آید.'},
{upper:'O',lower:'o',name:'اُو',ipa:'/oʊ/',sound:'/ɒ/ یا /ɑː/ در نمونه‌های مختلف',word:'orange',meaning:'پرتقال',tip:'در orange صدای واکه با نام حرف یکی نیست؛ لهجه‌ها هم تفاوت دارند.'},
{upper:'P',lower:'p',name:'پی',ipa:'/piː/',sound:'/p/ مثل پ',word:'pen',meaning:'خودکار',tip:'لب‌ها بسته می‌شوند و هوا با یک رهاسازی کوتاه بیرون می‌آید.'},
{upper:'Q',lower:'q',name:'کیو',ipa:'/kjuː/',sound:'معمولاً /kw/ همراه u',word:'queen',meaning:'ملکه',tip:'در بسیاری از واژه‌ها q با u می‌آید؛ مانند queen.'},
{upper:'R',lower:'r',name:'آر',ipa:'/ɑːr/',sound:'/r/ انگلیسی',word:'rabbit',meaning:'خرگوش',tip:'صدای r انگلیسی با «ر» فارسی یکسان نیست؛ زبان معمولاً به سقف دهان نمی‌زند.'},
{upper:'S',lower:'s',name:'اِس',ipa:'/ɛs/',sound:'/s/ مثل س یا /z/',word:'sun',meaning:'خورشید',tip:'در sun صدای /s/ دارد؛ در بعضی کلمات مثل rose صدای /z/ شنیده می‌شود.'},
{upper:'T',lower:'t',name:'تی',ipa:'/tiː/',sound:'/t/ مثل ت',word:'top',meaning:'بالا',tip:'صدای کوتاه /t/ را واضح و بدون افزودن واکه بگو.'},
{upper:'U',lower:'u',name:'یو',ipa:'/juː/',sound:'/ʌ/ یا /ʊ/ و صداهای دیگر',word:'umbrella',meaning:'چتر',tip:'در umbrella صدای آغازین /ʌ/ است؛ نام حرف «یو» است.'},
{upper:'V',lower:'v',name:'وی',ipa:'/viː/',sound:'/v/',word:'van',meaning:'ون',tip:'دندان‌های بالا را روی لب پایین بگذار و با لرزش صدا هوا را عبور بده.'},
{upper:'W',lower:'w',name:'دابل‌یو',ipa:'/ˈdʌbəl.juː/',sound:'/w/',word:'water',meaning:'آب',tip:'لب‌ها را گرد کن و سریع به حالت واکه بعدی برو.'},
{upper:'X',lower:'x',name:'اِکس',ipa:'/ɛks/',sound:'اغلب /ks/ یا /gz/',word:'box',meaning:'جعبه',tip:'در box معمولاً صدای /ks/ در پایان شنیده می‌شود.'},
{upper:'Y',lower:'y',name:'وای',ipa:'/waɪ/',sound:'/j/ یا صدای واکه',word:'yes',meaning:'بله',tip:'در yes صدای /j/ دارد؛ در happy نقش واکه‌ای دارد.'},
{upper:'Z',lower:'z',name:'زِد (بریتانیایی) / زی (آمریکایی)',ipa:'/zed/ · /ziː/',sound:'/z/ مثل ز',word:'zoo',meaning:'باغ‌وحش',tip:'نام این حرف در انگلیسی بریتانیایی zed و در آمریکایی zee است.'}
]
export default function AlphabetClass({rtl,speak}:{rtl:boolean;speak:(text:string)=>void}) {
 const [selected,setSelected]=useState(0)
 const [mode,setMode]=useState<'letters'|'write'|'quiz'>('letters')
 const [typed,setTyped]=useState('')
 const [checked,setChecked]=useState(false)
 const [quizIndex,setQuizIndex]=useState(0)
 const [quizAnswer,setQuizAnswer]=useState('')
 const [quizChecked,setQuizChecked]=useState(false)
 const current=letters[selected]
 const quiz=letters[quizIndex]
 const options=useMemo(()=>[quiz,letters[(quizIndex+4)%26],letters[(quizIndex+11)%26],letters[(quizIndex+19)%26]].sort((a,b)=>a.upper.localeCompare(b.upper)),[quizIndex])
 const t=(fa:string,en:string)=>rtl?fa:en
 const nextQuiz=()=>{setQuizIndex(i=>(i+7)%26);setQuizAnswer('');setQuizChecked(false)}
 const [stage,setStage]=useState<'intro'|'letters'|'sounds'|'practice'|'write'|'finish'>('intro')
 const groupStart=Math.floor(selected/5)*5
 const visibleLetters=letters.slice(groupStart,Math.min(groupStart+5,letters.length))
 const currentGroup=Math.floor(selected/5)
 const goStage=(next:typeof stage)=>{setStage(next);window.scrollTo({top:0,behavior:'smooth'})}
 const tStage=(fa:string,en:string)=>rtl?fa:en
 return <div className="a0-alphabet-class a0-alphabet-guided" dir={rtl?'rtl':'ltr'}>
  <header className="a0-guided-hero">
   <div className="a0-guided-hero-copy"><span>{tStage('درس ۱ · شروع از صفر','LESSON 1 · ABSOLUTE BEGINNER')}</span><h2>{tStage('امروز فقط یک کار داریم: الفبا را بشناسیم','Today, one goal: get to know the alphabet')}</h2><p>{tStage('لازم نیست از قبل چیزی بلد باشی. قدم‌به‌قدم جلو می‌رویم؛ اول شکل حروف را می‌بینی، بعد نامشان را می‌شنوی و در پایان خودت آن‌ها را تشخیص می‌دهی.','No prior knowledge is needed. We will go step by step: see the letters, hear their names, and then identify them yourself.')}</p></div>
   <div className="a0-guided-hero-art" aria-hidden="true"><b>Aa</b><span>Bb</span><i>Cc</i></div>
  </header>
  <nav className="a0-guided-steps" aria-label={tStage('مراحل درس','Lesson stages')}>
   {([{id:'intro',label:tStage('شروع','Start')},{id:'letters',label:tStage('شکل حروف','Letter shapes')},{id:'sounds',label:tStage('نام و صدا','Names & sounds')},{id:'practice',label:tStage('تمرین','Practice')},{id:'write',label:tStage('نوشتن','Writing')},{id:'finish',label:tStage('جمع‌بندی','Finish')}] as const).map((item,index)=><button key={item.id} type="button" className={stage===item.id?'active':(['intro','letters','sounds','practice','write','finish'].indexOf(stage)>index?'done':'')} onClick={()=>goStage(item.id)}><span>{index+1}</span><b>{item.label}</b></button>)}
  </nav>
  {stage==='intro'&&<section className="a0-guided-card a0-guided-intro">
   <div className="a0-guided-overline">{tStage('اول این سه نکته را بدان','THREE THINGS TO KNOW FIRST')}</div>
   <div className="a0-guided-facts">
    <article><b className="a0-guided-fact-symbol">26</b><h3>{tStage('۲۶ حرف داریم','There are 26 letters')}</h3><p>{tStage('الفبای انگلیسی از A شروع می‌شود و به Z می‌رسد.','The English alphabet starts with A and ends with Z.')}</p></article>
    <article><b className="a0-guided-fact-symbol">Aa</b><h3>{tStage('هر حرف دو شکل دارد','Each letter has two forms')}</h3><p>{tStage('A شکل بزرگ و a شکل کوچک همان حرف است.','A is uppercase; a is the lowercase form of the same letter.')}</p></article>
    <article><b className="a0-guided-fact-symbol">←</b><h3>{tStage('از چپ به راست می‌خوانیم','Read from left to right')}</h3><p>{tStage('حروف و کلمات انگلیسی از سمت چپ به سمت راست نوشته می‌شوند.','English letters and words are written from left to right.')}</p></article>
   </div>
   <div className="a0-guided-callout"><b>{tStage('قرار نیست همه‌چیز را یک‌باره حفظ کنی.','You do not need to memorise everything at once.')}</b><span>{tStage('در هر مرحله چند حرف را یاد می‌گیریم و همان‌جا تمرین می‌کنیم.','We will learn a few letters at a time and practise them immediately.')}</span></div>
   <button className="a0-guided-primary" onClick={()=>goStage('letters')}>{tStage('شروع یادگیری حروف','Start learning letters')} <span>←</span></button>
  </section>}
  {stage==='letters'&&<section className="a0-guided-card">
   <div className="a0-guided-card-head"><div><span>{tStage('مرحله ۲ · دیدن و شناختن','STEP 2 · LOOK & RECOGNISE')}</span><h3>{tStage('هر حرف بزرگ و کوچک خودش را دارد','Every letter has an uppercase and lowercase form')}</h3><p>{tStage('این بار فقط پنج حرف را با هم یاد می‌گیریم. روی هر کارت بزن تا جزئیاتش را ببینی.','Learn just five letters at a time. Select a card to explore it.')}</p></div><b>{groupStart+1}–{groupStart+visibleLetters.length} / 26</b></div>
   <div className="a0-guided-group-picker">{Array.from({length:6},(_,i)=><button key={i} className={currentGroup===i?'active':''} onClick={()=>{const n=i*5;setSelected(Math.min(n,25));setTyped('');setChecked(false)}}>{String.fromCharCode(65+i*5)}–{String.fromCharCode(65+Math.min(i*5+4,25))}</button>)}</div>
   <div className="a0-guided-letter-grid" dir="ltr">{visibleLetters.map(letter=><button key={letter.upper} type="button" className={selected===letters.indexOf(letter)?'selected':''} onClick={()=>setSelected(letters.indexOf(letter))}><b>{letter.upper}</b><span>{letter.lower}</span><small>{letters.indexOf(letter)+1}</small></button>)}</div>
   <div className="a0-guided-letter-detail" dir="ltr"><div className="a0-guided-glyph"><b>{current.upper}</b><span>{current.lower}</span></div><div className="a0-guided-letter-copy" dir={rtl?'rtl':'ltr'}><small>{tStage('حرف شماره','LETTER')} {selected+1} {tStage('از ۲۶','OF 26')}</small><h3>{current.upper} {current.lower}</h3><p>{tStage('نام این حرف: ','Letter name: ')}<b>{current.name}</b></p><p>{current.tip}</p><div className="a0-guided-actions"><button onClick={()=>speak(current.upper)}><Volume2 size={16}/>{tStage('شنیدن نام حرف','Hear letter name')}</button><button className="secondary" onClick={()=>speak(current.word)}><Volume2 size={16}/>{tStage('شنیدن کلمه نمونه','Hear example word')}</button></div></div><div className="a0-guided-word"><b>{current.word}</b><span>{current.meaning}</span><small>{current.sound}</small></div></div>
   <div className="a0-guided-card-footer"><button className="a0-guided-secondary" disabled={groupStart===0} onClick={()=>setSelected(Math.max(0,groupStart-1))}>{tStage('گروه قبلی','Previous group')}</button><button className="a0-guided-primary" onClick={()=>goStage('sounds')}>{tStage('فهمیدن نام و صدا','Understand names & sounds')} ←</button></div>
  </section>}
  {stage==='sounds'&&<section className="a0-guided-card">
   <div className="a0-guided-card-head"><div><span>{tStage('مرحله ۳ · گوش بده و مقایسه کن','STEP 3 · LISTEN & COMPARE')}</span><h3>{tStage('نام حرف با صدای آن در کلمه فرق دارد','A letter name is not always its sound')}</h3><p>{tStage('این تفاوت مهم‌ترین نکته شروع خواندن انگلیسی است.','This is one of the most important ideas when you begin reading English.')}</p></div></div>
   <div className="a0-guided-compare">
    <article><small>{tStage('نام حرف A','LETTER NAME')}</small><b>A</b><strong>{current.name}</strong><button onClick={()=>speak(current.upper)}><Volume2 size={15}/>{tStage('گوش بده','Listen')}</button></article>
    <div className="a0-guided-not-equal">≠</div>
    <article><small>{tStage('کلمه نمونه','EXAMPLE WORD')}</small><b dir="ltr">{current.word}</b><strong dir="ltr">{current.sound}</strong><button onClick={()=>speak(current.word)}><Volume2 size={15}/>{tStage('گوش بده','Listen')}</button></article>
   </div>
   <div className="a0-guided-callout"><b>{tStage('مثلاً نام A «اِی» است؛','For example, A is named “ay”,')}</b><span>{tStage('اما در apple صدای کوتاه /æ/ می‌دهد. هنگام هجی‌کردن نام حرف را می‌گویی؛ هنگام خواندن کلمه، صدای آن را می‌شنوی.','but in apple it represents /æ/. Spelling uses letter names; reading uses the sounds in words.')}</span></div>
   <div className="a0-guided-card-footer"><button className="a0-guided-secondary" onClick={()=>goStage('letters')}>{tStage('بازگشت به حروف','Back to letters')}</button><button className="a0-guided-primary" onClick={()=>goStage('practice')}>{tStage('حالا تمرین کنیم','Let’s practise')} ←</button></div>
  </section>}
  {stage==='practice'&&<section className="a0-guided-card">
   <div className="a0-guided-card-head"><div><span>{tStage('مرحله ۴ · یادآوری فعال','STEP 4 · ACTIVE RECALL')}</span><h3>{tStage('گوش کن و حرف درست را پیدا کن','Listen and choose the correct letter')}</h3><p>{tStage('اول به نام حرف گوش بده؛ بعد شکل درست را انتخاب کن.','Listen to the letter name, then choose its written form.')}</p></div></div>
   <div className="a0-guided-quiz-prompt"><Ear size={24}/><div><b>{tStage('نام این حرف چیست؟','Which letter name do you hear?')}</b><span>{tStage('برای پخش دوباره می‌توانی روی دکمه بزن.','You can replay it as many times as you need.')}</span></div><button onClick={()=>speak(quiz.upper)}><Volume2 size={17}/>{tStage('پخش نام حرف','Play name')}</button></div>
   <div className="a0-guided-quiz-options" dir="ltr">{options.map(option=><button key={option.upper} className={quizAnswer===option.upper?'selected':''} onClick={()=>{setQuizAnswer(option.upper);setQuizChecked(false)}}>{option.upper} {option.lower}</button>)}</div>
   <div className="a0-guided-card-footer"><button className="a0-guided-secondary" onClick={nextQuiz}><RotateCcw size={15}/>{tStage('سؤال دیگر','New question')}</button><button className="a0-guided-primary" disabled={!quizAnswer} onClick={()=>setQuizChecked(true)}>{tStage('بررسی پاسخ','Check answer')}</button></div>
   {quizChecked&&<div className={quizAnswer===quiz.upper?'a0-guided-feedback good':'a0-guided-feedback bad'}>{quizAnswer===quiz.upper?tStage('آفرین، درست انتخاب کردی!','Correct — well done!'):tStage('این بار درست نبود. پاسخ درست: ','Not quite. The correct answer is ')}<b>{quiz.upper} {quiz.lower}</b></div>}
  </section>}
  {stage==='write'&&<section className="a0-guided-card">
   <div className="a0-guided-card-head"><div><span>{tStage('مرحله ۵ · تمرین نوشتن','STEP 5 · WRITE')}</span><h3>{tStage('حالا خودت حروف را بنویس','Now write the letters yourself')}</h3><p>{tStage('حرف بزرگ و کوچک را دقیقاً مثل نمونه وارد کن.','Type the uppercase and lowercase forms shown in the model.')}</p></div></div>
   <div className="a0-guided-write-model" dir="ltr"><b>{current.upper}</b><span>{current.lower}</span></div>
   <label className="a0-guided-input">{tStage('حرف را اینجا بنویس','Type the letters here')}<input dir="ltr" value={typed} onChange={e=>{setTyped(e.target.value);setChecked(false)}} placeholder="A a"/></label>
   <div className="a0-guided-card-footer"><button className="a0-guided-secondary" onClick={()=>setTyped('')}>{tStage('پاک کردن','Clear')}</button><button className="a0-guided-primary" onClick={()=>setChecked(true)} disabled={!typed.trim()}>{tStage('بررسی نوشته','Check writing')}</button></div>
   {checked&&<div className={typed.replace(/\s/g,'')===current.upper+current.lower?'a0-guided-feedback good':'a0-guided-feedback bad'}>{typed.replace(/\s/g,'')===current.upper+current.lower?tStage('عالی! هر دو شکل را درست نوشتی.','Great! Both forms are correct.'):tStage('هنوز دقیق نیست؛ دوباره به نمونه نگاه کن.','Not quite. Compare with the model and try again.')}</div>}
  </section>}
  {stage==='finish'&&<section className="a0-guided-card a0-guided-finish">
   <div className="a0-guided-finish-icon"><Award size={30}/></div><span>{tStage('پایان درس اول','LESSON 1 COMPLETE')}</span><h3>{tStage('حالا می‌دانی الفبای انگلیسی چطور کار می‌کند.','You now understand how the English alphabet works.')}</h3><p>{tStage('قبل از رفتن به درس بعد، مطمئن شو می‌توانی چند حرف را تشخیص بدهی، نام حرف را از صدای آن جدا کنی و شکل بزرگ و کوچک را جفت کنی.','Before moving on, make sure you can identify letters, distinguish letter names from sounds, and match uppercase and lowercase forms.')}</p><div className="a0-guided-finish-summary"><b>26</b><span>{tStage('حرف در الفبای انگلیسی','letters in the English alphabet')}</span></div><button className="a0-guided-primary" onClick={()=>{setSelected(0);setStage('letters')}}>{tStage('مرور دوباره حروف','Review the letters')}</button>
  </section>}
  <div className="a0-guided-bottom"><button disabled={stage==='intro'} onClick={()=>goStage((['intro','letters','sounds','practice','write','finish'] as const)[Math.max(0,['intro','letters','sounds','practice','write','finish'].indexOf(stage)-1)])}>{tStage('مرحله قبل','Previous step')}</button><span>{tStage('حرف انتخاب‌شده','Selected letter')}: {current.upper} · {selected+1}/26</span><button disabled={stage==='finish'} onClick={()=>goStage((['intro','letters','sounds','practice','write','finish'] as const)[Math.min(5,['intro','letters','sounds','practice','write','finish'].indexOf(stage)+1)])}>{tStage('مرحله بعد','Next step')} ←</button></div>
 </div>
}
