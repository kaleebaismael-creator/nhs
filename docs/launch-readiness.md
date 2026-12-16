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
- Confirm the school phone number, email address, postal address, office hours, visitor arrangements and official social accounts before publication.
- Approve and supply authentic photography and consent.
- Configure a canonical production URL and hosting.
- Implement and test administrator authentication, role-based content management, database migrations, audit logging, backups and private inquiry handling.
- Configure the Contact page's HTTPS delivery webhook and secret, shared rate limiting, approved bot protection and a retention policy before enabling enquiry collection.
- Complete accessibility, browser, mobile, security and performance testing against the production environment.
- Obtain school and legal review of the privacy notice.

## Not yet implemented

This initial frontend does not include a database, administrator dashboard, authentication, editable content, secure media uploads, persistent contact or admissions inquiries, private file storage, transactional email, or a student/parent portal. The Contact page's enquiry form remains disabled until `CONTACT_ENQUIRY_DELIVERY_URL` and `CONTACT_ENQUIRY_DELIVERY_TOKEN` are configured. Its API route validates same-origin requests, bounds and validates submitted fields, checks a honeypot and applies a process-local rate limit; it does not store enquiries. Configure a trusted HTTPS webhook that only returns 2xx after secure delivery, plus shared rate limiting and approved bot protection before production use.

## Deployment notes

- Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin before building.
- Run `npm ci`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
- Deploy to a supported Next.js host and verify `/robots.txt`, `/sitemap.xml`, metadata, 404 handling and all links.
- Do not collect personal information until a secure backend and the approved privacy process are in place.
