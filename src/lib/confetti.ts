import confetti from 'canvas-confetti'

export function triggerConfetti(origin?: { x: number; y: number }) {
  const x = origin?.x ?? 0.5
  const y = origin?.y ?? 0.6

  // First burst: vibrant brand colors
  confetti({
    particleCount: 60,
    spread: 70,
    origin: { x, y },
    colors: ['#7054f2', '#35c9e6', '#a78bfa', '#ffd700', '#0fb07c'],
    disableForReducedMotion: true,
  })

  // Second celebratory burst with stars
  setTimeout(() => {
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 55,
      origin: { x: Math.max(0.1, x - 0.2), y },
      shapes: ['star', 'circle'],
      colors: ['#ffd700', '#35c9e6', '#ff6b8b'],
      disableForReducedMotion: true,
    })
  }, 180)

  setTimeout(() => {
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 55,
      origin: { x: Math.min(0.9, x + 0.2), y },
      shapes: ['star', 'circle'],
      colors: ['#7054f2', '#35c9e6', '#10b981'],
      disableForReducedMotion: true,
    })
  }, 320)
}

export function playCelebrationSound() {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    const ctx = new AudioContextClass()

    const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6 arpeggio
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08)

      gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.08)
      gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + idx * 0.08 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.35)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(ctx.currentTime + idx * 0.08)
      osc.stop(ctx.currentTime + idx * 0.08 + 0.4)
    })
  } catch {
    // AudioContext might be blocked until user gesture
  }
}
