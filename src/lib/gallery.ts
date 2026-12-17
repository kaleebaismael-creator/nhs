export type GalleryCollectionId = string;

export type GalleryCollection = {
  id: GalleryCollectionId;
  number: string;
  title: string;
  description: string;
  cover: string;
};

export type GalleryPhoto = {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  collection: GalleryCollectionId;
  featured?: boolean;
  featuredCaption?: string;
  capturedAt?: string;
};

export const galleryCollections: GalleryCollection[] = [
  {
    id: "school-life",
    number: "01",
    title: "School Life",
    description:
      "Everyday moments, friendships, student interactions and life around campus.",
    cover: "friends-in-blue-uniforms",
  },
  {
    id: "academics",
    number: "02",
    title: "Academics & Learning",
    description:
      "Classroom experiences, practical learning and students exploring ideas together.",
    cover: "classroom-smile",
  },
  {
    id: "leadership-debate",
    number: "03",
    title: "Leadership & Debate",
    description:
      "Public speaking, thoughtful discussion and taking part in school life.",
    cover: "speech-and-debate",
  },
  {
    id: "events-celebrations",
    number: "04",
    title: "Events & Celebrations",
    description:
      "School gatherings, certificates and moments of recognition captured in the archive.",
    cover: "student-recognition",
  },
  {
    id: "sports-recreation",
    number: "05",
    title: "Sports & Recreation",
    description:
      "Teamwork, movement and shared experiences on the playing field and court.",
    cover: "sports-together",
  },
  {
    id: "innovation-creativity",
    number: "06",
    title: "Innovation & Creativity",
    description:
      "A look at practical ideas, student projects and learning through making.",
    cover: "student-irrigation-project",
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "student-community-classroom",
    src: "/nyamata-student-community.webp",
    title: "A moment in the classroom",
    caption: "A student smiling and posing inside a classroom.",
    alt: "A student smiling and posing inside a classroom.",
    width: 1152,
    height: 768,
    collection: "school-life",
  },
  {
    id: "mathematics-class",
    src: "/nyamata-mathematics-class.webp",
    title: "Mathematics at the board",
    caption: "A student works through mathematics on the chalkboard during a lesson.",
    alt: "A student works through mathematics on the chalkboard during a lesson.",
    width: 1152,
    height: 768,
    collection: "academics",
    featured: true,
    featuredCaption: "Working through a problem at the board.",
  },
  {
    id: "classroom-mathematics-lesson",
    src: "/nyamata-academic-classroom.webp",
    title: "A classroom mathematics lesson",
    caption: "A teacher writes mathematics examples on the board as students follow the lesson.",
    alt: "A teacher writes mathematics examples on the board as students follow the lesson.",
    width: 1152,
    height: 768,
    collection: "academics",
  },
  {
    id: "students-at-school-presentation",
    src: "/nyamata-academic-life.webp",
    title: "Students at a school presentation",
    caption: "Two students seated together at a table during a school presentation.",
    alt: "Two students seated together at a table during a school presentation.",
    width: 1154,
    height: 768,
    collection: "academics",
  },
  {
    id: "student-portrait-at-board",
    src: "/nyamata-student-portrait.webp",
    title: "Student portrait",
    caption: "A student standing in front of a classroom chalkboard.",
    alt: "A student standing in front of a classroom chalkboard.",
    width: 1152,
    height: 768,
    collection: "school-life",
  },
  {
    id: "basketball-game",
    src: "/nyamata-basketball-game.webp",
    title: "Basketball on the school court",
    caption: "Students play basketball on an outdoor court as classmates watch.",
    alt: "Students play basketball on an outdoor court as classmates watch.",
    width: 1152,
    height: 768,
    collection: "sports-recreation",
    featured: true,
    featuredCaption: "A game brings students together around the court.",
  },
  {
    id: "gallery-hero-friends",
    src: "/nyamata-gallery-hero.webp",
    title: "Students together at school",
    caption: "Two students standing together beside a school notice board.",
    alt: "Two students standing together beside a school notice board.",
    width: 1365,
    height: 768,
    collection: "school-life",
    featured: true,
    featuredCaption: "Two students share a moment at school.",
  },
  {
    id: "friends-outside-school",
    src: "/nyamata-friends-outdoors.webp",
    title: "Friends outside school",
    caption: "Four students smiling together outside a school building.",
    alt: "Four students smiling together outside a school building.",
    width: 1365,
    height: 768,
    collection: "school-life",
    featured: true,
    featuredCaption: "Friends share a smile outside school.",
  },
  {
    id: "friends-in-blue-uniforms",
    src: "/nyamata-friends-uniforms.webp",
    title: "School friends in blue uniforms",
    caption: "A group of students in blue uniforms standing together on the school grounds.",
    alt: "A group of students in blue uniforms standing together on the school grounds.",
    width: 1365,
    height: 768,
    collection: "school-life",
  },
  {
    id: "schoolyard-friends",
    src: "/nyamata-schoolyard-friends.webp",
    title: "Friends on the school grounds",
    caption: "Two students in school uniforms standing together outdoors.",
    alt: "Two students in school uniforms standing together outdoors.",
    width: 1154,
    height: 768,
    collection: "school-life",
  },
  {
    id: "classroom-smile",
    src: "/nyamata-classroom-smile.webp",
    title: "A joyful classroom moment",
    caption: "Students sharing a joyful moment in a classroom with blue-framed windows.",
    alt: "Students sharing a joyful moment in a classroom with blue-framed windows.",
    width: 1152,
    height: 768,
    collection: "academics",
    featured: true,
    featuredCaption: "A joyful moment beside the classroom windows.",
  },
  {
    id: "classroom-friends-blue-windows",
    src: "/nyamata-classroom-friends.webp",
    title: "Smiling students by blue windows",
    caption: "Students smiling together beside blue-framed classroom windows.",
    alt: "Students smiling together beside blue-framed classroom windows.",
    width: 1152,
    height: 768,
    collection: "academics",
  },
  {
    id: "student-community",
    src: "/nyamata-students.webp",
    title: "Students together",
    caption: "Nyamata High School students standing together outdoors.",
    alt: "Nyamata High School students standing together outdoors.",
    width: 1365,
    height: 768,
    collection: "school-life",
  },
  {
    id: "students-in-class",
    src: "/nyamata-community.webp",
    title: "Learning in community",
    caption: "Students spending time together in a classroom.",
    alt: "Students spending time together in a classroom.",
    width: 1365,
    height: 768,
    collection: "school-life",
  },
  {
    id: "friends-outdoors",
    src: "/nyamata-students-bench.webp",
    title: "A moment together",
    caption: "Two students sitting together on a bench outdoors.",
    alt: "Two students sitting together on a bench outdoors.",
    width: 1365,
    height: 768,
    collection: "school-life",
    featured: true,
    featuredCaption: "Two students share a moment outdoors.",
  },
  {
    id: "day-school-community",
    src: "/student-life-day-community.webp",
    title: "Classroom community",
    caption: "Nyamata High School students sitting together in their classroom.",
    alt: "Nyamata High School students sitting together in their classroom.",
    width: 1154,
    height: 768,
    collection: "school-life",
  },
  {
    id: "learning-together",
    src: "/nyamata-pathways-students.webp",
    title: "Learning together",
    caption: "Three students studying together at a table.",
    alt: "Three students studying together at a table.",
    width: 1154,
    height: 768,
    collection: "academics",
  },
  {
    id: "classroom-learning",
    src: "/nyamata-admissions.webp",
    title: "Classroom learning",
    caption: "Students participating during a classroom lesson.",
    alt: "Students participating during a classroom lesson.",
    width: 1152,
    height: 768,
    collection: "academics",
  },
  {
    id: "school-learning",
    src: "/nyamata-learning.webp",
    title: "A school gathering",
    caption: "A speaker addressing students at a school gathering.",
    alt: "A speaker addressing students at a school gathering.",
    width: 1152,
    height: 768,
    collection: "academics",
  },
  {
    id: "speech-and-debate",
    src: "/student-life-speech.webp",
    title: "Finding a voice",
    caption: "A student speaker holding a microphone at a podium.",
    alt: "A student speaker holding a microphone at a podium.",
    width: 1365,
    height: 768,
    collection: "leadership-debate",
    featured: true,
    featuredCaption: "A student speaker takes the floor.",
  },
  {
    id: "school-gathering",
    src: "/nyamata-about.webp",
    title: "A speaker addresses students",
    caption: "An adult speaker addressing students from a podium.",
    alt: "An adult speaker addressing students from a podium.",
    width: 1152,
    height: 768,
    collection: "leadership-debate",
  },
  {
    id: "student-recognition",
    src: "/academics-students-certificates.png",
    title: "Students with certificates",
    caption: "Two students holding certificates at school.",
    alt: "Two students holding certificates at school.",
    width: 1365,
    height: 768,
    collection: "events-celebrations",
    featured: true,
    featuredCaption: "Students hold certificates at school.",
  },
  {
    id: "school-field-gathering",
    src: "/nyamata-growth.webp",
    title: "Together outdoors",
    caption: "Students and an educator gathered on a school field for a group activity.",
    alt: "Students and an educator gathered on a school field for a group activity.",
    width: 1365,
    height: 768,
    collection: "events-celebrations",
  },
  {
    id: "sports-together",
    src: "/student-life-sports-activity.webp",
    title: "Playing together",
    caption: "Students taking part in a sports activity on a school field.",
    alt: "Students taking part in a sports activity on a school field.",
    width: 1365,
    height: 768,
    collection: "sports-recreation",
    featured: true,
    featuredCaption: "Students take part in a sports activity.",
  },
  {
    id: "basketball",
    src: "/student-life-hero-basketball.webp",
    title: "Basketball",
    caption: "Students playing basketball on an outdoor court.",
    alt: "Students playing basketball on an outdoor court.",
    width: 1152,
    height: 768,
    collection: "sports-recreation",
  },
  {
    id: "student-irrigation-project",
    src: "/nyamata-irrigation-project.webp",
    title: "A practical project",
    caption: "A small irrigation prototype with electronic components, tubing and potted plants.",
    alt: "A small irrigation prototype with electronic components, tubing and potted plants.",
    width: 1066,
    height: 800,
    collection: "innovation-creativity",
  },
];

export function getGalleryPhoto(id: string) {
  return galleryPhotos.find((photo) => photo.id === id);
}

export function getGalleryCollection(id: GalleryCollectionId) {
  return galleryCollections.find((collection) => collection.id === id);
}
