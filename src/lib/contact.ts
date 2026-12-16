export type ContactEnquiryCategory = {
  value: string;
  label: string;
};

export type ContactOffice = {
  name: string;
  description: string;
  phoneNumber?: string | null;
  emailAddress?: string | null;
};

export type ContactSocialLink = {
  name: string;
  url: string;
  icon: "facebook" | "instagram" | "youtube" | "linkedin" | "x" | "website";
};

export type ContactPageContent = {
  phoneNumber: string | null;
  emailAddress: string | null;
  physicalAddress: string | null;
  mapDirectionsUrl: string | null;
  mapEmbedUrl: string | null;
  officeHours: string | null;
  socialLinks: ContactSocialLink[];
  offices: ContactOffice[];
};

export const contactPageContent: ContactPageContent = {
  phoneNumber: null,
  emailAddress: null,
  physicalAddress: "V36J+FRP, Nyamata, Rwanda",
  mapDirectionsUrl:
    "https://www.google.com/maps/place/Nyamata+High+School/@-2.138796,30.0820778,17z",
  mapEmbedUrl:
    "https://www.google.com/maps?output=embed&q=Nyamata%20High%20School%2C%20V36J%2BFRP%2C%20Nyamata%2C%20Rwanda",
  officeHours: null,
  socialLinks: [],
  offices: [
    {
      name: "General Administration",
      description:
        "General school information, visits and institutional enquiries.",
    },
    {
      name: "Admissions",
      description:
        "Application guidance, curriculum pathways and academic records.",
    },
    {
      name: "Academic Office",
      description:
        "Curriculum, learning programmes and academic information.",
    },
    {
      name: "Student Welfare",
      description:
        "Student wellbeing, support and day-to-day school life.",
    },
    {
      name: "Finance Office",
      description:
        "Finance-related questions and payment information.",
    },
  ],
};

export const contactEnquiryCategories: ContactEnquiryCategory[] = [
  { value: "general", label: "General enquiry" },
  { value: "admissions", label: "Admissions" },
  { value: "academics", label: "Academics" },
  { value: "student-welfare", label: "Student welfare" },
  { value: "finance", label: "Finance" },
  { value: "partnerships", label: "Partnerships" },
  { value: "alumni", label: "Alumni" },
  { value: "other", label: "Other" },
];

export const contactHero = {
  eyebrow: "Contact Nyamata High School",
  title: "We’re here to connect.",
  description:
    "Have a question, need information or want to visit our school? We’d be glad to hear from you.",
  image: {
    src: "/nyamata-growth.webp",
    alt: "Students and an educator gathered on a school field for a group activity.",
    width: 1365,
    height: 768,
  },
} as const;
