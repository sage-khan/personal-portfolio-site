import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

const paths = [
  "/",
  "/work-with-me/",
  "/work-with-me/sovereign-stack/",
  "/work-with-me/ai-security-review/",
  "/work-with-me/iso-27001/",
  "/training/",
  "/courses/",
  "/speaking/",
  "/writing/",
  "/books/",
  "/podcast/",
  "/podcast/apply/",
  "/research/",
  "/open-source/",
  "/about/",
  "/support/",
  "/contact/",
  "/partners/",
  "/thesis/",
  "/privacy/",
  "/es/",
  "/es/servicios/",
  "/es/infraestructura-propia/",
  "/es/contacto/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
