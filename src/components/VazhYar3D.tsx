import './VazhYar3D.css'

type Props = { rtl?: boolean }

export default function VazhYar3D({ rtl = true }: Props) {
  return (
    <div className="vy3d-scene" aria-hidden="true">
      <div className="vy3d-halo vy3d-halo-a" />
      <div className="vy3d-halo vy3d-halo-b" />
      <div className="vy3d-orbit vy3d-orbit-a"><i /><i /><i /></div>
      <div className="vy3d-orbit vy3d-orbit-b"><i /><i /></div>
      <div className="vy3d-book">
        <div className="vy3d-book-cover">
          <span className="vy3d-book-logo">V</span>
          <span className="vy3d-book-title">LEARN<br />ENGLISH</span>
          <span className="vy3d-book-level">A0 — C1</span>
          <span className="vy3d-book-glint" />
        </div>
        <div className="vy3d-book-pages" />
        <div className="vy3d-book-spine" />
      </div>
      <div className="vy3d-crystal vy3d-crystal-a"><span>A</span></div>
      <div className="vy3d-crystal vy3d-crystal-b"><span>ب</span></div>
      <div className="vy3d-satellite vy3d-satellite-a">Aa</div>
      <div className="vy3d-satellite vy3d-satellite-b">✦</div>
      <div className="vy3d-scene-caption">{rtl ? 'یادگیری از الفبا تا تسلط' : 'FROM FIRST WORDS TO FLUENCY'}</div>
    </div>
  )
}
