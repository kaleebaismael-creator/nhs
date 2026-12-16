import Image from "next/image";
import Link from "next/link";
import {
  administratorPositions,
  administratorProfiles,
  guildGroupPhoto,
  staffGroupPhoto,
  studentLeaderProfiles,
  studentLeadershipPositions,
  teacherProfiles,
  teamPageContent,
  type TeamDirectory,
  type TeamGroupPhoto,
  type TeamProfile,
} from "@/lib/team";

function Portrait({
  profile,
  position,
  variant = "",
}: {
  profile?: TeamProfile;
  position: string;
  variant?: string;
}) {
  const portrait = profile?.portrait;

  return (
    <figure className={`team-portrait ${variant}`}>
      {portrait ? (
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          sizes={variant === "team-portrait-featured" ? "(max-width: 760px) 88vw, 42vw" : "(max-width: 760px) 88vw, 25vw"}
        />
      ) : (
        <div className="team-portrait-placeholder" role="img" aria-label={`No approved portrait available for ${position}`}>
          <Image src="/nyamata-crest.webp" alt="" width={64} height={64} />
          <span>Portrait to be published</span>
        </div>
      )}
      <figcaption>{profile?.fullName ?? "Official profile to be published"}</figcaption>
    </figure>
  );
}

function GroupPhoto({ photo, title }: { photo: TeamGroupPhoto; title: string }) {
  return (
    <figure className="team-group-photo">
      {photo.published && photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={1365}
          height={768}
          sizes="(max-width: 760px) 100vw, 88vw"
        />
      ) : (
        <div className="team-group-placeholder" role="img" aria-label={`${title} photograph not yet available`}>
          <Image src="/nyamata-crest.webp" alt="" width={72} height={72} />
          <span>Official group photograph to be published</span>
        </div>
      )}
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

function ProfileDetails({
  profile,
  position,
}: {
  profile?: TeamProfile;
  position: string;
}) {
  return (
    <div className="team-profile-details">
      {profile?.published ? (
        <>
          <p className="team-role">{position}</p>
          <h3>{profile.fullName}</h3>
          {profile.biography && <p className="team-biography">{profile.biography}</p>}
          {profile.qualifications && profile.qualifications.length > 0 && (
            <p className="team-qualifications">{profile.qualifications.join(" · ")}</p>
          )}
          {profile.department && <p className="team-department">{profile.department}</p>}
          {profile.professionalInterests && profile.professionalInterests.length > 0 && (
            <p className="team-profile-extra">
              Interests: {profile.professionalInterests.join(", ")}
            </p>
          )}
          {profile.responsibilities && profile.responsibilities.length > 0 && (
            <div className="team-profile-extra">
              <strong>Responsibilities</strong>
              <ul>{profile.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )}
          {profile.leadershipPriorities && profile.leadershipPriorities.length > 0 && (
            <div className="team-profile-extra">
              <strong>Leadership priorities</strong>
              <ul>{profile.leadershipPriorities.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )}
        </>
      ) : (
        <>
          <h3 className="team-profile-position">{position}</h3>
          <p className="team-profile-pending">Profile details are being prepared for publication.</p>
        </>
      )}
    </div>
  );
}

export function TeamContent({ directory }: { directory?: TeamDirectory }) {
  const administrators = directory?.administratorProfiles ?? administratorProfiles;
  const teachers = directory?.teacherProfiles ?? teacherProfiles;
  const studentLeaders = directory?.studentLeaderProfiles ?? studentLeaderProfiles;
  const staffPhoto = directory?.staffGroupPhoto ?? staffGroupPhoto;
  const guildPhoto = directory?.guildGroupPhoto ?? guildGroupPhoto;
  const publishedTeachers = teachers
    .filter((teacher) => teacher.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const principal = administrators.find(
    (profile) => profile.published && profile.position === "Principal",
  );

  return (
    <main id="main-content" className="team-page">
      <section className="team-hero" aria-labelledby="team-hero-title">
        <div className="team-hero-copy">
          <nav className="team-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our Team</span>
          </nav>
          <p className="team-eyebrow"><span aria-hidden="true" />{teamPageContent.hero.eyebrow}</p>
          <h1 id="team-hero-title">{teamPageContent.hero.title}</h1>
          <p className="team-hero-description">{teamPageContent.hero.description}</p>
          <p className="team-motto">{teamPageContent.motto}</p>
          <nav className="team-section-nav" aria-label="Team sections">
            <a href="#senior-administration">Senior Administration<span aria-hidden="true">↓</span></a>
            <a href="#teaching-staff">Teaching Staff<span aria-hidden="true">↓</span></a>
            <a href="#student-leadership">Student Leadership<span aria-hidden="true">↓</span></a>
          </nav>
        </div>
        <figure className="team-hero-image">
          <Image
            src={teamPageContent.hero.image.src}
            alt={teamPageContent.hero.image.alt}
            width={teamPageContent.hero.image.width}
            height={teamPageContent.hero.image.height}
            sizes="(max-width: 760px) 100vw, 58vw"
            preload
          />
          <figcaption>Nyamata High School students</figcaption>
        </figure>
      </section>

      <section className="team-administration" id="senior-administration" aria-labelledby="team-administration-title">
        <header className="team-section-heading">
          <p className="team-eyebrow"><span aria-hidden="true" />{teamPageContent.seniorAdministration.eyebrow}</p>
          <h2 id="team-administration-title">{teamPageContent.seniorAdministration.title}</h2>
          <p>{teamPageContent.seniorAdministration.description}</p>
        </header>
        <article className="team-featured-profile">
          <Portrait profile={principal} position="Principal" variant="team-portrait-featured" />
          <div className="team-featured-copy">
            <span className="team-index">01 / SCHOOL LEADERSHIP</span>
            <ProfileDetails profile={principal} position="Principal" />
            <p className="team-pending-note">{teamPageContent.seniorAdministration.unpublishedMessage}</p>
          </div>
        </article>
        <div className="team-administration-grid">
          {administratorPositions.slice(1).map((position, index) => {
            const profile = administrators.find(
              (item) => item.published && item.position === position,
            );
            return (
              <article className="team-admin-profile" key={position}>
                <Portrait profile={profile} position={position} />
                <div className="team-card-copy">
                  <span className="team-index">0{index + 2} / ADMINISTRATION</span>
                  <ProfileDetails profile={profile} position={position} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="team-teaching" id="teaching-staff" aria-labelledby="team-teaching-title">
        <header className="team-section-heading team-section-heading-split">
          <div>
            <p className="team-eyebrow"><span aria-hidden="true" />{teamPageContent.teachingStaff.eyebrow}</p>
            <h2 id="team-teaching-title">{teamPageContent.teachingStaff.title}</h2>
          </div>
          <p>{teamPageContent.teachingStaff.description}</p>
        </header>
        <GroupPhoto photo={staffPhoto} title="Teaching staff" />
        {publishedTeachers.length > 0 ? (
          <div className="team-teacher-grid">
            {publishedTeachers.map((teacher) => (
              <article className="team-teacher-profile" key={teacher.id}>
                <Portrait profile={teacher} position={teacher.position} />
                <ProfileDetails profile={teacher} position={teacher.position} />
              </article>
            ))}
          </div>
        ) : (
          <p className="team-empty-note">{teamPageContent.teachingStaff.unpublishedMessage}</p>
        )}
      </section>

      <section className="team-student-leadership" id="student-leadership" aria-labelledby="team-student-title">
        <header className="team-section-heading team-section-heading-split">
          <div>
            <p className="team-eyebrow"><span aria-hidden="true" />{teamPageContent.studentLeadership.eyebrow}</p>
            <h2 id="team-student-title">{teamPageContent.studentLeadership.title}</h2>
          </div>
          <p>{teamPageContent.studentLeadership.description}</p>
        </header>
        <GroupPhoto photo={guildPhoto} title="Student guild" />
        <div className="team-student-grid">
          {studentLeadershipPositions.map((position, index) => {
            const profile = studentLeaders.find(
              (item) => item.published && item.position === position,
            );
            return (
              <article className="team-student-profile" key={position}>
                <Portrait profile={profile} position={position} />
                <div className="team-student-profile-copy">
                  <span className="team-index">0{index + 1} / STUDENT VOICE</span>
                  <ProfileDetails profile={profile} position={position} />
                  {!profile?.published && (
                    <p className="team-pending-note">{teamPageContent.studentLeadership.unpublishedMessage}</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="team-closing" aria-labelledby="team-closing-title">
        <p className="team-eyebrow"><span aria-hidden="true" />CHARACTER AND KNOWLEDGE</p>
        <h2 id="team-closing-title">One school. A shared purpose.</h2>
        <Link href="/about">Discover Nyamata High School<span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
