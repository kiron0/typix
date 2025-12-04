import type { MetadataRoute } from "next"
import { Config } from "@/config"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dev"],
    },
    sitemap: `${Config.author.portfolio}/sitemap.xml`,
  }
}
