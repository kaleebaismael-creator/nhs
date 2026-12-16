export const newsCategories = [
  "All Stories",
  "School News",
  "Student Life",
  "Academics",
  "Competitions",
  "Innovation & Technology",
  "Sports & Culture",
  "Announcements",
] as const;

export type NewsCategory = (typeof newsCategories)[number];
export type StoryCategory = Exclude<NewsCategory, "All Stories">;

export type NewsStory = {
  slug: string;
  category: StoryCategory;
  title: string;
  excerpt: string;
  publishedAt?: string;
  featured?: boolean;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  readingTimeMinutes: number;
  paragraphs: string[];
};

export const newsStories: NewsStory[] = [
  {
    slug: "student-irrigation-project",
    category: "Innovation & Technology",
    title: "A practical idea takes shape in a student irrigation project",
    excerpt:
      "A school project offers a starting point for connecting classroom ideas with practical thinking and making.",
    image: {
      src: "/nyamata-irrigation-project.webp",
      alt: "A student irrigation prototype with electronic components, tubing and potted plants.",
      width: 1066,
      height: 800,
    },
    readingTimeMinutes: 2,
    paragraphs: [
      "At Nyamata High School, learning can move beyond the page. A student irrigation project brings a practical idea into view and gives learners a way to explore how knowledge and creativity can work together.",
      "Projects like this invite students to look closely at a need, consider possible approaches and learn through making. The value is not only in the finished prototype, but also in the questions, decisions and problem-solving that happen along the way.",
      "That spirit of curiosity is part of a wider school experience built around knowledge, participation and preparing young people for the possibilities ahead.",
    ],
  },
  {
    slug: "speech-and-debate",
    category: "Student Life",
    title: "Finding confidence through speech and debate",
    excerpt:
      "Speaking, listening and engaging with different ideas can help students find their voice and express it with care.",
    image: {
      src: "/student-life-speech.webp",
      alt: "A student speaker holding a microphone at a podium.",
      width: 1365,
      height: 768,
    },
    readingTimeMinutes: 2,
    paragraphs: [
      "A clear argument begins with more than speaking. It asks a student to listen, think critically and choose words that help others understand an idea.",
      "Through speech and debate, students have opportunities to develop confidence, public speaking, critical thinking and leadership. Constructive dialogue also makes room for different perspectives and respectful disagreement.",
      "Finding a voice is a process. Each opportunity to prepare, speak and reflect can help students take part more confidently in their school community and beyond.",
    ],
  },
  {
    slug: "teamwork-on-the-field",
    category: "Sports & Culture",
    title: "Teamwork, discipline and the joy of playing together",
    excerpt:
      "Football, basketball and volleyball bring movement, cooperation and healthy competition into student life.",
    image: {
      src: "/student-life-sports-activity.webp",
      alt: "Students taking part in a sports activity on a school field.",
      width: 1365,
      height: 768,
    },
    readingTimeMinutes: 2,
    paragraphs: [
      "Sport gives students a shared space to move, practise and work toward a common goal. At Nyamata High School, football, basketball and volleyball are part of the wider student experience.",
      "Playing together can reinforce teamwork, discipline, physical fitness and sportsmanship. Healthy competition gives students a chance to challenge themselves while showing respect for teammates and opponents.",
      "The result is about more than the score. Taking part, learning with others and growing through practice all contribute to a balanced school life.",
    ],
  },
  {
    slug: "learning-together",
    category: "Academics",
    title: "Learning grows through curiosity and collaboration",
    excerpt:
      "Shared study creates room for students to exchange ideas, ask questions and build understanding together.",
    image: {
      src: "/nyamata-pathways-students.webp",
      alt: "Three students studying together at a table.",
      width: 1154,
      height: 768,
    },
    readingTimeMinutes: 2,
    paragraphs: [
      "Learning is an active process: asking questions, making connections and working through new ideas. When students learn alongside one another, they can explain their thinking, listen to another perspective and keep building understanding.",
      "Nyamata High School follows the Rwanda National Curriculum across Ordinary Level and Advanced Level. Across these stages, knowledge and essential competencies help prepare learners for what comes next.",
      "A thoughtful learning community makes space for focus, curiosity and the steady work of developing new skills.",
    ],
  },
  {
    slug: "celebrating-learning",
    category: "School News",
    title: "Recognising learning and the effort behind it",
    excerpt:
      "A photograph of students with certificates offers a moment to reflect on progress, encouragement and continued learning.",
    image: {
      src: "/academics-students-certificates.png",
      alt: "Two students holding certificates at school.",
      width: 1365,
      height: 768,
    },
    readingTimeMinutes: 2,
    paragraphs: [
      "Recognition can mark a meaningful moment in a student's learning journey. In this school photograph, students hold certificates—an image that invites reflection on effort, encouragement and the steps that lead to growth.",
      "Every learner's path is different. Celebrating progress can help students look back on what they have learned and forward to the challenges and possibilities still ahead.",
      "Nyamata High School values character and knowledge as foundations for a life of purpose and possibility.",
    ],
  },
  {
    slug: "everyday-school-community",
    category: "Student Life",
    title: "The everyday moments that make a school community",
    excerpt:
      "Friendship, participation and shared experiences help shape what it feels like to belong at school.",
    image: {
      src: "/nyamata-students-bench.webp",
      alt: "Two students sitting together on a bench outdoors.",
      width: 1365,
      height: 768,
    },
    readingTimeMinutes: 2,
    paragraphs: [
      "Some of the most important parts of school life happen between lessons: a conversation with a friend, a shared idea or the feeling of being part of a community.",
      "At Nyamata High School, student life is shaped by learning, friendship, creativity, participation and personal growth. These everyday experiences sit alongside academic work as students find their place and learn with one another.",
      "A welcoming school community grows through mutual respect and the contributions of the people who make it their own.",
    ],
  },
  {
    slug: "day-and-boarding",
    category: "Student Life",
    title: "Different ways to experience life at Nyamata",
    excerpt:
      "Day-school and boarding-school options give students different ways to be part of the Nyamata community.",
    image: {
      src: "/student-life-day-community.webp",
      alt: "Nyamata High School students sitting together in their classroom.",
      width: 1154,
      height: 768,
    },
    readingTimeMinutes: 2,
    paragraphs: [
      "Students can experience school life in different ways. Nyamata High School offers both day-school and boarding-school options, providing families and learners with different ways to take part in the school community.",
      "Whichever option a student follows, learning, friendship, participation and personal growth remain part of the wider experience.",
      "Families seeking current admissions information should consult the school's admissions page and confirm details directly with an authorized school representative.",
    ],
  },
  {
    slug: "learning-for-the-next-step",
    category: "Academics",
    title: "A curriculum that supports the next stage of learning",
    excerpt:
      "The Rwanda National Curriculum provides the academic foundation for learners at Ordinary and Advanced Level.",
    image: {
      src: "/nyamata-admissions.webp",
      alt: "Students participating during a classroom lesson.",
      width: 1152,
      height: 768,
    },
    readingTimeMinutes: 2,
    paragraphs: [
      "Nyamata High School follows the Rwanda National Curriculum across Ordinary Level and Advanced Level. Ordinary Level develops broad knowledge and essential competencies while preparing learners for Advanced Level.",
      "At Advanced Level, students pursue subject combinations that connect areas of knowledge and support further learning. Clear, verified academic information helps learners and families understand the pathways available.",
      "Education at Nyamata is grounded in the belief that character and knowledge belong together—and that learning prepares students for what comes next.",
    ],
  },
];

export function getNewsStory(slug: string) {
  return newsStories.find((story) => story.slug === slug);
}
