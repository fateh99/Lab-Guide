import type { Component, Instrument } from '../../types/models';

export interface IsoModuleSpec {
  id: string;
  nameAr: string;
  nameEn: string;
  code: string;
  /** Offset in SVG user-space coordinates applied via GPU translate3d when exploded */
  explodeOffset: [number, number];
  /** Keywords used to bind this SVG <g> module to the real Component inside instrument.components */
  matchKeywords: string[];
  /** Fallback concise engineering description if instrument lacks a direct component match */
  engineeringAr: string;
  engineeringEn: string;
  /** Fallback pharmacopoeial / compendial analytical role */
  compendialAr: string;
  compendialEn: string;
  compendialRef?: string;
}

export interface IsometricBlueprintProps {
  instrumentId: string;
  isDarkMode: boolean;
  isExploded: boolean;
  selectedModuleId: string | null;
  onSelectModule: (module: IsoModuleSpec) => void;
  onModulesReady?: (modules: IsoModuleSpec[]) => void;
}

export interface ResolvedModuleDetails {
  module: IsoModuleSpec;
  matchedComponent: Component | null;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  engineeringAr: string;
  engineeringEn: string;
  compendialAr: string;
  compendialEn: string;
  specs: Array<{ labelAr: string; labelEn: string; valueAr: string; valueEn: string }>;
  references: string[];
}

/**
 * Matches a clicked isometric SVG <g> module to the richest corresponding Component
 * in the active Instrument record so all authentic engineering & pharmacopoeial data is preserved.
 */
export function resolveModuleDetails(
  module: IsoModuleSpec,
  instrument?: Instrument
): ResolvedModuleDetails {
  const components = instrument?.components || [];
  let matched: Component | null = null;

  if (components.length > 0) {
    const normalizedKeywords = module.matchKeywords.map((k) => k.toLowerCase());
    let bestScore = 0;

    for (const comp of components) {
      const haystack = [
        comp.id,
        comp.visualKey,
        comp.nameEn,
        comp.nameAr,
        comp.subtitleEn,
        comp.subtitleAr,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      let score = 0;
      for (const kw of normalizedKeywords) {
        if (comp.id.toLowerCase() === kw || comp.visualKey?.toLowerCase() === kw) {
          score += 10;
        } else if (haystack.includes(kw)) {
          score += 3;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        matched = comp;
      }
    }
  }

  const findSectionText = (keys: string[], lang: 'ar' | 'en'): string => {
    if (!matched?.informationSections?.length) return '';
    for (const key of keys) {
      const sec = matched.informationSections.find((s) => s.id === key);
      if (!sec) continue;
      const text =
        lang === 'ar'
          ? sec.explanationAr || sec.contentAr || sec.briefAr
          : sec.explanationEn || sec.contentEn || sec.briefEn;
      if (text && text.trim().length > 0) return text.trim();
    }
    return '';
  };

  const references: string[] = [];
  if (matched?.informationSections) {
    const refSec = matched.informationSections.find((s) => s.id === 'reference_sources');
    if (refSec?.sources?.length) {
      references.push(...refSec.sources.slice(0, 3));
    }
  }
  if (references.length === 0 && module.compendialRef) {
    references.push(module.compendialRef);
  }

  const specs: Array<{ labelAr: string; labelEn: string; valueAr: string; valueEn: string }> = [];
  if (matched?.specifications?.length) {
    for (const sp of matched.specifications.slice(0, 4)) {
      specs.push({
        labelAr: sp.keyAr,
        labelEn: sp.keyEn,
        valueAr: sp.valueAr,
        valueEn: sp.valueEn,
      });
    }
  } else if (matched?.technicalSpecs) {
    for (const [k, v] of Object.entries(matched.technicalSpecs).slice(0, 4)) {
      specs.push({
        labelAr: k,
        labelEn: k,
        valueAr: String(v),
        valueEn: String(v),
      });
    }
  }

  const engineeringAr =
    findSectionText(['how_it_works', 'definition'], 'ar') ||
    matched?.descriptionAr ||
    module.engineeringAr;
  const engineeringEn =
    findSectionText(['how_it_works', 'definition'], 'en') ||
    matched?.descriptionEn ||
    module.engineeringEn;

  const compendialAr =
    findSectionText(['function', 'importance'], 'ar') || module.compendialAr;
  const compendialEn =
    findSectionText(['function', 'importance'], 'en') || module.compendialEn;

  return {
    module,
    matchedComponent: matched,
    titleAr: matched?.nameAr || module.nameAr,
    titleEn: matched?.nameEn || module.nameEn,
    subtitleAr: matched?.subtitleAr || module.nameAr,
    subtitleEn: matched?.subtitleEn || module.nameEn,
    engineeringAr,
    engineeringEn,
    compendialAr,
    compendialEn,
    specs,
    references,
  };
}
