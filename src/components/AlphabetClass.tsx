import { useMemo, useState, useEffect } from 'react'
import { Award, Volume2, Ear, RotateCcw, CheckCircle2, LockKeyhole } from 'lucide-react'

type Letter = {
  upper: string
  lower: string
  name: string
  ipa: string
  sound: string
  word: string
  meaning: string
  tip: string
}

const letters: Letter[] = [
  {upper:'A',lower:'a',name:'اِی',ipa:'/eɪ/',sound:'/æ/ مثل اَ کوتاه',word:'apple',meaning:'سیب',tip:'نام حرف «اِی» است؛ در apple صدای کوتاه /æ/ می‌دهد.'},
  {upper:'B',lower:'b',name:'بی',ipa:'/biː/',sound:'/b/ مثل ب',word:'ball',meaning:'توپ',tip:'لب‌ها را ببند و با باز کردن آن‌ها صدای /b/ بساز.'},
  {upper:'C',lower:'c',name:'سی',ipa:'/siː/',sound:'/k/ مثل ک (در بیشتر کلمات ابتدایی)',word:'cat',meaning:'گربه',tip:'در cat و cup صدای /k/ دارد.'},
  {upper:'D',lower:'d',name:'دی',ipa:'/diː/',sound:'/d/ مثل د',word:'dog',meaning:'سگ',tip:'نوک زبان پشت دندان‌های بالایی قرار می‌گیرد.'},
  {upper:'E',lower:'e',name:'ای',ipa:'/iː/',sound:'/e/ مثل اِ کوتاه',word:'egg',meaning:'تخم‌مرغ',tip:'نام حرف با صدای آن فرق دارد؛ در egg صدای کوتاه /e/ می‌شنوی.'},
  {upper:'F',lower:'f',name:'اِف',ipa:'/ɛf/',sound:'/f/ مثل ف',word:'fish',meaning:'ماهی',tip:'دندان‌های بالا را آرام روی لب پایین بگذار و هوا را عبور بده.'},
  {upper:'G',lower:'g',name:'جی',ipa:'/dʒiː/',sound:'/g/ مثل گ',word:'goat',meaning:'بز',tip:'در goat و go صدای /g/ دارد.'},
  {upper:'H',lower:'h',name:'اِیچ',ipa:'/eɪtʃ/',sound:'/h/ مثل هِ ملایم',word:'hat',meaning:'کلاه',tip:'هوا را بدون بستن کامل گلو بیرون بده.'},
  {upper:'I',lower:'i',name:'آی',ipa:'/aɪ/',sound:'/ɪ/ مثل ایِ کوتاه',word:'igloo',meaning:'خانهٔ برفی',tip:'در igloo و in صدای کوتاه /ɪ/ دارد.'},
  {upper:'J',lower:'j',name:'جِی',ipa:'/dʒeɪ/',sound:'/dʒ/ مثل ج',word:'jam',meaning:'مربا',tip:'صدای آغازین آن شبیه «ج» است.'},
  {upper:'K',lower:'k',name:'کِی',ipa:'/keɪ/',sound:'/k/ مثل ک',word:'kite',meaning:'بادبادک',tip:'صدای /k/ با برخورد کوتاه پشت زبان به سقف دهان ساخته می‌شود.'},
  {upper:'L',lower:'l',name:'اِل',ipa:'/ɛl/',sound:'/l/ مثل ل',word:'lion',meaning:'شیر',tip:'نوک زبان پشت دندان‌های بالایی را لمس می‌کند.'},
  {upper:'M',lower:'m',name:'اِم',ipa:'/ɛm/',sound:'/m/ مثل م',word:'moon',meaning:'ماه',tip:'لب‌ها بسته‌اند و صدا از بینی خارج می‌شود.'},
  {upper:'N',lower:'n',name:'اِن',ipa:'/ɛn/',sound:'/n/ مثل ن',word:'nose',meaning:'بینی',tip:'نوک زبان پشت دندان‌های بالایی قرار می‌گیرد و صدا از بینی می‌آید.'},
  {upper:'O',lower:'o',name:'اُو',ipa:'/oʊ/',sound:'/ɒ/ یا /ɑː/',word:'orange',meaning:'پرتقال',tip:'نام حرف با صدای آن در کلمه یکی نیست.'},
  {upper:'P',lower:'p',name:'پی',ipa:'/piː/',sound:'/p/ مثل پ',word:'pen',meaning:'خودکار',tip:'لب‌ها بسته می‌شوند و هوا با یک رهاسازی کوتاه بیرون می‌آید.'},
  {upper:'Q',lower:'q',name:'کیو',ipa:'/kjuː/',sound:'معمولاً /kw/ همراه u',word:'queen',meaning:'ملکه',tip:'در بسیاری از واژه‌ها q با u می‌آید.'},
  {upper:'R',lower:'r',name:'آر',ipa:'/ɑːr/',sound:'/r/ انگلیسی',word:'rabbit',meaning:'خرگوش',tip:'صدای r انگلیسی با «ر» فارسی یکسان نیست.'},
  {upper:'S',lower:'s',name:'اِس',ipa:'/ɛs/',sound:'/s/ مثل س',word:'sun',meaning:'خورشید',tip:'در sun صدای /s/ دارد.'},
  {upper:'T',lower:'t',name:'تی',ipa:'/tiː/',sound:'/t/ مثل ت',word:'top',meaning:'بالا',tip:'صدای کوتاه /t/ را واضح و بدون افزودن واکه بگو.'},
  {upper:'U',lower:'u',name:'یو',ipa:'/juː/',sound:'/ʌ/ مثل اَ در umbrella',word:'umbrella',meaning:'چتر',tip:'در umbrella صدای آغازین /ʌ/ است.'},
  {upper:'V',lower:'v',name:'وی',ipa:'/viː/',sound:'/v/',word:'van',meaning:'ون',tip:'دندان‌های بالا را روی لب پایین بگذار و با لرزش صدا هوا را عبور بده.'},
  {upper:'W',lower:'w',name:'دابل‌یو',ipa:'/ˈdʌbəl.juː/',sound:'/w/',word:'water',meaning:'آب',tip:'لب‌ها را گرد کن و سریع به حالت واکه بعدی برو.'},
  {upper:'X',lower:'x',name:'اِکس',ipa:'/ɛks/',sound:'اغلب /ks/',word:'box',meaning:'جعبه',tip:'در box معمولاً صدای /ks/ در پایان شنیده می‌شود.'},
  {upper:'Y',lower:'y',name:'وای',ipa:'/waɪ/',sound:'/j/ مثل ی',word:'yes',meaning:'بله',tip:'در yes صدای /j/ دارد.'},
  {upper:'Z',lower:'z',name:'زِد / زی',ipa:'/zed/ · /ziː/',sound:'/z/ مثل ز',word:'zoo',meaning:'باغ‌وحش',tip:'در انگلیسی بریتانیایی zed و در آمریکایی zee نامیده می‌شود.'},
]

const GROUPS = [
  { id: 0, label: 'A–E', start: 0, end: 5, titleFa: 'گروه ۱ · حروف A تا E', titleEn: 'Group 1 · Letters A to E' },
  { id: 1, label: 'F–J', start: 5, end: 10, titleFa: 'گروه ۲ · حروف F تا J', titleEn: 'Group 2 · Letters F to J' },
  { id: 2, label: 'K–O', start: 10, end: 15, titleFa: 'گروه ۳ · حروف K تا O', titleEn: 'Group 3 · Letters K to O' },
  { id: 3, label: 'P–T', start: 15, end: 20, titleFa: 'گروه ۴ · حروف P تا T', titleEn: 'Group 4 · Letters P to T' },
  { id: 4, label: 'U–Z', start: 20, end: 26, titleFa: 'گروه ۵ · حروف U تا Z', titleEn: 'Group 5 · Letters U to Z' },
]

type GroupStage = 'intro' | 'learn' | 'practice' | 'write' | 'check' | 'done'

const STORAGE_KEY = 'vazhyar-a0-alphabet-progress'

function loadProgress(): { unlocked: number; passed: number[] } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { unlocked: 0, passed: [] }
    const data = JSON.parse(raw)
    return {
      unlocked: Math.min(Math.max(0, data.unlocked ?? 0), 5),
      passed: Array.isArray(data.passed) ? data.passed.filter((n: number) => n >= 0 && n < 5) : [],
    }
  } catch {
    return { unlocked: 0, passed: [] }
  }
}

function saveProgress(unlocked: number, passed: number[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ unlocked, passed }))
  } catch {}
}

export default function AlphabetClass({ rtl, speak }: { rtl: boolean; speak: (text: string) => void }) {
  const t = (fa: string, en: string) => (rtl ? fa : en)

  const [progress, setProgress] = useState(loadProgress)
  const [groupIndex, setGroupIndex] = useState(0)
  const [stage, setStage] = useState<GroupStage>('intro')
  const [selectedInGroup, setSelectedInGroup] = useState(0)
  const [typed, setTyped] = useState('')
  const [writeChecked, setWriteChecked] = useState(false)
  const [practiceAnswer, setPracticeAnswer] = useState('')
  const [practiceChecked, setPracticeChecked] = useState(false)
  const [practiceTarget, setPracticeTarget] = useState(0)

  const [checkIndex, setCheckIndex] = useState(0)
  const [checkAnswers, setCheckAnswers] = useState<Record<number, number>>({})
  const [checkChecked, setCheckChecked] = useState(false)
  const [checkPassed, setCheckPassed] = useState(false)

  const group = GROUPS[groupIndex]
  const groupLetters = letters.slice(group.start, group.end)
  const currentLetter = groupLetters[selectedInGroup] || groupLetters[0]
  const isLocked = groupIndex > progress.unlocked
  const isPassed = progress.passed.includes(groupIndex)

  const checkQuestions = useMemo(() => {
    const qs: { promptFa: string; promptEn: string; options: string[]; answer: number; explainFa: string; explainEn: string }[] = []
    const first = groupLetters[0]
    qs.push({
      promptFa: `نام حرف ${first.upper} چیست؟`,
      promptEn: `What is the name of the letter ${first.upper}?`,
      options: [first.name, groupLetters[1]?.name || 'بی', groupLetters[2]?.name || 'سی', 'اِکس'],
      answer: 0,
      explainFa: `نام حرف ${first.upper} «${first.name}» است.`,
      explainEn: `The name of ${first.upper} is “${first.name}”.`,
    })
    if (groupLetters[1]) {
      const second = groupLetters[1]
      const distractors = groupLetters.filter((_, i) => i !== 1).map(l => l.lower).slice(0, 3)
      while (distractors.length < 3) distractors.push('x')
      const opts = [second.lower, ...distractors].sort()
      qs.push({
        promptFa: `شکل کوچک حرف ${second.upper} کدام است؟`,
        promptEn: `Which is the lowercase of ${second.upper}?`,
        options: opts,
        answer: opts.indexOf(second.lower),
        explainFa: `شکل کوچک ${second.upper} برابر ${second.lower} است.`,
        explainEn: `The lowercase of ${second.upper} is ${second.lower}.`,
      })
    }
    qs.push({
      promptFa: 'نام حرف با صدای آن در کلمه یکی است؟',
      promptEn: 'Is a letter’s name the same as its sound in a word?',
      options: ['بله، همیشه یکی است', 'خیر، اغلب فرق دارد', 'فقط برای حروف صدادار یکی است', 'فقط در انگلیسی آمریکایی یکی است'],
      answer: 1,
      explainFa: 'نام حرف (مثلاً «اِی») با صدای آن در کلمه (مثلاً /æ/ در apple) معمولاً فرق دارد. این مهم‌ترین نکته است.',
      explainEn: 'The letter name is usually different from the sound it makes in a word. This is the most important idea.',
    })
    const last = groupLetters[groupLetters.length - 1]
    qs.push({
      promptFa: `کلمهٔ کلیدی حرف ${last.upper} چیست؟`,
      promptEn: `What is the key word for the letter ${last.upper}?`,
      options: [last.word, groupLetters[0].word, groupLetters[Math.floor(groupLetters.length / 2)].word, 'book'],
      answer: 0,
      explainFa: `کلمهٔ کلیدی ${last.upper} «${last.word}» (${last.meaning}) است.`,
      explainEn: `The key word for ${last.upper} is “${last.word}”.`,
    })
    return qs
  }, [groupIndex, groupLetters])

  const checkScore = Object.keys(checkAnswers).filter(k => checkAnswers[Number(k)] === checkQuestions[Number(k)]?.answer).length
  const allCheckAnswered = Object.keys(checkAnswers).length === checkQuestions.length

  useEffect(() => {
    if (isLocked) setStage('intro')
    else if (isPassed) setStage('done')
    else setStage('intro')
    setSelectedInGroup(0)
    setTyped('')
    setWriteChecked(false)
    setPracticeAnswer('')
    setPracticeChecked(false)
    setCheckIndex(0)
    setCheckAnswers({})
    setCheckChecked(false)
    setCheckPassed(false)
    setPracticeTarget(0)
  }, [groupIndex])

  const goStage = (s: GroupStage) => {
    setStage(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startPractice = () => {
    setPracticeTarget(Math.floor(Math.random() * groupLetters.length))
    setPracticeAnswer('')
    setPracticeChecked(false)
    goStage('practice')
  }

  const nextPractice = () => {
    setPracticeTarget(i => (i + 1) % groupLetters.length)
    setPracticeAnswer('')
    setPracticeChecked(false)
  }

  const submitCheck = (optIdx: number) => {
    if (checkChecked) return
    setCheckAnswers(prev => ({ ...prev, [checkIndex]: optIdx }))
    setCheckChecked(true)
  }

  const nextCheckQ = () => {
    if (checkIndex < checkQuestions.length - 1) {
      setCheckIndex(i => i + 1)
      setCheckChecked(false)
    } else {
      const finalScore = Object.keys(checkAnswers).filter(k => checkAnswers[Number(k)] === checkQuestions[Number(k)].answer).length
      if (finalScore >= 3) {
        setCheckPassed(true)
        const newPassed = progress.passed.includes(groupIndex) ? progress.passed : [...progress.passed, groupIndex]
        const newUnlocked = Math.max(progress.unlocked, groupIndex + 1)
        setProgress({ unlocked: newUnlocked, passed: newPassed })
        saveProgress(newUnlocked, newPassed)
      }
    }
  }

  const retryCheck = () => {
    setCheckIndex(0)
    setCheckAnswers({})
    setCheckChecked(false)
    setCheckPassed(false)
  }

  return (
    <div className="a0-alphabet-class a0-alphabet-guided" dir={rtl ? 'rtl' : 'ltr'}>
      <header className="a0-guided-hero">
        <div className="a0-guided-hero-copy">
          <span>{t('درس ۱ · الفبا به روش مرحله‌ای', 'LESSON 1 · STEP-BY-STEP ALPHABET')}</span>
          <h2>{t('هر بار فقط ۵ حرف', 'Only 5 letters at a time')}</h2>
          <p>
            {t(
              'بهترین روش شروع این است که حروف را گروه گروه یاد بگیری. هر گروه را کامل یاد می‌گیری، تست می‌دهی، بعد گروه بعدی باز می‌شود.',
              'The best way to start is to learn letters in small groups. Master one group, pass its check, then unlock the next.'
            )}
          </p>
        </div>
        <div className="a0-guided-hero-art" aria-hidden="true">
          <b>Aa</b><span>Bb</span><i>Cc</i>
        </div>
      </header>

      <nav className="a0-guided-steps" aria-label={t('گروه‌های حروف', 'Letter groups')} style={{ flexWrap: 'wrap', gap: 8 }}>
        {GROUPS.map(g => {
          const locked = g.id > progress.unlocked
          const passed = progress.passed.includes(g.id)
          const active = g.id === groupIndex
          return (
            <button
              key={g.id}
              type="button"
              className={active ? 'active' : passed ? 'done' : ''}
              disabled={locked}
              onClick={() => !locked && setGroupIndex(g.id)}
              title={locked ? t('اول گروه قبلی را تمام کن', 'Finish the previous group first') : g.label}
            >
              <span>{g.id + 1}</span>
              <b>{g.label}</b>
              {locked && <LockKeyhole size={12} style={{ marginInlineStart: 4 }} />}
              {passed && !active && <CheckCircle2 size={12} style={{ marginInlineStart: 4 }} />}
            </button>
          )
        })}
      </nav>

      {isLocked && (
        <section className="a0-guided-card">
          <div className="a0-guided-finish-icon"><LockKeyhole size={28} /></div>
          <h3>{t('این گروه هنوز قفل است', 'This group is still locked')}</h3>
          <p>{t('اول گروه قبلی را تمام کن و تست آن را قبول شو.', 'Finish the previous group and pass its check first.')}</p>
          <button className="a0-guided-primary" onClick={() => setGroupIndex(progress.unlocked)}>
            {t('رفتن به گروه فعلی', 'Go to current group')} ←
          </button>
        </section>
      )}

      {!isLocked && (
        <>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '12px 0 20px', justifyContent: 'center' }}>
            {(['intro', 'learn', 'practice', 'write', 'check'] as GroupStage[]).map((s, i) => (
              <button
                key={s}
                type="button"
                className={stage === s ? 'a0-guided-primary' : 'a0-guided-secondary'}
                style={{ minHeight: 36, padding: '0 14px', fontSize: 12 }}
                onClick={() => goStage(s)}
              >
                {i + 1}. {s === 'intro' ? t('شروع', 'Start') : s === 'learn' ? t('یادگیری', 'Learn') : s === 'practice' ? t('تمرین', 'Practice') : s === 'write' ? t('نوشتن', 'Write') : t('تست', 'Check')}
              </button>
            ))}
            {isPassed && (
              <button type="button" className={stage === 'done' ? 'a0-guided-primary' : 'a0-guided-secondary'} style={{ minHeight: 36, padding: '0 14px', fontSize: 12 }} onClick={() => goStage('done')}>
                ✓ {t('تمام', 'Done')}
              </button>
            )}
          </div>

          {stage === 'intro' && (
            <section className="a0-guided-card a0-guided-intro">
              <div className="a0-guided-overline">{t(group.titleFa, group.titleEn)}</div>
              <h3 style={{ margin: '8px 0 12px' }}>
                {t(`امروز فقط این ${groupLetters.length} حرف را یاد می‌گیری`, `Today you learn only these ${groupLetters.length} letters`)}
              </h3>
              <div className="a0-guided-letter-grid" dir="ltr" style={{ marginBottom: 20 }}>
                {groupLetters.map(l => (
                  <div key={l.upper} style={{ textAlign: 'center', padding: '12px 8px', borderRadius: 12, background: 'var(--surface2, #f1eefd)' }}>
                    <b style={{ fontSize: 28 }}>{l.upper}</b>
                    <div style={{ fontSize: 18, opacity: 0.7 }}>{l.lower}</div>
                  </div>
                ))}
              </div>
              <div className="a0-guided-facts">
                <article>
                  <b className="a0-guided-fact-symbol">1</b>
                  <h3>{t('شکل را ببین', 'See the shape')}</h3>
                  <p>{t('بزرگ و کوچک هر حرف را خوب نگاه کن.', 'Look carefully at uppercase and lowercase.')}</p>
                </article>
                <article>
                  <b className="a0-guided-fact-symbol">2</b>
                  <h3>{t('نام را بشنو', 'Hear the name')}</h3>
                  <p>{t('نام حرف را با دکمهٔ بلندگو گوش بده.', 'Listen to the letter name with the speaker button.')}</p>
                </article>
                <article>
                  <b className="a0-guided-fact-symbol">3</b>
                  <h3>{t('کلمهٔ کلیدی', 'Key word')}</h3>
                  <p>{t('هر حرف یک کلمهٔ نمونه دارد تا در ذهن بماند.', 'Each letter has a key word to help it stick.')}</p>
                </article>
              </div>
              <div className="a0-guided-callout">
                <b>{t('نام حرف ≠ صدای حرف', 'Letter name ≠ letter sound')}</b>
                <span>{t('این را از همین گروه اول در ذهنت نگه دار. هنگام هجی‌کردن نام حرف را می‌گویی؛ هنگام خواندن، صدا را می‌شنوی.', 'Keep this from the first group. Spelling uses the name; reading uses the sound.')}</span>
              </div>
              <button className="a0-guided-primary" onClick={() => goStage('learn')}>
                {t('شروع یادگیری این گروه', 'Start learning this group')} ←
              </button>
            </section>
          )}

          {stage === 'learn' && (
            <section className="a0-guided-card">
              <div className="a0-guided-card-head">
                <div>
                  <span>{t('یادگیری حرف‌به‌حرف', 'LETTER BY LETTER')}</span>
                  <h3>{t(group.titleFa, group.titleEn)}</h3>
                  <p>{t('روی هر حرف بزن، نامش را بشنو و کلمهٔ کلیدی را ببین.', 'Tap each letter, hear its name and see the key word.')}</p>
                </div>
                <b>{selectedInGroup + 1}/{groupLetters.length}</b>
              </div>
              <div className="a0-guided-letter-grid" dir="ltr">
                {groupLetters.map((letter, i) => (
                  <button
                    key={letter.upper}
                    type="button"
                    className={selectedInGroup === i ? 'selected' : ''}
                    onClick={() => { setSelectedInGroup(i); setTyped(''); setWriteChecked(false) }}
                  >
                    <b>{letter.upper}</b>
                    <span>{letter.lower}</span>
                  </button>
                ))}
              </div>
              <div className="a0-guided-letter-detail" dir="ltr">
                <div className="a0-guided-glyph">
                  <b>{currentLetter.upper}</b>
                  <span>{currentLetter.lower}</span>
                </div>
                <div className="a0-guided-letter-copy" dir={rtl ? 'rtl' : 'ltr'}>
                  <small>{t('نام حرف', 'LETTER NAME')}</small>
                  <h3>{currentLetter.upper} {currentLetter.lower}</h3>
                  <p>{t('نام: ', 'Name: ')}<b>{currentLetter.name}</b></p>
                  <p>{currentLetter.tip}</p>
                  <div className="a0-guided-actions">
                    <button onClick={() => speak(currentLetter.upper)}>
                      <Volume2 size={16} />{t('شنیدن نام', 'Hear name')}
                    </button>
                    <button className="secondary" onClick={() => speak(currentLetter.word)}>
                      <Volume2 size={16} />{t('کلمهٔ کلیدی', 'Key word')}
                    </button>
                  </div>
                </div>
                <div className="a0-guided-word">
                  <b>{currentLetter.word}</b>
                  <span>{currentLetter.meaning}</span>
                  <small>{currentLetter.sound}</small>
                </div>
              </div>
              <div className="a0-guided-card-footer">
                <button className="a0-guided-secondary" disabled={selectedInGroup === 0} onClick={() => setSelectedInGroup(i => i - 1)}>
                  {t('حرف قبلی', 'Previous')}
                </button>
                {selectedInGroup < groupLetters.length - 1 ? (
                  <button className="a0-guided-primary" onClick={() => setSelectedInGroup(i => i + 1)}>
                    {t('حرف بعدی', 'Next letter')} ←
                  </button>
                ) : (
                  <button className="a0-guided-primary" onClick={startPractice}>
                    {t('رفتن به تمرین', 'Go to practice')} ←
                  </button>
                )}
              </div>
            </section>
          )}

          {stage === 'practice' && (
            <section className="a0-guided-card">
              <div className="a0-guided-card-head">
                <div>
                  <span>{t('تمرین تشخیص', 'RECOGNITION PRACTICE')}</span>
                  <h3>{t('گوش کن و حرف درست را انتخاب کن', 'Listen and choose the correct letter')}</h3>
                </div>
              </div>
              <div className="a0-guided-quiz-prompt">
                <Ear size={24} />
                <div>
                  <b>{t('نام این حرف چیست؟', 'Which letter do you hear?')}</b>
                  <span>{t('می‌توانی چند بار پخش کنی.', 'You can play it several times.')}</span>
                </div>
                <button onClick={() => speak(groupLetters[practiceTarget].upper)}>
                  <Volume2 size={17} />{t('پخش', 'Play')}
                </button>
              </div>
              <div className="a0-guided-quiz-options" dir="ltr">
                {groupLetters.map(l => (
                  <button
                    key={l.upper}
                    type="button"
                    className={practiceAnswer === l.upper ? 'selected' : ''}
                    onClick={() => { setPracticeAnswer(l.upper); setPracticeChecked(false) }}
                  >
                    {l.upper} {l.lower}
                  </button>
                ))}
              </div>
              <div className="a0-guided-card-footer">
                <button className="a0-guided-secondary" onClick={nextPractice}>
                  <RotateCcw size={15} />{t('سؤال دیگر', 'Another')}
                </button>
                <button className="a0-guided-primary" disabled={!practiceAnswer} onClick={() => setPracticeChecked(true)}>
                  {t('بررسی', 'Check')}
                </button>
              </div>
              {practiceChecked && (
                <div className={practiceAnswer === groupLetters[practiceTarget].upper ? 'a0-guided-feedback good' : 'a0-guided-feedback bad'}>
                  {practiceAnswer === groupLetters[practiceTarget].upper
                    ? t('آفرین، درست بود!', 'Correct — well done!')
                    : t('اشتباه بود. پاسخ درست: ', 'Not quite. Correct answer: ') + groupLetters[practiceTarget].upper}
                </div>
              )}
              <div className="a0-guided-card-footer" style={{ marginTop: 12 }}>
                <button className="a0-guided-primary" onClick={() => goStage('write')}>
                  {t('رفتن به نوشتن', 'Go to writing')} ←
                </button>
              </div>
            </section>
          )}

          {stage === 'write' && (
            <section className="a0-guided-card">
              <div className="a0-guided-card-head">
                <div>
                  <span>{t('تمرین نوشتن', 'WRITING PRACTICE')}</span>
                  <h3>{t('حرف بزرگ و کوچک را بنویس', 'Type uppercase and lowercase')}</h3>
                </div>
                <b>{selectedInGroup + 1}/{groupLetters.length}</b>
              </div>
              <div className="a0-guided-letter-grid" dir="ltr" style={{ marginBottom: 16 }}>
                {groupLetters.map((letter, i) => (
                  <button
                    key={letter.upper}
                    type="button"
                    className={selectedInGroup === i ? 'selected' : ''}
                    onClick={() => { setSelectedInGroup(i); setTyped(''); setWriteChecked(false) }}
                  >
                    <b>{letter.upper}</b>
                    <span>{letter.lower}</span>
                  </button>
                ))}
              </div>
              <div className="a0-guided-write-model" dir="ltr">
                <b>{currentLetter.upper}</b>
                <span>{currentLetter.lower}</span>
              </div>
              <label className="a0-guided-input">
                {t('اینجا بنویس (مثلاً A a)', 'Type here (e.g. A a)')}
                <input
                  dir="ltr"
                  value={typed}
                  onChange={e => { setTyped(e.target.value); setWriteChecked(false) }}
                  placeholder={`${currentLetter.upper} ${currentLetter.lower}`}
                />
              </label>
              <div className="a0-guided-card-footer">
                <button className="a0-guided-secondary" onClick={() => setTyped('')}>{t('پاک کردن', 'Clear')}</button>
                <button className="a0-guided-primary" disabled={!typed.trim()} onClick={() => setWriteChecked(true)}>
                  {t('بررسی نوشته', 'Check writing')}
                </button>
              </div>
              {writeChecked && (
                <div className={typed.replace(/\s/g, '') === currentLetter.upper + currentLetter.lower ? 'a0-guided-feedback good' : 'a0-guided-feedback bad'}>
                  {typed.replace(/\s/g, '') === currentLetter.upper + currentLetter.lower
                    ? t('عالی! درست نوشتی.', 'Great! Correct.')
                    : t('هنوز دقیق نیست. دوباره به نمونه نگاه کن.', 'Not exact yet. Look at the model again.')}
                </div>
              )}
              <div className="a0-guided-card-footer" style={{ marginTop: 16 }}>
                <button className="a0-guided-primary" onClick={() => { setCheckIndex(0); setCheckAnswers({}); setCheckChecked(false); setCheckPassed(false); goStage('check') }}>
                  {t('آماده تست این گروه هستم', 'I am ready for this group’s check')} ←
                </button>
              </div>
            </section>
          )}

          {stage === 'check' && (
            <section className="a0-guided-card">
              <div className="a0-guided-card-head">
                <div>
                  <span>{t('تست تسلط گروه', 'GROUP MASTERY CHECK')}</span>
                  <h3>{t(`برای باز شدن گروه بعدی حداقل ۳ از ۴ را درست جواب بده`, `Score at least 3 out of 4 to unlock the next group`)}</h3>
                </div>
                <b>{checkIndex + 1} / {checkQuestions.length}</b>
              </div>

              {!allCheckAnswered || (checkIndex < checkQuestions.length - 1) || !checkChecked ? (
                <>
                  <div className="a0-guided-quiz-prompt">
                    <LockKeyhole size={22} />
                    <div>
                      <b>{rtl ? checkQuestions[checkIndex].promptFa : checkQuestions[checkIndex].promptEn}</b>
                    </div>
                  </div>
                  <div className="a0-guided-quiz-options">
                    {checkQuestions[checkIndex].options.map((opt, i) => (
                      <button
                        key={i}
                        type="button"
                        className={checkAnswers[checkIndex] === i ? 'selected' : ''}
                        disabled={checkChecked}
                        onClick={() => submitCheck(i)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {checkChecked && (
                    <div className={checkAnswers[checkIndex] === checkQuestions[checkIndex].answer ? 'a0-guided-feedback good' : 'a0-guided-feedback bad'}>
                      {checkAnswers[checkIndex] === checkQuestions[checkIndex].answer
                        ? t('درست.', 'Correct.')
                        : (rtl ? checkQuestions[checkIndex].explainFa : checkQuestions[checkIndex].explainEn)}
                    </div>
                  )}
                  <div className="a0-guided-card-footer">
                    <button className="a0-guided-secondary" onClick={() => goStage('write')}>{t('بازگشت', 'Back')}</button>
                    <button className="a0-guided-primary" disabled={!checkChecked} onClick={nextCheckQ}>
                      {checkIndex < checkQuestions.length - 1 ? t('سؤال بعدی', 'Next question') : t('دیدن نتیجه', 'See result')} ←
                    </button>
                  </div>
                </>
              ) : (
                <div className="a0-guided-finish" style={{ paddingTop: 8 }}>
                  <div className="a0-guided-finish-icon">
                    {checkPassed ? <CheckCircle2 size={34} /> : <LockKeyhole size={34} />}
                  </div>
                  <span>{checkPassed ? t('گروه قبول شد', 'GROUP PASSED') : t('هنوز کافی نیست', 'NOT YET')}</span>
                  <h3>
                    {checkPassed
                      ? t(`آفرین! ${checkScore} از ${checkQuestions.length} درست. گروه بعدی باز شد.`, `Well done! ${checkScore}/${checkQuestions.length}. Next group unlocked.`)
                      : t(`فعلاً ${checkScore} از ${checkQuestions.length}. حداقل ۳ درست لازم است.`, `Currently ${checkScore}/${checkQuestions.length}. You need at least 3.`)}
                  </h3>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 18 }}>
                    {!checkPassed && (
                      <button className="a0-guided-primary" onClick={retryCheck}>{t('تلاش دوباره', 'Try again')}</button>
                    )}
                    {checkPassed && groupIndex < 4 && (
                      <button className="a0-guided-primary" onClick={() => setGroupIndex(groupIndex + 1)}>
                        {t('رفتن به گروه بعدی', 'Go to next group')} ←
                      </button>
                    )}
                    {checkPassed && groupIndex === 4 && (
                      <button className="a0-guided-primary" onClick={() => goStage('done')}>
                        {t('تمام الفبا را تمام کردی!', 'You finished the whole alphabet!')} ←
                      </button>
                    )}
                    <button className="a0-guided-secondary" onClick={() => goStage('learn')}>{t('مرور حروف این گروه', 'Review this group')}</button>
                  </div>
                </div>
              )}
            </section>
          )}

          {stage === 'done' && (
            <section className="a0-guided-card a0-guided-finish">
              <div className="a0-guided-finish-icon"><Award size={30} /></div>
              {progress.passed.length === 5 ? (
                <>
                  <span>{t('تمام الفبا تمام شد', 'FULL ALPHABET COMPLETE')}</span>
                  <h3>{t('هر ۵ گروه را با موفقیت پشت سر گذاشتی.', 'You successfully completed all 5 groups.')}</h3>
                  <p>
                    {t(
                      'حالا می‌توانی حروف را تشخیص بدهی، نامشان را بگویی و شکل بزرگ و کوچک را جفت کنی. این پایهٔ محکم خواندن و نوشتن انگلیسی است.',
                      'You can now recognise letters, say their names and match uppercase/lowercase. This is a solid foundation for reading and writing English.'
                    )}
                  </p>
                  <ul style={{ textAlign: rtl ? 'right' : 'left', margin: '16px auto', maxWidth: 440, lineHeight: 1.9, fontSize: 14 }}>
                    <li>✓ {t('۲۶ حرف را گروه گروه یاد گرفتی', 'You learned all 26 letters in small groups')}</li>
                    <li>✓ {t('نام حرف را از صدای آن جدا می‌کنی', 'You separate letter names from sounds')}</li>
                    <li>✓ {t('شکل بزرگ و کوچک را جفت می‌کنی', 'You match uppercase and lowercase')}</li>
                  </ul>
                </>
              ) : (
                <>
                  <span>{t('گروه تمام شد', 'GROUP COMPLETE')}</span>
                  <h3>{t(group.titleFa, group.titleEn)} — {t('قبول شدی', 'passed')}</h3>
                  <p>{t('حروف این گروه را خوب یاد گرفتی. حالا می‌توانی گروه بعدی را باز کنی.', 'You mastered this group. You can now open the next one.')}</p>
                  {groupIndex < 4 && (
                    <button className="a0-guided-primary" onClick={() => setGroupIndex(groupIndex + 1)}>
                      {t('شروع گروه بعدی', 'Start next group')} ←
                    </button>
                  )}
                </>
              )}
              <button className="a0-guided-secondary" style={{ marginTop: 12 }} onClick={() => goStage('learn')}>
                {t('مرور دوباره این گروه', 'Review this group again')}
              </button>
            </section>
          )}
        </>
      )}

      <div className="a0-guided-bottom">
        <span>
          {t('پیشرفت کلی:', 'Overall progress:')} {progress.passed.length}/5 {t('گروه', 'groups')}
        </span>
        <div style={{ display: 'flex', gap: 4 }}>
          {GROUPS.map(g => (
            <div
              key={g.id}
              style={{
                width: 18,
                height: 8,
                borderRadius: 4,
                background: progress.passed.includes(g.id)
                  ? 'var(--green, #0fb07c)'
                  : g.id <= progress.unlocked
                  ? 'var(--purple, #5b3df5)'
                  : 'var(--line, #ddd)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
