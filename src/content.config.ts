import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Las noticias se editan en Pages CMS: estos campos deben coincidir con .pages.yml
const noticias = defineCollection({
  loader: glob({ base: "./src/content/noticias", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      author: z.string().default("IDACOM"),
      summary: z.string(),
      // URL (fotos antiguas, alojadas en Wix) o archivo de src/assets/noticias
      image: z.union([z.string().url(), image()]).optional(),
      video: z.string().optional(),
    }),
});

export const collections = { noticias };
