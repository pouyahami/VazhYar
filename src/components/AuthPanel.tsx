import { useState } from 'react'
import { useAuth } from '../lib/auth'
import { LogIn, LogOut, Mail, Check } from 'lucide-react'

export function AuthPanel({ rtl }: { rtl: boolean }) {
  const { user, signInWithOtp, verifyOtp, signOut } = useAuth()
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'email' | 'otp'>('email')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const t = (fa: string, en: string) => (rtl ? fa : en)

  if (user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 13, opacity: 0.85 }}>{user.email?.split('@')[0]}</span>
        <button
          className="text-button"
          onClick={signOut}
          title={t('خروج', 'Sign out')}
          style={{ padding: 8, borderRadius: 10, border: '1px solid var(--line)', background: 'var(--surface)' }}
        >
          <LogOut size={18} />
        </button>
      </div>
    )
  }

  return (
    <>
      <button
        className="primary-button"
        style={{ padding: '8px 16px', borderRadius: 12, background: 'var(--grad-brand)', color: '#fff', border: 0, fontWeight: 600 }}
        onClick={() => setOpen(true)}
      >
        <LogIn size={16} style={{ marginInlineEnd: 6 }} />
        {t('ورود / ثبت‌نام', 'Sign in / Register')}
      </button>

      {open && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,.5)',
            display: 'grid',
            placeItems: 'center',
            zIndex: 1000,
            padding: 16,
          }}
          onClick={() => setOpen(false)}
        >
          <div
            style={{
              background: 'var(--surface)',
              color: 'var(--ink)',
              borderRadius: 20,
              padding: 24,
              maxWidth: 400,
              width: '100%',
              border: '1px solid var(--line)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: '0 0 12px' }}>{t('ورود به واژیار', 'Sign in to VazhYar')}</h3>
            <p style={{ fontSize: 14, opacity: 0.8, marginBottom: 16 }}>
              {t(
                'با ایمیل وارد شو. کد ۶ رقمی برایت ارسال می‌شود.',
                'Sign in with email. A 6-digit code will be sent to you.'
              )}
            </p>

            {step === 'email' ? (
              <>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 13 }}>{t('ایمیل', 'Email')}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid var(--line)',
                    background: 'var(--bg)',
                    color: 'inherit',
                    marginBottom: 12,
                  }}
                />
                <button
                  disabled={busy || !email.includes('@')}
                  onClick={async () => {
                    setBusy(true)
                    setMsg('')
                    const res = await signInWithOtp(email.trim())
                    setBusy(false)
                    if (res.error) setMsg(res.error)
                    else {
                      setStep('otp')
                      setMsg(t('کد ارسال شد. ایمیل خود را چک کن.', 'Code sent. Check your email.'))
                    }
                  }}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: 10,
                    background: 'var(--grad-brand)',
                    color: '#fff',
                    border: 0,
                    fontWeight: 600,
                  }}
                >
                  <Mail size={16} style={{ marginInlineEnd: 6 }} />
                  {busy ? t('در حال ارسال…', 'Sending…') : t('ارسال کد', 'Send code')}
                </button>
              </>
            ) : (
              <>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 13 }}>{t('کد ۶ رقمی', '6-digit code')}</label>
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid var(--line)',
                    background: 'var(--bg)',
                    color: 'inherit',
                    marginBottom: 12,
                    letterSpacing: 4,
                    textAlign: 'center',
                    fontSize: 18,
                  }}
                />
                <button
                  disabled={busy || otp.length !== 6}
                  onClick={async () => {
                    setBusy(true)
                    setMsg('')
                    const res = await verifyOtp(email.trim(), otp)
                    setBusy(false)
                    if (res.error) setMsg(res.error)
                    else {
                      setMsg(t('وارد شدی!', 'Signed in!'))
                      setTimeout(() => setOpen(false), 800)
                    }
                  }}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: 10,
                    background: 'var(--grad-brand)',
                    color: '#fff',
                    border: 0,
                    fontWeight: 600,
                  }}
                >
                  <Check size={16} style={{ marginInlineEnd: 6 }} />
                  {busy ? t('در حال بررسی…', 'Verifying…') : t('تأیید', 'Verify')}
                </button>
                <button
                  type="button"
                  onClick={() => { setStep('email'); setOtp(''); setMsg('') }}
                  style={{ marginTop: 10, background: 'none', border: 0, color: 'var(--muted)', cursor: 'pointer', width: '100%' }}
                >
                  {t('تغییر ایمیل', 'Change email')}
                </button>
              </>
            )}

            {msg && <p style={{ marginTop: 12, fontSize: 13, color: msg.includes('sent') || msg.includes('ارسال') || msg.includes('وارد') ? 'var(--good, #22c55e)' : 'var(--bad, #ef4444)' }}>{msg}</p>}

            <button
              onClick={() => setOpen(false)}
              style={{ marginTop: 16, background: 'none', border: 0, color: 'var(--muted)', cursor: 'pointer', width: '100%' }}
            >
              {t('بستن', 'Close')}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
