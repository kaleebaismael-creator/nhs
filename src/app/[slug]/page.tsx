import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AcademicsContent } from "@/components/academics-content";
import { OurSchoolContent } from "@/components/our-school-content";
import { StudentLifeContent } from "@/components/student-life-content";
import { ourSchoolContent, schoolPages, studentLifeContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(schoolPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = schoolPages[slug];
  return page ? { title: page.eyebrow, description: page.intro } : {};
}

export default async function InformationPage({ params }: Props) {
  const { slug } = await params;
  const page = schoolPages[slug];
  if (!page) notFound();

  const isListing = ["news", "events", "announcements", "gallery", "resources", "faq"].includes(slug);
  const isOurSchool = slug === "about";
  const isStudentLife = slug === "student-life";

  return (
    <main id="main-content" className="inner-page">
      <section className={`page-hero${slug === "academics" ? " page-hero-academics" : ""}${isOurSchool ? " page-hero-our-school" : ""}${isStudentLife ? " page-hero-student-life" : ""}`}>
        <div className="page-hero-content">
          <div className="breadcrumbs">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{page.eyebrow}</span>
          </div>
          <p className="eyebrow"><span className="eyebrow-line" />{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="page-intro">{page.intro}</p>
        </div>
        {slug === "academics" ? (
          <figure className="page-hero-image">
            <Image
              src="/academics-hero.png"
              alt="A Nyamata High School student receives a certificate during a school gathering."
              width={1365}
              height={768}
              sizes="(max-width: 800px) 88vw, 48vw"
              preload
            />
          </figure>
        ) : isOurSchool ? (
          <figure className="our-school-hero-image">
            <Image
              src={ourSchoolContent.heroImage.src}
              alt={ourSchoolContent.heroImage.alt}
              sizes="100vw"
              fill
              preload
            />
          </figure>
        ) : isStudentLife ? (
          <figure className="page-hero-image">
            <Image
              src={studentLifeContent.heroImage.src}
              alt={studentLifeContent.heroImage.alt}
              width={studentLifeContent.heroImage.width}
              height={studentLifeContent.heroImage.height}
              sizes="(max-width: 800px) 88vw, 48vw"
              preload
            />
          </figure>
        ) : (
          <div className="page-hero-aside" aria-hidden="true">
            <span className="aside-big">N</span><span className="aside-small">NYAMATA<br />HIGH SCHOOL</span>
          </div>
        )}
      </section>
      <div className={`page-content-wrap${slug === "academics" ? " academics-content-wrap" : ""}${isOurSchool ? " our-school-content-wrap" : ""}${isStudentLife ? " student-life-content-wrap" : ""}`}>
        <div className="page-content">
          {page.notice && (
            <div className="review-notice" role="note">
              <span className="review-icon" aria-hidden="true">i</span>
              <p>{page.notice}</p>
            </div>
          )}
          {isListing ? (
            <div className="empty-state">
              <span className="empty-symbol" aria-hidden="true">✳</span>
              <p className="eyebrow">{slug === "events" ? "DATES TO COME" : "IN THE MAKING"}</p>
              <h2>{emptyTitle(slug)}</h2>
              <p>{emptyDescription(slug)}</p>
              <Link className="text-link" href={slug === "news" ? "/announcements" : "/contact"}>
                {slug === "news" ? "View school notices" : "Contact the school"} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : slug === "academics" ? (
            <AcademicsContent />
          ) : isOurSchool ? (
            <OurSchoolContent />
          ) : isStudentLife ? (
            <StudentLifeContent />
          ) : (
            page.sections.map((section, index) => (
              <section className="content-section" key={section.title}>
                <span className="content-section-index">0{index + 1}</span>
                <div>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                  {section.items && (
                    <ul className="content-list">
                      {section.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))
          )}
        </div>
        {slug !== "academics" && !isOurSchool && !isStudentLife && (
          <aside className="page-aside">
            <span className="aside-label">EXPLORE MORE</span>
            <Link href="/academics">Academics <span aria-hidden="true">↗</span></Link>
            <Link href="/admissions">Admissions <span aria-hidden="true">↗</span></Link>
            <Link href="/contact">Contact <span aria-hidden="true">↗</span></Link>
          </aside>
        )}
      </div>
    </main>
  );
}

function emptyTitle(slug: string) {
  if (slug === "events") return "No upcoming public events.";
  if (slug === "announcements") return "No active notices to share.";
  if (slug === "gallery") return "A gallery is on its way.";
  if (slug === "resources") return "Resources are being prepared.";
  if (slug === "faq") return "Answers are being reviewed.";
  return "No stories published yet.";
}

function emptyDescription(slug: string) {
  if (slug === "events") return "Confirmed school events will be listed here with dates and useful details.";
  if (slug === "announcements") return "Only current, approved school communications will appear on this notice board.";
  if (slug === "gallery") return "Approved images will be added after the school’s media review process is in place.";
  if (slug === "resources") return "Public documents will appear here once they have been reviewed and approved for sharing.";
  if (slug === "faq") return "We’re working with the school to make sure answers are accurate and useful.";
  return "School-approved news and stories will appear here as they are published.";
}
