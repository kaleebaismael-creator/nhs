import Image from "next/image";
import Link from "next/link";
import { ourSchoolContent } from "@/lib/content";

export function OurSchoolContent() {
  return (
    <div className="our-school-page">
      <section className="our-school-introduction" aria-labelledby="our-school-introduction-title">
        <figure className="our-school-introduction-image">
          <Image
            src={ourSchoolContent.introduction.image.src}
            alt={ourSchoolContent.introduction.image.alt}
            width={ourSchoolContent.introduction.image.width}
            height={ourSchoolContent.introduction.image.height}
            sizes="(max-width: 760px) 100vw, 48vw"
          />
          <figcaption>Students are at the heart of the school community.</figcaption>
        </figure>
        <div className="our-school-introduction-copy">
          <p className="our-school-kicker"><span>01</span> Who we are</p>
          <h2 id="our-school-introduction-title">{ourSchoolContent.introduction.title}</h2>
          <p>{ourSchoolContent.introduction.body}</p>
          <div className="our-school-story">
            <p className="our-school-story-label">{ourSchoolContent.story.title}</p>
            <p>{ourSchoolContent.story.body}</p>
          </div>
        </div>
      </section>

      <section className="our-school-identity" aria-labelledby="our-school-identity-title">
        <header className="our-school-section-heading">
          <p className="our-school-kicker"><span>02</span> What guides us</p>
          <h2 id="our-school-identity-title">A clear sense of purpose.</h2>
        </header>
        <div className="our-school-identity-grid">
          {ourSchoolContent.identity.map((item) => (
            <article className={`our-school-identity-item our-school-identity-${item.variant}`} key={item.label}>
              <p className="our-school-identity-label">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {item.variant === "motto" && <span className="our-school-motto-mark" aria-hidden="true">N</span>}
            </article>
          ))}
        </div>
      </section>

      <section className="our-school-philosophy" aria-labelledby="our-school-philosophy-title">
        <div className="our-school-philosophy-copy">
          <p className="our-school-kicker"><span>03</span> How we learn</p>
          <h2 id="our-school-philosophy-title">{ourSchoolContent.philosophy.title}</h2>
          <p>{ourSchoolContent.philosophy.body}</p>
          <Link className="our-school-text-link" href="/academics">
            Explore academics <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <figure className="our-school-philosophy-image">
          <Image
            src={ourSchoolContent.philosophy.image.src}
            alt={ourSchoolContent.philosophy.image.alt}
            width={ourSchoolContent.philosophy.image.width}
            height={ourSchoolContent.philosophy.image.height}
            sizes="(max-width: 760px) 100vw, 52vw"
          />
          <figcaption>Students share a joyful moment beside the classroom windows.</figcaption>
        </figure>
      </section>

      <section className="our-school-leadership" aria-labelledby="our-school-leadership-title">
        <figure className="our-school-leadership-image">
          <Image
            src={ourSchoolContent.leadership.image.src}
            alt={ourSchoolContent.leadership.image.alt}
            width={ourSchoolContent.leadership.image.width}
            height={ourSchoolContent.leadership.image.height}
            sizes="(max-width: 760px) 100vw, 38vw"
          />
        </figure>
        <div className="our-school-leadership-copy">
          <p className="our-school-kicker"><span>04</span> Leadership & responsibility</p>
          <h2 id="our-school-leadership-title">{ourSchoolContent.leadership.title}</h2>
          <p>{ourSchoolContent.leadership.body}</p>
          <Link className="our-school-text-link" href="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="our-school-experiences" aria-labelledby="our-school-experiences-title">
        <header className="our-school-section-heading our-school-experiences-heading">
          <p className="our-school-kicker"><span>05</span> Life at Nyamata</p>
          <h2 id="our-school-experiences-title">Learning takes many forms.</h2>
          <p>Explore the different ways students learn, participate and grow.</p>
        </header>
        <div className="our-school-experience-grid">
          {ourSchoolContent.experiences.map((experience) => (
            <article
              className={`our-school-experience our-school-experience-${experience.variant}`}
              key={experience.number}
            >
              <Link className="our-school-experience-link" href={experience.href}>
                <figure className="our-school-experience-image">
                  <Image
                    src={experience.image.src}
                    alt={experience.image.alt}
                    width={experience.image.width}
                    height={experience.image.height}
                    sizes="(max-width: 620px) 88vw, (max-width: 950px) 44vw, 32vw"
                  />
                </figure>
                <div className="our-school-experience-copy">
                  <span className="our-school-experience-number">{experience.number}</span>
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>
                  <span className="our-school-experience-action">
                    {experience.linkText}<span aria-hidden="true"> ↗</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="our-school-values" aria-labelledby="our-school-values-title">
        <div className="our-school-values-heading">
          <p className="our-school-kicker"><span>06</span> Our values</p>
          <h2 id="our-school-values-title">The principles we carry forward.</h2>
        </div>
        <ul className="our-school-values-list">
          {ourSchoolContent.values.map((value, index) => (
            <li key={value}>
              <span aria-hidden="true">0{index + 1}</span>
              {value}
            </li>
          ))}
        </ul>
      </section>

      <section className="our-school-future" aria-labelledby="our-school-future-title">
        <figure className="our-school-future-image">
          <Image
            src={ourSchoolContent.future.image.src}
            alt={ourSchoolContent.future.image.alt}
            width={ourSchoolContent.future.image.width}
            height={ourSchoolContent.future.image.height}
            sizes="(max-width: 760px) 100vw, 52vw"
          />
          <figcaption>Reviewing ideas and information together.</figcaption>
        </figure>
        <div className="our-school-future-copy">
          <p className="our-school-kicker"><span>07</span> Looking ahead</p>
          <h2 id="our-school-future-title">{ourSchoolContent.future.title}</h2>
          <p>{ourSchoolContent.future.body}</p>
        </div>
      </section>

      <section className="our-school-closing" aria-labelledby="our-school-closing-title">
        <p className="our-school-kicker"><span>08</span> Nyamata High School</p>
        <h2 id="our-school-closing-title">{ourSchoolContent.closing.title}</h2>
        <nav className="our-school-closing-links" aria-label="Explore Nyamata High School">
          {ourSchoolContent.closing.links.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}<span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
        <span className="our-school-closing-ornament" aria-hidden="true">N</span>
      </section>
    </div>
  );
}
