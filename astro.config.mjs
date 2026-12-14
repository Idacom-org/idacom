// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://idacom.org',
  // Fotos insertadas en el texto de las noticias: varios tamaños según la pantalla
  image: { layout: 'constrained' },
});
