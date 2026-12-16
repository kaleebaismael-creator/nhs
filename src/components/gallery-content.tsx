"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import {
  galleryCollections,
  galleryPhotos,
  type GalleryCollectionId,
  type GalleryCollection,
  type GalleryPhoto,
} from "@/lib/gallery";

export function GalleryContent({
  collections = galleryCollections,
  photos = galleryPhotos,
}: {
  collections?: GalleryCollection[];
  photos?: GalleryPhoto[];
}) {
  const [activeCollection, setActiveCollection] = useState<GalleryCollectionId | "all">("all");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const visiblePhotos =
    activeCollection === "all"
      ? photos
      : photos.filter((photo) => photo.collection === activeCollection);
  const activePhoto =
    activePhotoIndex === null ? undefined : visiblePhotos[activePhotoIndex];
  const getCollection = (id: string) => collections.find((collection) => collection.id === id);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePhoto && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!activePhoto && dialog.open) {
      dialog.close();
      lastTriggerRef.current?.focus();
    }
  }, [activePhoto]);

  function chooseCollection(collection: GalleryCollectionId | "all") {
    setActiveCollection(collection);
    setActivePhotoIndex(null);
  }

  function exploreCollection(collection: GalleryCollectionId) {
    chooseCollection(collection);
    document.getElementById("captured-at-nyamata")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function openPhoto(index: number, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setActivePhotoIndex(index);
  }

  function openPhotoById(id: string, trigger: HTMLButtonElement) {
    const index = photos.findIndex((photo) => photo.id === id);
    if (index < 0) return;
    lastTriggerRef.current = trigger;
    setActiveCollection("all");
    setActivePhotoIndex(index);
  }

  function movePhoto(direction: -1 | 1) {
    setActivePhotoIndex((current) => {
      if (current === null) return current;
      return (current + direction + visiblePhotos.length) % visiblePhotos.length;
    });
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setActivePhotoIndex(null);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      movePhoto(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      movePhoto(1);
    }
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 48) return;
    movePhoto(distance < 0 ? 1 : -1);
  }

  return (
    <main id="main-content" className="gallery-page">
      <section className="gallery-hero">
        <div className="gallery-hero-copy">
          <nav className="gallery-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Gallery</span>
          </nav>
          <p className="gallery-eyebrow"><span aria-hidden="true" />Life at Nyamata</p>
          <h1>Every moment tells a story.</h1>
          <p className="gallery-hero-description">
            From the classroom to the playing field, explore the people,
            experiences and moments that make Nyamata High School what it is.
          </p>
          <a className="gallery-explore-link" href="#gallery-collections">
            Explore the gallery <span aria-hidden="true">↓</span>
          </a>
          <span className="gallery-hero-index" aria-hidden="true">NYAMATA · RWANDA</span>
        </div>
        <button
          className="gallery-hero-photo"
          type="button"
          onClick={(event) => openPhotoById("student-community", event.currentTarget)}
          aria-label="View photograph: Nyamata High School students standing together outdoors"
        >
          <Image
            src="/nyamata-students.webp"
            alt="Nyamata High School students standing together outdoors."
            width={1365}
            height={768}
            sizes="(max-width: 760px) 100vw, 55vw"
            loading="eager"
          />
          <span>Nyamata High School <span aria-hidden="true">↗</span></span>
        </button>
      </section>

      <section
        className="gallery-collections-section"
        id="gallery-collections"
        aria-labelledby="gallery-collections-title"
      >
        <div className="gallery-section-heading">
          <div>
            <p className="gallery-eyebrow"><span aria-hidden="true" />A school in pictures</p>
            <h2 id="gallery-collections-title">Explore our world.</h2>
          </div>
          <p>
            Different perspectives on learning, community and the everyday
            experiences that shape life at Nyamata.
          </p>
        </div>
        <div className="gallery-collections-grid">
          {collections.map((collection) => {
            const cover = photos.find((photo) => photo.id === collection.cover);
            const photoCount = photos.filter(
              (photo) => photo.collection === collection.id,
            ).length;

            if (!cover) return null;

            return (
              <article
                className={`gallery-collection gallery-collection-${collection.id}`}
                key={collection.id}
              >
                <button
                  type="button"
                  className="gallery-collection-cover"
                  onClick={(event) => openPhotoById(cover.id, event.currentTarget)}
                  aria-label={`View photograph: ${cover.caption}`}
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={cover.width}
                    height={cover.height}
                    sizes="(max-width: 640px) 88vw, (max-width: 960px) 44vw, 32vw"
                  />
                  <span className="gallery-collection-number">{collection.number}</span>
                </button>
                <div className="gallery-collection-copy">
                  <div className="gallery-collection-title-row">
                    <h3>{collection.title}</h3>
                    <span>{photoCount} {photoCount === 1 ? "photograph" : "photographs"}</span>
                  </div>
                  <p>{collection.description}</p>
                  <a
                    className="gallery-collection-link"
                    href="#captured-at-nyamata"
                    onClick={(event) => {
                      event.preventDefault();
                      exploreCollection(collection.id);
                    }}
                  >
                    Explore collection <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="gallery-main-section"
        id="captured-at-nyamata"
        aria-labelledby="gallery-main-title"
      >
        <div className="gallery-section-heading gallery-main-heading">
          <div>
            <p className="gallery-eyebrow"><span aria-hidden="true" />The photograph archive</p>
            <h2 id="gallery-main-title">Captured at Nyamata.</h2>
          </div>
          <p>
            A growing collection of moments from around the school. Select a
            photograph to see it up close.
          </p>
        </div>
        <nav className="gallery-filter-nav" aria-label="Filter photographs by collection">
          <button
            type="button"
            className={activeCollection === "all" ? "is-active" : ""}
            aria-pressed={activeCollection === "all"}
            onClick={() => chooseCollection("all")}
          >
            All photographs
          </button>
          {collections.map((collection) => (
            <button
              type="button"
              key={collection.id}
              className={activeCollection === collection.id ? "is-active" : ""}
              aria-pressed={activeCollection === collection.id}
              onClick={() => chooseCollection(collection.id)}
            >
              {collection.title}
            </button>
          ))}
        </nav>
        <p className="gallery-photo-count" role="status" aria-live="polite">
          {visiblePhotos.length} {visiblePhotos.length === 1 ? "photograph" : "photographs"}
          {activeCollection !== "all" &&
            ` · ${getCollection(activeCollection)?.title}`}
        </p>
        <div className="gallery-photo-columns">
          {visiblePhotos.map((photo, index) => (
            <figure className="gallery-photo" key={photo.id}>
              <button
                className="gallery-photo-button"
                type="button"
                onClick={(event) => openPhoto(index, event.currentTarget)}
                aria-label={`View photograph: ${photo.caption}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 560px) 88vw, (max-width: 900px) 42vw, 30vw"
                />
                <span className="gallery-photo-open" aria-hidden="true">View photograph ↗</span>
              </button>
              <figcaption>
                <span>{photo.caption}</span>
                <span>{getCollection(photo.collection)?.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="gallery-moments" aria-labelledby="gallery-moments-title">
        <div className="gallery-moments-intro">
          <p className="gallery-eyebrow"><span aria-hidden="true" />A closer look</p>
          <h2 id="gallery-moments-title">Moments that define us.</h2>
          <p>
            A few scenes from school life: students finding their voice,
            learning together, taking part and celebrating progress.
          </p>
        </div>
        <div className="gallery-featured-moments">
          {photos.filter((photo) => photo.featured).map((photo, index) => (
            <figure className={`gallery-moment gallery-moment-${index + 1}`} key={photo.id}>
              <button
                type="button"
                className="gallery-moment-image"
                onClick={(event) => openPhotoById(photo.id, event.currentTarget)}
                aria-label={`View photograph: ${photo.caption}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 760px) 86vw, 42vw"
                />
              </button>
              <figcaption>
                <span>0{index + 1}</span>
                {photo.featuredCaption ?? photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="gallery-closing">
        <p className="gallery-eyebrow"><span aria-hidden="true" />The Nyamata story</p>
        <h2>These are more than memories. They are part of our story.</h2>
        <p>
          Every photograph captures a piece of the Nyamata experience — the
          people, the progress and the moments that shape our community.
        </p>
      </section>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-label="Photograph viewer"
        onCancel={(event) => {
          event.preventDefault();
          setActivePhotoIndex(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActivePhotoIndex(null);
        }}
        onKeyDown={handleDialogKeyDown}
      >
        {activePhoto && (
          <div
            className="gallery-lightbox-inner"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={handleTouchEnd}
          >
            <div className="gallery-lightbox-toolbar">
              <span>
                {activePhotoIndex !== null && activePhotoIndex + 1} / {visiblePhotos.length}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="gallery-lightbox-close"
                aria-label="Close photograph viewer"
                onClick={() => setActivePhotoIndex(null)}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="gallery-lightbox-stage">
              <button
                type="button"
                className="gallery-lightbox-arrow gallery-lightbox-previous"
                aria-label="Previous photograph"
                onClick={() => movePhoto(-1)}
              >
                <span aria-hidden="true">←</span>
              </button>
              <figure className="gallery-lightbox-photo">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  sizes="(max-width: 760px) 94vw, 82vw"
                />
              </figure>
              <button
                type="button"
                className="gallery-lightbox-arrow gallery-lightbox-next"
                aria-label="Next photograph"
                onClick={() => movePhoto(1)}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="gallery-lightbox-caption">
              <div>
                <p>{getCollection(activePhoto.collection)?.title}</p>
                <h2>{activePhoto.title}</h2>
                <span>{activePhoto.caption}</span>
              </div>
              {activePhoto.capturedAt && <time dateTime={activePhoto.capturedAt}>{activePhoto.capturedAt}</time>}
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
