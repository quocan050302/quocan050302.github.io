import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "An",
  lastName: "Nguyen Quoc",
  displayName: "Nguyen Quoc An",
  username: "quocan050302",
  gender: "male",
  pronouns: "he/him",
  bio: "Frontend Engineer (React & TypeScript) with 3+ years of experience building complex web applications, including healthcare information system workflows.",
  taglines: [
    "Frontend Engineer | React & TypeScript.",
    "Healthcare information system workflows.",
    "Forms, permissions and document generation.",
  ],
  address: "Vietnam",
  phoneNumberB64: "",
  emailB64: "cXVvY2FuMDUwMzAyQGdtYWlsLmNvbQ==", // base64 encoded
  website: "https://quocan050302.github.io",
  jobTitle: "Frontend Engineer",
  jobs: [
    {
      title: "Frontend & Mobile Developer",
      company: "315 Medical",
      website: "https://quocan050302.github.io",
      experienceId: "315-medical",
    },
  ],
  about: "",
  avatar: "/avatar.png",
  avatarOutline: "/avatar.png",
  avatarMonochrome: "/avatar.png",
  ogImage: "/avatar.png",
  ogVideo: "",
  namePronunciationUrl: "",
  timeZone: "Asia/Ho_Chi_Minh",
  keywords: [
    "Nguyen Quoc An",
    "Frontend Engineer",
    "React",
    "TypeScript",
    "Next.js",
    "Healthcare Information System",
  ],
  dateCreated: "2026-12-15", // YYYY-MM-DD
}
