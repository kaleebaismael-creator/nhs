import Image from "next/image";
import { academicsContent } from "@/lib/content";
import type { SanityAcademicProgram } from "@/lib/sanity-content";

export function AcademicsContent({
  programs,
}: {
  programs?: SanityAcademicProgram[];
}) {
  const combinations = programs?.length ? programs : academicsContent.combinations;

  return (
    <div className="academics-page-content">
      <section className="academics-curriculum" aria-labelledby="academics-curriculum-title">
        <div className="academics-curriculum-copy">
          <p className="academics-overline">Our curriculum</p>
          <h2 id="academics-curriculum-title">{academicsContent.curriculum}</h2>
          <p>{academicsContent.curriculumStatement}</p>
        </div>
        <ul className="academics-level-list" aria-label="Levels offered">
          <li><span>01</span>Ordinary Level (O Level)</li>
          <li><span>02</span>Advanced Level (A Level)</li>
        </ul>
      </section>

      <section className="academics-ordinary" aria-labelledby="ordinary-level-title">
        <div className="academics-ordinary-heading">
          <p className="academics-overline">01 / Foundation</p>
          <h2 id="ordinary-level-title">Ordinary Level</h2>
        </div>
        <p>{academicsContent.ordinaryLevelDescription}</p>
      </section>

      <section className="academics-advanced" aria-labelledby="advanced-level-title">
        <header className="academics-section-heading">
          <p className="academics-overline">02 / Advanced Level</p>
          <h2 id="advanced-level-title">Three pathways. One national curriculum.</h2>
          <p>Nyamata High School offers three Advanced Level subject combinations.</p>
        </header>

        <div className="academics-program-grid">
          {combinations.map((combination) => (
            <article
              className={`academics-program-card academics-program-card-${combination.variant}`}
              key={combination.number}
            >
              {combination.image && (
                <figure className="academics-program-image">
                  <Image
                    src={combination.image.src}
                    alt={combination.image.alt}
                    width={combination.image.width}
                    height={combination.image.height}
                    sizes="(max-width: 620px) 88vw, (max-width: 950px) 42vw, 29vw"
                  />
                </figure>
              )}
              <div className="academics-program-body">
                <p className="academics-program-focus">
                  <span>{combination.number}</span>
                  {combination.focus}
                </p>
                <h3>{combination.title}</h3>
                <ul className="academics-subject-list" aria-label={`${combination.title} subjects`}>
                  {combination.subjects.map((subject) => <li key={subject}>{subject}</li>)}
                </ul>
                <p className="academics-program-description">{combination.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="academics-international" aria-labelledby="academics-international-title">
        <p className="academics-overline">International admissions</p>
        <h2 id="academics-international-title">{academicsContent.international.headline}</h2>
        <p>{academicsContent.international.description}</p>
      </section>

      <figure className="academics-student-photo">
        <Image
          src="/academics-students-certificates.png"
          alt="Two Nyamata High School students holding their certificates."
          width={1365}
          height={768}
          sizes="(max-width: 700px) 88vw, 78vw"
        />
        <figcaption>Nyamata High School students displaying their certificates.</figcaption>
      </figure>
    </div>
  );
}
