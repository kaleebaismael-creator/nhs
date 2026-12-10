# Launch readiness

## Implemented in this initial website

- Responsive public homepage and section pages.
- Keyboard-accessible mobile navigation with Escape-to-close and body-scroll handling.
- Public information pages for About, Academics, Admissions, Student Life, Staff, News, Events, Announcements, Gallery, Resources, FAQ, Contact, Privacy and Accessibility.
- Search over the public informational pages.
- Clear empty states, a custom 404 page and a safe rendering error page.
- Metadata, sitemap and robots rules.
- Draft/verification notices instead of fabricated school-specific claims.

## Required before public launch

- Confirm institutional facts, contact details, branding and school content.
- Approve and supply authentic photography and consent.
- Configure a canonical production URL and hosting.
- Implement and test administrator authentication, role-based content management, database migrations, audit logging, backups and private inquiry handling.
- Configure secure contact/admissions form delivery, rate limiting, spam protection and retention policy before enabling data collection.
- Complete accessibility, browser, mobile, security and performance testing against the production environment.
- Obtain school and legal review of the privacy notice.

## Not yet implemented

This initial frontend does not include a database, administrator dashboard, authentication, editable content, secure media uploads, persistent contact or admissions inquiries, private file storage, transactional email, or a student/parent portal. No public forms claim to deliver messages. These capabilities require an approved backend, credentials, operational policies and further implementation and testing.

## Deployment notes

- Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin before building.
- Run `npm ci`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
- Deploy to a supported Next.js host and verify `/robots.txt`, `/sitemap.xml`, metadata, 404 handling and all links.
- Do not collect personal information until a secure backend and the approved privacy process are in place.
