# Dify Cloud integration — VazhYar

## Architecture

`Admin panel (React)` → `Supabase Edge Function: agent-gateway` → `Dify Cloud app`

Dify content tools call the same Edge Function in tool mode. The function uses a server-side Supabase service-role key and an explicit allowlist; neither Dify keys nor the service-role key are sent to the browser.

## Current implementation

- `supabase/functions/agent-gateway/index.ts`: authenticated Dify chat proxy plus restricted content tools.
- `supabase/migrations/202612160001_agent_action_logs.sql`: server-only audit table.
- `agents/AGENT-ACCESS-POLICY.md`: mandatory scope for every agent.

### Admin chat request

POST to the deployed function with a Supabase access token:

```json
{
  "agent": "curriculum",
  "query": "Draft a complete A1 lesson about ordering food."
}
```

Allowed agent keys: `teacher`, `curriculum`, `assessment`, `research`, `seo`, `site_manager`.

The signed-in Supabase user must have an active `profiles` row with `role = 'admin'`.

### Dify tool requests

Configure a Dify custom tool to POST JSON to the deployed function URL. Include the shared secret in the `X-VazhYar-Agent-Secret` header and set `mode: "tool"`.

Supported actions:
- `list_lessons` — list up to 50 lesson summaries; optional `level_code`.
- `get_lesson` — read one lesson.
- `create_lesson_draft` — create a new draft.
- `update_lesson_draft` — edit a draft only.

No publish, archive, delete, arbitrary SQL, learner-profile, or code-editing tool exists.

## Required Supabase secrets

Set these with Supabase Edge Function secrets; never add them to Vite variables or commit them:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DIFY_BASE_URL` (optional; defaults to `https://api.dify.ai`)
- `DIFY_AGENT_TOOL_SECRET`
- `DIFY_TUTOR_API_KEY`
- `DIFY_CURRICULUM_API_KEY`
- `DIFY_ASSESSMENT_API_KEY`
- `DIFY_RESEARCH_API_KEY`
- `DIFY_SEO_API_KEY`
- `DIFY_SITE_MANAGER_API_KEY`
- `AGENT_ALLOWED_ORIGIN` (optional; defaults to the production site origin)

Use separate Dify apps/API keys for each role. Configure each Dify app with the role prompt and tool permissions from `agents/AGENT-ACCESS-POLICY.md`. Do not give an agent tools outside the allowlist.

## Deployment checklist

1. Apply the SQL migration in Supabase.
2. Confirm the administrator's Supabase profile is active and has `role = 'admin'`.
3. Add the secrets above in Supabase Edge Function settings.
4. Deploy `agent-gateway`.
5. Configure the Dify custom tool URL and shared-secret header.
6. Test that a learner token receives 403, an invalid token receives 401, and an admin can chat.
7. Test that draft create/update works and that attempts to publish, delete, access learner data, or edit a published lesson are rejected.

## Integration blocker — admin UI

The current `main` branch has `src/App.tsx` containing only `PLACEHOLDER_FOR_APP`, while `src/main.tsx` imports it as the application component. The parent commit also contains a truncated placeholder rather than a complete application shell. Therefore this branch intentionally does not fabricate a replacement app or silently overwrite the UI. The admin-panel chat component and route must be mounted after the real current App.tsx is restored. The backend gateway is independently deployable and keeps the production branch unchanged.
