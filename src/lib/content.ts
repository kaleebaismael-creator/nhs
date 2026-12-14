export type SchoolPage = {
  title: string;
  eyebrow: string;
  intro: string;
  sections: { title: string; body: string; items?: string[] }[];
  notice?: string;
};

export const academicsContent = {
  curriculum: "Rwanda National Curriculum",
  curriculumStatement:
    "Nyamata High School follows the Rwanda National Curriculum across Ordinary Level and Advanced Level.",
  ordinaryLevelDescription:
    "Ordinary Level is the foundational stage of secondary education. It develops broad knowledge and essential competencies while preparing learners for Advanced Level.",
  combinations: [
    {
      number: "01",
      focus: "Science pathway",
      title: "Mathematics, Physics, Chemistry and Biology",
      subjects: ["Mathematics", "Physics", "Chemistry", "Biology"],
      description:
        "A science-focused pathway that develops scientific inquiry, analytical reasoning and problem-solving.",
      image: {
        src: "/academics-science.png",
        alt: "Mathematical equations displayed on a dark background.",
        width: 638,
        height: 480,
      },
      variant: "science",
    },
    {
      number: "02",
      focus: "Interdisciplinary pathway",
      title: "Mathematics, Physics, Economics and Geography",
      subjects: ["Mathematics", "Physics", "Economics", "Geography"],
      description:
        "An interdisciplinary pathway connecting mathematical and scientific reasoning with economic understanding and geographical perspectives.",
      image: {
        src: "/academics-interdisciplinary.png",
        alt: "Illustration connecting physics, space, light, sound and the Earth.",
        width: 738,
        height: 411,
      },
      variant: "interdisciplinary",
    },
    {
      number: "03",
      focus: "Arts and humanities",
      title: "Arts and Humanities",
      subjects: ["Literature in English", "Psychology", "Geography", "History"],
      description:
        "A pathway exploring human behaviour, literature, societies, historical developments and the world around us.",
      image: {
        src: "/academics-humanities.png",
        alt: "An open book with round glasses resting across its pages.",
        width: 1365,
        height: 768,
      },
      variant: "humanities",
    },
  ],
  international: {
    headline: "A School Without Borders.",
    description:
      "Nyamata High School welcomes students from throughout Rwanda and internationally. All learners follow the Rwanda National Curriculum.",
  },
} as const;

export const ourSchoolContent = {
  heroImage: {
    src: "/nyamata-students.webp",
    alt: "Nyamata High School students standing together outdoors.",
    width: 1365,
    height: 768,
  },
  introduction: {
    title: "More than a school. A community with purpose.",
    body:
      "Nyamata High School is a learning community in Nyamata, Bugesera District, Rwanda, committed to academic development, personal growth, discipline and preparing students for the future. Education grows through the shared work of learning, reflecting, contributing and preparing for what comes next.",
    image: {
      src: "/nyamata-community.webp",
      alt: "Students spending time together in a classroom.",
      width: 1365,
      height: 768,
    },
  },
  story: {
    title: "Rooted in Nyamata. Looking ahead.",
    body:
      "The school's story is shaped by the learners and educators who make up its community today. Verified founding details and milestones will be added when confirmed for publication.",
  },
  identity: [
    {
      label: "Our vision",
      title: "Knowledgeable. Responsible. Ready to contribute.",
      body:
        "We aspire to develop knowledgeable, responsible and capable individuals prepared to contribute meaningfully to society.",
      variant: "vision",
    },
    {
      label: "Our mission",
      title: "Quality education with purpose.",
      body:
        "We are committed to quality education, character development and meaningful learning that supports each student's growth.",
      variant: "mission",
    },
    {
      label: "Our motto",
      title: "Character & Knowledge",
      body:
        "Two foundations for a life of purpose and possibility.",
      variant: "motto",
    },
  ],
  philosophy: {
    title: "Education should shape more than examination results.",
    body:
      "Learning matters beyond what can be measured in an examination. We value academic learning alongside discipline, creativity, practical thinking, responsibility and personal development.",
    image: {
      src: "/nyamata-growth.webp",
      alt: "Students and an educator gathered on a school field for a group activity.",
      width: 1365,
      height: 768,
    },
  },
  leadership: {
    title: "Leadership begins with example.",
    body:
      "Guidance, listening and taking responsibility all help a school community grow. We will share details about Nyamata High School's leaders and governance when verified information is available.",
    image: {
      src: "/nyamata-about.webp",
      alt: "An adult speaker addressing students from a podium.",
      width: 1152,
      height: 768,
    },
  },
  experiences: [
    {
      number: "01",
      title: "Academic life",
      description:
        "A foundation of learning, curiosity and knowledge for what comes next.",
      image: {
        src: "/nyamata-pathways-students.webp",
        alt: "Three students studying together at a table.",
        width: 1154,
        height: 768,
      },
      href: "/academics",
      linkText: "Explore academics",
      variant: "academic",
    },
    {
      number: "02",
      title: "Sports & physical education",
      description:
        "Movement, teamwork and healthy competition are part of the wider student experience.",
      image: {
        src: "/student-life-sports-activity.webp",
        alt: "Students taking part in a sports activity on a school field.",
        width: 1365,
        height: 768,
      },
      href: "/student-life",
      linkText: "Explore student life",
      variant: "sports",
    },
    {
      number: "03",
      title: "Speech & debate",
      description:
        "Find confidence, express ideas and take part in constructive dialogue.",
      image: {
        src: "/student-life-speech.webp",
        alt: "A student speaker holding a microphone at a podium.",
        width: 1365,
        height: 768,
      },
      href: "/student-life",
      linkText: "Explore student life",
      variant: "speech",
    },
    {
      number: "04",
      title: "Student leadership",
      description:
        "Practice responsibility, thoughtful participation and leading by example.",
      image: {
        src: "/academics-students-certificates.png",
        alt: "Two students holding certificates at school.",
        width: 1365,
        height: 768,
      },
      href: "/student-life",
      linkText: "Explore student life",
      variant: "leadership",
    },
    {
      number: "05",
      title: "Creativity & innovation",
      description:
        "Explore practical ideas through a student irrigation project.",
      image: {
        src: "/nyamata-irrigation-project.webp",
        alt: "A small irrigation prototype with electronic components, tubing and potted plants.",
        width: 1066,
        height: 800,
      },
      href: "/student-life",
      linkText: "Explore student life",
      variant: "innovation",
    },
    {
      number: "06",
      title: "Community engagement",
      description:
        "Learning is connected to participation and life in the wider community.",
      image: {
        src: "/nyamata-students.webp",
        alt: "Nyamata High School students standing together outdoors.",
        width: 1365,
        height: 768,
      },
      href: "/student-life",
      linkText: "Explore student life",
      variant: "community",
    },
  ],
  values: [
    "Character",
    "Knowledge",
    "Discipline",
    "Responsibility",
    "Excellence",
    "Community",
  ],
  future: {
    title: "Preparing today's learners for tomorrow's possibilities.",
    body:
      "The future asks us to keep learning. We want students to leave school with knowledge, practical skills and confidence to make thoughtful choices and contribute meaningfully to society.",
    image: {
      src: "/nyamata-admissions.webp",
      alt: "Students participating in a classroom lesson.",
      width: 1152,
      height: 768,
    },
  },
  closing: {
    title: "Character builds the person. Knowledge opens the possibilities.",
    links: [
      { href: "/student-life", label: "Explore Student Life" },
      { href: "/contact", label: "Contact the School" },
    ],
  },
} as const;

export const studentLifeContent = {
  heroImage: {
    src: "/student-life-hero-basketball.webp",
    alt: "Students playing basketball on an outdoor court.",
    width: 1152,
    height: 768,
  },
  dayBoarding: {
    title: "Find Your Place at Nyamata.",
    description:
      "Nyamata High School offers both day-school and boarding-school options, providing students with different ways to experience school life.",
    image: {
      src: "/student-life-day-community.webp",
      alt: "Nyamata High School students sitting together in their classroom.",
      width: 1154,
      height: 768,
    },
  },
  sports: {
    title: "Play. Compete. Grow Together.",
    introduction:
      "Football, basketball and volleyball bring teamwork, discipline, physical fitness, sportsmanship and healthy competition into student life.",
    values: [
      "Teamwork",
      "Discipline",
      "Physical fitness",
      "Sportsmanship",
      "Healthy competition",
    ],
    image: {
      src: "/student-life-sports-activity.webp",
      alt: "Students taking part in a sports activity on a school field.",
      width: 1365,
      height: 768,
    },
    activities: ["Football", "Basketball", "Volleyball"],
  },
  innovation: {
    title: "From Ideas to Possibilities.",
    description:
      "Student life at Nyamata extends beyond traditional classroom learning. Through startup-building activities and makerspace experiences, students have opportunities to explore ideas, experiment, create and develop solutions.",
    highlights: [
      "Startup building",
      "Makerspace activities",
      "Creativity and innovation",
    ],
    images: [
      {
        src: "/nyamata-community.webp",
        alt: "Students seated together in a classroom.",
        width: 1365,
        height: 768,
      },
      {
        src: "/nyamata-admissions.webp",
        alt: "Students participating during a classroom lesson.",
        width: 1152,
        height: 768,
      },
    ],
  },
  speech: {
    title: "Find Your Voice. Shape Ideas.",
    description:
      "Through speech and debate, students develop confidence, public speaking, critical thinking, leadership and the ability to engage in constructive dialogue.",
    image: {
      src: "/student-life-speech.webp",
      alt: "A speaker holding a microphone at a podium.",
      width: 1365,
      height: 768,
    },
  },
  community: {
    title: "Connected to Our Community.",
    feature: "Bimonthly Car-Free Day in Nyamata Town.",
    description:
      "Our students participate in the bimonthly Car-Free Day in Nyamata town, connecting school life with community engagement, active living and public participation.",
  },
  belonging: {
    title: "Every Faith. Every Student. Equal Respect.",
    description:
      "At Nyamata High School, we respect freedom of religion and recognize the right of every student to practise their faith and pray. We embrace students of different religious backgrounds and believe that mutual respect, understanding and coexistence are essential to a welcoming school community.",
  },
  closing: {
    title: "Make Your School Experience Count.",
    description:
      "Discover a community where you can learn, participate, create, compete and grow.",
    href: "/admissions",
  },
} as const;

export const schoolPages: Record<string, SchoolPage> = {
  about: {
    title: "A place to learn. A foundation to lead.",
    eyebrow: "About Nyamata High School",
    intro:
      "At Nyamata High School, education goes beyond the classroom. We are building a community where character is shaped, knowledge is pursued and future leaders are prepared.",
    sections: [],
  },
  academics: {
    title: "Learning, with purpose.",
    eyebrow: "Academics",
    intro:
      "Nyamata High School follows the Rwanda National Curriculum, offering Ordinary Level and Advanced Level programmes.",
    sections: [],
  },
  admissions: {
    title: "Your next step starts with a conversation.",
    eyebrow: "Admissions information",
    intro:
      "We want every family to have clear, current information before making an application. Official admissions guidance is being prepared with the school.",
    notice:
      "Application dates, eligibility, required documents, fees and payment procedures have not been confirmed. Please do not rely on unofficial information.",
    sections: [
      {
        title: "Application guidance",
        body:
          "The school has not yet approved application steps or requirements for publication on this website.",
      },
      {
        title: "Fees & payments",
        body:
          "No fee amounts or payment instructions are published here. Confirm all financial information directly with an authorized school representative.",
      },
      {
        title: "Ask a question",
        body:
          "Online admissions inquiries are not enabled yet. Contact details will be added after they are confirmed by the school.",
      },
    ],
  },
  "student-life": {
    title: "More Than a School. A Community.",
    eyebrow: "Student life",
    intro:
      "Discover a student experience built around learning, friendship, creativity, participation and personal growth.",
    sections: [],
  },
  news: {
    title: "The latest from our community.",
    eyebrow: "News & stories",
    intro:
      "A home for school-approved news, stories and updates. Only reviewed and published information belongs here.",
    sections: [],
  },
  events: {
    title: "What's happening at school.",
    eyebrow: "Events",
    intro:
      "Find upcoming events and important dates shared by the school. Dates and event details will appear here once they are confirmed and published.",
    sections: [],
  },
  announcements: {
    title: "Official notices, in one place.",
    eyebrow: "Announcements",
    intro:
      "A notice board for current, school-approved communications. Expired and unpublished notices will not appear in the public list.",
    sections: [],
  },
  gallery: {
    title: "A window into school life.",
    eyebrow: "Gallery",
    intro:
      "Approved photographs will be shared here once the school’s media review and consent process is in place.",
    notice:
      "No student or campus photographs are displayed until the school approves the images and confirms appropriate permissions.",
    sections: [],
  },
  resources: {
    title: "Useful documents and links.",
    eyebrow: "Resources",
    intro:
      "Find school-approved documents for families and learners. Only resources cleared for public distribution will be listed.",
    sections: [],
  },
  faq: {
    title: "Questions, answered clearly.",
    eyebrow: "Frequently asked questions",
    intro:
      "We are collecting verified answers to the questions families and learners ask most often.",
    notice:
      "School-specific answers will be published after review. For now, please contact the school through an officially confirmed channel.",
    sections: [],
  },
  contact: {
    title: "We’re here to help.",
    eyebrow: "Contact",
    intro:
      "For accurate contact details, please check with the school directly. The public email address and telephone number previously listed online have not yet been confirmed for this website.",
    notice:
      "Online contact submissions are not enabled. We will not claim a message has been delivered until a secure submission service is configured.",
    sections: [
      {
        title: "Location",
        body:
          "Nyamata, Bugesera District, Eastern Province, Rwanda. A verified street address and directions will be added when confirmed by school administration.",
      },
      {
        title: "Social media",
        body:
          "Official social links will be listed here after the school verifies the accounts.",
      },
    ],
  },
  staff: {
    title: "Meet the people behind the learning.",
    eyebrow: "Staff & leadership",
    intro:
      "A directory of the people who make up Nyamata High School will be published when leadership has approved the profiles and photographs for sharing.",
    notice:
      "No staff names, biographies, photographs or personal contact details are published until authorized by the school.",
    sections: [
      {
        title: "Directory in progress",
        body:
          "The school is preparing an approved directory. Professional details and contact information will only be included with appropriate authorization.",
      },
    ],
  },
  privacy: {
    title: "Your privacy matters.",
    eyebrow: "Privacy notice · Draft",
    intro:
      "This draft explains the principles the website is designed to follow. It is not a final legal policy and must be reviewed and approved by the school before launch.",
    notice:
      "Draft for school and legal review. No personal information should be submitted through this website until its forms and privacy arrangements are approved.",
    sections: [
      {
        title: "Information & purpose",
        body:
          "When approved forms are enabled, the school should collect only information needed to respond to a request and explain how it will be used.",
      },
      {
        title: "Retention & access",
        body:
          "Retention periods, authorized access and processes for requesting correction or deletion must be set by the school before collecting personal information.",
      },
      {
        title: "Cookies & third parties",
        body:
          "This initial website does not require advertising trackers. Any analytics, embedded services or other third parties should be disclosed and approved before use.",
      },
    ],
  },
  accessibility: {
    title: "A website for everyone.",
    eyebrow: "Accessibility",
    intro:
      "We aim to make the school’s information clear and usable across devices, assistive technologies and different ways of navigating.",
    sections: [
      {
        title: "Designed for access",
        body:
          "The site supports semantic page structure, keyboard navigation, visible focus, responsive text and reduced-motion preferences. We continue to improve it through testing.",
      },
      {
        title: "Need help?",
        body:
          "An accessibility contact will be listed when the school confirms the appropriate contact channel.",
      },
    ],
  },
};

export const searchablePages = Object.entries(schoolPages).map(([slug, page]) => ({
  slug,
  title: page.title,
  description: page.intro,
}));
