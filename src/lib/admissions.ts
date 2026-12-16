export const admissionsContent = {
  hero: {
    eyebrow: "Admissions · Nyamata High School",
    title: "A place to grow. A future to shape.",
    description:
      "Begin your journey at Nyamata High School. Discover an environment where character and knowledge prepare students for tomorrow.",
    image: {
      src: "/nyamata-students.webp",
      alt: "Nyamata High School students standing together outdoors.",
      width: 1365,
      height: 768,
    },
    primaryAction: { label: "Apply for Admission", href: "#application" },
    secondaryAction: { label: "Explore Nyamata", href: "/about" },
  },
  applicationEntry: {
    eyebrow: "Online application",
    title: "Your application starts here — when the portal is ready.",
    description:
      "Online applications are not available through this website yet. This page does not collect or submit applications. Contact the school for current application guidance.",
    portalLabel: "Applicant portal · Coming soon",
    portalDescription:
      "Application tracking and admission decisions will be available here after the applicant portal is implemented.",
  },
  welcome: {
    eyebrow: "Welcome to Nyamata",
    title: "More than a place to learn.",
    description:
      "Nyamata High School is a community committed to developing knowledgeable, disciplined, responsible and confident young people. Learning, character and participation all have a place in preparing students for what comes next.",
    motto: "CHARACTER AND KNOWLEDGE",
    image: {
      src: "/nyamata-community.webp",
      alt: "Students spending time together in a classroom.",
      width: 1365,
      height: 768,
    },
  },
  reasons: {
    eyebrow: "Why Nyamata",
    title: "Learning shaped by people and possibility.",
    description:
      "An education is built day by day: in lessons, in the choices students make, and in the ways they take part in their community.",
    images: [
      {
        src: "/nyamata-admissions.webp",
        alt: "Students participating during a classroom lesson.",
        width: 1152,
        height: 768,
      },
      {
        src: "/student-life-speech.webp",
        alt: "A student speaker holding a microphone at a podium.",
        width: 1365,
        height: 768,
      },
      {
        src: "/nyamata-irrigation-project.webp",
        alt: "A small irrigation prototype with electronic components, tubing and potted plants.",
        width: 1066,
        height: 800,
      },
      {
        src: "/student-life-sports-activity.webp",
        alt: "Students taking part in a sports activity on a school field.",
        width: 1365,
        height: 768,
      },
    ],
    pillars: [
      {
        number: "01",
        title: "Academic development",
        description:
          "The Rwanda National Curriculum supports learning across Ordinary and Advanced Level.",
      },
      {
        number: "02",
        title: "Character formation",
        description:
          "Discipline, responsibility and respect are part of growing as a learner and community member.",
      },
      {
        number: "03",
        title: "Leadership & student voice",
        description:
          "Speech, debate and participation give students opportunities to express ideas and build confidence.",
      },
      {
        number: "04",
        title: "Creativity & innovation",
        description:
          "Practical projects invite learners to explore ideas, experiment and develop solutions.",
      },
      {
        number: "05",
        title: "Sport & extracurricular life",
        description:
          "Sports and activities create space for teamwork, movement and healthy competition.",
      },
      {
        number: "06",
        title: "Community & belonging",
        description:
          "Students learn and grow within a community that values participation and mutual respect.",
      },
    ],
  },
  pathways: {
    eyebrow: "A clear starting point",
    title: "Choose the pathway that fits your learning journey.",
    description:
      "The academic records requested depend on the curriculum you have been studying.",
    items: [
      {
        number: "01",
        title: "Rwanda National Curriculum",
        description:
          "Applicants following Rwanda's national curriculum should prepare:",
        documents: [
          "Their SDMS learner or student identification code. Confirm the exact identifier required with the school.",
          "Their CAMIS report card.",
        ],
      },
      {
        number: "02",
        title: "Other or international curriculum",
        description:
          "Applicants educated under another national or international curriculum can apply using equivalent academic records. Be ready to provide:",
        documents: [
          "The country and curriculum followed.",
          "A previous academic report card or transcript.",
        ],
      },
    ],
    note:
      "The school may request additional information or documents during its review. Specific eligibility criteria and application dates have not been confirmed for publication.",
  },
  process: {
    eyebrow: "The next steps",
    title: "How to apply.",
    description:
      "Here is the intended admissions journey. The online application and applicant portal are not live yet.",
    steps: [
      {
        number: "01",
        title: "Apply online",
        description:
          "When the application portal is available, complete the application with personal and academic information.",
      },
      {
        number: "02",
        title: "Submit academic records",
        description:
          "Provide the requested SDMS information and CAMIS report card, or equivalent records for another curriculum.",
      },
      {
        number: "03",
        title: "Application review",
        description:
          "The school's admissions team reviews the information and may request additional details.",
      },
      {
        number: "04",
        title: "Receive your decision",
        description:
          "Applicants will be able to receive and track decisions through their portal once it has been implemented.",
      },
    ],
  },
  dayBoarding: {
    eyebrow: "Find the right fit",
    title: "Day or boarding. A place in the community.",
    description:
      "Nyamata High School offers both day-school and boarding-school options. Contact the school to ask about current arrangements and what may suit your family.",
    image: {
      src: "/student-life-day-community.webp",
      alt: "Nyamata High School students sitting together in their classroom.",
      width: 1154,
      height: 768,
    },
    action: { label: "Explore Student Life", href: "/student-life" },
  },
  documents: {
    eyebrow: "Prepare your records",
    title: "Documents to have ready.",
    description:
      "Prepare the academic information for your curriculum pathway. The school may request additional documents.",
    groups: [
      {
        title: "Rwanda National Curriculum",
        items: [
          "SDMS learner or student identification code.",
          "CAMIS report card.",
        ],
      },
      {
        title: "Other or international curriculum",
        items: [
          "Country and curriculum information.",
          "Previous academic report card or transcript.",
        ],
      },
    ],
    note:
      "Confirm any additional requirements directly with the school. Do not send sensitive documents through this website; it has no upload or application system.",
  },
  faqs: [
    {
      question: "Can I apply without visiting the school?",
      answer:
        "The online application is not live yet, and the school has not confirmed whether an in-person visit is required. Contact the school for current guidance.",
      contactLink: true,
    },
    {
      question: "Can students outside Rwanda apply?",
      answer:
        "Nyamata High School welcomes students from Rwanda and internationally. Contact the school to confirm current application steps and eligibility for your circumstances.",
      contactLink: true,
    },
    {
      question: "What is the SDMS code?",
      answer:
        "It is the learner or student identification code requested for applicants following Rwanda's National Curriculum. Confirm the exact identifier and format required with the school.",
      contactLink: false,
    },
    {
      question: "What is a CAMIS report card?",
      answer:
        "It is the academic report card requested for Rwanda-curriculum applicants. If you are unsure which report to provide, ask the school before submitting your application.",
      contactLink: true,
    },
    {
      question: "What if my school follows a different curriculum?",
      answer:
        "Provide your country and curriculum information together with your previous academic report card or transcript. The school may request further details during its review.",
      contactLink: false,
    },
    {
      question: "How will I know whether I have been admitted?",
      answer:
        "An applicant portal for receiving and tracking decisions is planned but is not available yet. Decision timelines and the current way decisions are communicated have not been confirmed on this website.",
      contactLink: true,
    },
    {
      question: "Can I apply for boarding?",
      answer:
        "Nyamata High School offers both day and boarding options. Contact the school for current admissions guidance and boarding details; this website does not publish accommodation arrangements or prices.",
      contactLink: true,
    },
    {
      question: "How can I contact the admissions team?",
      answer:
        "Visit the Contact page for location information. Public phone and email details and online contact submissions are not confirmed on this website, so please check directly with the school.",
      contactLink: true,
    },
  ],
  closing: {
    eyebrow: "Your next chapter",
    title: "Your next chapter starts at Nyamata.",
    description:
      "Take the first step towards an education built on character and knowledge.",
    primaryAction: { label: "Apply for Admission", href: "#application" },
    secondaryAction: { label: "Contact the School", href: "/contact" },
    portalAction: {
      label: "Applicant portal · Coming soon",
      href: "#applicant-portal",
    },
  },
} as const;
