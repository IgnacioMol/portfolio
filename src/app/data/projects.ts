import { Localized } from '../i18n/content';
import data from './projects.json';

export interface ProjectImage {
  src: string;
  // Título breve (galerías); el texto alternativo describe la imagen.
  title?: Localized<string>;
  alt: Localized<string>;
  // Pie visible debajo de la imagen (comparativas, imágenes de una sección).
  caption?: Localized<string>;
  // Crédito de una foto ajena que sale en la captura (p. ej. licencias CC BY-SA).
  credit?: ImageCredit;
  // Tamaño del fichero principal; por defecto 1440 × 900.
  width?: number;
  height?: number;
  // Anchos de las versiones reducidas ("-<ancho>.webp"); por defecto [720].
  variants?: number[];
  // Captura de móvil: se muestra dentro de un marco, sin estirarla.
  device?: 'mobile';
  // Encuadre cuando la imagen se recorta (tarjetas); por defecto 20% 50%.
  position?: string;
}

export interface ImageCredit {
  author: string;
  // Página de la foto original.
  url: string;
  license: string;
  licenseUrl: string;
  // Cambios sobre el original (p. ej. «en blanco y negro»).
  changes?: Localized<string>;
}

export interface ProjectLink {
  kind: 'site' | 'demo' | 'repo';
  url: string;
}

// Hallazgo del análisis inicial: el problema y, si la hay, la solución aplicada.
export interface ProjectFinding {
  title: string;
  problem: string;
  solution?: string;
}

export interface ProjectStep {
  title: string;
  text: string;
  // Dato breve junto al título (p. ej. las horas de la fase).
  meta?: string;
}

// Cifra destacada de la sección de resultados.
export interface ProjectStat {
  value: string;
  label: string;
}

// Diagrama con una versión por idioma (el texto va dentro de la imagen).
export interface ProjectDiagram {
  src: Localized<string>;
  alt: Localized<string>;
  caption?: Localized<string>;
  width: number;
  height: number;
}

export interface ProjectData {
  slug: string;
  icon: string;
  featured: boolean;
  title: Localized<string>;
  // Nombre breve para espacios reducidos (portadas sin captura).
  shortTitle: Localized<string>;
  // Tipo de proyecto (antetítulo y tarjetas); si no hay, se usa context.
  category?: Localized<string>;
  context: Localized<string>;
  role: Localized<string>;
  period: Localized<string>;
  summary: Localized<string>;
  description: Localized<string[]>;
  features: Localized<string[]>;
  techs: string[];
  // Etiquetas de las tarjetas; si no hay, las cinco primeras de techs.
  cardTechs?: string[];
  cover?: ProjectImage;
  gallery: ProjectImage[];
  links: ProjectLink[];

  // Secciones opcionales para contar el proyecto como un caso completo.
  startingPoint?: {
    intro: Localized<string>;
    findings: Localized<ProjectFinding[]>;
    outro?: Localized<string>;
    images?: ProjectImage[];
  };
  // Título de las comparativas; por defecto «Antes / Después».
  comparisonsTitle?: Localized<string>;
  comparisons?: ProjectImage[];
  process?: Localized<ProjectStep[]>;
  // Sección técnica con título propio (panel de administración, arquitectura...).
  deepDive?: {
    title: Localized<string>;
    notice?: Localized<string>;
    items: Localized<string[]>;
    diagram?: ProjectDiagram;
  };
  results?: {
    intro?: Localized<string>;
    stats: Localized<ProjectStat[]>;
    notes?: Localized<string[]>;
  };
}

// El orden del JSON es el orden en que se muestran los proyectos.
export const PROJECTS = data as ProjectData[];

export function findProject(slug: string | undefined): ProjectData | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

// Cada captura tiene versiones reducidas ("-720.webp", etc.) para pantallas pequeñas.
export function responsiveSrcset(image: ProjectImage): string | null {
  if (!image.src.endsWith('.webp')) {
    return null;
  }
  const variants = (image.variants ?? [720]).map((w) => `${image.src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`);
  return [...variants, `${image.src} ${image.width ?? 1440}w`].join(', ');
}
