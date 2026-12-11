import Image from "next/image";
import Link from "next/link";

const pathways = [
  {
    number: "01",
    label: "Learning",
    title: "A strong foundation for what comes next.",
    description:
      "Explore academic information for learners and families. Programme details will be shared as they are confirmed.",
    href: "/academics",
    action: "Explore academics",
    icon: "book",
    image: {
      src: "/nyamata-learning.webp",
      alt: "A speaker addressing students at a school gathering",
      width: 1152,
      height: 768,
    },
  },
  {
    number: "02",
    label: "Community",
    title: "A school is shaped by the people in it.",
    description:
      "Discover Nyamata High School and the community it serves in Bugesera District.",
    href: "/about",
    action: "Meet our school",
    icon: "community",
    image: {
      src: "/nyamata-community.webp",
      alt: "Students seated together in a classroom",
      width: 1365,
      height: 768,
    },
  },
  {
    number: "03",
    label: "Admissions",
    title: "Find clear admissions information.",
    description:
      "Read approved guidance. Application requirements and dates will be shared once confirmed.",
    href: "/admissions",
    action: "Admissions information",
    icon: "admissions",
    image: {
      src: "/nyamata-admissions.webp",
      alt: "Students participating during a classroom lesson",
      width: 1152,
      height: 768,
    },
  },
  {
    number: "04",
    label: "Growth",
    title: "Build skills. Unlock opportunities.",
    description:
      "Explore student life as verified information about activities and opportunities becomes available.",
    href: "/student-life",
    action: "Explore student life",
    icon: "growth",
    image: {
      src: "/nyamata-growth.webp",
      alt: "Students gathered outdoors on a grassy field",
      width: 1365,
      height: 768,
    },
  },
] as const;

const pillars = [
  { label: "Academic Excellence", icon: "book" },
  { label: "Holistic Development", icon: "community" },
  { label: "Innovation & Creativity", icon: "innovation" },
  { label: "Service to Community", icon: "service" },
] as const;

const studentExperiences = [
  {
    number: "01",
    title: "Student life",
    description:
      "Friendships, belonging and the everyday experiences that shape school life.",
    href: "/student-life",
  },
  {
    number: "02",
    title: "Expression & leadership",
    description:
      "Opportunities to develop confidence, share ideas and take responsibility.",
    href: "/student-life",
  },
  {
    number: "03",
    title: "Sports & community",
    description:
      "Participation, teamwork, personal growth and shared experiences.",
    href: "/student-life",
  },
] as const;

export default function Home() {
  return (
    <main id="main-content" className="home-page">
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-eyebrow">
              <span aria-hidden="true" />
              Nyamata · Bugesera · Rwanda
            </p>
            <h1>
              Character
              <br />
              for life.
              <br />
              <em>Knowledge</em>
              <br />
              for what&apos;s next.
            </h1>
            <p className="home-hero-intro">
              A school community in Nyamata, built around a simple belief:
              character and knowledge belong together.
            </p>
            <div className="home-hero-actions">
              <Link className="home-button home-button-dark" href="/about">
                Discover Nyamata <span aria-hidden="true">↗</span>
              </Link>
              <Link className="home-secondary-link" href="/academics">
                Explore academics <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <figure className="home-hero-photo">
            <Image
              src="/nyamata-students.webp"
              alt="Nyamata High School students standing together outdoors"
              fill
              sizes="(max-width: 800px) 100vw, 100vw"
              className="home-hero-image"
            />
            <span className="home-photo-frame" aria-hidden="true" />
          </figure>
        </div>
      </section>

      <section className="home-about" aria-labelledby="home-about-title">
        <div className="home-about-inner">
          <figure className="home-about-media">
            <span className="home-about-accent" aria-hidden="true" />
            <Image
              src="/nyamata-about.webp"
              alt="A speaker addressing students at a school gathering"
              width={1152}
              height={768}
              sizes="(max-width: 760px) 88vw, 42vw"
            />
          </figure>

          <div className="home-about-content">
            <p className="home-about-eyebrow">
              <span aria-hidden="true" />
              About Nyamata High School
            </p>
            <h2 id="home-about-title">
              Education and
              <br />
              excellence.
              <br />
              <em>Shaping Futures.</em>
            </h2>
            <p className="home-about-subheading">Leaders for the future.</p>
            <p className="home-about-description">
              Nyamata High School is a centre of holistic individual and
              professional development, committed to academic excellence,
              integrity and innovation. We empower our students to think
              critically, lead responsibly and contribute meaningfully to
              society.
            </p>

            <div className="home-about-pillars" aria-label="Our four pillars">
              {pillars.map((pillar) => (
                <div className="home-about-pillar" key={pillar.label}>
                  <span className="home-about-icon">
                    <PillarIcon name={pillar.icon} />
                  </span>
                  <span className="home-about-pillar-label">{pillar.label}</span>
                </div>
              ))}
            </div>

            <Link className="home-about-button" href="/about">
              Learn More <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-identity" aria-label="School identity">
        <div className="home-identity-inner">
          <div>
            <span className="home-identity-label">Rooted in</span>
            <strong>Nyamata, Rwanda</strong>
          </div>
          <span className="home-identity-divider" aria-hidden="true" />
          <div>
            <span className="home-identity-label">Our motto</span>
            <strong>Character &amp; Knowledge</strong>
          </div>
          <span className="home-identity-divider" aria-hidden="true" />
          <div>
            <span className="home-identity-label">Our focus</span>
            <strong>Secondary education</strong>
          </div>
        </div>
      </section>

      <section className="home-pathways" aria-labelledby="home-pathways-title">
        <figure className="home-pathways-stage">
          <Image
            src="/nyamata-pathways-students.webp"
            alt="Three students studying together at a table"
            width={1154}
            height={768}
            sizes="100vw"
            className="home-pathways-stage-image"
          />
          <figcaption className="home-pathways-stage-caption">
            <div className="home-pathways-heading">
              <div>
                <div className="home-section-kicker home-section-kicker-light">
                  <span>02</span>
                  <span>Find your way</span>
                </div>
                <h2 id="home-pathways-title">
                  What brings
                  <br />
                  <em>you here?</em>
                </h2>
              </div>
            </div>
          </figcaption>
        </figure>

        <div className="home-pathways-inner">
          <div className="home-pathway-grid">
            {pathways.map((pathway) => (
              <article className="home-pathway-card" key={pathway.number}>
                <span className="home-pathway-number" aria-hidden="true">
                  {pathway.number}
                </span>
                <div className="home-pathway-top">
                  <span className="home-pathway-icon">
                    <PathwayIcon name={pathway.icon} />
                  </span>
                  <span className="home-pathway-label">{pathway.label}</span>
                </div>
                {pathway.image && (
                  <Image
                    className="home-pathway-image"
                    src={pathway.image.src}
                    alt={pathway.image.alt}
                    width={pathway.image.width}
                    height={pathway.image.height}
                    sizes="(max-width: 560px) 88vw, (max-width: 800px) 40vw, 22vw"
                  />
                )}
                <h3>{pathway.title}</h3>
                <p>{pathway.description}</p>
                <Link href={pathway.href}>
                  {pathway.action}
                  <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
        <div className="home-pathways-transition" aria-hidden="true">
          <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
            <path
              className="home-pathways-transition-fill"
              d="M0 17 C320 54 1120 54 1440 17 L1440 64 L0 64 Z"
            />
            <path
              className="home-pathways-transition-line"
              d="M0 17 C320 54 1120 54 1440 17"
            />
          </svg>
        </div>
      </section>

      <section className="home-community" aria-labelledby="home-community-title">
        <div className="home-community-inner">
          <div className="home-section-kicker">
            <span>03</span>
            <span>— Beyond the classroom</span>
          </div>
          <div className="home-community-grid">
            <h2 id="home-community-title">
              Learning is <em>more than</em> what happens in a classroom.
            </h2>
            <div className="home-community-copy">
              <p>
                A school experience is shaped by more than lessons. It is found
                in the friendships students build, the ideas they explore, the
                responsibilities they embrace and the experiences they share.
              </p>
            </div>
          </div>

          <div
            className="home-experience-gallery"
            role="group"
            aria-label="Students spending time together outdoors"
          >
            <figure className="home-experience-photo home-experience-photo-main">
              <span className="home-experience-accent" aria-hidden="true" />
              <Image
                src="/nyamata-students-bench.webp"
                alt="Two students sitting together on a bench outdoors"
                width={1365}
                height={768}
                sizes="(max-width: 568px) calc(84vw - 20px), 480px"
                className="home-experience-image"
              />
            </figure>
          </div>

          <nav
            className="home-experience-links"
            aria-label="Explore student experiences"
          >
            {studentExperiences.map((experience) => (
              <Link
                className="home-experience-link"
                href={experience.href}
                key={experience.number}
              >
                <span className="home-experience-number">
                  {experience.number}
                </span>
                <span className="home-experience-link-copy">
                  <span className="home-experience-link-title">
                    {experience.title}
                  </span>
                  <span className="home-experience-link-description">
                    {experience.description}
                  </span>
                </span>
                <span className="home-experience-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="home-updates">
        <div className="home-updates-inner">
          <div className="home-updates-intro">
            <div className="home-section-kicker">
              <span>04</span>
              <span>From the school</span>
            </div>
            <div className="home-updates-heading">
              <h2>
                News, when it <em>matters.</em>
              </h2>
            </div>
            <Link className="home-underlined-link" href="/announcements">
              All notices <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <Link
            className="home-updates-card"
            href="/announcements"
            aria-label="View all school notices"
          >
            <span className="home-update-mark" aria-hidden="true">
              <span className="home-update-symbol">N.</span>
              <span className="home-update-mark-label">Official<br />notices</span>
            </span>
            <span className="home-updates-card-copy">
              <span className="home-update-label">The noticeboard</span>
              <span className="home-updates-card-title">No public updates just yet.</span>
              <span className="home-updates-card-description">
                School-approved news and notices will be shared here.
              </span>
            </span>
            <span className="home-updates-card-action" aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="home-visit">
        <div className="home-visit-inner">
          <div>
            <p className="home-visit-label">Considering Nyamata?</p>
            <h2>
              Begin with a
              <br />
              <em>good conversation.</em>
            </h2>
            <p className="home-visit-copy">
              Explore the admissions guidance currently available, or get in
              touch once the school&apos;s official contact details are confirmed.
            </p>
          </div>
          <Link className="home-button home-button-light" href="/admissions">
            Admissions information <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

function PathwayIcon({ name }: { name: (typeof pathways)[number]["icon"] }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "book" && (
        <>
          <path d="M12 7v13" />
          <path d="M12 8c-2.1-2-5.2-2.5-8-1.6v12c2.8-.9 5.9-.4 8 1.6" />
          <path d="M12 8c2.1-2 5.2-2.5 8-1.6v12c-2.8-.9-5.9-.4-8 1.6" />
        </>
      )}
      {name === "community" && (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19v-1.2a5.5 5.5 0 0 1 11 0V19" />
          <path d="M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8V19" />
        </>
      )}
      {name === "admissions" && (
        <>
          <path d="M5 4.5h10l4 4V20H5z" />
          <path d="M15 4.5V9h4M8 13h8M8 16.5h6" />
        </>
      )}
      {name === "growth" && (
        <>
          <path d="M4 19V5M4 19h16" />
          <path d="m7 15 4-4 3 2 5-6" />
          <path d="M15.5 7H19v3.5" />
        </>
      )}
    </svg>
  );
}

function PillarIcon({ name }: { name: (typeof pillars)[number]["icon"] }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "book" && (
        <>
          <path d="M12 7v13" />
          <path d="M12 8c-2.1-2-5.2-2.5-8-1.6v12c2.8-.9 5.9-.4 8 1.6" />
          <path d="M12 8c2.1-2 5.2-2.5 8-1.6v12c-2.8-.9-5.9-.4-8 1.6" />
        </>
      )}
      {name === "community" && (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19v-1.2a5.5 5.5 0 0 1 11 0V19" />
          <path d="M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8V19" />
        </>
      )}
      {name === "innovation" && (
        <>
          <path d="M9 18h6M10 21h4" />
          <path d="M8.2 14.5A7 7 0 1 1 15.8 14.5c-.9.7-1.3 1.6-1.3 2.5h-5c0-.9-.4-1.8-1.3-2.5Z" />
          <path d="M12 3v1M4.9 6l.8.7M19.1 6l-.8.7" />
        </>
      )}
      {name === "service" && (
        <>
          <path d="m3 12 4-4 4 1 2-1 5 2-5.2 5.3a2 2 0 0 1-2.8 0L7 13.5" />
          <path d="m3 12 3 6 3-1M21 12l-3 6-4-1" />
          <path d="m8 10 2.5 2M11 9.5l2 2M14 9.5l2 2" />
        </>
      )}
    </svg>
  );
}
