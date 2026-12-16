import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'
import type { SanityPublicListing } from '@/lib/sanity-content'

type Props = {
  listing: SanityPublicListing
  emptyEyebrow: string
  emptyTitle: string
  emptyDescription: string
  emptyActionHref: string
  emptyActionLabel: string
}

export function PublicListingContent({
  listing,
  emptyEyebrow,
  emptyTitle,
  emptyDescription,
  emptyActionHref,
  emptyActionLabel,
}: Props) {
  if (listing.items.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-symbol" aria-hidden="true">✳</span>
        <p className="eyebrow">{emptyEyebrow}</p>
        <h2>{emptyTitle}</h2>
        <p>{emptyDescription}</p>
        <Link className="text-link" href={emptyActionHref}>
          {emptyActionLabel} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    )
  }

  switch (listing.kind) {
    case 'announcements':
      return (
        <div className="cms-listing" aria-label="School announcements">
          {listing.items.map((announcement) => (
            <article className="cms-listing-item" key={`${announcement.title}-${announcement.publishedAt ?? ''}`}>
              {announcement.publishedAt && (
                <time dateTime={announcement.publishedAt}>
                  {formatDate(announcement.publishedAt)}
                </time>
              )}
              <h2>{announcement.title}</h2>
              <p>{announcement.summary}</p>
              {announcement.body && (
                <div className="cms-rich-text">
                  <PortableText value={announcement.body} />
                </div>
              )}
            </article>
          ))}
        </div>
      )
    case 'events':
      return (
        <div className="cms-listing cms-event-list" aria-label="Upcoming school events">
          {listing.items.map((event) => (
            <article className="cms-listing-item cms-event-item" key={`${event.title}-${event.startsAt}`}>
              {event.image && (
                <Image
                  src={event.image.src}
                  alt={event.image.alt}
                  width={event.image.width}
                  height={event.image.height}
                  sizes="(max-width: 700px) 88vw, 45vw"
                />
              )}
              <div>
                <time dateTime={event.startsAt}>{formatDate(event.startsAt)}</time>
                <h2>{event.title}</h2>
                {event.description && <p>{event.description}</p>}
                {event.endsAt && (
                  <p>
                    Until <time dateTime={event.endsAt}>{formatDate(event.endsAt)}</time>
                  </p>
                )}
                {event.location && <p className="cms-listing-meta">{event.location}</p>}
              </div>
            </article>
          ))}
        </div>
      )
    case 'resources':
      return (
        <ul className="cms-listing cms-resource-list" aria-label="Public school resources">
          {listing.items.map((resource) => (
            <li className="cms-listing-item" key={resource.url}>
              <a href={resource.url}>
                <span>
                  <strong>{resource.title}</strong>
                  {resource.description && <span>{resource.description}</span>}
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      )
    case 'faq':
      return (
        <div className="cms-listing cms-faq-list" aria-label="Frequently asked questions">
          {listing.items.map((faq) => (
            <details className="cms-listing-item" key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                {faq.category && <span className="cms-listing-meta">{faq.category}</span>}
              </summary>
              <div className="cms-rich-text">
                <PortableText value={faq.answer} />
              </div>
            </details>
          ))}
        </div>
      )
  }
}

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('en-RW', {
    dateStyle: 'long',
    timeZone: 'Africa/Kigali',
  }).format(date)
}
