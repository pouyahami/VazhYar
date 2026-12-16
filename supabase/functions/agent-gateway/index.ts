import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-vazhyar-agent-secret',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Origin': Deno.env.get('AGENT_ALLOWED_ORIGIN') ?? 'https://vazhyar.onrender.com',
  'Vary': 'Origin',
}

const agentKeys: Record<string, string> = {
  teacher: 'DIFY_TUTOR_API_KEY',
  curriculum: 'DIFY_CURRICULUM_API_KEY',
  assessment: 'DIFY_ASSESSMENT_API_KEY',
  research: 'DIFY_RESEARCH_API_KEY',
  seo: 'DIFY_SEO_API_KEY',
  site_manager: 'DIFY_SITE_MANAGER_API_KEY',
}

function constantTimeEqual(a: string, b: string) {
  const left = new TextEncoder().encode(a)
  const right = new TextEncoder().encode(b)
  if (left.length !== right.length) return false
  let mismatch = 0
  for (let i = 0; i < left.length; i++) mismatch |= left[i] ^ right[i]
  return mismatch === 0
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })

const asText = (value: unknown, max = 5000) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

async function audit(db: ReturnType<typeof createClient>, actor: string, action: string, entity: string, entityId?: string) {
  await db.from('agent_action_logs').insert({
    actor_id: actor,
    action,
    entity,
    entity_id: entityId ?? null,
  })
}

async function runTool(db: ReturnType<typeof createClient>, actor: string, body: Record<string, unknown>) {
  const action = asText(body.action, 60)
  const args = (body.args && typeof body.args === 'object' && !Array.isArray(body.args))
    ? body.args as Record<string, unknown>
    : {}

  if (action === 'list_lessons') {
    const level = asText(args.level_code, 12)
    let query = db.from('lessons')
      .select('id,level_code,slug,title,summary,status,position,updated_at')
      .order('updated_at', { ascending: false })
      .limit(50)
    if (level) query = query.eq('level_code', level)
    const { data, error } = await query
    if (error) throw error
    return { lessons: data ?? [] }
  }

  if (action === 'get_lesson') {
    const id = asText(args.lesson_id, 80)
    if (!id) throw new Error('lesson_id is required')
    const { data, error } = await db.from('lessons')
      .select('id,level_code,unit_id,slug,title,summary,body,status,position,updated_at')
      .eq('id', id).maybeSingle()
    if (error) throw error
    if (!data) throw new Error('Lesson not found')
    return { lesson: data }
  }

  if (action === 'create_lesson_draft') {
    const level = asText(args.level_code, 12)
    const slug = asText(args.slug, 120)
    const title = asText(args.title, 180)
    const summary = asText(args.summary, 1000)
    if (!level || !slug || !title) throw new Error('level_code, slug and title are required')
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('slug must be lowercase kebab-case')
    const bodyValue = args.body && typeof args.body === 'object' && !Array.isArray(args.body) ? args.body : {}
    const { data, error } = await db.from('lessons').insert({
      level_code: level,
      slug,
      title,
      summary,
      body: bodyValue,
      status: 'draft',
      unit_id: asText(args.unit_id, 80) || null,
    }).select('id,level_code,slug,title,status').single()
    if (error) throw error
    await audit(db, actor, action, 'lesson', data.id)
    return { lesson: data, note: 'Draft created. Publication is not available to agents.' }
  }

  if (action === 'update_lesson_draft') {
    const id = asText(args.lesson_id, 80)
    if (!id) throw new Error('lesson_id is required')
    const patch: Record<string, unknown> = {}
    if (typeof args.title === 'string') patch.title = asText(args.title, 180)
    if (typeof args.summary === 'string') patch.summary = asText(args.summary, 1000)
    if (args.body && typeof args.body === 'object' && !Array.isArray(args.body)) patch.body = args.body
    if (typeof args.position === 'number' && Number.isInteger(args.position)) patch.position = args.position
    if (!Object.keys(patch).length) throw new Error('No editable fields supplied')
    const { data, error } = await db.from('lessons').update(patch)
      .eq('id', id).eq('status', 'draft')
      .select('id,level_code,slug,title,status,updated_at').maybeSingle()
    if (error) throw error
    if (!data) throw new Error('Draft not found; published or archived lessons cannot be edited by agents')
    await audit(db, actor, action, 'lesson', id)
    return { lesson: data }
  }

  throw new Error('Action is not allowed')
}

Deno.serve(async (req) => {
  const allowedOrigin = Deno.env.get('AGENT_ALLOWED_ORIGIN') ?? 'https://vazhyar.onrender.com'
  const origin = req.headers.get('origin') ?? ''
  if (origin && origin !== allowedOrigin) return json({ error: 'Forbidden origin' }, 403)
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!supabaseUrl || !anonKey || !serviceKey) return json({ error: 'Server configuration is incomplete' }, 500)

  let body: Record<string, unknown>
  try {
    body = await req.json()
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Invalid body')
  } catch {
    return json({ error: 'Invalid JSON body' }, 400)
  }

  const db = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })

  if (body.mode === 'tool') {
    const secret = Deno.env.get('DIFY_AGENT_TOOL_SECRET')
    const supplied = req.headers.get('x-vazhyar-agent-secret') ?? ''
    if (!secret || !constantTimeEqual(supplied, secret)) return json({ error: 'Unauthorized' }, 401)
    try {
      const result = await runTool(db, 'dify-agent', body)
      return json({ ok: true, result })
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : 'Tool failed' }, 400)
    }
  }

  const authorization = req.headers.get('Authorization') ?? ''
  const token = authorization.replace(/^Bearer\s+/i, '')
  if (!token) return json({ error: 'Authentication required' }, 401)

  const authClient = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false } })
  const { data: authData, error: authError } = await authClient.auth.getUser(token)
  if (authError || !authData.user) return json({ error: 'Invalid session' }, 401)

  const { data: profile, error: profileError } = await db.from('profiles')
    .select('role,status').eq('id', authData.user.id).maybeSingle()
  if (profileError || profile?.role !== 'admin' || profile?.status !== 'active') {
    return json({ error: 'Administrator access required' }, 403)
  }

  const agent = asText(body.agent, 40)
  const query = asText(body.query, 8000)
  const keyName = agentKeys[agent]
  const apiKey = keyName ? Deno.env.get(keyName) : null
  const baseUrl = (Deno.env.get('DIFY_BASE_URL') ?? 'https://api.dify.ai').replace(/\/$/, '')
  if (!keyName || !apiKey || !query) return json({ error: 'Unknown agent or missing configuration/query' }, 400)

  try {
    const response = await fetch(`${baseUrl}/v1/chat-messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inputs: {},
        query,
        response_mode: 'blocking',
        user: `admin:${authData.user.id}`,
        ...(typeof body.conversation_id === 'string' ? { conversation_id: body.conversation_id } : {}),
      }),
    })
    const payload = await response.json()
    if (!response.ok) return json({ error: 'Dify request failed', details: payload }, response.status)
    return json({
      answer: payload.answer ?? '',
      conversation_id: payload.conversation_id ?? null,
      message_id: payload.message_id ?? null,
      usage: payload.metadata?.usage ?? null,
    })
  } catch {
    return json({ error: 'Could not reach the AI service' }, 502)
  }
})
