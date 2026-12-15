import type { Metadata } from "next"

import type { NavItem } from "@/types/nav"
import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || "https://quocan050302.github.io",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

// Metadata merges shallowly, so a page's openGraph must spread this to keep it.
export const SITE_OPEN_GRAPH = {
  siteName: SITE_INFO.name,
  url: "/",
  type: "profile",
  locale: "en_US",
  firstName: USER.firstName,
  lastName: USER.lastName,
  username: USER.username,
  gender: USER.gender,
  images: [
    {
      url: SITE_INFO.ogImage,
      width: 200,
      height: 200,
      alt: SITE_INFO.name,
    },
  ],
} satisfies Metadata["openGraph"]

export const LICENSE = {
  name: "MIT License",
  url: "https://github.com/ncdai/chanhdai.com/blob/main/LICENSE",
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

export const MAIN_NAV: NavItem[] = [
  { title: "Experience", href: "/#experience" },
  { title: "Stack", href: "/#stack" },
  { title: "Education", href: "/#education" },
  { title: "Resume", href: "/resume/" },
]

export const MOBILE_NAV: NavItem[] = [
  { title: "Home", href: "/" },
  ...MAIN_NAV,
]

export const CV_URL = "/cv.pdf"
export const GITHUB_USERNAME = "quocan050302"
export const SOURCE_CODE_GITHUB_URL =
  "https://github.com/quocan050302/quocan050302.github.io"
export const TEMPLATE_URL = "https://github.com/ncdai/chanhdai.com"

export const UTM_PARAMS: Record<string, string> = {}
