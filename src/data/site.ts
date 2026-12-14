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

// Documentos que superan el límite de 20 MB del panel: siguen en Wix y solo se cambian aquí.
// El resto se edita en Pages CMS (memorias.json y publicaciones.json).
export const memoriasFijas = [
  { year: 2020, externalFile: "https://docs.wixstatic.com/ugd/ea7cef_6c160490f9864ac9be42b2562327a9b8.pdf", size: "203 MB" },
  { year: 2019, externalFile: "https://docs.wixstatic.com/ugd/ea7cef_1fcca59712d74dbe8f90be58ca5c3622.pdf", size: "233 MB" },
  { year: 2017, externalFile: "https://docs.wixstatic.com/ugd/ea7cef_fa22edde05a24303a1a1948fec4c5636.pdf", size: "429 MB" },
];

export const publicacionesFijas = [
  { title: "Estudio Situación Mujer Bateyana", type: "Estudio", externalFile: "https://docs.wixstatic.com/ugd/ea7cef_03839208a7d141c6b94c7df694ae6764.pdf", size: "28 MB" },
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
