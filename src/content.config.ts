import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders";

// Este contenido se edita en Pages CMS: los campos deben coincidir con .pages.yml
// Los campos external* son archivos antiguos alojados en Wix. Van aparte, ocultos en
// el panel, porque Pages CMS no deja guardar un campo de foto con una dirección externa.

const noticias = defineCollection({
  loader: glob({ base: "./src/content/noticias", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      author: z.string().default("IDACOM"),
      summary: z.string(),
      image: image().optional(),
      externalImage: z.string().optional(),
      video: z.string().optional(),
    }),
});

const proyectos = defineCollection({
  loader: glob({ base: "./src/content/proyectos", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number(),
      area: z.string(),
      location: z.string(),
      funder: z.string().optional(),
      images: z.array(image()).default([]),
      externalImages: z.array(z.string()).default([]),
      order: z.number().optional(),
    }),
});

const boletines = defineCollection({
  loader: file("src/data/boletines.json", {
    parser: (text) => JSON.parse(text).map((item: object, i: number) => ({ id: String(i), ...item })),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: image().optional(),
      externalImage: z.string().optional(),
    }),
});

export const collections = { noticias, proyectos, boletines };
