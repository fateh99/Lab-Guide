export type CategoryThemeId = 
  | 'general_qc'
  | 'genetic_molecular'
  | 'medical_clinical'
  | 'food_analysis'
  | 'pharmaceutical'
  | 'petrochemical'
  | 'environmental';

export interface CategoryTheme {
  id: CategoryThemeId;
  nameEn: string;
  nameAr: string;
  primary: string;
  accent: string;
  softBg: string;
  glow: string;
}

export type ComponentRoleType = 'core' | 'optional_config';

export type InfoCategoryKey =
  | 'definition'
  | 'function'
  | 'importance'
  | 'types'
  | 'how_it_works'
  | 'main_parts'
  | 'materials'
  | 'common_problems'
  | 'failure_symptoms'
  | 'effect_on_results'
  | 'maintenance'
  | 'safety'
  | 'related_components'
  | 'reference_sources'
  | (string & {});

export interface TroubleshootingEntry {
  problem: string;
  problemAr?: string;
  possibleCauses: string[];
  possibleCausesAr?: string[];
  consequences: string[];
  consequencesAr?: string[];
  verificationSteps: string[];
  verificationStepsAr?: string[];
}

export interface InformationSection {
  id: InfoCategoryKey;
  labelEn?: string;
  labelAr?: string;
  iconName?: string;
  titleEn: string;
  titleAr: string;
  briefEn?: string;
  briefAr?: string;
  explanationEn?: string;
  explanationAr?: string;
  contentEn?: string;
  contentAr?: string;
  visualType?: 'schematic_diagram' | 'types_grid' | 'troubleshooting_table' | 'cross_section' | 'fluid_flow';
  visualData?: any;
  bulletPointsEn?: string[];
  bulletPointsAr?: string[];
  troubleshooting?: TroubleshootingEntry[];
  sources?: string[];
}

export interface CircularHotspot {
  id: string;
  x: number; // 0.0 to 1.0 on structural map
  y: number; // 0.0 to 1.0 on structural map
  componentId: string;
  labelEn: string;
  labelAr: string;
  roleType: ComponentRoleType;
}

export interface Component {
  id: string;
  nameEn: string;
  nameAr: string;
  subtitleEn: string;
  subtitleAr: string;
  roleType: ComponentRoleType;
  visualKey:
    | 'pump_module'
    | 'pump_head'
    | 'plunger'
    | 'pump_seal'
    | 'column'
    | 'detector'
    | 'flow_cell'
    | 'autosampler'
    | 'degasser'
    | 'column_oven'
    | 'mixer'
    | 'mobile_phase'
    | 'waste_system'
    | 'workstation'
    | 'carrier_gas'
    | 'epc_controller'
    | 'gc_injector'
    | 'gc_autosampler'
    | 'capillary_column'
    | 'fid_detector'
    | 'tcd_ms_detector'
    | 'electrometer_data'
    | 'ic_eluent_reservoir'
    | 'eluent_generator'
    | 'peek_pump'
    | 'peek_pump_head'
    | 'ic_autosampler'
    | 'guard_column'
    | 'ic_column'
    | 'ic_suppressor'
    | 'carbonate_removal'
    | 'conductivity_detector'
    | 'ic_waste_recycle'
    | 'ic_workstation'
    | (string & {});
  descriptionEn: string;
  descriptionAr: string;
  informationSections: InformationSection[];
  technicalSpecs?: Record<string, string | number>;
  specifications?: Array<{ keyEn: string; keyAr: string; valueEn: string; valueAr: string }>;
  componentId?: string;
  subComponentIds?: string[];
  parentComponentId?: string;
  mechanicalAnimation?: boolean; // Firestore property: whether 2.5D animation layer is enabled
  disableMechanicalAnimation?: boolean; // Admin setting override: toggle off 2.5D mechanical motion animation
}

export interface RamanTypeOverview {
  typeName: string;
  badge: string;
  principle: string;
  mainUseCases: string;
}

export interface TroubleshootingMatrixItem {
  faultNameEn: string;
  faultNameAr: string;
  rootCauseEn: string;
  rootCauseAr: string;
  analyticalImpactEn: string;
  analyticalImpactAr: string;
  correctiveActionEn: string;
  correctiveActionAr: string;
}

export type FormulaNode =
  | { type: 'var'; id: string; symbol: string; sub?: string; sup?: string }
  | { type: 'num'; value: string }
  | { type: 'op'; value: string }
  | { type: 'func'; name: string; arg: FormulaNode[] }
  | { type: 'frac'; num: FormulaNode[]; den: FormulaNode[] }
  | { type: 'sqrt'; arg: FormulaNode[] }
  | { type: 'group'; arg: FormulaNode[]; sup?: string };

export interface EquationVariableSpec {
  id: string;
  symbol: string;
  sub?: string;
  nameAr: string;
  nameEn: string;
  unit: string;
  scientificMeaningAr: string;
  scientificMeaningEn: string;
  impactOnResultAr: string;
  impactOnResultEn: string;
  isControllable?: boolean;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
}

export interface EquationCalculatorConfig {
  resultSymbol: string;
  resultSub?: string;
  resultLabelAr: string;
  resultLabelEn: string;
  resultUnit: string;
  decimals: number;
  formulaKey: string;
  gaugeMin: number;
  gaugeMax: number;
  passRule: {
    type: 'gte' | 'lte' | 'range';
    min?: number;
    max?: number;
    passTextAr: string;
    passTextEn: string;
    failTextAr: string;
    failTextEn: string;
    standardRef: string;
  };
}

export interface InstrumentEquationSpec {
  id: string;
  titleAr: string;
  titleEn: string;
  compendialRef: string;
  summaryAr: string;
  summaryEn: string;
  lhs: FormulaNode[];
  rhs: FormulaNode[];
  variables: EquationVariableSpec[];
  calculator: EquationCalculatorConfig;
}

export interface Instrument {
  id: string;
  nameEn: string;
  nameAr: string;
  techniqueEn: string;
  techniqueAr: string;
  taglineEn: string;
  taglineAr: string;
  descriptionEn: string;
  descriptionAr: string;
  workflowStepsEn: string[];
  workflowStepsAr: string[];
  components: Component[];
  structuralHotspots: CircularHotspot[];
  typesOverviewEn?: RamanTypeOverview[];
  typesOverviewAr?: RamanTypeOverview[];
  troubleshootingMatrix?: TroubleshootingMatrixItem[];
  analyticalEquations?: InstrumentEquationSpec[];
  componentCount?: number;
}


