import type { CSSProperties } from 'react'

type VazhYar3DVariant = 'hero' | 'dashboard' | 'path' | 'assessment'

type Props = {
  variant?: VazhYar3DVariant
  rtl?: boolean
}

export default function VazhYar3D({ variant = 'hero', rtl = true }: Props) {
  return (
    <div className={`vy3d-scene vy3d-${variant}`} aria-hidden="true">
      <div className="vy3d-aura" />
      <div className="vy3d-orbit vy3d-orbit-one" />
      <div className="vy3d-orbit vy3d-orbit-two" />
      {variant === 'path' ? (
        <div className="vy3d-path-map">
          {['A0', 'A1', 'A2', 'B1', 'B2', 'C1'].map((level, index) => (
            <span className="vy3d-path-node" key={level} style={{ '--node-index': index } as CSSProperties}>
              {level}
            </span>
          ))}
        </div>
      ) : variant === 'assessment' ? (
        <div className="vy3d-assessment-stack">
          <div className="vy3d-assessment-card vy3d-card-back"><span>01</span><i /></div>
          <div className="vy3d-assessment-card vy3d-card-front">
            <small>{rtl ? 'تمرین کوتاه' : 'QUICK CHECK'}</small>
            <b>A · B · C</b>
            <span className="vy3d-check">✓</span>
          </div>
        </div>
      ) : variant === 'dashboard' ? (
        <div className="vy3d-progress-object">
          <div className="vy3d-progress-ring"><span>V</span></div>
          <div className="vy3d-mini-card vy3d-mini-card-a">A0–C1</div>
          <div className="vy3d-mini-card vy3d-mini-card-b">{rtl ? 'پیشرفت' : 'PROGRESS'}</div>
        </div>
      ) : (
        <div className="vy3d-book-object">
          <div className="vy3d-book-back" />
          <div className="vy3d-book-page vy3d-book-page-left" />
          <div className="vy3d-book-page vy3d-book-page-right" />
          <div className="vy3d-book-spine" />
          <div className="vy3d-book-mark">V</div>
          <div className="vy3d-book-lines"><i /><i /><i /></div>
        </div>
      )}
      {variant === 'hero' && (
        <>
          <span className="vy3d-float-letter vy3d-letter-a">A</span>
          <span className="vy3d-float-letter vy3d-letter-b">ب</span>
          <span className="vy3d-level-chip">A0 — C1</span>
        </>
      )}
      <span className="vy3d-caption">{rtl ? 'مسیر یادگیری واژیار' : 'VAZHYAR LEARNING PATH'}</span>
    </div>
  )
}
