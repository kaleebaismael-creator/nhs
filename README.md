# Nyamata High School website

A responsive Next.js website foundation for Nyamata High School. The public pages are deliberately conservative: school-specific details that have not been verified are identified as pending approval rather than presented as fact.

## Run locally

Requirements: Node.js 20.9 or later and npm.

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available checks

```powershell
npm run lint
npm run typecheck
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` to the canonical site origin before deployment. The default `.example` URL is intentionally non-production.

## Public routes

- `/` — homepage
- `/about` and `/staff` — school and staff information
- `/academics` and `/admissions` — academic and admissions information
- `/student-life` — student life
- `/news`, `/events`, `/announcements` — public updates
- `/gallery`, `/resources`, `/faq` — media, documents and answers
- `/contact`, `/privacy`, `/accessibility` — contact and policy information
- `/search` — search over public informational pages

## Content

Public content is currently maintained in `src/lib/content.ts`. Replace draft statements only with information approved by school leadership. Do not add student/staff personal information or photographs without authorization. Review [the school content checklist](./docs/school-content-checklist.md) before publishing.

## Important scope and launch limits

This delivery is a public website frontend, not a production content-management platform. It does **not** yet provide a database, admin dashboard, authentication, role-based editing, media uploads, form delivery, private inquiry storage, email integration, or student/parent portals. Contact and admissions submissions are not enabled, so the site does not claim that a message was sent.

See [launch readiness](./docs/launch-readiness.md) for what is implemented and what remains. A school-approved backend, security design, operational policies and further implementation/testing are required before enabling administrative access or collecting personal information.

## Deployment

The app can be deployed to a Next.js-compatible host. Configure `NEXT_PUBLIC_SITE_URL`, enforce HTTPS, run the checks above, and verify the sitemap and page content on the deployment preview before launch. The domain, hosting provider and production integrations have not been configured.
