import { fetchSanity } from '@/lib/sanity'
import { sanityImageUrl } from '@/lib/sanity'
import type { PortableTextProps } from '@portabletext/react'
import type { ContactPageContent } from '@/lib/contact'
import type { GalleryCollection, GalleryPhoto } from '@/lib/gallery'
import type { NewsStory } from '@/lib/news'
import type { TeamDirectory, TeamGroupPhoto } from '@/lib/team'
import type { SanityImageObject } from '@sanity/image-url'

export type SanityPage = {
  title: string
  slug: string
  eyebrow?: string
  intro?: string
  notice?: string
  heroImage?: { src: string; alt: string; width: number; height: number }
  sections?: { title: string; body?: string; items?: string[] }[]
  seo?: { title?: string; description?: string }
}

export type SanityAcademicProgram = {
  number: string
  focus: string
  title: string
  subjects: string[]
  description: string
  image?: { src: string; alt: string; width: number; height: number }
  variant: string
}

export type SanityAdmissionsGuide = {
  heroTitle?: string
  heroDescription?: string
  heroImage?: { src: string; alt: string; width: number; height: number }
  applicationNote?: string
  pathways?: { number: string; title: string; description: string; documents: string[] }[]
  applicationSteps?: { number: string; title: string; description: string }[]
  dayAndBoardingDescription?: string
  additionalDocumentsNote?: string
  faqs?: { question: string; answer: string; contactLink?: boolean }[]
}

export type SanityRichText = PortableTextProps['value']

export type SanityAnnouncement = {
  title: string
  summary: string
  publishedAt?: string
  body?: SanityRichText
}

export type SanityEvent = {
  title: string
  description?: string
  startsAt: string
  endsAt?: string
  location?: string
  image?: { src: string; alt: string; width: number; height: number }
}

export type SanityResource = {
  title: string
  description?: string
  url: string
}

export type SanityFaq = {
  question: string
  answer: SanityRichText
  category?: string
}

export type SanityPublicListing =
  | { kind: 'announcements'; items: SanityAnnouncement[] }
  | { kind: 'events'; items: SanityEvent[] }
  | { kind: 'resources'; items: SanityResource[] }
  | { kind: 'faq'; items: SanityFaq[] }

type SanityImage = SanityImageObject & {
  alt?: string
  dimensions?: { width: number; height: number }
}

export type SanitySiteSettings = {
  schoolName?: string
  motto?: string
  crestUrl?: string
  contact?: {
    phoneNumber?: string
    emailAddress?: string
    physicalAddress?: string
    mapDirectionsUrl?: string
    mapEmbedUrl?: string
    officeHours?: string
  }
  offices?: ContactPageContent['offices']
  socialLinks?: ContactPageContent['socialLinks']
  navigationLinks?: { label: string; href: string; displayOrder?: number }[]
}

type RawSiteSettings = Omit<SanitySiteSettings, 'crestUrl'> & {
  crest?: SanityImage
}

const imageProjection = `{
  ...,
  "dimensions": asset->metadata.dimensions
}`

function mapImage(image?: SanityImage | null) {
  if (!image?.asset || !image.dimensions) return null

  return {
    src: sanityImageUrl(image, Math.min(image.dimensions.width, 2000)),
    alt: image.alt ?? '',
    width: image.dimensions.width,
    height: image.dimensions.height,
  }
}

export async function getSanityPage(slug: string): Promise<SanityPage | null> {
  const page = await fetchSanity<(Omit<SanityPage, 'heroImage'> & { heroImage?: SanityImage }) | null>(
    `*[_type == "schoolPage" && slug.current == $slug][0]{
      title,
      "slug": slug.current,
      eyebrow,
      intro,
      notice,
      "heroImage": heroImage${imageProjection},
      sections[]{title, body, items},
      seo
    }`,
    { slug },
  )

  if (!page) return null
  const { heroImage, ...pageData } = page
  return { ...pageData, heroImage: mapImage(heroImage) ?? undefined }
}

export async function getSanitySiteSettings(): Promise<SanitySiteSettings | null> {
  const settings = await fetchSanity<RawSiteSettings | null>(
    `*[_type == "siteSettings" && _id == "siteSettings"][0]{
      schoolName,
      motto,
      "crest": crest${imageProjection},
      contact{
        phoneNumber,
        emailAddress,
        physicalAddress,
        mapDirectionsUrl,
        mapEmbedUrl,
        officeHours
      },
      offices[]{name, description, phoneNumber, emailAddress},
      socialLinks[]{name, url, icon},
      navigationLinks[]{label, href, displayOrder}
    }`,
  )

  if (!settings) return null

  const { crest, ...settingsData } = settings
  const crestImage = mapImage(crest)
  return {
    ...settingsData,
    crestUrl: crestImage?.src,
  }
}

export async function getSanityContactContent() {
  const settings = await getSanitySiteSettings()
  return settings
    ? {
        contact: settings.contact,
        offices: settings.offices,
        socialLinks: settings.socialLinks,
      }
    : null
}

type RawNewsStory = Omit<NewsStory, 'image' | 'readingTimeMinutes'> & {
  image?: SanityImage
}

function mapNewsStory(story: RawNewsStory): NewsStory | null {
  const image = mapImage(story.image)
  if (!image) return null

  const wordCount = story.paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length
  return {
    ...story,
    image,
    readingTimeMinutes: Math.max(1, Math.ceil(wordCount / 200)),
  }
}

const newsStoryProjection = `{
  "slug": slug.current,
  title,
  category,
  excerpt,
  "image": coverImage${imageProjection},
  paragraphs,
  publishedAt
}`

export async function getSanityNewsStories(): Promise<NewsStory[] | null> {
  const stories = await fetchSanity<RawNewsStory[]>(
    `*[_type == "newsArticle" && defined(slug.current) && defined(coverImage.asset)]
      | order(displayOrder asc, _createdAt desc)${newsStoryProjection}`,
  )

  if (!stories) return null
  return stories.map(mapNewsStory).filter((story): story is NewsStory => story !== null)
}

export async function getSanityNewsStory(slug: string): Promise<NewsStory | null> {
  const story = await fetchSanity<RawNewsStory | null>(
    `*[_type == "newsArticle" && slug.current == $slug][0]${newsStoryProjection}`,
    { slug },
  )
  return story ? mapNewsStory(story) : null
}

export async function getSanityAcademicPrograms(): Promise<SanityAcademicProgram[] | null> {
  const programs = await fetchSanity<
    {
      level: string
      title: string
      description?: string
      subjects?: string[]
      image?: SanityImage
    }[]
  >(
    `*[_type == "academicProgram" && level == "Advanced Level"]
      | order(displayOrder asc, title asc){
        level,
        title,
        description,
        subjects,
        "image": image${imageProjection}
      }`,
  )

  if (!programs) return null

  return programs.map((program, index) => {
    const image = mapImage(program.image)
    return {
      number: String(index + 1).padStart(2, '0'),
      focus: program.level,
      title: program.title,
      subjects: program.subjects ?? [],
      description: program.description ?? '',
      image: image ?? undefined,
      variant: 'cms',
    }
  })
}

export async function getSanityAdmissionsGuide(): Promise<SanityAdmissionsGuide | null> {
  const guide = await fetchSanity<{
    heroTitle?: string
    heroDescription?: string
    heroImage?: SanityImage
    applicationNote?: string
    pathways?: { title: string; description?: string; requestedRecords?: string[] }[]
    applicationSteps?: { title: string; description?: string }[]
    dayAndBoardingDescription?: string
    additionalDocumentsNote?: string
    faqs?: { question: string; answer?: string; contactLink?: boolean }[]
  } | null>(
    `*[_type == "admissionsGuide" && _id == "admissionsGuide"][0]{
      heroTitle,
      heroDescription,
      "heroImage": heroImage${imageProjection},
      applicationNote,
      pathways[]{title, description, requestedRecords},
      applicationSteps[]{title, description},
      dayAndBoardingDescription,
      additionalDocumentsNote,
      faqs[]{question, answer, contactLink}
    }`,
  )

  if (!guide) return null

  const heroImage = mapImage(guide.heroImage)
  return {
    ...guide,
    heroImage: heroImage ?? undefined,
    pathways: guide.pathways?.map((pathway, index) => ({
      number: String(index + 1).padStart(2, '0'),
      title: pathway.title,
      description: pathway.description ?? '',
      documents: pathway.requestedRecords ?? [],
    })),
    applicationSteps: guide.applicationSteps?.map((step, index) => ({
      number: String(index + 1).padStart(2, '0'),
      title: step.title,
      description: step.description ?? '',
    })),
    faqs: guide.faqs?.map((faq) => ({
      question: faq.question,
      answer: faq.answer ?? '',
      contactLink: faq.contactLink,
    })),
  }
}

async function getSanityAnnouncements(): Promise<SanityAnnouncement[] | null> {
  return fetchSanity<SanityAnnouncement[]>(
    `*[
      _type == "announcement" &&
      defined(slug.current) &&
      (!defined(publishedAt) || publishedAt <= now()) &&
      (!defined(expiresAt) || expiresAt > now())
    ] | order(displayOrder asc, publishedAt desc){
      title,
      summary,
      publishedAt,
      body
    }`,
  )
}

async function getSanityEvents(): Promise<SanityEvent[] | null> {
  const events = await fetchSanity<
    (Omit<SanityEvent, 'image'> & { image?: SanityImage })[]
  >(
    `*[
      _type == "schoolEvent" &&
      defined(slug.current) &&
      defined(startsAt) &&
      startsAt >= now()
    ] | order(startsAt asc){
      title,
      description,
      startsAt,
      endsAt,
      location,
      "image": image${imageProjection}
    }`,
  )

  if (!events) return null

  return events.map(({ image, ...event }) => ({
    ...event,
    image: mapImage(image) ?? undefined,
  }))
}

async function getSanityResources(): Promise<SanityResource[] | null> {
  const resources = await fetchSanity<
    (Omit<SanityResource, 'url'> & { url?: string })[]
  >(
    `*[
      _type == "resource" &&
      defined(slug.current) &&
      (defined(externalUrl) || defined(file.asset))
    ] | order(displayOrder asc, title asc){
      title,
      description,
      "url": coalesce(externalUrl, file.asset->url)
    }`,
  )

  if (!resources) return null
  return resources.filter(
    (resource): resource is SanityResource => Boolean(resource.url),
  )
}

async function getSanityFaqs(): Promise<SanityFaq[] | null> {
  return fetchSanity<SanityFaq[]>(
    `*[_type == "faq" && defined(question) && defined(answer)]
      | order(displayOrder asc, question asc){
        question,
        answer,
        category
      }`,
  )
}

export async function getSanityPublicListing(
  kind: SanityPublicListing['kind'],
): Promise<SanityPublicListing> {
  switch (kind) {
    case 'announcements':
      return { kind, items: (await getSanityAnnouncements()) ?? [] }
    case 'events':
      return { kind, items: (await getSanityEvents()) ?? [] }
    case 'resources':
      return { kind, items: (await getSanityResources()) ?? [] }
    case 'faq':
      return { kind, items: (await getSanityFaqs()) ?? [] }
  }
}

type RawGalleryPhoto = {
  _id: string
  title: string
  caption?: string
  image?: SanityImage
  collection?: { id: string; title: string }
  capturedAt?: string
  featured?: boolean
  featuredCaption?: string
}

type RawGalleryCollection = {
  title: string
  id: string
  description?: string
  coverPhoto?: { _id: string }
}

export async function getSanityGalleryContent(): Promise<{
  collections: GalleryCollection[]
  photos: GalleryPhoto[]
} | null> {
  const data = await fetchSanity<{
    collections: RawGalleryCollection[]
    photos: RawGalleryPhoto[]
  }>(
    `{
      "collections": *[_type == "galleryCollection" && defined(slug.current)]
        | order(displayOrder asc, title asc){
          title,
          "id": slug.current,
          description,
          "coverPhoto": coverPhoto->{_id}
        },
      "photos": *[_type == "galleryPhoto" && defined(collection) && defined(image.asset)]
        | order(displayOrder asc, _createdAt desc){
          _id,
          title,
          caption,
          "image": image${imageProjection},
          "collection": collection->{ "id": slug.current, title },
          capturedAt,
          featured,
          featuredCaption
        }
    }`,
  )

  if (!data) return null

  const photos = data.photos
    .map((photo): GalleryPhoto | null => {
      const image = mapImage(photo.image)
      if (!image || !photo.collection) return null
      return {
        id: photo._id,
        src: image.src,
        title: photo.title,
        caption: photo.caption ?? photo.title,
        alt: image.alt,
        width: image.width,
        height: image.height,
        collection: photo.collection.id,
        featured: photo.featured,
        featuredCaption: photo.featuredCaption,
        capturedAt: photo.capturedAt,
      }
    })
    .filter((photo): photo is GalleryPhoto => photo !== null)

  if (photos.length === 0) return null

  const collections = data.collections.map((collection, index) => ({
    id: collection.id,
    number: String(index + 1).padStart(2, '0'),
    title: collection.title,
    description: collection.description ?? '',
    cover:
      collection.coverPhoto?._id ??
      photos.find((photo) => photo.collection === collection.id)?.id ??
      '',
  }))

  return { collections, photos }
}

type RawTeamProfile = {
  _id: string
  group: string
  fullName: string
  position: string
  portrait?: SanityImage
  biography?: string
  department?: string
  qualifications?: string[]
  professionalInterests?: string[]
  responsibilities?: string[]
  leadershipPriorities?: string[]
  displayOrder?: number
  featured?: boolean
}

type RawTeamGroupPhoto = {
  group: string
  photo?: SanityImage
  caption?: string
}

function mapTeamGroupPhoto(photo?: RawTeamGroupPhoto): TeamGroupPhoto | null {
  if (!photo?.photo) return null
  const image = mapImage(photo.photo)
  if (!image) return null

  return { src: image.src, alt: image.alt, caption: photo.caption ?? '', published: true }
}

export async function getSanityTeamDirectory(): Promise<TeamDirectory | null> {
  const data = await fetchSanity<{
    profiles: RawTeamProfile[]
    groupPhotos: RawTeamGroupPhoto[]
  }>(
    `{
      "profiles": *[_type == "teamProfile"]
        | order(displayOrder asc, fullName asc){
          _id,
          group,
          fullName,
          position,
          "portrait": portrait${imageProjection},
          biography,
          department,
          qualifications,
          professionalInterests,
          responsibilities,
          leadershipPriorities,
          displayOrder,
          featured
        },
      "groupPhotos": *[_type == "teamGroupPhoto"]
        | order(displayOrder asc){
          group,
          "photo": photo${imageProjection},
          caption
        }
    }`,
  )

  if (!data || (!data.profiles.length && !data.groupPhotos.length)) return null

  const mapProfile = (profile: RawTeamProfile) => ({
    id: profile._id,
    fullName: profile.fullName,
    position: profile.position,
    portrait: mapImage(profile.portrait),
    biography: profile.biography ?? '',
    displayOrder: profile.displayOrder ?? 0,
    published: true,
    featured: profile.featured,
    qualifications: profile.qualifications,
    department: profile.department,
    professionalInterests: profile.professionalInterests,
    responsibilities: profile.responsibilities ?? [],
    leadershipPriorities: profile.leadershipPriorities,
  })

  const staffPhoto = mapTeamGroupPhoto(
    data.groupPhotos.find((photo) => photo.group === 'teachingStaff'),
  )
  const guildPhoto = mapTeamGroupPhoto(
    data.groupPhotos.find((photo) => photo.group === 'studentGuild'),
  )

  return {
    administratorProfiles: data.profiles
      .filter((profile) => profile.group === 'administrator')
      .map(mapProfile),
    teacherProfiles: data.profiles
      .filter((profile) => profile.group === 'teacher')
      .map((profile) => ({ ...mapProfile(profile), department: profile.department ?? '' })),
    studentLeaderProfiles: data.profiles
      .filter((profile) => profile.group === 'studentLeader')
      .map(mapProfile),
    staffGroupPhoto: staffPhoto,
    guildGroupPhoto: guildPhoto,
  }
}
