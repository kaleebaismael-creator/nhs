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

## Sanity content management

The standalone Sanity Studio is in the sibling folder `..\studio-nhs` and uses project `1p4jjim2` with the `production` dataset. It provides schemas for site settings, pages, admissions, academics, news, announcements, events, gallery collections and photographs, team profiles, resources, and FAQs. No content has been seeded; only school-approved information should be published.

Copy `.env.example` to `.env.local` for the public project and dataset identifiers. Published content is read server-side; no Sanity token is needed or exposed. The app caches CMS reads for one minute and keeps its existing content when a CMS document has not been published.

Published Sanity content is currently connected for global site settings and contact information, generic page metadata/sections, admissions guidance, academic programs, news stories, gallery collections/photos, team profiles, announcements, upcoming events, public resources, and FAQs. Content still falls back to the existing local data when no corresponding document is published.

Run the Studio from its folder:

```powershell
Set-Location ..\studio-nhs
npm run dev
```

In another terminal, run the website from this folder:

```powershell
npm run dev
```

The Studio uses `http://localhost:3333`; the website uses `http://localhost:3000`. If the Studio reports a CORS error, add only the exact origin in Sanity project settings after confirming it is needed. No shared CORS settings were changed.

## Local content fallback

If you are not using Sanity locally, the website continues to render the existing content in `src/lib/content.ts` and page-specific data modules such as `src/lib/contact.ts`. Replace draft statements only with information approved by school leadership. Do not add student/staff personal information or photographs without authorization. Review [the school content checklist](./docs/school-content-checklist.md) before publishing.

## Important scope and launch limits

This delivery is a public website frontend, not a production content-management platform. It does **not** yet provide a database, admin dashboard, authentication, role-based editing, media uploads, private inquiry storage, email integration, or student/parent portals. The Contact page has a disabled enquiry form and a server-side validation/relay endpoint. It will not claim a message was sent unless an HTTPS delivery webhook accepts it.

To activate enquiry delivery, configure `CONTACT_ENQUIRY_DELIVERY_URL` and `CONTACT_ENQUIRY_DELIVERY_TOKEN` as server-only environment variables. The HTTPS webhook receives a JSON body with `type: "nyamata.contact-enquiry"` and an `enquiry` object, authenticated with a Bearer token. It must securely deliver and retain messages according to a school-approved policy, and return a 2xx response only after accepting the enquiry. Do not expose the token to the browser. The current rate limiter is process-local; use shared rate limiting and approved bot protection before a multi-instance production deployment.

See [launch readiness](./docs/launch-readiness.md) for what is implemented and what remains. A school-approved backend, security design, operational policies and further implementation/testing are required before enabling administrative access or collecting personal information.

## Deployment

The app can be deployed to a Next.js-compatible host. Configure `NEXT_PUBLIC_SITE_URL`, enforce HTTPS, run the checks above, and verify the sitemap and page content on the deployment preview before launch. The domain, hosting provider and production integrations have not been configured.
