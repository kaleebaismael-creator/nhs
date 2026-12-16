"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NewsStoryCard } from "@/components/news-story-card";
import { newsCategories, newsStories, type NewsCategory, type NewsStory } from "@/lib/news";

const voiceTopics = [
  "Student experiences",
  "Teacher perspectives",
  "Alumni journeys",
  "Student-led initiatives",
  "Community impact",
  "Personal achievements",
];

export function NewsContent({
  stories = newsStories,
}: {
  stories?: NewsStory[];
}) {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>("All Stories");
  const [visibleCount, setVisibleCount] = useState(6);
  const featuredStories = stories.slice(1, 4);
  const filteredStories =
    activeCategory === "All Stories"
      ? stories
      : stories.filter((story) => story.category === activeCategory);
  const visibleStories = filteredStories.slice(0, visibleCount);

  function chooseCategory(category: NewsCategory) {
    setActiveCategory(category);
    setVisibleCount(6);
  }

  return (
    <main id="main-content" className="news-page">
      <section className="news-opening">
        <div className="news-opening-inner">
          <p className="news-kicker"><span aria-hidden="true" />The latest from Nyamata</p>
          <div className="news-opening-grid">
            <h1>News, stories &amp; moments that matter.</h1>
            <p>
              A place for the Nyamata High School community to share its
              achievements, ideas and experiences—and the moments that shape
              learning and life together.
            </p>
          </div>
        </div>

        <article className="news-hero-story">
          <Link
            className="news-hero-image"
            href={`/news/${stories[0].slug}`}
            aria-label={`Read: ${stories[0].title}`}
          >
            <Image
              src={stories[0].image.src}
              alt={stories[0].image.alt}
              width={stories[0].image.width}
              height={stories[0].image.height}
              sizes="(max-width: 760px) 100vw, 60vw"
              preload
            />
            <span className="news-image-index" aria-hidden="true">01 / 08</span>
          </Link>
          <div className="news-hero-copy">
            <p className="news-story-label">Featured story <span /></p>
            <p className="news-story-category">{stories[0].category}</p>
            <h2>
              <Link href={`/news/${stories[0].slug}`}>{stories[0].title}</Link>
            </h2>
            <p className="news-hero-excerpt">{stories[0].excerpt}</p>
            <p className="news-editorial-meta">
              School feature <span aria-hidden="true">·</span> {stories[0].readingTimeMinutes} min read
            </p>
            <Link className="news-read-link news-read-link-light" href={`/news/${stories[0].slug}`}>
              Read the story <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      </section>

      <section className="news-featured-section" aria-labelledby="news-featured-title">
        <div className="news-section-heading">
          <div>
            <p className="news-kicker">Selected stories</p>
            <h2 id="news-featured-title">Stories worth telling.</h2>
          </div>
          <span className="news-section-count">01 — 03</span>
        </div>
        <div className="news-featured-grid">
          {featuredStories.map((story, index) => (
            <NewsStoryCard
              key={story.slug}
              story={story}
              variant={index === 0 ? "lead" : "standard"}
            />
          ))}
        </div>
      </section>

      <section className="news-latest-section" aria-labelledby="news-latest-title">
        <div className="news-section-heading news-latest-heading">
          <div>
            <p className="news-kicker">From across our community</p>
            <h2 id="news-latest-title">The latest stories.</h2>
          </div>
          <span className="news-section-note">School features · Publication dates will be added when confirmed</span>
        </div>

        <nav className="news-category-nav" aria-label="Filter stories by category">
          {newsCategories.map((category) => (
            <button
              type="button"
              key={category}
              className={activeCategory === category ? "is-active" : ""}
              aria-pressed={activeCategory === category}
              onClick={() => chooseCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        <div className="news-filter-status" aria-live="polite">
          {activeCategory === "All Stories"
            ? `Showing ${visibleStories.length} of ${filteredStories.length} stories`
            : `${activeCategory} · ${filteredStories.length} ${filteredStories.length === 1 ? "story" : "stories"}`}
        </div>

        {visibleStories.length > 0 ? (
          <div className="news-latest-grid">
            {visibleStories.map((story) => (
              <NewsStoryCard key={story.slug} story={story} />
            ))}
          </div>
        ) : (
          <div className="news-empty-category">
            <span className="news-empty-rule" aria-hidden="true" />
            <h3>No verified stories in this category yet.</h3>
            <p>
              New stories will be added when details are confirmed for
              publication. You can also check the school&apos;s official notices.
            </p>
            <Link className="news-read-link" href="/announcements">
              Visit announcements <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}

        {visibleStories.length < filteredStories.length && (
          <button
            className="news-load-more"
            type="button"
            onClick={() => setVisibleCount((count) => count + 3)}
          >
            Load more stories <span aria-hidden="true">＋</span>
          </button>
        )}
      </section>

      <section className="news-voices-section" aria-labelledby="news-voices-title">
        <figure className="news-voices-image">
          <Image
            src="/nyamata-students-bench.webp"
            alt="Two students sharing a moment together outdoors."
            width={1365}
            height={768}
            sizes="(max-width: 760px) 100vw, 48vw"
          />
          <figcaption>Every perspective adds something to the story.</figcaption>
        </figure>
        <div className="news-voices-copy">
          <p className="news-kicker">People, perspective, belonging</p>
          <h2 id="news-voices-title">Beyond the headlines.</h2>
          <p className="news-voices-intro">
            The life of a school is best understood through the people who
            learn, teach and contribute to its community. These are the voices
            we hope to bring forward as stories are gathered and approved.
          </p>
          <ul className="news-voice-topics">
            {voiceTopics.map((topic, index) => (
              <li key={topic}>
                <span aria-hidden="true">0{index + 1}</span>
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="news-announcements" aria-labelledby="news-announcements-title">
        <div className="news-announcements-heading">
          <p className="news-kicker">Official communications</p>
          <h2 id="news-announcements-title">Announcements.</h2>
          <p>
            Important school notices and confirmed dates belong in a clear,
            separate place from editorial stories.
          </p>
        </div>
        <div className="news-announcement-note">
          <span className="news-notice-mark" aria-hidden="true">N.</span>
          <div>
            <span className="news-official-label">Official noticeboard</span>
            <h3>No active public notices.</h3>
            <p>
              Only current, school-approved communications will appear here.
              No upcoming events or notices have been confirmed for publication.
            </p>
            <Link className="news-read-link" href="/announcements">
              View the noticeboard <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="news-closing" aria-labelledby="news-closing-title">
        <div>
          <p className="news-kicker news-kicker-light">A community, still becoming</p>
          <h2 id="news-closing-title">Stay connected to the Nyamata story.</h2>
          <p>
            Follow school developments, explore the experiences that bring
            learners together and get in touch with the school.
          </p>
        </div>
        <div className="news-closing-actions">
          <Link href="/contact">Contact the school <span aria-hidden="true">↗</span></Link>
          <Link href="/admissions">Admissions information <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
