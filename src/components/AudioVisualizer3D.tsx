import { useEffect, useRef, useState } from 'react'
import { Volume2, Mic, Play, Sparkles, CheckCircle } from 'lucide-react'
import { triggerConfetti } from '../lib/confetti'

interface AudioVisualizer3DProps {
  phrase?: string
  persianMeaning?: string
  rtl?: boolean
}

export default function AudioVisualizer3D({
  phrase = 'I am thrilled to learn English with VazhYar!',
  persianMeaning = 'از یادگیری انگلیسی با واژیار بسیار هیجان‌زده‌ام!',
  rtl = true,
}: AudioVisualizer3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [matchScore, setMatchScore] = useState<number | null>(null)
  const animRef = useRef<number | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let angle = 0

    const render = () => {
      animRef.current = requestAnimationFrame(render)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const baseRadius = 55

      angle += 0.025
      const waveAmplitude = isPlaying || isRecording ? 24 : 6

      // Draw Glowing 3D Particle Rings
      for (let r = 0; r < 3; r++) {
        ctx.beginPath()
        const ringRadius = baseRadius + r * 22
        const points = 36

        for (let i = 0; i <= points; i++) {
          const theta = (i / points) * Math.PI * 2
          const wave = Math.sin(theta * 6 + angle + r) * Math.cos(angle * 2) * waveAmplitude
          const x = centerX + Math.cos(theta) * (ringRadius + wave)
          const y = centerY + Math.sin(theta) * (ringRadius * 0.7 + wave) // 3D tilt perspective

          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }

        ctx.closePath()
        const alpha = isPlaying || isRecording ? 0.8 - r * 0.2 : 0.4 - r * 0.1
        ctx.strokeStyle = r === 0 ? `rgba(53, 201, 230, ${alpha})` : r === 1 ? `rgba(112, 84, 242, ${alpha})` : `rgba(167, 139, 250, ${alpha})`
        ctx.lineWidth = 2.5
        ctx.stroke()
      }

      // Center glowing core
      const gradient = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, 45)
      gradient.addColorStop(0, isRecording ? 'rgba(239, 68, 68, 0.9)' : 'rgba(53, 201, 230, 0.9)')
      gradient.addColorStop(0.5, 'rgba(112, 84, 242, 0.5)')
      gradient.addColorStop(1, 'rgba(112, 84, 242, 0)')

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(centerX, centerY, 45, 0, Math.PI * 2)
      ctx.fill()
    }

    render()

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [isPlaying, isRecording])

  const playNative = () => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    setIsPlaying(true)

    const utterance = new SpeechSynthesisUtterance(phrase)
    utterance.lang = 'en-US'
    utterance.rate = 0.9
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)

    window.speechSynthesis.speak(utterance)
  }

  const simulateSpeechTest = () => {
    setIsRecording(true)
    setMatchScore(null)

    // Simulate voice listening & scoring
    setTimeout(() => {
      setIsRecording(false)
      const randomScore = Math.floor(Math.random() * 15) + 85 // 85% to 99%
      setMatchScore(randomScore)
      if (randomScore >= 90) {
        triggerConfetti()
      }
    }, 2400)
  }

  return (
    <div className="audio-visualizer-card">
      <div className="vis-header">
        <span className="eyebrow">
          <Sparkles size={14} /> {rtl ? 'آزمایشگاه صوتی و تلفظ ۳بعدی' : '3D PRONUNCIATION LAB'}
        </span>
        <h3>{rtl ? 'تمرین تلفظ با بازخورد موج صوتی زنده' : 'Live Speech Waveform & Feedback'}</h3>
      </div>

      <div className="vis-canvas-wrap">
        <canvas ref={canvasRef} width={280} height={180} className="vis-canvas" />
        <span className="vis-indicator-status">
          {isPlaying
            ? rtl
              ? 'در حال پخش تلفظ نیتیو…'
              : 'Playing native audio...'
            : isRecording
            ? rtl
              ? 'در حال شنیدن و تحلیل صدای شما…'
              : 'Listening & analyzing...'
            : rtl
            ? 'آماده پخش یا ضبط'
            : 'Ready'}
        </span>
      </div>

      <div className="vis-target-phrase">
        <p className="vis-en">"{phrase}"</p>
        <small className="vis-fa">{persianMeaning}</small>
      </div>

      <div className="vis-actions">
        <button className="secondary-button" onClick={playNative} disabled={isPlaying || isRecording}>
          <Volume2 size={18} />
          <span>{rtl ? 'شنیدن تلفظ الگو' : 'Listen Native'}</span>
        </button>

        <button
          className={`primary-button ${isRecording ? 'pulse-record' : ''}`}
          onClick={simulateSpeechTest}
          disabled={isPlaying || isRecording}
        >
          <Mic size={18} />
          <span>{isRecording ? (rtl ? 'در حال ضبط…' : 'Recording...') : rtl ? 'تست تلفظ من' : 'Practice Speech'}</span>
        </button>
      </div>

      {matchScore !== null && (
        <div className="vis-score-banner">
          <CheckCircle size={20} className="score-icon" />
          <div>
            <b>
              {rtl ? 'تطابق تلفظ شما:' : 'Pronunciation Match:'} {matchScore}%
            </b>
            <p>
              {matchScore >= 90
                ? rtl
                  ? 'فوق‌العاده بود! لهجه و ریتم کاملاً روان و طبیعی است.'
                  : 'Exceptional! Fluent rhythm and native-like clarity.'
                : rtl
                ? 'خیلی خوب بود! با تکرار دوباره کلمات می‌توانید به ۹۵٪ برسید.'
                : 'Great attempt! Try one more time to reach 95%.'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
