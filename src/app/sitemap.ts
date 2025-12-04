import type { MetadataRoute } from "next"
import { Config } from "@/config"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = new URL(Config.author.portfolio)

  return [
    {
      url: new URL("/", baseUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: new URL("/about", baseUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ]
}
