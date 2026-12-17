import { Instrument } from '../types/models';

export const MEDICAL_MAIN_SECTION_NAME_AR = 'الأجهزة الطبية والتحاليل الوراثية';
export const MEDICAL_MAIN_SECTION_NAME_EN = 'Medical Devices & Genetic Diagnostics';

export const GENETICS_SUBCATEGORY_NAME_AR = 'مخابر الوراثة والبيولوجيا الجزيئية';
export const GENETICS_SUBCATEGORY_NAME_EN = 'Genetics & Molecular Biology Labs';

const EXPLICIT_GENETIC_IDS = new Set([
  'generic_dna_rna_extractor',
  'generic_pcr_thermal_cycler',
  'generic_qpcr_cycler',
  'generic_electrophoresis_system',
  'generic_ngs_sequencer',
  'generic_nanodrop_fluorometer',
  'generic_sanger_sequencer',
]);

/**
 * Automatically identifies genetic, PCR, Real-Time PCR, DNA/RNA extraction,
 * and nucleic-acid electrophoresis instruments across the instrument database.
 */
export function isGeneticsMolecularInstrument(inst: Instrument): boolean {
  const id = (inst.id || '').toLowerCase();
  if (EXPLICIT_GENETIC_IDS.has(id)) return true;

  // Exclude mechanical/viscometry capillary devices unless explicitly molecular
  if (id.includes('capillary_viscometer')) return false;

  const haystack = [
    id,
    inst.nameEn || '',
    inst.nameAr || '',
    inst.techniqueEn || '',
    inst.techniqueAr || '',
    inst.taglineEn || '',
    inst.taglineAr || '',
    inst.descriptionEn || '',
    inst.descriptionAr || '',
  ]
    .join(' ')
    .toLowerCase();

  return (
    /\b(qpcr|rt-pcr|pcr|dna|rna|cdna|amplicon|mlpa|ngs|crispr)\b/.test(haystack) ||
    haystack.includes('electrophoresis') ||
    haystack.includes('thermal cycler') ||
    haystack.includes('nucleic acid') ||
    haystack.includes('genetic') ||
    haystack.includes('genomic') ||
    haystack.includes('molecular biology') ||
    haystack.includes('وراث') ||
    haystack.includes('بيولوجيا جزيئ') ||
    haystack.includes('جيني') ||
    haystack.includes('فصل كهربائي') ||
    haystack.includes('أحماض نووية') ||
    haystack.includes('حمض نووي') ||
    haystack.includes('البوليميراز')
  );
}

/**
 * Auto-expands all matching genetic/molecular biology instruments from the full database.
 */
export function getAutoExpandedGeneticsInstruments(instruments: Instrument[]): Instrument[] {
  const seen = new Set<string>();
  const matched: Instrument[] = [];
  for (const inst of instruments) {
    if (!inst?.id || seen.has(inst.id)) continue;
    if (isGeneticsMolecularInstrument(inst)) {
      seen.add(inst.id);
      matched.push(inst);
    }
  }
  return matched;
}

export function getAutoExpandedGeneticsInstrumentIds(instruments: Instrument[]): string[] {
  return getAutoExpandedGeneticsInstruments(instruments).map((inst) => inst.id);
}
