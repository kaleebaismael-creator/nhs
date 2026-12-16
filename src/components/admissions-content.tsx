import Image from "next/image";
import Link from "next/link";
import { admissionsContent } from "@/lib/admissions";
import type { SanityAdmissionsGuide } from "@/lib/sanity-content";

export function AdmissionsContent({
  guide,
}: {
  guide?: SanityAdmissionsGuide | null;
}) {
  const heroImage = guide?.heroImage ?? admissionsContent.hero.image;
  const pathways = guide?.pathways?.length
    ? guide.pathways
    : admissionsContent.pathways.items;
  const steps = guide?.applicationSteps?.length
    ? guide.applicationSteps
    : admissionsContent.process.steps;
  const faqs = guide?.faqs?.length ? guide.faqs : admissionsContent.faqs;
  const documentGroups = pathways.map(({ title, documents }) => ({
    title,
    items: documents,
  }));

  return (
    <main id="main-content" className="admissions-page">
      <section className="admissions-hero" aria-labelledby="admissions-hero-title">
        <div className="admissions-hero-copy">
          <nav className="admissions-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Admissions</span>
          </nav>
          <p className="admissions-eyebrow"><span aria-hidden="true" />{admissionsContent.hero.eyebrow}</p>
          <h1 id="admissions-hero-title">{guide?.heroTitle || admissionsContent.hero.title}</h1>
          <p className="admissions-hero-description">
            {guide?.heroDescription || admissionsContent.hero.description}
          </p>
          <div className="admissions-hero-actions">
            <Link className="admissions-button admissions-button-gold" href={admissionsContent.hero.primaryAction.href}>
              {admissionsContent.hero.primaryAction.label}<span aria-hidden="true">↗</span>
            </Link>
            <Link className="admissions-text-link admissions-text-link-light" href={admissionsContent.hero.secondaryAction.href}>
              {admissionsContent.hero.secondaryAction.label}<span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="admissions-hero-motto">
            <span aria-hidden="true" />
            CHARACTER AND KNOWLEDGE
          </p>
        </div>
        <figure className="admissions-hero-image">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            width={heroImage.width}
            height={heroImage.height}
            sizes="(max-width: 760px) 100vw, 56vw"
            preload
          />
          <figcaption>Nyamata High School</figcaption>
        </figure>
      </section>

      <section className="admissions-entry" id="application" aria-labelledby="admissions-entry-title">
        <div className="admissions-entry-mark" aria-hidden="true">N.</div>
        <div className="admissions-entry-copy">
          <p className="admissions-eyebrow"><span aria-hidden="true" />{admissionsContent.applicationEntry.eyebrow}</p>
          <h2 id="admissions-entry-title">{admissionsContent.applicationEntry.title}</h2>
          <p>{guide?.applicationNote || admissionsContent.applicationEntry.description}</p>
          <Link className="admissions-text-link" href="/contact">
            Contact the school for guidance<span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="admissions-portal-note" id="applicant-portal">
          <span className="admissions-status-dot" aria-hidden="true" />
          <div>
            <strong>{admissionsContent.applicationEntry.portalLabel}</strong>
            <p>{admissionsContent.applicationEntry.portalDescription}</p>
          </div>
        </div>
      </section>

      <section className="admissions-welcome" id="welcome" aria-labelledby="admissions-welcome-title">
        <figure className="admissions-welcome-image">
          <Image
            src={admissionsContent.welcome.image.src}
            alt={admissionsContent.welcome.image.alt}
            width={admissionsContent.welcome.image.width}
            height={admissionsContent.welcome.image.height}
            sizes="(max-width: 760px) 88vw, 47vw"
          />
          <figcaption>A community committed to learning and growth.</figcaption>
        </figure>
        <div className="admissions-welcome-copy">
          <p className="admissions-eyebrow"><span aria-hidden="true" />{admissionsContent.welcome.eyebrow}</p>
          <h2 id="admissions-welcome-title">{admissionsContent.welcome.title}</h2>
          <p>{admissionsContent.welcome.description}</p>
          <p className="admissions-motto">{admissionsContent.welcome.motto}</p>
        </div>
      </section>

      <section className="admissions-why" aria-labelledby="admissions-why-title">
        <div className="admissions-section-heading">
          <div>
            <p className="admissions-eyebrow"><span aria-hidden="true" />{admissionsContent.reasons.eyebrow}</p>
            <h2 id="admissions-why-title">{admissionsContent.reasons.title}</h2>
          </div>
          <p>{admissionsContent.reasons.description}</p>
        </div>
        <div className="admissions-why-layout">
          <div className="admissions-pillar-list">
            {admissionsContent.reasons.pillars.map((pillar) => (
              <article className="admissions-pillar" key={pillar.number}>
                <span>{pillar.number}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
                <span className="admissions-pillar-mark" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
          <div className="admissions-why-images">
            {admissionsContent.reasons.images.map((image, index) => (
              <figure className={`admissions-why-image admissions-why-image-${index + 1}`} key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 760px) 43vw, 23vw"
                />
              </figure>
            ))}
            <span className="admissions-image-note">Character &amp; Knowledge</span>
          </div>
        </div>
      </section>

      <section className="admissions-pathways" aria-labelledby="admissions-pathways-title">
        <div className="admissions-section-heading">
          <div>
            <p className="admissions-eyebrow"><span aria-hidden="true" />{admissionsContent.pathways.eyebrow}</p>
            <h2 id="admissions-pathways-title">{admissionsContent.pathways.title}</h2>
          </div>
          <p>{admissionsContent.pathways.description}</p>
        </div>
        <div className="admissions-pathway-grid">
          {pathways.map((pathway) => (
            <article className="admissions-pathway" key={pathway.number}>
              <span className="admissions-pathway-number">{pathway.number}</span>
              <h3>{pathway.title}</h3>
              <p>{pathway.description}</p>
              <ul>
                {pathway.documents.map((document) => (
                  <li key={document}><span aria-hidden="true">+</span>{document}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="admissions-note">
          <span aria-hidden="true">i</span>
          {guide?.additionalDocumentsNote || admissionsContent.pathways.note}
        </p>
      </section>

      <section className="admissions-process" aria-labelledby="admissions-process-title">
        <div className="admissions-section-heading admissions-process-heading">
          <div>
            <p className="admissions-eyebrow admissions-eyebrow-light"><span aria-hidden="true" />{admissionsContent.process.eyebrow}</p>
            <h2 id="admissions-process-title">{admissionsContent.process.title}</h2>
          </div>
          <p>{admissionsContent.process.description}</p>
        </div>
        <ol className="admissions-steps">
          {steps.map((step) => (
            <li className="admissions-step" key={step.number}>
              <span className="admissions-step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <Link className="admissions-button admissions-button-gold" href={admissionsContent.hero.primaryAction.href}>
          See application status<span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="admissions-dayboarding" aria-labelledby="admissions-dayboarding-title">
        <div className="admissions-dayboarding-copy">
          <p className="admissions-eyebrow"><span aria-hidden="true" />{admissionsContent.dayBoarding.eyebrow}</p>
          <h2 id="admissions-dayboarding-title">{admissionsContent.dayBoarding.title}</h2>
          <p>
            {guide?.dayAndBoardingDescription ||
              admissionsContent.dayBoarding.description}
          </p>
          <div className="admissions-option-labels" aria-label="Available school options">
            <span>Day school</span>
            <span>Boarding school</span>
          </div>
          <Link className="admissions-text-link" href={admissionsContent.dayBoarding.action.href}>
            {admissionsContent.dayBoarding.action.label}<span aria-hidden="true">↗</span>
          </Link>
        </div>
        <figure className="admissions-dayboarding-image">
          <Image
            src={admissionsContent.dayBoarding.image.src}
            alt={admissionsContent.dayBoarding.image.alt}
            width={admissionsContent.dayBoarding.image.width}
            height={admissionsContent.dayBoarding.image.height}
            sizes="(max-width: 760px) 88vw, 50vw"
          />
          <figcaption>Find your place at Nyamata.</figcaption>
        </figure>
      </section>

      <section className="admissions-documents" aria-labelledby="admissions-documents-title">
        <div className="admissions-documents-intro">
          <p className="admissions-eyebrow"><span aria-hidden="true" />{admissionsContent.documents.eyebrow}</p>
          <h2 id="admissions-documents-title">{admissionsContent.documents.title}</h2>
          <p>{admissionsContent.documents.description}</p>
        </div>
        <div className="admissions-document-groups">
          {documentGroups.map((group, index) => (
            <section className="admissions-document-group" key={group.title} aria-labelledby={`admissions-document-${index}`}>
              <span>0{index + 1}</span>
              <h3 id={`admissions-document-${index}`}>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}><span aria-hidden="true">✓</span>{item}</li>
                ))}
              </ul>
            </section>
          ))}
          <p className="admissions-document-note">{admissionsContent.documents.note}</p>
        </div>
      </section>

      <section className="admissions-faq" aria-labelledby="admissions-faq-title">
        <div className="admissions-faq-intro">
          <p className="admissions-eyebrow"><span aria-hidden="true" />A few helpful answers</p>
          <h2 id="admissions-faq-title">Frequently asked questions.</h2>
          <p>
            We share what has been confirmed and point you to the school when a
            detail still needs to be checked.
          </p>
        </div>
        <div className="admissions-faq-list">
          {faqs.map((faq, index) => (
            <details className="admissions-faq-item" key={faq.question}>
              <summary>
                <span className="admissions-faq-number">0{index + 1}</span>
                <span>{faq.question}</span>
                <span className="admissions-faq-toggle" aria-hidden="true">+</span>
              </summary>
              <div className="admissions-faq-answer">
                <p>{faq.answer}</p>
                {faq.contactLink && (
                  <Link href="/contact">Contact the school<span aria-hidden="true">↗</span></Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="admissions-closing" aria-labelledby="admissions-closing-title">
        <p className="admissions-eyebrow admissions-eyebrow-light"><span aria-hidden="true" />{admissionsContent.closing.eyebrow}</p>
        <h2 id="admissions-closing-title">{admissionsContent.closing.title}</h2>
        <p>{admissionsContent.closing.description}</p>
        <div className="admissions-closing-actions">
          <Link className="admissions-button admissions-button-gold" href={admissionsContent.closing.primaryAction.href}>
            {admissionsContent.closing.primaryAction.label}<span aria-hidden="true">↗</span>
          </Link>
          <Link className="admissions-button admissions-button-outline-light" href={admissionsContent.closing.secondaryAction.href}>
            {admissionsContent.closing.secondaryAction.label}<span aria-hidden="true">↗</span>
          </Link>
        </div>
        <Link className="admissions-portal-link" href={admissionsContent.closing.portalAction.href}>
          {admissionsContent.closing.portalAction.label}<span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
