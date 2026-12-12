import './VazhYar3D.css'

type Props = { rtl?: boolean }

const words = [
  { text: 'hello', className: 'word-core' },
  { text: 'listen', className: 'word-listen' },
  { text: 'speak', className: 'word-speak' },
  { text: 'learn', className: 'word-learn' },
  { text: 'آینده', className: 'word-future' },
  { text: 'discover', className: 'word-discover' },
  { text: 'معنا', className: 'word-meaning' },
  { text: 'create', className: 'word-create' },
]

export default function VazhYar3D({ rtl = true }: Props) {
  return (
    <div className="vy3d-scene" aria-hidden="true">
      <div className="language-universe">
        <div className="universe-aura" />
        <div className="universe-ring ring-outer" />
        <div className="universe-ring ring-middle" />
        <div className="universe-ring ring-inner" />
        <svg className="universe-constellations" viewBox="0 0 600 600" fill="none">
          <path d="M112 192L208 122L305 174L414 112L492 218L420 340L492 438L348 492L236 424L112 468L154 322L112 192Z" />
          <path d="M208 122L236 424M305 174L348 492M154 322L420 340M112 192L492 218" />
          <circle cx="112" cy="192" r="4"/><circle cx="208" cy="122" r="5"/>
          <circle cx="305" cy="174" r="3"/><circle cx="414" cy="112" r="5"/>
          <circle cx="492" cy="218" r="4"/><circle cx="420" cy="340" r="3"/>
          <circle cx="492" cy="438" r="5"/><circle cx="348" cy="492" r="3"/>
          <circle cx="236" cy="424" r="4"/><circle cx="112" cy="468" r="3"/>
          <circle cx="154" cy="322" r="5"/>
        </svg>
        <div className="universe-core">
          <span className="core-overline">VAZHYAR / 01</span>
          <strong>言</strong>
          <span className="core-word">LANGUAGE</span>
          <i />
        </div>
        {words.map((word) => <span key={word.text} className={`universe-word ${word.className}`}>{word.text}</span>)}
        <span className="universe-index index-a">A0 <i /> C1</span>
        <span className="universe-index index-b">{rtl ? 'هر واژه، یک جهان' : 'A WORLD IN EVERY WORD'}</span>
        <span className="universe-spark spark-a">✳</span>
        <span className="universe-spark spark-b">✧</span>
      </div>
    </div>
  )
}
