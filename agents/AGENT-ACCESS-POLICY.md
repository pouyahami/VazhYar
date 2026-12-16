# VazhYar agent access policy

## Product boundary
Agents are available to authenticated administrators from the VazhYar admin panel. They may operate only on learning content stored in Supabase. They must never access or modify application source code, deployment settings, authentication settings, secrets, billing, infrastructure, or user account credentials.

## Allowed content operations
- Read lesson metadata and lesson bodies.
- Create lesson drafts.
- Edit drafts only.
- Read course/level metadata when a dedicated read tool is exposed.
- Return proposed assessment content and editorial/SEO recommendations as drafts.

## Forbidden operations
- Publish, unpublish, archive, or delete lessons.
- Modify published lessons or live course structure.
- Read private learner records, emails, passwords, access tokens, or raw personal data.
- Change roles, permissions, RLS policies, SQL schema, or database configuration.
- Execute arbitrary SQL, arbitrary HTTP requests, shell commands, or code.
- Change website source files or deployment configuration.

## Human approval
A human administrator reviews and publishes all content. Any future destructive or publication workflow must use a separate approval action, explicit preview, audit record, and authenticated administrator confirmation.

## Quality requirements
- Follow docs/LESSON-STANDARD.md and CEFR level constraints.
- Clearly label uncertain facts and never invent learner analytics.
- Do not claim a database write succeeded unless the tool confirms it.
- Keep generated content in draft state until reviewed.
- Minimize learner data in prompts and outputs.

## Agent roles
- Teacher: explains existing lessons and answers administrator-authored learning questions.
- Curriculum: creates and revises lesson drafts.
- Assessment: proposes placement questions and scoring rubrics as drafts.
- Research: researches pedagogy and reports evidence with source references.
- SEO: drafts metadata and content recommendations; no direct publication.
- Site manager: coordinates content tasks and reports; no infrastructure or code access.
