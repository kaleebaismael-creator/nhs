export type TeamPortrait = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type TeamProfile = {
  id: string;
  fullName: string;
  position: string;
  portrait: TeamPortrait | null;
  biography: string;
  displayOrder: number;
  published: boolean;
  featured?: boolean;
  qualifications?: string[];
  department?: string;
  professionalInterests?: string[];
  responsibilities?: string[];
  leadershipPriorities?: string[];
};

export type AdministratorProfile = TeamProfile;
export type TeacherProfile = TeamProfile & { department: string };
export type StudentLeaderProfile = TeamProfile & {
  responsibilities: string[];
  leadershipPriorities?: string[];
};

export type TeamDirectory = {
  administratorProfiles: AdministratorProfile[];
  teacherProfiles: TeacherProfile[];
  studentLeaderProfiles: StudentLeaderProfile[];
  staffGroupPhoto: TeamGroupPhoto | null;
  guildGroupPhoto: TeamGroupPhoto | null;
};

export type TeamGroupPhoto = {
  src: string | null;
  alt: string;
  caption: string;
  published: boolean;
};

export const administratorPositions = [
  "Principal",
  "Dean of Academics",
  "Dean of Student Life",
  "Dean of Welfare",
  "Finance Director",
] as const;

export const studentLeadershipPositions = [
  "Guild President",
  "Vice Guild President",
] as const;

export const administratorProfiles: AdministratorProfile[] = [];
export const teacherProfiles: TeacherProfile[] = [];
export const studentLeaderProfiles: StudentLeaderProfile[] = [];

export const staffGroupPhoto: TeamGroupPhoto = {
  src: null,
  alt: "Official teaching staff photograph not yet published.",
  caption: "One community. Many minds. One purpose.",
  published: false,
};

export const guildGroupPhoto: TeamGroupPhoto = {
  src: null,
  alt: "Official student guild photograph not yet published.",
  caption: "Student leadership at Nyamata High School.",
  published: false,
};

export const teamPageContent = {
  hero: {
    eyebrow: "People of Nyamata",
    title: "The people behind our purpose.",
    description:
      "Meet the leaders, educators and student representatives who shape life and learning at Nyamata High School.",
    image: {
      src: "/nyamata-students.webp",
      alt: "Nyamata High School students standing together outdoors.",
      width: 1365,
      height: 768,
    },
  },
  seniorAdministration: {
    eyebrow: "Senior Administration",
    title: "Leadership and Direction",
    description:
      "Guided by a commitment to character, knowledge and excellence, our senior administration provides the leadership and support that move our school forward.",
    unpublishedMessage:
      "Approved names, biographies and portraits will appear here when the school publishes them.",
  },
  teachingStaff: {
    eyebrow: "Teaching Staff",
    title: "Our Teaching Community",
    description:
      "Behind every lesson is an educator committed to helping students discover their abilities, develop their thinking and build their future.",
    unpublishedMessage:
      "Teacher names, subjects, biographies and portraits have not yet been approved for publication.",
  },
  studentLeadership: {
    eyebrow: "Student Leadership",
    title: "Student Leadership",
    description:
      "Student leadership gives learners the opportunity to represent their peers, take responsibility and contribute meaningfully to the school community.",
    unpublishedMessage:
      "Guild names, biographies, responsibilities and portraits will be added when approved for publication.",
  },
  motto: "CHARACTER AND KNOWLEDGE",
} as const;
