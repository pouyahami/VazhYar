import { useEffect, useState } from "react"
import { ArrowRight, BookOpen, CheckCircle2, Headphones, Mic, MicOff, PenLine, RotateCcw, Target, Volume2 } from "lucide-react"
import type { AuthoredSampleLesson } from "../data/authoredSampleLessons"
import "./AuthoredLesson.css"

type Recognition = {
  lang:string; interimResults:boolean; maxAlternatives:number
  onresult:((event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null
  onerror:((event:{error:string})=>void)|null; onend:(()=>void)|null
  start:()=>void; stop:()=>void
}
type SpeechWindow = Window & {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition}
type Props = {lesson:AuthoredSampleLesson;rtl:boolean;onBack:()=>void;onComplete:()=>void}

export default function AuthoredLesson({lesson,rtl,onBack,onComplete}:Props) {
  const t=(fa:string,en:string)=>rtl?fa:en
  const storageKey="vazhyar-authored-"+lesson.id+(lesson.level==="A1"?"-v2":"")
  const [answers,setAnswers]=useState<Record<number,number>>({})
  const [checked,setChecked]=useState<Record<number,boolean>>({})
  const [draft,setDraft]=useState("")
  const [checks,setChecks]=useState<boolean[]>([false,false,false])
  const [transcript,setTranscript]=useState("")
  const [listening,setListening]=useState(false)
  const [voiceError,setVoiceError]=useState("")
  const [recognition,setRecognition]=useState<Recognition|null>(null)
  const [hydrated,setHydrated]=useState(false)
  const [activeStage,setActiveStage]=useState("learn")
  const [selectedAlphabetIndex,setSelectedAlphabetIndex]=useState(0)
  const [visitedLetters,setVisitedLetters]=useState<Record<string,boolean>>({})
  const [listeningPlayed,setListeningPlayed]=useState(false)

  useEffect(()=>{
    try {
      const saved=JSON.parse(localStorage.getItem(storageKey)||"{}") as {draft?:string;checks?:boolean[];answers?:Record<number,number>;checked?:Record<number,boolean>;visitedLetters?:Record<string,boolean>;listeningPlayed?:boolean}
      setDraft(saved.draft||"");setChecks(saved.checks||[false,false,false]);setAnswers(saved.answers||{});setChecked(saved.checked||{});setVisitedLetters(saved.visitedLetters||{});setListeningPlayed(!!saved.listeningPlayed)
    } catch {setDraft("");setChecks([false,false,false]);setAnswers({});setChecked({})}
    setHydrated(true)
  },[storageKey])

  useEffect(()=>{
    if(!hydrated)return
    try {localStorage.setItem(storageKey,JSON.stringify({draft,checks,answers,checked,visitedLetters,listeningPlayed}))} catch {/* Storage may be unavailable. */}
  },[storageKey,draft,checks,answers,checked,visitedLetters,listeningPlayed,hydrated])

  useEffect(()=>()=>{try{recognition?.stop()}catch{/* Already stopped. */};if("speechSynthesis" in window)window.speechSynthesis.cancel()},[recognition])

  const speak=(text:string)=>{
    if(!("speechSynthesis" in window)){setVoiceError(t("پخش صوت در این مرورگر پشتیبانی نمی‌شود.","Audio playback is not supported."));return}
    window.speechSynthesis.cancel()
    const utterance=new SpeechSynthesisUtterance(text);utterance.lang="en-US";utterance.rate=lesson.level==="A0"?0.72:lesson.level==="C1"?0.9:0.82
    utterance.onerror=()=>setVoiceError(t("پخش صوت با خطا روبه‌رو شد.","Audio playback failed."))
    window.speechSynthesis.speak(utterance)
  }
  const startSpeech=()=>{
    const w=window as SpeechWindow
    const Constructor=w.SpeechRecognition||w.webkitSpeechRecognition
    if(!Constructor){setVoiceError(t("تشخیص گفتار در این مرورگر در دسترس نیست؛ می‌توانی بدون میکروفون ادامه بدهی.","Speech recognition is unavailable; you can continue without a microphone."));return}
    try {
      recognition?.stop()
      const next=new Constructor();next.lang="en-US";next.interimResults=false;next.maxAlternatives=1
      next.onresult=event=>setTranscript(event.results[0]?.[0]?.transcript||"")
      next.onerror=event=>setVoiceError(t("خطای میکروفون: ","Microphone error: ")+event.error)
      next.onend=()=>setListening(false)
      setRecognition(next);setTranscript("");setVoiceError("");next.start();setListening(true)
    } catch {setVoiceError(t("شروع میکروفون ممکن نشد؛ مجوز مرورگر را بررسی کن.","Could not start microphone; check browser permissions."));setListening(false)}
  }
  const score=lesson.questions.reduce((sum,q,i)=>sum+(checked[i]&&answers[i]===q.answer?1:0),0)
  const checkedCount=Object.values(checked).filter(Boolean).length
  const completedChecks=checks.filter(Boolean).length
  const stages=lesson.level==="A0"&&lesson.alphabet?[
    {key:"learn",title:t("شروع درس","Start"),hint:t("هدف و نکته‌های ساده","Goal & simple ideas")},
    {key:"alphabet",title:t("شناخت حروف","Letters"),hint:t("گروه‌های کوچک حروف","Small letter groups")},
    {key:"listening",title:t("گوش دادن","Listen"),hint:t("شنیدن و تکرار","Hear & repeat")},
    {key:"quiz",title:t("تمرین","Practice"),hint:t("یادآوری فعال","Active recall")},
    {key:"writing",title:t("نوشتن","Write"),hint:t("تمرین دست‌ورزی","Write it yourself")},
    {key:"mastery",title:t("جمع‌بندی","Finish"),hint:t("بررسی یادگیری","Check your learning")}
  ]:[
    {key:"learn",title:t("یادگیری","Learn"),hint:t("آموزش و مثال‌ها","Explanation & examples")},
    ...(lesson.alphabet?[{key:"alphabet",title:t("الفبا","Alphabet"),hint:t("۲۶ حرف انگلیسی","The 26 letters")}]:[]),
    {key:"context",title:t("مکالمه","Dialogue"),hint:t("موقعیت واقعی","Real-life context")},
    {key:"reading",title:t("خواندن","Reading"),hint:t("درک متن","Read & understand")},
    {key:"listening",title:t("شنیدن","Listening"),hint:t("تمرین شنیداری","Listening practice")},
    {key:"quiz",title:t("آزمون","Practice"),hint:t("سنجش یادگیری","Check understanding")},
    {key:"writing",title:t("نوشتن","Writing"),hint:t("تولید جمله","Produce language")},
    {key:"speaking",title:t("گفتار","Speaking"),hint:t("تمرین با صدای بلند","Speak aloud")},
    {key:"mastery",title:t("پایان درس","Finish"),hint:t("خودارزیابی و مرور","Mastery & review")}
  ]
  const alphabetGroupStart=Math.floor(selectedAlphabetIndex/5)*5
  const visibleAlphabet=(lesson.alphabet||[]).slice(alphabetGroupStart,alphabetGroupStart+5)
  const selectedLetter=lesson.alphabet?.[selectedAlphabetIndex]
  const activeIndex=Math.max(0,stages.findIndex(stage=>stage.key===activeStage))
  const allLettersVisited=!!lesson.alphabet&&lesson.alphabet.every(letter=>visitedLetters[letter.upper])
  const quizPassed=checkedCount===lesson.questions.length&&lesson.questions.length>0&&score/lesson.questions.length>=0.8
  const stageComplete=(index:number)=>{
    const key=stages[index]?.key
    if(key==="learn")return true
    if(key==="alphabet")return allLettersVisited
    if(key==="listening")return listeningPlayed
    if(key==="quiz")return quizPassed
    if(key==="writing")return draft.trim().length>=8
    if(key==="mastery")return completedChecks===lesson.mastery.length
    return true
  }
  const canOpenStage=(index:number)=>index<=activeIndex||stages.slice(0,index).every((_,i)=>stageComplete(i))
  const goStage=(index:number)=>{const safe=Math.max(0,Math.min(index,stages.length-1));if(canOpenStage(safe))setActiveStage(stages[safe].key)}

  return <div className="authored-lesson authored-lesson-redesigned" dir={rtl?"rtl":"ltr"}>
    <div className="authored-back-row"><button className="authored-back" onClick={onBack}><ArrowRight size={17}/>{t("بازگشت به فهرست درس‌ها","Back to lessons")}</button><span>{lesson.level} · {t("درس تعاملی","Interactive lesson")}</span></div>
    <header className="authored-hero">
      <div className="authored-kicker">{lesson.level} · {t("آموزش و تمرین مرحله‌به‌مرحله","Step-by-step lesson")}</div>
      <h1>{lesson.title}</h1><p>{lesson.objective}</p>
      <div className="authored-progress"><span>{t("پرسش‌های بررسی‌شده","Questions checked")}</span><b>{checkedCount}/{lesson.questions.length}</b><div><i style={{width:(lesson.questions.length?checkedCount/lesson.questions.length*100:0)+"%"}}/></div></div>
    </header>
    <nav className="authored-stepper" aria-label={t("مراحل درس","Lesson steps")}>
      <div className="authored-stepper-top"><div><small>{t("مرحله","STEP")} {activeIndex+1} {t("از","OF")} {stages.length}</small><strong>{stages[activeIndex].title}</strong><span>{stages[activeIndex].hint}</span></div><b>{Math.round((activeIndex+1)/stages.length*100)}%</b></div>
      <div className="authored-step-track"><i style={{width:((activeIndex+1)/stages.length*100)+"%"}}/></div>
      <div className="authored-step-list">{stages.map((stage,index)=><button type="button" key={stage.key} className={index===activeIndex?"active":index<activeIndex?"done":""} onClick={()=>goStage(index)} disabled={!canOpenStage(index)}><span>{stageComplete(index)?"✓":index+1}</span><b>{stage.title}</b></button>)}</div>
    </nav>

    {lesson.alphabet&&activeStage==="alphabet"&&<section className="authored-section authored-stage-panel">
      <div className="authored-section-heading"><BookOpen/><div><small>{t("مرجع دیداری","Visual reference")}</small><h2>{t("الفبای کامل انگلیسی","The English alphabet")}</h2></div></div>
      <p>{t("لازم نیست ۲۶ حرف را یک‌جا حفظ کنی. هر بار فقط یک گروه کوچک را ببین؛ روی حرف بزن تا نام، صدای نمونه و یک کلمه را جداگانه یاد بگیری.","You do not need to memorise all 26 letters at once. Study one small group at a time; select a letter to learn its name, sound and one example word.")}</p>
      <p className="authored-stage-hint">{t("حروف مشاهده‌شده: ","Letters explored: ")}{Object.values(visitedLetters).filter(Boolean).length}/26</p><div className="authored-alphabet-groups" dir="ltr">{Array.from({length:6},(_,i)=><button type="button" key={i} className={alphabetGroupStart===i*5?"active":""} onClick={()=>setSelectedAlphabetIndex(Math.min(i*5,25))}>{i===5?"Z":String.fromCharCode(65+i*5)+"–"+String.fromCharCode(65+Math.min(i*5+4,25))}</button>)}</div>
      <div className="authored-alphabet-grid" dir="ltr">{visibleAlphabet.map(item=><button type="button" className={"authored-letter "+(selectedLetter?.upper===item.upper?"selected":"")} key={item.upper} onClick={()=>{setSelectedAlphabetIndex((lesson.alphabet||[]).findIndex(x=>x.upper===item.upper));setVisitedLetters(v=>({...v,[item.upper]:true}))}}>
        <span className="authored-letter-pair"><b>{item.upper}</b><span>{item.lower}</span></span><small>{item.name}</small>
      </button>)}</div>
      {selectedLetter&&<div className="authored-selected-letter" dir="ltr"><div className="authored-selected-glyph"><b>{selectedLetter.upper}</b><span>{selectedLetter.lower}</span></div><div><small>{t("نام حرف","LETTER NAME")}</small><strong>{selectedLetter.name}</strong><small>{t("صدای رایج","COMMON SOUND")}</small><b>{selectedLetter.sound}</b></div><div><small>{t("کلمه نمونه","EXAMPLE WORD")}</small><strong>{selectedLetter.word}</strong><span>{selectedLetter.meaning}</span><button onClick={()=>speak(selectedLetter.name+". "+selectedLetter.word)}><Volume2 size={15}/>{t("شنیدن","Listen")}</button></div></div>}
    </section>}

    {activeStage==="learn"&&<section className="authored-section">
      <div className="authored-section-heading"><BookOpen/><div><small>01 · {t("یادگیری","Learn")}</small><h2>{t("آموزش مفهومی","Understand the lesson")}</h2></div></div>
      {lesson.explanation.map((p,i)=><p key={i}>{p}</p>)}
      <div className="authored-pattern"><small>{t("الگوی کلیدی","Key pattern")}</small><strong dir="ltr">{lesson.pattern}</strong></div>
      <div className="authored-error"><b>{t("خطای رایج فارسی‌زبان‌ها","Common Persian-speaker error")}</b><p>{lesson.commonError}</p></div>
      <div className="authored-examples">{lesson.examples.map((x,i)=><div key={i}><strong dir="ltr">{x.en}</strong><span>{x.fa}</span><button onClick={()=>speak(x.en)} aria-label={t("شنیدن مثال","Play example")}><Volume2 size={15}/></button></div>)}</div>
    </section>}

    {activeStage==="context"&&<section className="authored-section">
      <div className="authored-section-heading"><Headphones/><div><small>02 · {t("موقعیت واقعی","Real-life context")}</small><h2>{lesson.situation}</h2></div></div>
      <div className="authored-dialogue">{lesson.dialogue.map((line,i)=><div className="authored-dialogue-line" key={i}><b>{line.speaker}</b><div><strong dir="ltr">{line.en}</strong><span>{line.fa}</span></div><button onClick={()=>speak(line.en)} aria-label={t("شنیدن جمله","Play line")}><Volume2 size={15}/></button></div>)}</div>
    </section>}

    {activeStage==="reading"&&<section className="authored-section">
      <div className="authored-section-heading"><BookOpen/><div><small>03 · {t("درک مطلب","Reading")}</small><h2>{lesson.reading.title}</h2></div></div>
      <p className="authored-reading" dir="ltr">{lesson.reading.text}</p>
      <div className="authored-inline-action"><button onClick={()=>speak(lesson.reading.text)}><Volume2 size={16}/>{t("شنیدن متن با صدای مصنوعی","Listen with synthetic voice")}</button></div>
    </section>}

    {activeStage==="listening"&&<section className="authored-section">
      <div className="authored-section-heading"><Headphones/><div><small>04 · {t("درک شنیداری","Listening")}</small><h2>{lesson.listening.title}</h2></div></div>
      <p>{lesson.listening.instruction}</p><div className="authored-listening-script" dir="ltr">{lesson.listening.script}</div>
      <div className="authored-inline-action"><button onClick={()=>{setListeningPlayed(true);speak(lesson.listening.script)}}><Volume2 size={16}/>{t("پخش متن شنیداری","Play listening script")}</button><span>{t("صوت با موتور گفتار مرورگر تولید می‌شود، فایل ضبط‌شده نیست.","Audio is generated by the browser, not prerecorded.")}</span></div>
    </section>}

    {activeStage==="quiz"&&<section className="authored-section">
      <div className="authored-section-heading"><Target/><div><small>05 · {t("سنجش درک","Check understanding")}</small><h2>{t("پرسش‌های اختصاصی این درس","Lesson-specific questions")}</h2></div></div>
      {lesson.questions.map((q,i)=><div className="authored-question" key={i}>
        <div className="authored-question-meta">{q.skill==="reading"?t("خواندن","Reading"):q.skill==="listening"?t("شنیدن","Listening"):t("زبان","Language")} · {i+1}</div>
        <h3>{q.prompt}</h3><div className="authored-options">{q.options.map((o,j)=><button key={j} disabled={!!checked[i]} className={answers[i]===j?"selected":""} onClick={()=>setAnswers(a=>({...a,[i]:j}))}>{o}</button>)}</div>
        <div className="authored-question-actions"><button disabled={answers[i]===undefined||!!checked[i]} onClick={()=>setChecked(c=>({...c,[i]:true}))}>{t("بررسی پاسخ","Check answer")}</button>{checked[i]&&<button className="authored-retry" onClick={()=>{setChecked(c=>({...c,[i]:false}));setAnswers(a=>{const n={...a};delete n[i];return n})}}><RotateCcw size={14}/>{t("تلاش دوباره","Try again")}</button>}</div>
        {checked[i]&&<div className={answers[i]===q.answer?"authored-feedback correct":"authored-feedback incorrect"}><b>{answers[i]===q.answer?t("پاسخ درست است.","Correct."):t("پاسخ درست: ","Correct answer: ")+q.options[q.answer]}</b><p>{q.feedback}</p></div>}
      </div>)}
      {checkedCount===lesson.questions.length&&<div className="authored-score"><strong>{score}/{lesson.questions.length}</strong><span>{t("پاسخ درست","correct answers")}</span></div>}
    </section>}

    {activeStage==="writing"&&<section className="authored-section">
      <div className="authored-section-heading"><PenLine/><div><small>06 · {t("تولید زبان","Produce language")}</small><h2>{lesson.production.title}</h2></div></div>
      <p>{lesson.production.prompt}</p><div className="authored-scaffold" dir="ltr">{lesson.production.scaffold}</div>
      <textarea value={draft} onChange={e=>setDraft(e.target.value)} rows={7} placeholder={t("پاسخ خودت را اینجا بنویس…","Write your response here…")}/>
      <div className="authored-inline-action"><span>{t("پیش‌نویس در همین مرورگر ذخیره می‌شود.","Your draft is saved in this browser.")}</span><button onClick={()=>setDraft(lesson.production.model)}>{t("قرار دادن پاسخ نمونه","Insert model answer")}</button></div>
      <details className="authored-model"><summary>{t("نمایش پاسخ پیشنهادی","View suggested answer")}</summary><p dir="ltr">{lesson.production.model}</p></details>
    </section>}

    {activeStage==="speaking"&&<section className="authored-section">
      <div className="authored-section-heading"><Mic/><div><small>07 · {t("گفتار","Speaking")}</small><h2>{t("تمرین گفتاری فعال","Active speaking task")}</h2></div></div>
      <p>{lesson.speaking.prompt}</p><div className="authored-speaking-model" dir="ltr">{lesson.speaking.model}</div>
      <div className="authored-inline-action"><button onClick={()=>speak(lesson.speaking.model)}><Volume2 size={16}/>{t("شنیدن نمونه","Listen to model")}</button><button onClick={startSpeech} disabled={listening}><Mic size={16}/>{t("شروع تمرین با میکروفون","Start microphone practice")}</button>{listening&&<button onClick={()=>{try{recognition?.stop()}catch{};setListening(false)}}><MicOff size={16}/>{t("توقف","Stop")}</button>}</div>
      {transcript&&<div className="authored-transcript"><b>{t("متن تشخیص‌داده‌شده","Recognised speech")}</b><p dir="ltr">{transcript}</p><small>{t("این متن برای بازبینی است؛ سیستم لهجه یا کیفیت تلفظ را نمره‌گذاری نمی‌کند.","This transcript is for review; accent and pronunciation are not scored.")}</small></div>}
      {voiceError&&<p className="authored-voice-error">{voiceError}</p>}
    </section>}

    {activeStage==="mastery"&&<section className="authored-section authored-mastery">
      <div className="authored-section-heading"><CheckCircle2/><div><small>08 · {t("خودارزیابی","Self-assessment")}</small><h2>{t("آیا به هدف درس رسیده‌ای؟","Have you achieved the lesson objective?")}</h2></div></div>
      <p>{t("هر مورد را فقط وقتی علامت بزن که بتوانی آن را بدون نگاه‌کردن به آموزش انجام بدهی.","Tick each item only when you can do it without looking at the explanation.")}</p>
      {lesson.mastery.map((item,i)=><label className="authored-mastery-item" key={i}><input type="checkbox" checked={!!checks[i]} onChange={e=>setChecks(c=>c.map((v,j)=>j===i?e.target.checked:v))}/><span>{item}</span></label>)}
      <div className="authored-mastery-summary">{completedChecks}/3 {t("مهارت تأییدشده","skills confirmed")}</div>
    </section>}
    {activeStage==="mastery"&&<section className="authored-section authored-next"><b>{t("مرور پیشنهادی","Suggested review")}</b><p>{t("برای تثبیت یادگیری به موضوع‌های مرتبط برگرد.","Revisit these related topics to reinforce learning.")}</p><div>{lesson.review.map(id=><span key={id}>{id.toUpperCase()}</span>)}</div></section>}
    <div className="authored-stage-navigation">
      <button type="button" className="authored-stage-prev" onClick={()=>goStage(activeIndex-1)} disabled={activeIndex===0}>{t("مرحله قبل","Previous")}</button>
      {activeIndex<stages.length-1
        ? <button type="button" className="authored-stage-next" onClick={()=>goStage(activeIndex+1)} disabled={!stageComplete(activeIndex)}>{t("مرحله بعد","Continue")} <ArrowRight size={16}/></button>
        : <button type="button" className="authored-stage-next" onClick={()=>{if(stageComplete(activeIndex)){onComplete();onBack()}}} disabled={!stageComplete(activeIndex)}>{t("ثبت تسلط و بازگشت به مسیر یادگیری","Record mastery & return to path")} <CheckCircle2 size={16}/></button>}
    </div>
  </div>
}
