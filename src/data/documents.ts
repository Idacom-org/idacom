import { existsSync, statSync } from "node:fs";
import memorias from "./memorias.json";
import publicaciones from "./publicaciones.json";
import { memoriasFijas, publicacionesFijas } from "./site";

type Doc = {
  file?: string; // PDF subido desde el panel, en public/documentos
  externalFile?: string; // PDF antiguo, en Wix
  size?: string; // tamaño del PDF antiguo
};

function fileSize(path: string) {
  const mb = statSync(path).size / 1024 ** 2;
  return `${mb < 1 ? Math.max(mb, 0.1).toFixed(1).replace(".", ",") : Math.round(mb)} MB`;
}

/** Añade dirección y tamaño. Los documentos sin PDF disponible no se muestran. */
function withPdf<T extends Doc>(docs: T[]) {
  return docs.flatMap((d) => {
    if (d.file) {
      const path = `public${d.file}`;
      if (existsSync(path)) return [{ ...d, href: d.file, size: fileSize(path) }];
      console.warn(`[documentos] No existe ${path}`);
    }
    return d.externalFile ? [{ ...d, href: d.externalFile, size: d.size }] : [];
  });
}

export const getMemorias = () =>
  withPdf<Doc & { year: number }>([...memorias, ...memoriasFijas]).sort((a, b) => b.year - a.year);

export const getPublicaciones = () =>
  withPdf<Doc & { title: string; type: string }>([...publicaciones, ...publicacionesFijas]);
