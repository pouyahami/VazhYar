# VazhYar SEO implementation plan

## Implemented in the platform shell
- Crawlable path-based public routes (not hash-only navigation).
- Route-specific document titles and descriptions.
- Public routes remain indexable; authentication, learner, assessment and admin routes receive a dynamic noindex directive.
- Social sharing metadata and site favicon.
- robots.txt blocks private route families.
- Static-host SPA fallback for direct page refreshes.
- Lesson placeholder pages are not created for keyword targeting.

## Public pages
- Home: /
- About: /about
- Method: /method
- Features: /features
- Levels: /levels
- FAQ: /faq
- Contact: /contact
- Privacy: /privacy
- Terms: /terms

## Private noindex pages
- /login, /register, /forgot, /verify, /profile-setup, /goals
- /assessment, /result
- /dashboard, /path, /practice, /skills, /review, /tests, /reports, /achievements, /profile, /settings
- /admin and all /admin-* routes

## Before production launch
- Confirm and connect the owned production domain, then add canonical and hreflang URLs.
- Generate sitemap.xml with the real canonical host and declare it in robots.txt.
- Add per-locale route metadata and alternate URLs once stable language URL strategy is finalized.
- Add Organization/WebSite/BreadcrumbList/FAQ structured data only where the corresponding public page content supports it.
- Verify domain ownership in Google Search Console and Bing Webmaster Tools.
- Test rendered pages, redirects, robots directives, metadata, Core Web Vitals and mobile usability.

## Content policy
The full lesson library is deliberately deferred until platform structure and design are complete. Do not publish thin lesson pages for SEO. Never expose learner names, answers, scores, personal dashboards or admin data to crawlers.
