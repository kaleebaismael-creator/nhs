import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { NewsStoryCard } from "@/components/news-story-card";
import { getNewsStory, newsStories } from "@/lib/news";
import { getSanityNewsStories, getSanityNewsStory } from "@/lib/sanity-content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return newsStories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = (await getSanityNewsStory(slug)) ?? getNewsStory(slug);

  if (!story) return {};

  return {
    title: story.title,
    description: story.excerpt,
    openGraph: {
      title: `${story.title} | Nyamata High School`,
      description: story.excerpt,
      type: "article",
      images: [story.image.src],
    },
  };
}

export default function NewsArticlePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main id="main-content" className="news-article-page">
          <div className="news-article-loading" role="status">Loading story…</div>
        </main>
      }
    >
      <NewsArticleContent params={params} />
    </Suspense>
  );
}

async function NewsArticleContent({ params }: Props) {
  const { slug } = await params;
  const [cmsStory, cmsStories] = await Promise.all([
    getSanityNewsStory(slug),
    getSanityNewsStories(),
  ]);
  const story = cmsStory ?? getNewsStory(slug);

  if (!story) notFound();

  const relatedStories = (cmsStories?.length ? cmsStories : newsStories)
    .filter((related) => related.slug !== story.slug)
    .slice(0, 3);

  return (
    <main id="main-content" className="news-article-page">
      <div className="news-article-top">
        <nav className="news-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/news">News &amp; Stories</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{story.category}</span>
        </nav>
      </div>

      <article className="news-article">
        <header className="news-article-header">
          <p className="news-article-category">{story.category}</p>
          <h1>{story.title}</h1>
          <p className="news-article-excerpt">{story.excerpt}</p>
          <div className="news-article-meta">
            <span>Editorial feature</span>
            <span aria-hidden="true">·</span>
            <span>{story.readingTimeMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>
              {story.publishedAt
                ? new Date(story.publishedAt).toLocaleDateString("en-RW", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                : "Publication date not supplied"}
            </span>
          </div>
        </header>

        <figure className="news-article-cover">
          <Image
            src={story.image.src}
            alt={story.image.alt}
            width={story.image.width}
            height={story.image.height}
            sizes="(max-width: 760px) 100vw, 88vw"
            preload
          />
          <figcaption>{story.image.alt}</figcaption>
        </figure>

        <div className="news-article-layout">
          <aside className="news-article-aside">
            <Link href="/news"><span aria-hidden="true">←</span> Back to News &amp; Stories</Link>
            <span className="news-article-aside-rule" aria-hidden="true" />
            <p>Character &amp; Knowledge</p>
          </aside>
          <div className="news-article-body">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link className="news-article-back-link" href="/news">
              Back to all stories <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </article>

      <section className="news-related" aria-labelledby="news-related-title">
        <div className="news-section-heading">
          <div>
            <p className="news-kicker">Keep exploring</p>
            <h2 id="news-related-title">Related stories.</h2>
          </div>
          <Link className="news-read-link" href="/news">
            All stories <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="news-related-grid">
          {relatedStories.map((related) => (
            <NewsStoryCard key={related.slug} story={related} variant="compact" />
          ))}
        </div>
      </section>
    </main>
  );
}
