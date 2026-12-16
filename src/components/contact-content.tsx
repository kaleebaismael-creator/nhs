import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import {
  contactHero,
  contactPageContent,
  type ContactPageContent,
  type ContactSocialLink,
} from "@/lib/contact";

function ContactValue({
  label,
  value,
  href,
  note,
}: {
  label: string;
  value: string | null;
  href?: string | null;
  note?: string;
}) {
  const external = href?.startsWith("https://") ?? false;
  return (
    <article className="contact-value">
      <p>{label}</p>
      {value && href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {value}<span aria-hidden="true">↗</span>
        </a>
      ) : (
        <strong>{value ?? "Not published yet"}</strong>
      )}
      {note && <span className="contact-value-note">{note}</span>}
    </article>
  );
}

function SocialIcon({ name }: { name: ContactSocialLink["icon"] }) {
  const paths: Record<ContactSocialLink["icon"], ReactNode> = {
    facebook: <path d="M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1Z" />,
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" />
      </>
    ),
    youtube: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="m10 9 5 3-5 3V9Z" />
      </>
    ),
    linkedin: (
      <>
        <path d="M5 9v10M5 5v.1M9 19v-6a4 4 0 0 1 8 0v6M9 10v9" />
        <circle cx="5" cy="5" r="1" />
      </>
    ),
    x: <path d="m4 4 16 16M20 4 4 20" />,
    website: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </>
    ),
  };

  return (
    <svg
      className="contact-social-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={name === "facebook" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export function ContactContent({
  content = contactPageContent,
}: {
  content?: ContactPageContent;
}) {
  return (
    <main id="main-content" className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-hero-title">
        <div className="contact-hero-copy">
          <nav className="contact-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <p className="contact-eyebrow"><span aria-hidden="true" />{contactHero.eyebrow}</p>
          <h1 id="contact-hero-title">{contactHero.title}</h1>
          <p className="contact-hero-description">{contactHero.description}</p>
          <div className="contact-hero-actions">
            <a className="contact-button contact-button-gold" href="#contact-details">
              Contact information<span aria-hidden="true">↓</span>
            </a>
            <a className="contact-text-link" href="#enquiry-form">
              Enquiry form<span aria-hidden="true">↘</span>
            </a>
          </div>
          <p className="contact-motto">CHARACTER AND KNOWLEDGE</p>
        </div>
        <figure className="contact-hero-image">
          <Image
            src={contactHero.image.src}
            alt={contactHero.image.alt}
            width={contactHero.image.width}
            height={contactHero.image.height}
            sizes="(max-width: 760px) 100vw, 56vw"
            preload
          />
          <figcaption>Nyamata High School community</figcaption>
        </figure>
      </section>

      <section className="contact-information" id="contact-details" aria-labelledby="contact-details-title">
        <header className="contact-section-heading">
          <p className="contact-eyebrow"><span aria-hidden="true" />Start here</p>
          <h2 id="contact-details-title">Contact information.</h2>
          <p>
            We publish direct contact details only when they have been
            officially confirmed by the school.
          </p>
        </header>
        <div className="contact-information-grid">
          <ContactValue
            label="Telephone"
            value={content.phoneNumber}
            href={content.phoneNumber ? `tel:${content.phoneNumber}` : null}
            note="Official number awaiting confirmation"
          />
          <ContactValue
            label="Email"
            value={content.emailAddress}
            href={content.emailAddress ? `mailto:${content.emailAddress}` : null}
            note="Official address awaiting confirmation"
          />
          <ContactValue
            label="School location"
            value={content.physicalAddress}
            href={content.mapDirectionsUrl}
            note="Plus Code from the existing school map listing"
          />
          <ContactValue
            label="Directions"
            value="Open school location in Google Maps"
            href={content.mapDirectionsUrl}
            note="Opens the existing Nyamata High School map pin"
          />
        </div>
        <p className="contact-verification-note">
          The school’s map listing provides the location above. A verified
          street or mailing address has not been published.
        </p>
      </section>

      <section className="contact-enquiries" id="enquiry-form" aria-labelledby="contact-enquiries-title">
        <div className="contact-enquiries-intro">
          <p className="contact-eyebrow"><span aria-hidden="true" />Send an enquiry</p>
          <h2 id="contact-enquiries-title">How can we help?</h2>
          <p>
            Choose the topic that best fits your question. Your message will
            only be confirmed after a configured delivery service accepts it.
          </p>
          <div className="contact-enquiry-reminder">
            <span aria-hidden="true">i</span>
            <p>
              The form is currently paused because no secure enquiry delivery
              service has been configured. No submission will be stored or
              reported as sent.
            </p>
          </div>
        </div>
        <ContactForm />
      </section>

      <section className="contact-directory" aria-labelledby="contact-directory-title">
        <header className="contact-section-heading contact-directory-heading">
          <p className="contact-eyebrow"><span aria-hidden="true" />Contact directory</p>
          <h2 id="contact-directory-title">Find the right office.</h2>
          <p>
            Each office can help with a different part of school life. Separate
            office phone numbers and email addresses have not been published.
          </p>
        </header>
        <div className="contact-office-list">
          {content.offices.map((office, index) => (
            <article className="contact-office" key={office.name}>
              <span className="contact-office-index">0{index + 1}</span>
              <h3>{office.name}</h3>
              <p>{office.description}</p>
              {office.phoneNumber || office.emailAddress ? (
                <span className="contact-office-channel">
                  {office.phoneNumber && (
                    <a href={`tel:${office.phoneNumber}`}>{office.phoneNumber}</a>
                  )}
                  {office.phoneNumber && office.emailAddress && " · "}
                  {office.emailAddress && (
                    <a href={`mailto:${office.emailAddress}`}>{office.emailAddress}</a>
                  )}
                </span>
              ) : (
                <span className="contact-office-channel">No separate contact channel published</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="contact-location" aria-labelledby="contact-location-title">
        <div className="contact-location-copy">
          <p className="contact-eyebrow"><span aria-hidden="true" />Visit Nyamata</p>
          <h2 id="contact-location-title">Find your way to Nyamata.</h2>
          <p className="contact-location-address">
            Nyamata High School<br />
            <span>{content.physicalAddress}</span>
          </p>
          <p>
            The map uses the existing Nyamata High School campus listing.
            Please confirm visit arrangements with the school before travelling.
          </p>
          {content.mapDirectionsUrl && (
            <a
              className="contact-text-link contact-location-link"
              href={content.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps<span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <div className="contact-map-frame">
          {content.mapEmbedUrl ? (
            <iframe
              title="Map showing Nyamata High School in Nyamata, Rwanda"
              src={content.mapEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <p>Map details will be added after the school location is confirmed.</p>
          )}
        </div>
      </section>

      <section className="contact-visit" aria-labelledby="contact-visit-title">
        <div>
          <p className="contact-eyebrow"><span aria-hidden="true" />Plan a visit</p>
          <h2 id="contact-visit-title">A warm welcome begins with a plan.</h2>
        </div>
        <div className="contact-visit-copy">
          <p>
            {content.officeHours
              ? `Office hours: ${content.officeHours}`
              : "Office hours and visitor arrangements have not been confirmed for publication."}
          </p>
          <p>
            Please check with the school through an officially confirmed
            channel before making a journey. We don’t want you to rely on
            unverified opening times or visitor policies.
          </p>
        </div>
      </section>

      <section className="contact-social" aria-labelledby="contact-social-title">
        <div>
          <p className="contact-eyebrow"><span aria-hidden="true" />Stay connected</p>
          <h2 id="contact-social-title">Follow Nyamata.</h2>
        </div>
        {content.socialLinks.length > 0 ? (
          <ul>
            {content.socialLinks.map((social) => (
              <li key={social.name}>
                <a href={social.url} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={social.icon} />
                  {social.name}<span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="contact-social-note">
            Official social media accounts have not yet been verified for this website.
          </p>
        )}
      </section>

      <section className="contact-closing" aria-labelledby="contact-closing-title">
        <p className="contact-eyebrow contact-eyebrow-light"><span aria-hidden="true" />Nyamata High School</p>
        <h2 id="contact-closing-title">We look forward to hearing from you.</h2>
        <p>Every conversation is an opportunity to connect, collaborate and grow.</p>
        <a className="contact-button contact-button-gold" href="#contact-details">
          View contact information<span aria-hidden="true">↑</span>
        </a>
        <span className="contact-closing-motto">CHARACTER AND KNOWLEDGE</span>
      </section>
    </main>
  );
}
