export const site = {
  name: "IDACOM",
  legalName: "Instituto de Acción Comunitaria Inc.",
  founded: 1983,
  phone: "809-238-5843",
  phoneHref: "tel:+18092385843",
  email: "idacom1983@hotmail.com",
  address: "C/ Benigno Filomeno de Rojas, #313, Zona Universitaria, Distrito Nacional, República Dominicana",
  social: [
    { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/profile.php?id=100008531234808" },
    { name: "X (Twitter)", icon: "x", href: "https://twitter.com/IDACOficialRD" },
    { name: "YouTube", icon: "youtube", href: "https://youtube.com/channel/UCOwNIHQkYG3ZBdP-euoLBJw" },
    { name: "Instagram", icon: "instagram", href: "https://instagram.com/idacom.rd" },
  ],
};

export type NavItem = { href?: string; label: string; children?: { href: string; label: string; description: string }[] };

export const nav: NavItem[] = [
  { href: "/#nosotros", label: "Nosotros" },
  {
    label: "Nuestro trabajo",
    children: [
      { href: "/proyectos", label: "Proyectos", description: "Intervenciones ejecutadas en comunidades" },
      { href: "/galeria", label: "Galería", description: "Imágenes de nuestras jornadas" },
      { href: "/memorias", label: "Memorias", description: "Informes institucionales anuales" },
      { href: "/boletines", label: "Boletines", description: "Ediciones informativas" },
    ],
  },
  {
    label: "Conocimiento",
    children: [
      { href: "/estudios", label: "Publicaciones", description: "Estudios, diagnósticos y guías" },
      { href: "/noticias", label: "Noticias", description: "Actualidad y comunicados" },
    ],
  },
  { href: "/#contacto", label: "Contacto" },
];

/** Re-request a Wix-hosted image at a given size (the originals are served cropped at small sizes). */
export function wix(src: string, w: number, h: number) {
  if (!src.includes("static.wixstatic.com/media/")) return src;
  return src.replace(/\/v1\/fill\/[^/]+\//, `/v1/fill/w_${w},h_${h},al_c,q_85,enc_auto/`);
}

/** Same as wix(), but scaled to fit a square box instead of cropped. */
export function wixFit(src: string, size: number) {
  return wix(src, size, size).replace("/v1/fill/", "/v1/fit/");
}

/** Documents formerly on idacom.info are still served from Wix's document CDN. */
export const doc = (file: string) => `https://docs.wixstatic.com/ugd/${file}`;

export const memorias = [
  { year: "2020", file: "ea7cef_6c160490f9864ac9be42b2562327a9b8.pdf", size: "203 MB" },
  { year: "2019", file: "ea7cef_1fcca59712d74dbe8f90be58ca5c3622.pdf", size: "233 MB" },
  { year: "2018", file: "ea7cef_acf4fb65a7e444349e33307440e7803e.pdf", size: "8 MB" },
  { year: "2017", file: "ea7cef_fa22edde05a24303a1a1948fec4c5636.pdf", size: "429 MB" },
  { year: "2016", file: "ea7cef_6d4af491d08d46c9989af2e05f862662.pdf", size: "5 MB" },
  { year: "2015", file: "ea7cef_38c310d3c66a47a6b70b10ccbcda396a.pdf", size: "1 MB" },
  { year: "2014", file: "ea7cef_d3172f49e5294378b443cb51ea45e537.pdf", size: "3 MB" },
  { year: "2007", file: "ea7cef_b81ce17eb9cd46c79bf1d1c36eb06173.pdf", size: "1 MB" },
];

export const publicaciones = [
  { title: "Erradicación de la Violencia de Género", type: "Diagnóstico", file: "ea7cef_39dd0d1580ad46618b8884cdc179cdcb.pdf", size: "2 MB" },
  { title: "Investigación para la Erradicación de la Violencia", type: "Investigación", file: "ea7cef_f072257feb43403a98a1cef57aab92b9.pdf", size: "2 MB" },
  { title: "Diagnóstico REDAVI", type: "Diagnóstico", file: "ea7cef_46775d4efd4145bda3788eeef0667ebd.pdf", size: "2 MB" },
  { title: "Diagnóstico Tolerancia Social San Cristóbal", type: "Diagnóstico", file: "ea7cef_f7e2bcb9c04b4b209879ede4b83b9304.pdf", size: "17 MB" },
  { title: "Directorio San Cristóbal", type: "Directorio", file: "ea7cef_e653576d071049cd8964b893841913de.pdf", size: "0,6 MB" },
  { title: "Estrategia de Transformación del Batey", type: "Estrategia", file: "ea7cef_d0fba2e1fa5f4777873d3205eee11b1a.pdf", size: "0,1 MB" },
  { title: "Estudio Situación Mujer Bateyana", type: "Estudio", file: "ea7cef_03839208a7d141c6b94c7df694ae6764.pdf", size: "28 MB" },
  { title: "Guía de Educación Psicoemocional para Familias", type: "Guía", file: "ea7cef_45ebf78ddb1c498dbd787d8ec76235f6.pdf", size: "11 MB" },
  { title: "Generando Igualdad de Género", type: "Libro", file: "ea7cef_a52a0e13f4974207a61299d6bb33eba3.pdf", size: "12 MB" },
];

export const videos = [
  { id: "_C0b-VwUEw8", title: "Género, Prevención y Educación" },
  { id: "N6qscSpO2ic", title: "Instituto de Acción Comunitaria inicia proyecto de mejora" },
  { id: "Yc0IPKmbg5A", title: "Vídeo explicativo sobre los proyectos que ejecuta IDACOM" },
];

export const funders = [
  { name: "Agencia Asturiana de Cooperación", short: "Asturias", href: "https://www.cooperacionasturiana.com/" },
  { name: "Agencia Española de Cooperación Internacional para el Desarrollo", short: "AECID", href: "https://www.aecid.es/ES" },
  { name: "Unión Europea", short: "UE", href: "https://europa.eu/european-union/index_es" },
  { name: "Xunta de Galicia", short: "Galicia", href: "https://www.xunta.gal/portada" },
];
