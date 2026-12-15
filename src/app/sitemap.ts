import type { MetadataRoute } from "next"

import { SITE_INFO } from "@/config/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_INFO.url}/` },
    { url: `${SITE_INFO.url}/resume/` },
    { url: `${SITE_INFO.url}/cv.pdf` },
  ]
}
