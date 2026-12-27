// Standardized Central Laboratory Database Interfaces for LAB GUIDE
// Comprehensive hierarchical schema: Sector -> Room -> Compendial Tests & Videos -> Instrument -> Components & Materials -> Troubleshooting Matrix

export type LaboratorySectorId = 
  | 'chemical_lab'
  | 'physical_lab'
  | 'microbiology_lab'
  | 'medical_lab';

export interface MaterialEngineeringSpec {
  materialNameAr: string;
  materialNameEn: string;
  category: 'metal' | 'polymer' | 'optical' | 'gemstone' | 'ceramic';
  selectionRationaleAr: string;
  selectionRationaleEn: string;
  chemicalInertnessAr: string;
  chemicalInertnessEn: string;
  maxPressureOrTemp?: string;
}

export interface ComponentAnatomy {
  id: string;
  nameAr: string;
  nameEn: string;
  subtitleAr: string;
  subtitleEn: string;
  roleType: 'core' | 'optional_config';
  visualKey: string;
  descriptionAr: string;
  descriptionEn: string;
  subPartsListAr: Array<{
    partNameAr: string;
    partNameEn: string;
    descriptionAr: string;
    descriptionEn: string;
  }>;
  materialsEngineered: MaterialEngineeringSpec[];
  systemSynergyAr: string;
  systemSynergyEn: string;
}

export interface DetailedTroubleCase {
  id: string;
  categoryAr: string;
  categoryEn: string;
  titleAr: string;
  titleEn: string;
  affectedComponentNameAr: string;
  affectedComponentNameEn: string;
  scientificRootCauseAr: string;
  scientificRootCauseEn: string;
  instrumentPerformanceImpactAr: string;
  instrumentPerformanceImpactEn: string;
  analyticalResultSymptomAr: string;
  analyticalResultSymptomEn: string;
  correctiveActionSopAr: string;
  correctiveActionSopEn: string;
  severity: 'critical' | 'moderate' | 'maintenance';
}

export interface EducationalVideo {
  id: string;
  titleAr: string;
  titleEn: string;
  youtubeId?: string;
  youtubeVideoId?: string;
  duration: string;
  testTagAr: string;
  testTagEn: string;
  descriptionAr: string;
  descriptionEn: string;
  learningOutcomesAr: string[];
  learningOutcomesEn: string[];
}

export interface StandardCompendialTest {
  id: string;
  nameAr: string;
  nameEn: string;
  techniqueId: string;
  associatedInstrumentId: string;
  pharmacopeialCode: string; // e.g. "USP <621> / EP 2.2.46"
  standardOrganization: string; // "USP" | "EP" | "ICH" | "ISO"
  sampleTypeAr: string;
  sampleTypeEn: string;
  scientificPrincipleAr: string;
  scientificPrincipleEn: string;
  acceptanceCriteriaAr: string;
  acceptanceCriteriaEn: string;
  associatedVideoId?: string;
}

export interface InstrumentRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  techniqueAr: string;
  techniqueEn: string;
  taglineAr: string;
  taglineEn: string;
  descriptionAr: string;
  descriptionEn: string;
  primaryAssignedRoomId: string;
  operationalRangeAr: string;
  operationalRangeEn: string;
  components: ComponentAnatomy[];
  troubleshootingMatrix: DetailedTroubleCase[];
}

export interface LaboratoryRoomRecord {
  id: string;
  code: string; // e.g. "CH-ROOM-01"
  nameAr: string;
  nameEn: string;
  shortTagAr: string;
  sectorId: LaboratorySectorId;
  operationalPurposeAr: string;
  operationalPurposeEn: string;
  environmentalCriteria: {
    temperature: string;
    humidity: string;
    airExchangeRate: string;
    differentialPressure: string;
    cleanlinessGrade: string;
  };
  installedInstrumentIds: string[];
  installedAuxiliaryEquipmentsAr: string[];
  installedAuxiliaryEquipmentsEn: string[];
  compendialTests: StandardCompendialTest[];
  educationalVideos: EducationalVideo[];
}

export interface LaboratorySectorRecord {
  id: LaboratorySectorId;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  standardsCount: number;
  governingStandards: string[];
  accentColor: string;
  rooms: LaboratoryRoomRecord[];
}

export interface CentralLabDatabaseSchema {
  version: string;
  lastUpdated: string;
  sectors: LaboratorySectorRecord[];
  instruments: Record<string, InstrumentRecord>;
}
