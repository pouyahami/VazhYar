import { createServer } from 'node:http'
import { createHmac, pbkdf2, timingSafeEqual } from 'node:crypto'

const PORT = Number(process.env.PORT || 10000)
const USERNAME = process.env.ADMIN_USERNAME || ''
const PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || ''
const JWT_SECRET = process.env.ADMIN_JWT_SECRET || ''
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || ''
const SESSION_SECONDS = 8 * 60 * 60
const attempts = new Map()

function send(res, status, body, origin) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    ...(origin === ALLOWED_ORIGIN ? {
      'Access-Control-Allow-Origin': origin,
      'Vary': 'Origin',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    } : {})
  })
  res.end(JSON.stringify(body))
}
function sign(value) { return createHmac('sha256', JWT_SECRET).update(value).digest('base64url') }
function issueToken() {
  const payload = Buffer.from(JSON.stringify({ sub: 'site-owner', role: 'owner', exp: Math.floor(Date.now()/1000)+SESSION_SECONDS })).toString('base64url')
  return payload + '.' + sign(payload)
}
function verifyToken(token) {
  if (!token || !JWT_SECRET) return false
  const parts = token.split('.')
  if (parts.length !== 2) return false
  const expected = Buffer.from(sign(parts[0]))
  const actual = Buffer.from(parts[1])
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return false
  try { const p = JSON.parse(Buffer.from(parts[0], 'base64url').toString()); return p.sub === 'site-owner' && p.role === 'owner' && p.exp > Math.floor(Date.now()/1000) } catch { return false }
}
function verifyPassword(password) {
  const [salt, expected] = PASSWORD_HASH.split(':')
  if (!salt || !expected) return Promise.resolve(false)
  return new Promise(resolve => pbkdf2(password, Buffer.from(salt,'base64url'), 310000, 32, 'sha256', (err, derived) => {
    if (err) return resolve(false)
    const wanted = Buffer.from(expected, 'base64url')
    resolve(wanted.length === derived.length && timingSafeEqual(wanted, derived))
  }))
}
const server = createServer(async (req, res) => {
  const origin = req.headers.origin || ''
  if (req.method === 'OPTIONS') {
    if (origin !== ALLOWED_ORIGIN) return send(res, 403, { error: 'Forbidden origin' }, '')
    res.writeHead(204, { 'Access-Control-Allow-Origin': origin, 'Vary':'Origin', 'Access-Control-Allow-Headers':'Content-Type, Authorization', 'Access-Control-Allow-Methods':'GET, POST, OPTIONS' })
    return res.end()
  }
  if (origin && origin !== ALLOWED_ORIGIN) return send(res, 403, { error: 'Forbidden origin' }, '')
  const url = new URL(req.url || '/', 'http://localhost')
  if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { ok: true }, origin)
  if (req.method === 'GET' && url.pathname === '/auth/session') {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '')
    return send(res, verifyToken(token) ? 200 : 401, { valid: verifyToken(token) }, origin)
  }
  if (req.method === 'POST' && url.pathname === '/auth/login') {
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown'
    const now = Date.now()
    const record = attempts.get(ip) || { count: 0, reset: now + 15*60*1000 }
    if (now > record.reset) { record.count = 0; record.reset = now + 15*60*1000 }
    if (record.count >= 6) return send(res, 429, { error: 'تعداد تلاش‌ها زیاد است. ۱۵ دقیقه دیگر دوباره امتحان کن.' }, origin)
    let raw = ''
    for await (const chunk of req) { raw += chunk; if (raw.length > 4096) break }
    let body
    try { body = JSON.parse(raw) } catch { return send(res, 400, { error: 'درخواست نامعتبر است.' }, origin) }
    const username = String(body.username || '')
    const password = String(body.password || '')
    const valid = username.length <= 128 && password.length <= 256 && username === USERNAME && await verifyPassword(password)
    if (!valid) {
      record.count++
      attempts.set(ip, record)
      return send(res, 401, { error: 'نام کاربری یا رمز عبور نادرست است.' }, origin)
    }
    attempts.delete(ip)
    return send(res, 200, { token: issueToken(), expiresIn: SESSION_SECONDS }, origin)
  }
  return send(res, 404, { error: 'Not found' }, origin)
})
if (!USERNAME || !PASSWORD_HASH || !JWT_SECRET || !ALLOWED_ORIGIN) {
  console.error('Missing required admin authentication environment variables')
  process.exit(1)
}
server.listen(PORT, '0.0.0.0', () => console.log('VazhYar private owner auth API listening on', PORT))
