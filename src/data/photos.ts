import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import { wix } from "./site";

/** Dirección externa (fotos antiguas, en Wix) o archivo subido desde el panel. */
export type Photo = string | ImageMetadata;

/** Dirección de la foto ampliada, para el visor. */
export async function fullSize(photo: Photo, width: number, height: number) {
  return typeof photo === "string" ? wix(photo, width, height) : (await getImage({ src: photo, width })).src;
}
