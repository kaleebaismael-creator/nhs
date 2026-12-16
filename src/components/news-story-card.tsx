import Image from "next/image";
import Link from "next/link";
import type { NewsStory } from "@/lib/news";

type Props = {
  story: NewsStory;
  variant?: "standard" | "lead" | "compact";
};

export function NewsStoryCard({ story, variant = "standard" }: Props) {
  return (
    <article className={`news-story-card news-story-card-${variant}`}>
      <Link
        className="news-story-card-image"
        href={`/news/${story.slug}`}
        aria-label={`Read: ${story.title}`}
      >
        <Image
          src={story.image.src}
          alt={story.image.alt}
          width={story.image.width}
          height={story.image.height}
          sizes={
            variant === "lead"
              ? "(max-width: 760px) 100vw, 58vw"
              : "(max-width: 620px) 100vw, (max-width: 960px) 50vw, 30vw"
          }
        />
      </Link>
      <div className="news-story-card-copy">
        <div className="news-story-card-meta">
          <span>{story.category}</span>
          <span aria-hidden="true">·</span>
          <span>{story.readingTimeMinutes} min read</span>
        </div>
        <h3>
          <Link href={`/news/${story.slug}`}>{story.title}</Link>
        </h3>
        {variant !== "compact" && <p>{story.excerpt}</p>}
        <Link className="news-read-link" href={`/news/${story.slug}`}>
          Read the story <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
