// Laboratory and Facility Architecture Models for LAB GUIDE

export type LaboratoryType =
  | 'chemical'
  | 'physical'
  | 'microbiology'
  | 'medical'
  | 'genetic'
  | 'pharma'
  | 'food'
  | 'petrochemical'
  | 'environmental'
  | 'cosmetics';

export interface IndustryDiscrepancy {
  industryId: string;
  industryNameAr: string;
  industryNameEn: string;
  status: 'mandatory' | 'optional' | 'absent' | 'modified';
  explanationAr: string;
  explanationEn: string;
}

export interface LaboratoryRoomPosition3D {
  x: number;
  z: number;
  width: number;
  depth: number;
  color: string;
  accentColor: string;
  wallHeight?: number;
}

export interface LaboratoryRoom {
  id: string;
  code: string; // e.g. "CH-ROOM-01"
  nameAr: string;
  nameEn: string;
  shortTagAr: string;
  functionAr: string;
  functionEn: string;
  assignedInstrumentIds: string[];
  keyEquipmentsListAr: string[];
  keyEquipmentsListEn: string[];
  industryDiscrepancies: IndustryDiscrepancy[];
  roomPosition3D: LaboratoryRoomPosition3D;
  safetyClassAr: string;
  safetyClassEn: string;
  pressureDifferentialPa?: number;
  zoneClassification?: 'non_sterile' | 'clean' | 'black' | 'grey' | 'white';
  isAirlockProtected?: boolean;
  environmentalCriteriaAr: {
    temperature: string;
    humidity: string;
    airExchangeRate: string;
    cleanlinessClass?: string;
  };
}

export interface StandardReference {
  code: string;
  title: string;
  organization: string; // USP, EP, ISO, ASTM, ICH, WHO
}

export interface LaboratorySpecification {
  definitionAr: string;
  definitionEn: string;
  purposeAr: string;
  purposeEn: string;
  primaryFunctionsAr: string[];
  primaryFunctionsEn: string[];
  sampleTypesAr: string[];
  sampleTypesEn: string[];
  keyTestsAr: string[];
  keyTestsEn: string[];
  infrastructureAr: {
    hvac: string;
    temperatureAndHumidity: string;
    inertGasesAndVenting: string;
    safetyFeatures: string[];
    flooringAndSurfaces: string;
    electricalAndWater: string;
  };
  standardsAndPharmacopeias: StandardReference[];
}

export interface AnalyticalTechnique {
  id: string;
  nameAr: string;
  nameEn: string;
  iconName: string;
  descriptionAr: string;
  descriptionEn: string;
  instrumentIds: string[];
}

export interface Laboratory {
  id: string;
  type: LaboratoryType;
  nameAr: string;
  nameEn: string;
  iconName: string;
  badgeAr: string;
  shortDescriptionAr: string;
  shortDescriptionEn: string;
  isPrimaryPrototype: boolean;
  isReady3D: boolean;
  roomsCount: number;
  rooms: LaboratoryRoom[];
  specifications: LaboratorySpecification;
}

export interface CompendialTest {
  id: string;
  nameAr: string;
  nameEn: string;
  techniqueId: string;
  instrumentId?: string;
  roomId?: string;
  chapterCode: string;
  standardOrg: string;
  sampleTypeAr: string;
  sampleTypeEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

