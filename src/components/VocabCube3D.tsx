import { useState, useRef, useEffect, useCallback } from 'react'
import { Volume2, RotateCcw, RotateCw, CheckCircle, ArrowRight, ArrowLeft, Sparkles, BookOpen, Layers } from 'lucide-react'
import { triggerConfetti, playCelebrationSound } from '../lib/confetti'

interface VocabItem {
  id: string
  word: string
  phonetic: string
  level: 'A0' | 'A1' | 'A2' | 'B1' | 'B2'
  persian: string
  partOfSpeech: string
  exampleEn: string
  exampleFa: string
  synonyms: string[]
  antonyms: string[]
  mnemonicFa: string
}

const sampleVocabList: VocabItem[] = [
  {
    id: '1',
    word: 'Confidence',
    phonetic: '/ˈkɒn.fɪ.dəns/',
    level: 'B1',
    persian: 'اعتمادبه‌نفس، اطمینان خاطر',
    partOfSpeech: 'اسم (Noun)',
    exampleEn: 'Practice gives you the confidence to speak English fluently.',
    exampleFa: 'تمرین به تو اعتمادبه‌نفس صحبت روان انگلیسی را می‌دهد.',
    synonyms: ['Self-assurance', 'Trust', 'Certainty'],
    antonyms: ['Doubt', 'Insecurity', 'Hesitation'],
    mnemonicFa: 'تصور کن به توانایی‌هات کانکت (Connect) شدی و مطمئنی!',
  },
  {
    id: '2',
    word: 'Journey',
    phonetic: '/ˈdʒɜː.ni/',
    level: 'A2',
    persian: 'سفر، مسیر یادگیری و تجربه',
    partOfSpeech: 'اسم (Noun)',
    exampleEn: 'Learning a new language is an exciting journey.',
    exampleFa: 'یادگیری یک زبان جدید سفری هیجان‌انگیز است.',
    synonyms: ['Trip', 'Voyage', 'Expedition'],
    antonyms: ['Stagnation', 'Staying'],
    mnemonicFa: 'جرأت حرکت در مسیر نو، یعنی قدم در یک Journey جدید.',
  },
  {
    id: '3',
    word: 'Explore',
    phonetic: '/ɪkˈsplɔːr/',
    level: 'A1',
    persian: 'کاوش کردن، کشف و جستجو کردن',
    partOfSpeech: 'فعل (Verb)',
    exampleEn: 'Explore new vocabulary every single morning.',
    exampleFa: 'هر روز صبح واژه‌های جدید را کشف کن.',
    synonyms: ['Discover', 'Investigate', 'Search'],
    antonyms: ['Ignore', 'Overlook'],
    mnemonicFa: 'اکسپلور در اینستاگرام هم یعنی رفتن دنبال کشف چیزهای تازه!',
  },
  {
    id: '4',
    word: 'Welcome',
    phonetic: '/ˈwel.kəm/',
    level: 'A0',
    persian: 'خوش‌آمد، خوش آمدید گفتن',
    partOfSpeech: 'عبارت / فعل',
    exampleEn: 'Welcome to your first English class!',
    exampleFa: 'به اولین کلاس انگلیسی‌ات خوش آمدی!',
    synonyms: ['Greeting', 'Hospitality'],
    antonyms: ['Farewell', 'Dismissal'],
    mnemonicFa: 'وقتی کسی وارد خانه میشه با روی باز می‌گیم Welcome!',
  },
  {
    id: '5',
    word: 'Perseverance',
    phonetic: '/ˌpɜː.sɪˈvɪə.rəns/',
    level: 'B2',
    persian: 'پشتکار، استمرار و سرسختی در راه هدف',
    partOfSpeech: 'اسم (Noun)',
    exampleEn: 'Language fluency comes through steady perseverance.',
    exampleFa: 'تسلط زبانی از طریق پشتکار مداوم به دست می‌آید.',
    synonyms: ['Persistence', 'Dedication', 'Tenacity'],
    antonyms: ['Giving up', 'Lethargy'],
    mnemonicFa: 'پرسیدن و پیش رفتن هر روزه یعنی Perseverance داشتن.',
  },
]

export default function VocabCube3D({ rtl = true }: { rtl?: boolean }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [rotY, setRotY] = useState(0)
  const [rotX, setRotX] = useState(-10)
  const [masteredIds, setMasteredIds] = useState<string[]>([])
  const [activeLevel, setActiveLevel] = useState<string>('ALL')
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef({ x: 0, y: 0, startRotY: 0, startRotX: 0 })

  const filteredList = sampleVocabList.filter((item) => (activeLevel === 'ALL' ? true : item.level === activeLevel))
  const currentItem = filteredList[currentIndex % filteredList.length] || sampleVocabList[0]

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = 'en-US'
      u.rate = 0.95
      window.speechSynthesis.speak(u)
    }
  }, [])

  const rotateCube = (dir: 'left' | 'right' | 'up' | 'down') => {
    if (dir === 'left') setRotY((prev) => prev - 90)
    if (dir === 'right') setRotY((prev) => prev + 90)
    if (dir === 'up') setRotX((prev) => Math.min(prev + 30, 45))
    if (dir === 'down') setRotX((prev) => Math.max(prev - 30, -45))
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startRotY: rotY,
      startRotX: rotX,
    }
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return
    const deltaX = e.clientX - dragStartRef.current.x
    const deltaY = e.clientY - dragStartRef.current.y
    setRotY(dragStartRef.current.startRotY + deltaX * 0.7)
    setRotX(Math.max(-50, Math.min(50, dragStartRef.current.startRotX - deltaY * 0.5)))
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false)
    try {
      ;(e.target as HTMLElement).releasePointerCapture(e.pointerId)
    } catch {
      // ignore
    }
  }

  const handleMastery = () => {
    if (!masteredIds.includes(currentItem.id)) {
      setMasteredIds([...masteredIds, currentItem.id])
      triggerConfetti()
      playCelebrationSound()
    }
  }

  const nextWord = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredList.length)
    setRotY(0)
    setRotX(-10)
  }

  const prevWord = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredList.length) % filteredList.length)
    setRotY(0)
    setRotX(-10)
  }

  return (
    <div className="vocab-cube-section">
      <div className="vocab-cube-header">
        <div className="vocab-cube-title">
          <span className="eyebrow">
            <Sparkles size={15} /> {rtl ? 'تمرین تعاملی ۳بعدی' : '3D VOCABULARY LAB'}
          </span>
          <h2>{rtl ? 'مکعب سه‌بعدی یادگیری واژگان' : '3D Interactive Word Cube'}</h2>
          <p>
            {rtl
              ? 'مکعب را با ماوس یا لمس بچرخانید تا تمام ابعاد کلمه (تلفظ، معنی، مثال و حافظه) را ببینید.'
              : 'Rotate the cube in 3D space to explore word meaning, audio, context, and memory anchors.'}
          </p>
        </div>

        {/* Level Selector */}
        <div className="vocab-level-pills">
          {['ALL', 'A0', 'A1', 'A2', 'B1', 'B2'].map((lvl) => (
            <button
              key={lvl}
              className={`vocab-pill ${activeLevel === lvl ? 'active' : ''}`}
              onClick={() => {
                setActiveLevel(lvl)
                setCurrentIndex(0)
              }}
            >
              {lvl === 'ALL' ? (rtl ? 'همه سطوح' : 'All') : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Scene Viewport */}
      <div
        className="cube-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div className="cube-ambient-glow" />

        <div
          className="cube-3d"
          style={{
            transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
            transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
        >
          {/* FACE 1: FRONT (Word & Pronunciation) */}
          <div className="cube-face cube-front">
            <span className="face-badge">{currentItem.level}</span>
            <span className="face-indicator">{rtl ? 'وجه ۱: واژه و آواشناسی' : 'Front: Word & IPA'}</span>
            <h3 className="cube-word">{currentItem.word}</h3>
            <span className="cube-phonetic">{currentItem.phonetic}</span>

            <button
              className="cube-audio-btn"
              onClick={(e) => {
                e.stopPropagation()
                speak(currentItem.word)
              }}
            >
              <Volume2 size={20} />
              <span>{rtl ? 'شنیدن تلفظ واقعی' : 'Listen Native Audio'}</span>
            </button>

            <small className="cube-drag-tip">{rtl ? 'مکعب را برای دیدن معنی بچرخان' : 'Drag to rotate'}</small>
          </div>

          {/* FACE 2: RIGHT (Meaning & Part of Speech) */}
          <div className="cube-face cube-right">
            <span className="face-badge">{rtl ? 'معنی فارسی' : 'Meaning'}</span>
            <span className="face-indicator">{rtl ? 'وجه ۲: تعریف و نقش دستوری' : 'Right: Definition'}</span>
            <div className="cube-pos">{currentItem.partOfSpeech}</div>
            <h4 className="cube-persian-mean">{currentItem.persian}</h4>
            <div className="cube-concept-box">
              <BookOpen size={16} />
              <span>{rtl ? 'کاربرد روزمره در مکالمات و متون اداری' : 'Everyday and academic context'}</span>
            </div>
          </div>

          {/* FACE 3: BACK (Real-life Sentence & Audio) */}
          <div className="cube-face cube-back">
            <span className="face-badge">{rtl ? 'مثال واقعی' : 'Example'}</span>
            <span className="face-indicator">{rtl ? 'وجه ۳: جمله در بستر زبان' : 'Back: In Context'}</span>
            <p className="cube-sentence-en">"{currentItem.exampleEn}"</p>
            <p className="cube-sentence-fa">{currentItem.exampleFa}</p>

            <button
              className="cube-audio-btn secondary"
              onClick={(e) => {
                e.stopPropagation()
                speak(currentItem.exampleEn)
              }}
            >
              <Volume2 size={18} />
              <span>{rtl ? 'پخش جمله کامل' : 'Play Sentence'}</span>
            </button>
          </div>

          {/* FACE 4: LEFT (Synonyms & Memory Anchor) */}
          <div className="cube-face cube-left">
            <span className="face-badge">{rtl ? 'حافظه و مترادف' : 'Memory Tip'}</span>
            <span className="face-indicator">{rtl ? 'وجه ۴: تثبیت ذهنی' : 'Left: Synonyms & Tips'}</span>

            <div className="cube-synonyms">
              <small>{rtl ? 'مترادف‌ها (Synonyms):' : 'Synonyms:'}</small>
              <div className="cube-tags">
                {currentItem.synonyms.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>

            <div className="cube-mnemonic">
              <Sparkles size={16} />
              <div>
                <b>{rtl ? 'قلاب حافظه:' : 'Memory Hook:'}</b>
                <p>{currentItem.mnemonicFa}</p>
              </div>
            </div>
          </div>

          {/* Top & Bottom caps */}
          <div className="cube-face cube-top">
            <Layers size={28} />
            <span>VAZHYAR 3D VOCAB</span>
          </div>
          <div className="cube-face cube-bottom">
            <span>واژیار · یادگیری عمیق</span>
          </div>
        </div>
      </div>

      {/* Control Bar */}
      <div className="cube-controls">
        <div className="cube-rotate-btns">
          <button className="cube-tool-btn" onClick={() => rotateCube('left')} title="چرخش به چپ">
            <RotateCcw size={18} />
            <span>{rtl ? 'چرخش چپ' : 'Rotate L'}</span>
          </button>
          <button className="cube-tool-btn" onClick={() => rotateCube('right')} title="چرخش به راست">
            <RotateCw size={18} />
            <span>{rtl ? 'چرخش راست' : 'Rotate R'}</span>
          </button>
        </div>

        <button
          className={`cube-master-btn ${masteredIds.includes(currentItem.id) ? 'is-mastered' : ''}`}
          onClick={handleMastery}
        >
          <CheckCircle size={19} />
          <span>
            {masteredIds.includes(currentItem.id)
              ? rtl
                ? 'کاملاً یاد گرفتم! ✨'
                : 'Mastered! ✨'
              : rtl
              ? 'این کلمه را بلدم (ثبت امتیاز)'
              : 'Mark as Mastered'}
          </span>
        </button>

        <div className="cube-nav-btns">
          <button className="cube-nav-btn" onClick={prevWord} title="کلمه قبلی">
            <ArrowRight size={17} />
            <span>{rtl ? 'قبلی' : 'Prev'}</span>
          </button>
          <span className="cube-counter">
            {(currentIndex % filteredList.length) + 1} / {filteredList.length}
          </span>
          <button className="cube-nav-btn primary" onClick={nextWord} title="کلمه بعدی">
            <span>{rtl ? 'کلمه بعد' : 'Next'}</span>
            <ArrowLeft size={17} />
          </button>
        </div>
      </div>
    </div>
  )
}
