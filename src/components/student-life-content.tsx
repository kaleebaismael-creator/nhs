import Image from "next/image";
import Link from "next/link";
import { studentLifeContent } from "@/lib/content";

export function StudentLifeContent() {
  return (
    <div className="student-life-page-content">
      <section className="student-life-day" aria-labelledby="student-life-day-title">
        <figure className="student-life-photo student-life-day-photo">
          <Image
            src={studentLifeContent.dayBoarding.image.src}
            alt={studentLifeContent.dayBoarding.image.alt}
            width={studentLifeContent.dayBoarding.image.width}
            height={studentLifeContent.dayBoarding.image.height}
            sizes="(max-width: 760px) 88vw, 46vw"
          />
          <figcaption>Learning and friendship, side by side.</figcaption>
        </figure>
        <div className="student-life-day-copy">
          <p className="student-life-kicker">Day &amp; boarding</p>
          <h2 id="student-life-day-title">{studentLifeContent.dayBoarding.title}</h2>
          <p>{studentLifeContent.dayBoarding.description}</p>
          <ul className="student-life-options" aria-label="School options">
            <li>Day school</li>
            <li>Boarding school</li>
          </ul>
        </div>
      </section>

      <section className="student-life-sports" aria-labelledby="student-life-sports-title">
        <figure className="student-life-photo student-life-sports-photo">
          <Image
            src={studentLifeContent.sports.image.src}
            alt={studentLifeContent.sports.image.alt}
            width={studentLifeContent.sports.image.width}
            height={studentLifeContent.sports.image.height}
            sizes="(max-width: 760px) 88vw, 42vw"
          />
        </figure>
        <div className="student-life-sports-copy">
          <p className="student-life-kicker">Sports &amp; recreation</p>
          <h2 id="student-life-sports-title">{studentLifeContent.sports.title}</h2>
          <p>{studentLifeContent.sports.introduction}</p>
          <ul className="student-life-sport-list" aria-label="Sports">
            {studentLifeContent.sports.activities.map((activity, index) => (
              <li key={activity}>
                <span>0{index + 1}</span>
                <h3>{activity}</h3>
                <span className="student-life-sport-arrow" aria-hidden="true">↗</span>
              </li>
            ))}
          </ul>
          <ul className="student-life-values" aria-label="Values developed through sport">
            {studentLifeContent.sports.values.map((value) => <li key={value}>{value}</li>)}
          </ul>
        </div>
      </section>

      <section className="student-life-innovation" aria-labelledby="student-life-innovation-title">
        <div className="student-life-innovation-copy">
          <p className="student-life-kicker">Innovation, entrepreneurship &amp; creativity</p>
          <h2 id="student-life-innovation-title">{studentLifeContent.innovation.title}</h2>
          <p>{studentLifeContent.innovation.description}</p>
          <ul className="student-life-innovation-highlights">
            {studentLifeContent.innovation.highlights.map((highlight, index) => (
              <li key={highlight}><span>0{index + 1}</span>{highlight}</li>
            ))}
          </ul>
        </div>
        <div className="student-life-innovation-images">
          {studentLifeContent.innovation.images.map((image, index) => (
            <figure className={`student-life-photo student-life-innovation-photo student-life-innovation-photo-${index + 1}`} key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 760px) 88vw, 31vw"
              />
            </figure>
          ))}
          <span className="student-life-image-note">Ideas grow when we create together.</span>
        </div>
      </section>

      <section className="student-life-speech" aria-labelledby="student-life-speech-title">
        <div className="student-life-speech-copy">
          <p className="student-life-kicker">Speech &amp; debate</p>
          <h2 id="student-life-speech-title">{studentLifeContent.speech.title}</h2>
          <p>{studentLifeContent.speech.description}</p>
        </div>
        <figure className="student-life-photo student-life-speech-photo">
          <Image
            src={studentLifeContent.speech.image.src}
            alt={studentLifeContent.speech.image.alt}
            width={studentLifeContent.speech.image.width}
            height={studentLifeContent.speech.image.height}
            sizes="(max-width: 760px) 88vw, 54vw"
          />
          <figcaption>A speaker presenting from behind a podium.</figcaption>
        </figure>
      </section>

      <section className="student-life-community" aria-labelledby="student-life-community-title">
        <div className="student-life-community-index" aria-hidden="true">
          <span>NYAMATA</span>
          <span className="student-life-community-mark">N</span>
          <span>COMMUNITY</span>
        </div>
        <div className="student-life-community-copy">
          <p className="student-life-kicker">Beyond the school gates</p>
          <h2 id="student-life-community-title">{studentLifeContent.community.title}</h2>
          <h3>{studentLifeContent.community.feature}</h3>
          <p>{studentLifeContent.community.description}</p>
        </div>
        <span className="student-life-community-number" aria-hidden="true">01</span>
      </section>

      <section className="student-life-belonging" aria-labelledby="student-life-belonging-title">
        <p className="student-life-kicker">Faith, freedom &amp; belonging</p>
        <h2 id="student-life-belonging-title">{studentLifeContent.belonging.title}</h2>
        <p>{studentLifeContent.belonging.description}</p>
        <span className="student-life-belonging-rule" aria-hidden="true" />
      </section>

      <section className="student-life-closing" aria-labelledby="student-life-closing-title">
        <div>
          <p className="student-life-kicker">Your next chapter</p>
          <h2 id="student-life-closing-title">{studentLifeContent.closing.title}</h2>
          <p>{studentLifeContent.closing.description}</p>
        </div>
        <Link className="student-life-admissions-link" href={studentLifeContent.closing.href}>
          Explore admissions <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
