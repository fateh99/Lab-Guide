import React, { useState, useEffect } from 'react';
import {
  Globe,
  Sparkles,
  ShieldCheck,
  Lock,
  Sun,
  Moon,
  FlaskConical,
  Flame,
  Zap,
  Layers,
  ChevronRight,
  ChevronLeft,
  Droplets,
  Radio,
  Activity,
  ChevronDown,
  Scale,
  RotateCw,
  RotateCcw,
  Building2,
  FileText,
  Box,
  Filter,
  Check,
  ArrowRight,
  ArrowLeft,
  Atom,
  Eye,
  Biohazard,
  Thermometer,
  Wind,
  Microscope,
  Dna,
} from 'lucide-react';
import { Instrument, CategoryTheme } from '../types/models';
import { LaboratoryRoom } from '../types/laboratoryModels';
import { LABORATORIES_DATA, ANALYTICAL_TECHNIQUES } from '../data/laboratoriesData';
import {
  GENETICS_SUBCATEGORY_NAME_AR,
  GENETICS_SUBCATEGORY_NAME_EN,
  MEDICAL_MAIN_SECTION_NAME_AR,
  MEDICAL_MAIN_SECTION_NAME_EN,
  getAutoExpandedGeneticsInstrumentIds,
  isGeneticsMolecularInstrument,
} from '../utils/taxonomyHelpers';

interface Props {
  currentLevel: 1 | 2 | 3 | 4;
  currentInstrumentId?: string;
  allInstruments?: Instrument[];
  onSelectInstrument?: (id: string) => void;
  theme: CategoryTheme;
  isArabic: boolean;
  isAdmin: boolean;
  isDarkMode: boolean;
  onSelectTheme?: (theme: CategoryTheme) => void;
  onToggleLanguage: () => void;
  onToggleDarkMode: () => void;
  onOpenAdmin: () => void;
  onSelectLevel: (level: 1 | 2 | 3 | 4) => void;
  onOpenComparison?: () => void;

  // New Laboratory and Facility Props
  currentLabId?: string;
  onSelectLaboratory?: (labId: string) => void;
  currentRoom?: LaboratoryRoom | null;
  viewScope?: 'laboratory' | 'instrument';
  onSetViewScope?: (scope: 'laboratory' | 'instrument') => void;
  onOpenLabSpecs?: () => void;
  selectedTechniqueId?: string | null;
  onSelectTechnique?: (techniqueId: string | null) => void;
}

export const NavigationHeader: React.FC<Props> = ({
  currentLevel,
  currentInstrumentId = 'generic_hplc',
  allInstruments = [],
  onSelectInstrument,
  isArabic,
  isAdmin,
  isDarkMode,
  onToggleLanguage,
  onToggleDarkMode,
  onOpenAdmin,
  onSelectLevel,
  onOpenComparison,
  currentLabId = 'chemical_lab',
  onSelectLaboratory,
  currentRoom = null,
  viewScope = 'laboratory',
  onSetViewScope,
  onOpenLabSpecs,
  selectedTechniqueId = null,
  onSelectTechnique,
}) => {
  const [showMoreLabsDropdown, setShowMoreLabsDropdown] = useState(false);
  const [showTechniquesDropdown, setShowTechniquesDropdown] = useState(false);

  // Current Laboratory
  const currentLab = LABORATORIES_DATA.find((l) => l.id === currentLabId) || LABORATORIES_DATA[0];

  // Base built-in Chromatography items
  const baseChromatographyItems = [
    {
      id: 'generic_hplc',
      shortName: 'HPLC',
      badge: '400 bar',
      nameAr: 'كروماتوغرافيا السائل عالية الأداء (HPLC 1260)',
      nameEn: 'Conventional HPLC 1260 (400 bar)',
      icon: FlaskConical,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-700 dark:text-cyan-300 ring-sky-400/30',
      techniqueId: 'chromatography',
    },
    {
      id: 'generic_uhplc',
      shortName: 'UHPLC',
      badge: '1500 bar',
      nameAr: 'كروماتوغرافيا السائل فائقة الأداء (UHPLC 1290 / Vanquish)',
      nameEn: 'Ultra-High Performance Liquid Chromatography (1500 bar)',
      icon: Zap,
      accentColor: 'text-cyan-400',
      activeRing: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 border-cyan-300 ring-cyan-400/40',
      techniqueId: 'chromatography',
    },
    {
      id: 'generic_gc',
      shortName: 'GC',
      badge: isArabic ? 'غازي' : 'Gas',
      nameAr: 'كروماتوغرافيا الغاز (GC 8890)',
      nameEn: 'Gas Chromatography (GC 8890)',
      icon: Flame,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'chromatography',
    },
    {
      id: 'generic_ic',
      shortName: 'IC',
      badge: isArabic ? 'أيوني' : 'Ion',
      nameAr: 'كروماتوغرافيا الأيونات (IC HPIC)',
      nameEn: 'Ion Chromatography (IC HPIC)',
      icon: Droplets,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'chromatography',
    },
    {
      id: 'generic_gc_ms',
      shortName: 'GC-MS',
      badge: 'EI 70eV',
      nameAr: 'كروماتوغرافيا الغاز ومطياف الكتلة (GC-MS Quadrupole)',
      nameEn: 'Gas Chromatography–Mass Spectrometry (GC-MS Quad)',
      icon: Flame,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'mass_spectrometry',
    },
    {
      id: 'generic_lc_ms_ms',
      shortName: 'LC-MS/MS',
      badge: 'QQQ MRM',
      nameAr: 'كروماتوغرافيا السائل ومطياف الكتلة الثلاثي (LC-MS/MS QQQ)',
      nameEn: 'Triple Quadrupole Liquid Chromatography–Mass Spectrometry (LC-MS/MS)',
      icon: Zap,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'mass_spectrometry',
    },
  ];

  // Base built-in Spectroscopy items
  const baseSpectroscopyItems = [
    {
      id: 'generic_uv_vis',
      shortName: 'UV-Vis',
      badge: '190-1100 nm',
      nameAr: 'مقياس الطيف الضوئي للأشعة المرئية وفوق البنفسجية (UV-Vis Spectrophotometer)',
      nameEn: 'UV-Vis Spectrophotometer (Double-Beam)',
      icon: Sun,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_ftir',
      shortName: 'FTIR',
      badge: '4000-400 cm⁻¹',
      nameAr: 'مقياس طيف الأشعة تحت الحمراء (FTIR Spectrometer)',
      nameEn: 'FTIR Spectrometer (Fourier Transform Infrared)',
      icon: Radio,
      accentColor: 'text-purple-500',
      activeRing: 'border-purple-400 text-purple-600 dark:text-purple-300 ring-purple-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_aas',
      shortName: 'AAS',
      badge: isArabic ? 'امتصاص ذري' : 'Atomic Abs',
      nameAr: 'جهاز الامتصاص الذري (AAS - Atomic Absorption Spectrometer)',
      nameEn: 'Atomic Absorption Spectrometer (AAS)',
      icon: Flame,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_icp',
      shortName: 'ICP-OES / MS',
      badge: isArabic ? 'بلازما وكتلة' : 'Plasma & MS',
      nameAr: 'جهاز البلازما المقترنة بالحث (ICP-OES / ICP-MS) للتحليل العنصري',
      nameEn: 'Inductively Coupled Plasma (ICP-OES / ICP-MS)',
      icon: Sparkles,
      accentColor: 'text-fuchsia-500',
      activeRing: 'border-fuchsia-400 text-fuchsia-600 dark:text-fuchsia-300 ring-fuchsia-400/30',
      techniqueId: 'mass_spectrometry',
    },
    {
      id: 'generic_raman',
      shortName: 'RAMAN',
      badge: '532/785nm',
      nameAr: 'مطيافية رامان المجهرية التشتتية (Confocal Raman Spectrometer)',
      nameEn: 'Confocal Dispersive Raman Spectrometer',
      icon: Radio,
      accentColor: 'text-rose-500',
      activeRing: 'border-rose-400 text-rose-600 dark:text-rose-300 ring-rose-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_xrf_analyzer',
      shortName: 'ED-XRF',
      badge: 'Na–U ppm',
      nameAr: 'مطياف الأشعة السينية الفلورية مشتت الطاقة (ED-XRF)',
      nameEn: 'Energy-Dispersive X-Ray Fluorescence Spectrometer (ED-XRF)',
      icon: Zap,
      accentColor: 'text-violet-500',
      activeRing: 'border-violet-400 text-violet-600 dark:text-violet-300 ring-violet-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_octane_cetane_analyzer',
      shortName: isArabic ? 'الأوكتان والسيتان' : 'Octane / Cetane',
      badge: 'ASTM D2699',
      nameAr: 'محلل رقم الأوكتان والسيتان الطيفي للوقود (NIR Octane/Cetane)',
      nameEn: 'Near-Infrared Fuel Octane & Cetane Number Analyzer',
      icon: Sparkles,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_mercury_analyzer',
      shortName: isArabic ? 'مطياف الزئبق CVAFS' : 'Mercury CVAFS',
      badge: 'EPA 1631',
      nameAr: 'محلل الزئبق النزر بالفلورة الذرية للبخار البارد (CVAFS)',
      nameEn: 'Cold-Vapor Atomic Fluorescence Mercury Analyzer (CVAFS)',
      icon: Sparkles,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'elemental_analysis',
    },
    {
      id: 'generic_nir_food_analyzer',
      shortName: isArabic ? 'مطياف FT-NIR الغذائي' : 'FT-NIR Food',
      badge: 'ISO 12099',
      nameAr: 'مطياف الأشعة تحت الحمراء القريبة للأغذية والحبوب (FT-NIR)',
      nameEn: 'FT-NIR Rapid Food, Grain & Dairy Composition Analyzer',
      icon: Sparkles,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'spectroscopy',
    },
  ];

  // Base built-in Physical Testing items
  const basePhysicalTestingItems = [
    {
      id: 'generic_dissolution',
      shortName: isArabic ? 'الانحلال' : 'Dissolution',
      badge: 'USP <711>',
      nameAr: 'جهاز فحص الانحلال والذوبان الدوائي (USP Dissolution Tester)',
      nameEn: 'USP Dissolution Tester (Apparatus 1 & 2)',
      icon: Activity,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_hardness',
      shortName: isArabic ? 'الصلابة' : 'Hardness',
      badge: '800 N',
      nameAr: 'جهاز فحص صلابة وأبعاد الأقراص الدوائية (Tablet Hardness Tester)',
      nameEn: 'Multi-Parameter Tablet Hardness & Dimensions Tester',
      icon: Scale,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_viscometer',
      shortName: isArabic ? 'اللزوجة' : 'Viscometer',
      badge: 'Rotational',
      nameAr: 'جهاز قياس اللزوجة والانسيابية الدوراني (Rotational Viscometer)',
      nameEn: 'Rotational Digital Viscometer & Rheometer',
      icon: RotateCw,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_particle_size',
      shortName: isArabic ? 'حجم الجسيمات' : 'Particle Size',
      badge: '0.01-3500µm',
      nameAr: 'جهاز قياس حجم الجسيمات بالحيود الليزري (Particle Size Analyzer)',
      nameEn: 'Laser Diffraction Particle Size Analyzer',
      icon: Sparkles,
      accentColor: 'text-purple-500',
      activeRing: 'border-purple-400 text-purple-600 dark:text-purple-300 ring-purple-400/30',
      techniqueId: 'microscopy',
    },
    {
      id: 'generic_disintegration',
      shortName: isArabic ? 'التفكك' : 'Disintegration',
      badge: 'USP <701>',
      nameAr: 'جهاز فحص زمن تفكك الأقراص الدوائية (Disintegration Tester)',
      nameEn: 'Tablet & Capsule Disintegration Tester',
      icon: Activity,
      accentColor: 'text-teal-500',
      activeRing: 'border-teal-400 text-teal-600 dark:text-teal-300 ring-teal-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_friability',
      shortName: isArabic ? 'الهشاشة' : 'Friability',
      badge: 'USP <1216>',
      nameAr: 'جهاز فحص هشاشة وتفتت الأقراص الدوائية (Tablet Friability Tester)',
      nameEn: 'Dual-Drum Roche Tablet Friability Tester',
      icon: Scale,
      accentColor: 'text-rose-500',
      activeRing: 'border-rose-400 text-rose-600 dark:text-rose-300 ring-rose-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_density_refractometer',
      shortName: isArabic ? 'الكثافة والانكسار' : 'Density & RI',
      badge: 'Dual-Cell',
      nameAr: 'مقياس الكثافة ومعامل الانكسار الرقمي (Density Meter & Refractometer)',
      nameEn: 'Digital Density Meter & Automatic Refractometer',
      icon: Droplets,
      accentColor: 'text-blue-500',
      activeRing: 'border-blue-400 text-blue-600 dark:text-blue-300 ring-blue-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_melting_point',
      shortName: isArabic ? 'الانصهار' : 'Melting Point',
      badge: '400 °C',
      nameAr: 'جهاز قياس نقطة الانصهار الآلي المتقدم (Automatic Melting Point Apparatus)',
      nameEn: 'Video Optical Melting Point Apparatus',
      icon: Flame,
      accentColor: 'text-orange-500',
      activeRing: 'border-orange-400 text-orange-600 dark:text-orange-300 ring-orange-400/30',
      techniqueId: 'thermal_analysis',
    },
    {
      id: 'generic_media_degasser',
      shortName: isArabic ? 'نزع الغازات' : 'Degasser',
      badge: 'USP <1092>',
      nameAr: 'وحدة تحضير ونزع غازات أوساط الانحلال (Dissolution Media Degasser)',
      nameEn: 'Dissolution Media Heater & Vacuum Degasser (USP <1092>)',
      icon: Droplets,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_polarimeter',
      shortName: isArabic ? 'الاستقطاب' : 'Polarimeter',
      badge: 'USP <781>',
      nameAr: 'مقياس الاستقطاب الضوئي الرقمي الآلي (Optical Polarimeter)',
      nameEn: 'Automatic Digital Optical Polarimeter (589 nm)',
      icon: Eye,
      accentColor: 'text-indigo-500',
      activeRing: 'border-indigo-400 text-indigo-600 dark:text-indigo-300 ring-indigo-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_tapped_density_sieve',
      shortName: isArabic ? 'الكثافة المطروقة والمناخل' : 'Tapped & Sieve',
      badge: 'USP <616>',
      nameAr: 'جهاز الكثافة المطروقة وهزاز المناخل التحليلية 3D',
      nameEn: 'Tapped Density Volumeter & 3D Analytical Sieve Shaker',
      icon: Layers,
      accentColor: 'text-violet-500',
      activeRing: 'border-violet-400 text-violet-600 dark:text-violet-300 ring-violet-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_vacuum_leak_tester',
      shortName: isArabic ? 'فحص التسرب' : 'Leak Tester',
      badge: 'USP <1207>',
      nameAr: 'جهاز فحص التسرب بالتفريغ وصبغة الميثيلين (Vacuum Leak Tester)',
      nameEn: 'Vacuum & Methylene Blue Blister/Vial Leak Tester',
      icon: ShieldCheck,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_water_activity_meter',
      shortName: isArabic ? 'النشاط المائي' : 'Water Activity',
      badge: 'USP <1112>',
      nameAr: 'جهاز قياس النشاط المائي بالمرآة المبرّدة (aw)',
      nameEn: 'Chilled-Mirror Dew-Point Water Activity Meter (aw)',
      icon: Droplets,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_capillary_viscometer',
      shortName: isArabic ? 'اللزوجة الشعرية' : 'Cap. Viscometer',
      badge: 'ASTM D445',
      nameAr: 'مقياس اللزوجة الكينماتيكية الشعري الآلي (أوبيلودي)',
      nameEn: 'Automated Ubbelohde Kinematic Capillary Viscometer',
      icon: Activity,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_osmometer',
      shortName: isArabic ? 'الأسمولية' : 'Osmometer',
      badge: 'USP <785>',
      nameAr: 'مقياس الأسمولية بخفض نقطة التجمد (Micro-Osmometer)',
      nameEn: 'Freezing-Point Depression Micro-Osmometer',
      icon: Thermometer,
      accentColor: 'text-blue-500',
      activeRing: 'border-blue-400 text-blue-600 dark:text-blue-300 ring-blue-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_powder_flow_tester',
      shortName: isArabic ? 'انسياب المساحيق' : 'Powder Flow',
      badge: 'USP <1174>',
      nameAr: 'جهاز انسيابية المساحيق وزاوية الراحة',
      nameEn: 'Powder Flowability, Orifice & Angle of Repose Tester',
      icon: Layers,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_helium_pycnometer',
      shortName: isArabic ? 'بيكنوميتر الهيليوم' : 'He Pycnometer',
      badge: 'USP <699>',
      nameAr: 'بيكنوميتر إزاحة غاز الهيليوم للكثافة الحقيقية',
      nameEn: 'Gas Displacement Helium True Density Pycnometer',
      icon: Sparkles,
      accentColor: 'text-indigo-500',
      activeRing: 'border-indigo-400 text-indigo-600 dark:text-indigo-300 ring-indigo-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_subvisible_particle_counter',
      shortName: isArabic ? 'جسيمات الحقن HIAC' : 'Particle HIAC',
      badge: 'USP <788>',
      nameAr: 'عدّاد الجسيمات دون المرئية بحجب الضوء (HIAC)',
      nameEn: 'Light Obscuration Sub-Visible Particle Counter (HIAC)',
      icon: Activity,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'microscopy',
    },
    {
      id: 'generic_torque_seal_tester',
      shortName: isArabic ? 'العزم واللحام' : 'Torque & Peel',
      badge: 'ASTM F88',
      nameAr: 'جهاز عزم الأغطية وقشر اللحام وسماكة الرقائق',
      nameEn: 'Digital Cap Torque, Peel/Seal Strength & Foil Micrometer',
      icon: ShieldCheck,
      accentColor: 'text-teal-500',
      activeRing: 'border-teal-400 text-teal-600 dark:text-teal-300 ring-teal-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_pour_cloud_point',
      shortName: isArabic ? 'الانسكاب والتغيم' : 'Pour/Cloud/CFPP',
      badge: 'ASTM D97/D6371',
      nameAr: 'جهاز نقطة الانسكاب والتغيم والانسداد البارد للوقود',
      nameEn: 'Automated Pour Point, Cloud Point & CFPP Cryo Analyzer',
      icon: Flame,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'thermal_analysis',
    },
    {
      id: 'generic_rvp_vapor_pressure',
      shortName: isArabic ? 'ضغط البخار RVP' : 'Mini-RVP D5191',
      badge: 'ASTM D5191',
      nameAr: 'محلل ضغط البخار الجاف للوقود والنفط الخام (Mini-RVP)',
      nameEn: 'Mini-Method Reid Vapor Pressure Analyzer (DVPE)',
      icon: Activity,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_texture_analyzer',
      shortName: isArabic ? 'القوام TPA' : 'Texture TPA',
      badge: 'ISO 11036',
      nameAr: 'محلل القوام والخواص الريولوجية للأغذية والجيلاتين (TPA / Bloom)',
      nameEn: 'Food & Gel Texture Profile Analyzer (TPA / Bloom Strength)',
      icon: Activity,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_headspace_gas_analyzer',
      shortName: isArabic ? 'غاز التغليف MAP' : 'MAP O2/CO2',
      badge: 'ASTM F2714',
      nameAr: 'محلل غازات الفراغ الرأسي في عبوات التغليف المعدل (MAP O₂/CO₂)',
      nameEn: 'MAP Packaging Headspace O₂/CO₂ Gas Analyzer',
      icon: ShieldCheck,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_franz_diffusion_tester',
      shortName: isArabic ? 'خلايا فرانز IVRT' : 'Franz IVRT/IVPT',
      badge: 'USP <1724>',
      nameAr: 'جهاز خلايا فرانز الآلي لتحرر المستحضرات الموضعية والنفاذية (IVRT/IVPT)',
      nameEn: 'Automated 6-Cell Franz Vertical Diffusion System (IVRT/IVPT)',
      icon: Droplets,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_dsc_thermal_analyzer',
      shortName: isArabic ? 'المسح الحراري DSC' : 'Modulated DSC',
      badge: 'USP <891>',
      nameAr: 'جهاز المسح الحراري التفاضلي للانصهار والتبلور (DSC Analyzer)',
      nameEn: 'Differential Scanning Calorimeter (Modulated DSC)',
      icon: Flame,
      accentColor: 'text-orange-500',
      activeRing: 'border-orange-400 text-orange-600 dark:text-orange-300 ring-orange-400/30',
      techniqueId: 'thermal_analysis',
    },
    {
      id: 'generic_dls_zeta_analyzer',
      shortName: isArabic ? 'النانومترية DLS/Zeta' : 'DLS & Zeta',
      badge: 'USP <432>',
      nameAr: 'محلل تشتت الضوء الديناميكي والجهد السطحي للجسيمات النانوية (DLS/Zeta)',
      nameEn: 'Dynamic Light Scattering & Zeta Potential Analyzer (DLS/ELS)',
      icon: Atom,
      accentColor: 'text-violet-500',
      activeRing: 'border-violet-400 text-violet-600 dark:text-violet-300 ring-violet-400/30',
      techniqueId: 'physical_properties',
    },
  ];

  // Base built-in Balances items
  const baseBalancesItems = [
    {
      id: 'generic_analytical_balance',
      shortName: isArabic ? 'الميزان التحليلي' : 'Balance',
      badge: '0.1 mg',
      nameAr: 'الميزان التحليلي الدقيق (High-Precision Analytical Balance)',
      nameEn: 'Analytical Balance (Semi-Micro & Analytical)',
      icon: Scale,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'electrochemistry',
    },
    {
      id: 'generic_weight_variation_balance',
      shortName: isArabic ? 'تجانس الوزن' : 'Weight Var.',
      badge: 'USP <905>',
      nameAr: 'ميزان فحص تجانس أوزان المضغوطات والكبسولات (Weight Variation)',
      nameEn: 'Tablet & Capsule Weight Variation IPC Balance (USP <905>)',
      icon: Scale,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'physical_properties',
    },
  ];

  // Base built-in Sample Preparation items
  const baseSamplePrepItems = [
    {
      id: 'generic_fume_hood',
      shortName: isArabic ? 'سحب الأبخرة' : 'Fume Hood',
      badge: '0.5 m/s',
      nameAr: 'خزانة سحب الأبخرة الكيميائية (Chemical Fume Hood)',
      nameEn: 'Chemical Fume Hood & Solvent Exhaust Station',
      icon: ShieldCheck,
      accentColor: 'text-teal-500',
      activeRing: 'border-teal-400 text-teal-600 dark:text-teal-300 ring-teal-400/30',
      techniqueId: 'sample_prep',
    },
    {
      id: 'generic_centrifuge',
      shortName: isArabic ? 'طرد مركزي' : 'Centrifuge',
      badge: '15,000 RPM',
      nameAr: 'جهاز الطرد المركزي المبرد عالي السرعة (Refrigerated Centrifuge)',
      nameEn: 'High-Speed Refrigerated Centrifuge (15,000 RPM)',
      icon: RotateCw,
      accentColor: 'text-indigo-500',
      activeRing: 'border-indigo-400 text-indigo-600 dark:text-indigo-300 ring-indigo-400/30',
      techniqueId: 'sample_prep',
    },
    {
      id: 'generic_ultrasonic_bath',
      shortName: isArabic ? 'أمواج فوق صوتية' : 'Sonicator',
      badge: '37 kHz',
      nameAr: 'حمام الموجات فوق الصوتية لإذابة العينات (Ultrasonic Bath)',
      nameEn: 'Digital Ultrasonic Sonicator & Degassing Bath (37/80 kHz)',
      icon: Activity,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'sample_prep',
    },
    {
      id: 'generic_spe_manifold',
      shortName: 'SPE',
      badge: '24-Port',
      nameAr: 'وحدة الاستخلاص بالطور الصلب بالتفريغ (SPE Vacuum Manifold)',
      nameEn: 'Solid-Phase Extraction (SPE) Vacuum Manifold System',
      icon: Filter,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'sample_prep',
    },
    {
      id: 'generic_rotary_evaporator',
      shortName: isArabic ? 'مبخر دوار' : 'Rotavap',
      badge: isArabic ? 'تفريغ' : 'Vacuum Rec',
      nameAr: 'المبخر الدوار لتركيز واسترجاع المذيبات (Rotary Evaporator)',
      nameEn: 'Precision Laboratory Rotary Evaporator & Solvent Recovery',
      icon: RotateCw,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'sample_prep',
    },
    {
      id: 'generic_vortex_mixer',
      shortName: isArabic ? 'خلاط دوامي' : 'Vortex',
      badge: '3000 RPM',
      nameAr: 'الخلاط الدوامي فائق السرعة للعينات (Vortex Mixer)',
      nameEn: 'High-Speed Multi-Tube Vortex Mixer (3000 RPM)',
      icon: Zap,
      accentColor: 'text-purple-500',
      activeRing: 'border-purple-400 text-purple-600 dark:text-purple-300 ring-purple-400/30',
      techniqueId: 'sample_prep',
    },
    {
      id: 'generic_soxhlet_fat_extractor',
      shortName: isArabic ? 'استخلاص سوكسليت' : 'Soxhlet Fat',
      badge: 'AOAC 920.39',
      nameAr: 'جهاز سوكسليت / راندال الآلي لاستخلاص الدهون والمذيبات',
      nameEn: 'Automated 6-Position Soxhlet / Randall Solvent Extractor',
      icon: FlaskConical,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'sample_prep',
    },
    {
      id: 'generic_turbidity_meter',
      shortName: isArabic ? 'العكارة NTU' : 'Turbidity',
      badge: 'EPA 180.1',
      nameAr: 'مقياس العكارة النفلومتري بزاوية 90° (NTU / FNU)',
      nameEn: 'Nephelometric 90° Scattering Turbidity Meter',
      icon: Droplets,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'sample_prep',
    },
    {
      id: 'generic_bomb_calorimeter',
      shortName: isArabic ? 'المسعر الأوكسجيني' : 'Calorimeter',
      badge: 'ASTM D240',
      nameAr: 'المسعر الحراري الأوكسجيني أيزوبيريبول (Bomb Calorimeter)',
      nameEn: 'Isoperibol Oxygen Bomb Calorimeter (HHV)',
      icon: Flame,
      accentColor: 'text-orange-500',
      activeRing: 'border-orange-400 text-orange-600 dark:text-orange-300 ring-orange-400/30',
      techniqueId: 'thermal_analysis',
    },
    {
      id: 'generic_flash_point_tester',
      shortName: isArabic ? 'نقطة الوميض' : 'Flash Point',
      badge: 'ASTM D93',
      nameAr: 'جهاز قياس نقطة الوميض بالكأس المغلق (Pensky-Martens)',
      nameEn: 'Automated Pensky-Martens Closed-Cup Flash Point Tester',
      icon: Flame,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'thermal_analysis',
    },
    {
      id: 'generic_astm_distillation',
      shortName: isArabic ? 'التقطير D86' : 'ASTM D86 Dist.',
      badge: 'ASTM D86',
      nameAr: 'جهاز التقطير الجوي الآلي للمشتقات النفطية (ASTM D86)',
      nameEn: 'Automated Atmospheric Distillation Analyzer (ASTM D86)',
      icon: Flame,
      accentColor: 'text-orange-500',
      activeRing: 'border-orange-400 text-orange-600 dark:text-orange-300 ring-orange-400/30',
      techniqueId: 'thermal_analysis',
    },
    {
      id: 'generic_cod_reactor_photometer',
      shortName: isArabic ? 'مفاعل COD والضوئي' : 'COD 150°C',
      badge: 'EPA 410.4',
      nameAr: 'مفاعل الأكسجين الكيميائي الممتص COD ومقياس الطيف الضوئي',
      nameEn: '24-Well Dual-Zone 150°C COD Thermoreactor & Barcode Photometer',
      icon: Flame,
      accentColor: 'text-orange-500',
      activeRing: 'border-orange-400 text-orange-600 dark:text-orange-300 ring-orange-400/30',
      techniqueId: 'electrochemistry',
    },
    {
      id: 'generic_bod_respirometer',
      shortName: isArabic ? 'جهاز BOD5' : 'BOD5 System',
      badge: 'ISO 5815',
      nameAr: 'مقياس التنفس المانومتري للأكسجين الحيوي الممتص (BOD5 20°C)',
      nameEn: '6-Channel Manometric BOD5 Respirometer & Incubator',
      icon: Droplets,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'electrochemistry',
    },
    {
      id: 'generic_jar_tester',
      shortName: isArabic ? 'التخثير Jar Test' : 'Jar Tester',
      badge: 'ASTM D2035',
      nameAr: 'جهاز فحص التخثير والترويب سداسي الأذرع (Jar Test 6-Paddle)',
      nameEn: '6-Paddle Flocculation & Coagulation Jar Tester',
      icon: Droplets,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'physical_properties',
    },
    {
      id: 'generic_fiber_analyzer',
      shortName: isArabic ? 'الألياف الخام' : 'Crude Fiber',
      badge: 'AOAC 978.10',
      nameAr: 'محلل الألياف الخام والغذائية الآلي (Weende / Van Soest)',
      nameEn: 'Automated Crude & Detergent Fiber Analyzer (AOAC 978.10)',
      icon: FlaskConical,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'elemental_analysis',
    },
    {
      id: 'generic_rancimat_stability',
      shortName: isArabic ? 'ثبات الزيوت Rancimat' : 'Rancimat OSI',
      badge: 'ISO 6886',
      nameAr: 'محلل الثبات التأكسدي للزيوت والدهون (Rancimat 8-Ch)',
      nameEn: '8-Channel Accelerated Oil & Fat Oxidative Stability Analyzer (Rancimat)',
      icon: Flame,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'thermal_analysis',
    },
  ];

  // Base built-in Medical & Clinical Diagnostic items
  const baseMedicalDiagnosticItems = [
    {
      id: 'generic_cbc_hematology',
      shortName: isArabic ? 'تعداد الدم CBC' : 'CBC 5-Diff',
      badge: 'Flow Cytom.',
      nameAr: 'محلل أمراض الدم الآلي الخماسي (5-Part Diff CBC Hematology)',
      nameEn: 'Automated 5-Part Differential CBC Hematology Analyzer',
      icon: Biohazard,
      accentColor: 'text-rose-500',
      activeRing: 'border-rose-400 text-rose-600 dark:text-rose-300 ring-rose-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_coagulation_analyzer',
      shortName: isArabic ? 'تخثر الدم' : 'Coagulation',
      badge: 'PT / aPTT',
      nameAr: 'محلل تخثر الدم الآلي (PT / INR / aPTT / D-Dimer)',
      nameEn: 'Automated Optical/Mechanical Coagulation Analyzer',
      icon: Droplets,
      accentColor: 'text-red-500',
      activeRing: 'border-red-400 text-red-600 dark:text-red-300 ring-red-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_clinical_chemistry',
      shortName: isArabic ? 'الكيمياء السريرية' : 'Clin. Chem',
      badge: '800 T/H',
      nameAr: 'محلل الكيمياء السريرية الآلي عالي الإنتاجية',
      nameEn: 'High-Throughput Photometric Clinical Chemistry Analyzer',
      icon: FlaskConical,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_clia_elisa_analyzer',
      shortName: isArabic ? 'المناعة CLIA' : 'CLIA/ELISA',
      badge: 'Immunoassay',
      nameAr: 'محلل المقايسة المناعية الكيميائية الضوئية (CLIA / ELISA)',
      nameEn: 'Chemiluminescence Immunoassay (CLIA) & ELISA Workstation',
      icon: Sparkles,
      accentColor: 'text-violet-500',
      activeRing: 'border-violet-400 text-violet-600 dark:text-violet-300 ring-violet-400/30',
      techniqueId: 'spectroscopy',
    },
    {
      id: 'generic_abg_ise_analyzer',
      shortName: isArabic ? 'غازات الدم ABG' : 'ABG / ISE',
      badge: 'STAT 60s',
      nameAr: 'محلل غازات الدم والشوارد الانتقائية (ABG & ISE)',
      nameEn: 'Arterial Blood Gas, CO-Oximetry & ISE Analyzer',
      icon: Activity,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'electrochemistry',
    },
    {
      id: 'generic_dna_rna_extractor',
      shortName: isArabic ? 'استخلاص DNA/RNA' : 'DNA/RNA Ext.',
      badge: 'Mag-Bead',
      nameAr: 'جهاز الاستخلاص الآلي للحمض النووي (DNA/RNA Extractor)',
      nameEn: 'Automated Magnetic-Bead DNA/RNA Extraction System',
      icon: Atom,
      accentColor: 'text-purple-500',
      activeRing: 'border-purple-400 text-purple-600 dark:text-purple-300 ring-purple-400/30',
      techniqueId: 'genetics_molecular',
    },
    {
      id: 'generic_pcr_thermal_cycler',
      shortName: isArabic ? 'PCR المتدرج' : 'Gradient PCR',
      badge: '96-Well',
      nameAr: 'جهاز تفاعل البوليميراز المتسلسل المتدرج (Gradient PCR)',
      nameEn: '96-Well Gradient Endpoint PCR Thermal Cycler',
      icon: Dna,
      accentColor: 'text-fuchsia-500',
      activeRing: 'border-fuchsia-400 text-fuchsia-600 dark:text-fuchsia-300 ring-fuchsia-400/30',
      techniqueId: 'genetics_molecular',
    },
    {
      id: 'generic_qpcr_cycler',
      shortName: isArabic ? 'جهاز qPCR' : 'Real-Time qPCR',
      badge: '6-Channel',
      nameAr: 'جهاز تفاعل البوليميراز المتسلسل الكمي (Real-Time qPCR)',
      nameEn: '6-Channel Real-Time Quantitative PCR (qPCR) Cycler',
      icon: Zap,
      accentColor: 'text-pink-500',
      activeRing: 'border-pink-400 text-pink-600 dark:text-pink-300 ring-pink-400/30',
      techniqueId: 'genetics_molecular',
    },
    {
      id: 'generic_electrophoresis_system',
      shortName: isArabic ? 'الفصل الكهربائي' : 'Electrophoresis',
      badge: '300V / UV',
      nameAr: 'نظام الفصل والترحيل الكهربائي للأحماض النووية (Gel Electrophoresis)',
      nameEn: 'Horizontal Agarose Gel Electrophoresis & Transilluminator',
      icon: Layers,
      accentColor: 'text-indigo-500',
      activeRing: 'border-indigo-400 text-indigo-600 dark:text-indigo-300 ring-indigo-400/30',
      techniqueId: 'genetics_molecular',
    },
    {
      id: 'generic_ngs_sequencer',
      shortName: isArabic ? 'التسلسل NGS' : 'NGS Seq.',
      badge: 'SBS Q30',
      nameAr: 'جهاز التسلسل الجيني من الجيل التالي (Benchtop NGS Sequencer)',
      nameEn: 'Benchtop Next-Generation Sequencing System (NGS / SBS)',
      icon: Dna,
      accentColor: 'text-violet-500',
      activeRing: 'border-violet-400 text-violet-600 dark:text-violet-300 ring-violet-400/30',
      techniqueId: 'genetics_molecular',
    },
    {
      id: 'generic_nanodrop_fluorometer',
      shortName: isArabic ? 'النقاوة NanoDrop' : 'NanoDrop',
      badge: '1 µL UV/Flu',
      nameAr: 'مقياس الطيف الميكروي والنقاوة الوراثية (NanoDrop & Qubit Fluorometer)',
      nameEn: 'Microvolume UV-Vis Spectrophotometer & Qubit dsDNA Fluorometer',
      icon: Sparkles,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'genetics_molecular',
    },
    {
      id: 'generic_sanger_sequencer',
      shortName: isArabic ? 'سانغر 8-Cap' : 'Sanger CE',
      badge: '15 kV LIF',
      nameAr: 'محلل التسلسل الجيني بالشعيرات الكهربائية (Multi-Capillary Sanger)',
      nameEn: '8-Capillary Sanger Genetic Analyzer & Fragment Sizing System',
      icon: Zap,
      accentColor: 'text-indigo-500',
      activeRing: 'border-indigo-400 text-indigo-600 dark:text-indigo-300 ring-indigo-400/30',
      techniqueId: 'genetics_molecular',
    },
    {
      id: 'generic_urinalysis_analyzer',
      shortName: isArabic ? 'تحليل البول' : 'Urinalysis',
      badge: '40x Flow',
      nameAr: 'محلل البول الآلي بالتدفق الخلوي والمجهرية الرقمية (Automated Urinalysis)',
      nameEn: 'Automated Flow-Cytometry & 40x Digital Microscopy Urinalysis Workstation',
      icon: Microscope,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'clinical_diagnostics',
    },
    {
      id: 'generic_blood_bank_analyzer',
      shortName: isArabic ? 'مصرف الدم' : 'Blood Bank',
      badge: 'Gel-Card',
      nameAr: 'محلل مصرف الدم والمناعة الدموية ببطاقات الجل (Blood Bank Gel-Card)',
      nameEn: 'Automated Blood Bank Immunohematology Gel-Card Analyzer (CAT)',
      icon: ShieldCheck,
      accentColor: 'text-rose-500',
      activeRing: 'border-rose-400 text-rose-600 dark:text-rose-300 ring-rose-400/30',
      techniqueId: 'clinical_diagnostics',
    },
  ];

  const baseMicrobiologyItems = [
    {
      id: 'generic_orbital_shaker',
      shortName: isArabic ? 'الهزاز المداري' : 'Orbital Shaker',
      badge: 'Broth Culture',
      nameAr: 'الهزاز المداري المخبري للمزارع السائلة (Orbital Shaker)',
      nameEn: 'Digital Laboratory Orbital Shaker',
      icon: Activity,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_steam_autoclave',
      shortName: isArabic ? 'الأوتوكلاف' : 'Autoclave',
      badge: '121°C / F₀',
      nameAr: 'جهاز التعقيم بالبخار المضغوط الأوتوكلاف (Steam Autoclave)',
      nameEn: 'High-Pressure Steam Sterilizer (Autoclave)',
      icon: Flame,
      accentColor: 'text-orange-500',
      activeRing: 'border-orange-400 text-orange-600 dark:text-orange-300 ring-orange-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_dry_heat_oven',
      shortName: isArabic ? 'فرن الحرارة الجافة' : 'Dry Heat Oven',
      badge: '250°C Depyro.',
      nameAr: 'فرن التعقيم ونزع البيروجينات بالحرارة الجافة (Dry Heat Oven)',
      nameEn: 'Dry Heat Sterilization & Depyrogenation Oven',
      icon: Flame,
      accentColor: 'text-amber-500',
      activeRing: 'border-amber-400 text-amber-600 dark:text-amber-300 ring-amber-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_microbial_incubator',
      shortName: isArabic ? 'الحاضنة الميكروبية' : 'Incubator',
      badge: '22.5 / 32.5°C',
      nameAr: 'الحاضنة الميكروبية المبردة وعالية الدقة (Microbial Incubator)',
      nameEn: 'Precision Dual-Zone Microbial & BOD Incubator',
      icon: Biohazard,
      accentColor: 'text-teal-500',
      activeRing: 'border-teal-400 text-teal-600 dark:text-teal-300 ring-teal-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_colony_counter',
      shortName: isArabic ? 'عداد المستعمرات' : 'Colony Counter',
      badge: 'CFU Darkfield',
      nameAr: 'جهاز عد المستعمرات الميكروبية الآلي والرقمي (Colony Counter)',
      nameEn: 'Digital Darkfield LED Microbial Colony Counter',
      icon: Sparkles,
      accentColor: 'text-lime-500',
      activeRing: 'border-lime-400 text-lime-600 dark:text-lime-300 ring-lime-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_laminar_flow_cabinet',
      shortName: isArabic ? 'كابينة التدفق الطبقي' : 'LAF Grade A',
      badge: 'ISO 5 HEPA',
      nameAr: 'كابينة التدفق الهوائي الطبقي والأمان الحيوي (LAF Grade A / BSC)',
      nameEn: 'ISO 5 / Grade A Laminar Airflow & Biosafety Cabinet',
      icon: Wind,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_membrane_filtration_manifold',
      shortName: isArabic ? 'مشعب الترشيح الغشائي' : '0.45 µm Manifold',
      badge: 'USP <61>/<1231>',
      nameAr: 'وحدة الترشيح الغشائي الميكروبي متعددة المحطات (Membrane Filtration)',
      nameEn: '316L Stainless Multi-Branch Membrane Filtration Manifold',
      icon: Droplets,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_lal_endotoxin_reader',
      shortName: isArabic ? 'قارئ الذيفانات LAL' : 'LAL Endotoxin',
      badge: 'USP <85>',
      nameAr: 'محلل الذيفانات البكتيرية الداخلية الكمي (Kinetic LAL Reader)',
      nameEn: 'Kinetic Chromogenic & Turbidimetric LAL Endotoxin Reader',
      icon: Biohazard,
      accentColor: 'text-indigo-500',
      activeRing: 'border-indigo-400 text-indigo-600 dark:text-indigo-300 ring-indigo-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_steritest_pump',
      shortName: isArabic ? 'مضخة العقامة Steritest' : 'Steritest Pump',
      badge: 'USP <71>',
      nameAr: 'مضخة فحص العقامة بالنظام المغلق (Steritest Peristaltic Pump)',
      nameEn: 'Closed-System Sterility Testing Pump (Steritest)',
      icon: Activity,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_airborne_particle_counter',
      shortName: isArabic ? 'عداد الجسيمات الهوائية' : 'Air Particle Counter',
      badge: 'ISO 14644',
      nameAr: 'عداد الجسيمات الهوائية الليزري 0.5/5.0 µm (Airborne Particle Counter)',
      nameEn: 'Laser Airborne Particle Counter (0.5 / 5.0 µm)',
      icon: Wind,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_microbial_air_sampler',
      shortName: isArabic ? 'ساحب الهواء الميكروبي' : 'Viable Air Sampler',
      badge: 'USP <1116>',
      nameAr: 'جهاز سحب العينات الهوائية الميكروبية النشط (Viable Air Sampler)',
      nameEn: 'Active Viable Microbial Air Sampler (100 L/min)',
      icon: Wind,
      accentColor: 'text-teal-500',
      activeRing: 'border-teal-400 text-teal-600 dark:text-teal-300 ring-teal-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_bi_auto_reader',
      shortName: isArabic ? 'قارئ المؤشرات الحيوية' : 'BI Auto-Reader',
      badge: 'USP <1229.5>',
      nameAr: 'حاضنة وقارئ المؤشرات الحيوية السريع للأوتوكلاف (Geobacillus BI)',
      nameEn: 'Rapid Biological Indicator Auto-Reader (57 °C)',
      icon: Flame,
      accentColor: 'text-orange-500',
      activeRing: 'border-orange-400 text-orange-600 dark:text-orange-300 ring-orange-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_media_preparator_pourer',
      shortName: isArabic ? 'موزع صب الأطباق' : 'Media Pourer',
      badge: '800 Plates/h',
      nameAr: 'منظومة تحضير الأوساط وموزع صب الأطباق العقيمة الآلي',
      nameEn: 'Automated Media Preparator & Petri Dish Pourer',
      icon: Droplets,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_stomacher_homogenizer',
      shortName: isArabic ? 'مجانس Stomacher' : 'Stomacher Blender',
      badge: 'ISO 7218',
      nameAr: 'جهاز مجانسة العينات بالمجداف المعقم (Stomacher Homogenizer)',
      nameEn: 'Stomacher Paddle Blender Homogenizer',
      icon: Activity,
      accentColor: 'text-lime-500',
      activeRing: 'border-lime-400 text-lime-600 dark:text-lime-300 ring-lime-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_biological_microscope',
      shortName: isArabic ? 'المجهر 1000×' : 'Microscope 1000×',
      badge: 'USP <1113>',
      nameAr: 'المجهر البيولوجي المزدوج بتباين الطور والزيت المغمور 1000×',
      nameEn: 'Phase-Contrast & Brightfield Biological Microscope (1000× Oil)',
      icon: Microscope,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_microbial_id_system',
      shortName: isArabic ? 'التعريف الميكروبي' : 'Microbial ID',
      badge: 'VITEK / 0.5 McF',
      nameAr: 'منظومة التعريف الميكروبي الآلي ومقياس عكورة مكفرلاند',
      nameEn: 'Automated Microbial ID System & McFarland Densitometer',
      icon: Dna,
      accentColor: 'text-indigo-500',
      activeRing: 'border-indigo-400 text-indigo-600 dark:text-indigo-300 ring-indigo-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_anaerobic_chamber',
      shortName: isArabic ? 'التحضين اللاهوائي' : 'Anaerobic System',
      badge: '<0.1% O2',
      nameAr: 'حجرة ونظام التحضين اللاهوائي (Anaerobic Chamber & GasPak)',
      nameEn: 'Anaerobic Incubation Chamber & GasPak Jar System',
      icon: ShieldCheck,
      accentColor: 'text-teal-500',
      activeRing: 'border-teal-400 text-teal-600 dark:text-teal-300 ring-teal-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_antibiotic_zone_reader',
      shortName: isArabic ? 'قارئ المضادات' : 'Zone Reader',
      badge: 'USP <81>',
      nameAr: 'قارئ هالات تثبيط المضادات الحيوية (Antibiotic Bioassay Zone Reader)',
      nameEn: 'Antibiotic Bioassay Zone Reader (USP <81> / EP 2.7.2)',
      icon: Eye,
      accentColor: 'text-sky-500',
      activeRing: 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_atp_bioluminometer',
      shortName: isArabic ? 'نظافة الأسطح ATP' : 'ATP Hygiene',
      badge: 'ISO 18593',
      nameAr: 'مقياس التلألؤ الحيوي السريع لنظافة الأسطح والمياه (ATP Bioluminometer)',
      nameEn: 'ATP Hygiene Surface & Rinse Bioluminometer (RLU)',
      icon: Zap,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_filter_integrity_tester',
      shortName: isArabic ? 'سلامة الفلاتر 0.22' : 'Filter Integrity',
      badge: 'Annex 1 PUPSIT',
      nameAr: 'جهاز فحص سلامة الفلاتر المعقمة 0.22 µm (نقطة الفقاعة والانتشار)',
      nameEn: 'Automated Sterilizing Filter Integrity Tester (PUPSIT / WIT)',
      icon: ShieldCheck,
      accentColor: 'text-cyan-500',
      activeRing: 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30',
      techniqueId: 'microbiology_techniques',
    },
    {
      id: 'generic_vhp_biodecontamination_unit',
      shortName: isArabic ? 'التعقيم الجاف VHP' : 'VHP Isolator',
      badge: '6-Log USP <1229>',
      nameAr: 'وحدة التعقيم البيولوجي ببخار فوق أكسيد الهيدروجين الجاف (VHP)',
      nameEn: 'Vaporized Hydrogen Peroxide (VHP) Bio-Decontamination Unit',
      icon: Wind,
      accentColor: 'text-emerald-500',
      activeRing: 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30',
      techniqueId: 'microbiology_techniques',
    },
  ];

  // Helper classifier for extra dynamic instruments
  const classifyInstrument = (
    inst: Instrument
  ): 'chromatography' | 'spectroscopy' | 'sample_prep' | 'physical_testing' | 'balances' | 'medical_diagnostic' | 'microbiology' => {
    const id = inst.id.toLowerCase();
    const nameEn = (inst.nameEn || '').toLowerCase();
    const nameAr = inst.nameAr || '';
    const techEn = (inst.techniqueEn || '').toLowerCase();
    const techAr = inst.techniqueAr || '';

    if (
      id.includes('orbital_shaker') ||
      id.includes('autoclave') ||
      id.includes('dry_heat_oven') ||
      id.includes('microbial_incubator') ||
      id.includes('colony_counter') ||
      id.includes('laminar_flow') ||
      id.includes('membrane_filtration') ||
      id.includes('lal_endotoxin') ||
      id.includes('steritest') ||
      id.includes('airborne_particle') ||
      id.includes('air_sampler') ||
      id.includes('bi_auto') ||
      id.includes('media_preparator') ||
      id.includes('stomacher') ||
      id.includes('biological_microscope') ||
      id.includes('microbial_id') ||
      id.includes('anaerobic') ||
      id.includes('zone_reader') ||
      id.includes('atp_bioluminometer') ||
      id.includes('filter_integrity') ||
      id.includes('vhp') ||
      id.includes('biodecontamination') ||
      techEn.includes('microbiolog') ||
      techAr.includes('الميكروب') ||
      techAr.includes('الأحياء الدقيقة') ||
      techAr.includes('العقامة')
    ) {
      return 'microbiology';
    }

    if (
      isGeneticsMolecularInstrument(inst) ||
      id.includes('cbc_hematology') ||
      id.includes('coagulation') ||
      id.includes('clinical_chemistry') ||
      id.includes('clia_elisa') ||
      id.includes('abg_ise') ||
      id.includes('dna_rna') ||
      id.includes('pcr') ||
      id.includes('electrophoresis') ||
      techEn.includes('hematology') ||
      techEn.includes('immunoassay') ||
      techEn.includes('molecular') ||
      techAr.includes('السريري') ||
      techAr.includes('الدم') ||
      techAr.includes('الجزيئي') ||
      techAr.includes('الوراث')
    ) {
      return 'medical_diagnostic';
    }

    if (id.includes('balance') || nameEn.includes('balance') || nameAr.includes('ميزان') || techEn.includes('balance') || techAr.includes('ميزان')) {
      return 'balances';
    }

    if (
      id.includes('fume_hood') ||
      id.includes('centrifuge') ||
      id.includes('ultrasonic') ||
      id.includes('spe_manifold') ||
      id.includes('rotary_evaporator') ||
      id.includes('vortex') ||
      id.includes('soxhlet') ||
      id.includes('turbidity') ||
      id.includes('calorimeter') ||
      id.includes('flash_point') ||
      id.includes('fiber_analyzer') ||
      id.includes('rancimat') ||
      nameEn.includes('fume hood') ||
      nameEn.includes('centrifuge') ||
      nameEn.includes('ultrasonic') ||
      nameEn.includes('spe') ||
      nameEn.includes('rotary evaporator') ||
      nameEn.includes('vortex') ||
      nameEn.includes('soxhlet') ||
      nameEn.includes('turbidity') ||
      nameEn.includes('calorimeter') ||
      nameEn.includes('flash point') ||
      nameAr.includes('سحب الأبخرة') ||
      nameAr.includes('طرد مركزي') ||
      nameAr.includes('فوق صوتية') ||
      nameAr.includes('استخلاص') ||
      nameAr.includes('مبخر دوار') ||
      nameAr.includes('دوامي')
    ) {
      return 'sample_prep';
    }

    if (
      id.includes('dissolution') ||
      id.includes('degasser') ||
      id.includes('hardness') ||
      id.includes('viscometer') ||
      id.includes('particle') ||
      id.includes('tapped_density') ||
      id.includes('disintegration') ||
      id.includes('friability') ||
      id.includes('density') ||
      id.includes('polarimeter') ||
      id.includes('melting') ||
      id.includes('vacuum_leak') ||
      id.includes('water_activity') ||
      id.includes('osmometer') ||
      id.includes('powder_flow') ||
      id.includes('pycnometer') ||
      id.includes('torque_seal') ||
      id.includes('texture') ||
      id.includes('headspace') ||
      id.includes('franz') ||
      id.includes('dsc_thermal') ||
      id.includes('dls_zeta') ||
      techEn.includes('physical') ||
      techAr.includes('فيزيائ')
    ) {
      return 'physical_testing';
    }

    if (
      id.includes('uv') ||
      id.includes('ftir') ||
      id.includes('aas') ||
      id.includes('icp') ||
      id.includes('raman') ||
      id.includes('xrf') ||
      id.includes('nir_food') ||
      id.includes('spectro') ||
      techEn.includes('spectro') ||
      techAr.includes('طيف')
    ) {
      return 'spectroscopy';
    }

    return 'chromatography';
  };

  const knownIds = new Set([
    ...baseChromatographyItems.map((i) => i.id),
    ...baseSpectroscopyItems.map((i) => i.id),
    ...baseSamplePrepItems.map((i) => i.id),
    ...basePhysicalTestingItems.map((i) => i.id),
    ...baseBalancesItems.map((i) => i.id),
    ...baseMedicalDiagnosticItems.map((i) => i.id),
    ...baseMicrobiologyItems.map((i) => i.id),
  ]);

  const extraItems = (allInstruments || [])
    .filter((inst) => !knownIds.has(inst.id))
    .map((inst) => {
      const category = classifyInstrument(inst);
      const isSpec = category === 'spectroscopy';
      const isPhys = category === 'physical_testing';
      const isBal = category === 'balances';
      const isPrep = category === 'sample_prep';
      const isMed = category === 'medical_diagnostic';
      const isMicro = category === 'microbiology';
      return {
        id: inst.id,
        shortName: inst.nameEn?.split(' ')[0] || inst.nameAr?.split(' ')[0] || inst.id,
        badge: isArabic ? 'مخصص' : 'Custom',
        nameAr: inst.nameAr,
        nameEn: inst.nameEn,
        icon: isMicro ? Biohazard : isMed ? Biohazard : isBal ? Scale : isSpec ? Sparkles : isPhys ? Activity : isPrep ? FlaskConical : Layers,
        accentColor: isMicro ? 'text-emerald-500' : isMed ? 'text-rose-500' : isBal ? 'text-cyan-500' : isSpec ? 'text-violet-500' : isPhys ? 'text-emerald-500' : isPrep ? 'text-teal-500' : 'text-sky-500',
        activeRing: isMicro
          ? 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30'
          : isMed
          ? 'border-rose-400 text-rose-600 dark:text-rose-300 ring-rose-400/30'
          : isBal
          ? 'border-cyan-400 text-cyan-600 dark:text-cyan-300 ring-cyan-400/30'
          : isSpec
          ? 'border-violet-400 text-violet-600 dark:text-violet-300 ring-violet-400/30'
          : isPhys
          ? 'border-emerald-400 text-emerald-600 dark:text-emerald-300 ring-emerald-400/30'
          : isPrep
          ? 'border-teal-400 text-teal-600 dark:text-teal-300 ring-teal-400/30'
          : 'border-sky-400 text-sky-600 dark:text-sky-300 ring-sky-400/30',
        category,
        techniqueId: isMicro ? 'microbiology_techniques' : isPrep ? 'sample_prep' : 'chromatography',
      };
    });

  const chromatographyItems = [
    ...baseChromatographyItems,
    ...extraItems.filter((i) => i.category === 'chromatography'),
  ];

  const spectroscopyItems = [
    ...baseSpectroscopyItems,
    ...extraItems.filter((i) => i.category === 'spectroscopy'),
  ];

  const samplePrepItems = [
    ...baseSamplePrepItems,
    ...extraItems.filter((i) => i.category === 'sample_prep'),
  ];

  const physicalTestingItems = [
    ...basePhysicalTestingItems,
    ...extraItems.filter((i) => i.category === 'physical_testing'),
  ];

  const balancesItems = [
    ...baseBalancesItems,
    ...extraItems.filter((i) => i.category === 'balances'),
  ];

  const medicalDiagnosticItems = [
    ...baseMedicalDiagnosticItems,
    ...extraItems.filter((i) => i.category === 'medical_diagnostic'),
  ];

  const microbiologyItems = [
    ...baseMicrobiologyItems,
    ...extraItems.filter((i) => i.category === 'microbiology'),
  ];

  const chromatographyCount = chromatographyItems.length;
  const spectroscopyCount = spectroscopyItems.length;
  const samplePrepCount = samplePrepItems.length;
  const physicalTestingCount = physicalTestingItems.length;
  const balancesCount = balancesItems.length;
  const medicalDiagnosticCount = medicalDiagnosticItems.length;
  const microbiologyCount = microbiologyItems.length;

  // Filter items by selected analytical technique if active
  const activeTechnique = selectedTechniqueId
    ? ANALYTICAL_TECHNIQUES.find((t) => t.id === selectedTechniqueId)
    : null;

  const isCurrentSpectroscopy = spectroscopyItems.some((i) => i.id === currentInstrumentId);
  const isCurrentSamplePrep = samplePrepItems.some((i) => i.id === currentInstrumentId);
  const isCurrentPhysicalTesting = physicalTestingItems.some((i) => i.id === currentInstrumentId);
  const isCurrentBalances = balancesItems.some((i) => i.id === currentInstrumentId);
  const isCurrentMedicalDiagnostic = medicalDiagnosticItems.some((i) => i.id === currentInstrumentId);
  const isCurrentMicrobiology = microbiologyItems.some((i) => i.id === currentInstrumentId);

  const allNavItems = [
    ...chromatographyItems,
    ...spectroscopyItems,
    ...samplePrepItems,
    ...physicalTestingItems,
    ...balancesItems,
    ...medicalDiagnosticItems,
    ...microbiologyItems,
  ];

  const matchingTechniqueInstruments = activeTechnique
    ? allNavItems.filter((i) => activeTechnique.instrumentIds.includes(i.id))
    : [];

  const [mobileActiveCategory, setMobileActiveCategory] = useState<
    'chromatography' | 'spectroscopy' | 'sample_prep' | 'physical_testing' | 'balances' | 'medical_diagnostic' | 'microbiology'
  >(
    isCurrentMicrobiology
      ? 'microbiology'
      : isCurrentMedicalDiagnostic
      ? 'medical_diagnostic'
      : isCurrentBalances
      ? 'balances'
      : isCurrentSamplePrep
      ? 'sample_prep'
      : isCurrentPhysicalTesting
      ? 'physical_testing'
      : isCurrentSpectroscopy
      ? 'spectroscopy'
      : 'chromatography'
  );

  useEffect(() => {
    if (microbiologyItems.some((i) => i.id === currentInstrumentId)) {
      setMobileActiveCategory('microbiology');
    } else if (medicalDiagnosticItems.some((i) => i.id === currentInstrumentId)) {
      setMobileActiveCategory('medical_diagnostic');
    } else if (balancesItems.some((i) => i.id === currentInstrumentId)) {
      setMobileActiveCategory('balances');
    } else if (samplePrepItems.some((i) => i.id === currentInstrumentId)) {
      setMobileActiveCategory('sample_prep');
    } else if (physicalTestingItems.some((i) => i.id === currentInstrumentId)) {
      setMobileActiveCategory('physical_testing');
    } else if (spectroscopyItems.some((i) => i.id === currentInstrumentId)) {
      setMobileActiveCategory('spectroscopy');
    } else {
      setMobileActiveCategory('chromatography');
    }
  }, [currentInstrumentId]);

  const [medicalSubcategory, setMedicalSubcategory] = useState<
    'all' | 'triage' | 'or_icu' | 'hematology' | 'hormone_chem' | 'genetics_molecular'
  >('all');

  const autoExpandedGeneticsIds = new Set(getAutoExpandedGeneticsInstrumentIds(allInstruments || []));

  // Dynamically include auto-expanded genetic instruments (e.g., future/custom PCR, RNA, electrophoresis devices)
  const autoGeneticsNavItems = (allInstruments || [])
    .filter((inst) => isGeneticsMolecularInstrument(inst) && !baseMedicalDiagnosticItems.some((b) => b.id === inst.id))
    .map((inst) => ({
      id: inst.id,
      shortName: isArabic ? inst.nameAr.split('(')[0].trim().slice(0, 22) : inst.nameEn.split('(')[0].trim().slice(0, 22),
      badge: 'Genetics',
      nameAr: inst.nameAr,
      nameEn: inst.nameEn,
      icon: Dna,
      accentColor: 'text-purple-500',
      activeRing: 'border-purple-400 text-purple-600 dark:text-purple-300 ring-purple-400/30',
      techniqueId: 'genetics_molecular',
    }));

  // Instruments to show in Bar 2:
  const currentCategoryInstruments =
    mobileActiveCategory === 'microbiology'
      ? microbiologyItems
      : mobileActiveCategory === 'medical_diagnostic'
      ? (() => {
          const allMed = [...medicalDiagnosticItems];
          autoGeneticsNavItems.forEach((gi) => {
            if (!allMed.some((x) => x.id === gi.id)) allMed.push(gi);
          });
          if (medicalSubcategory === 'triage') {
            return allMed.filter((i) => ['generic_centrifuge', 'generic_pharma_refrigerator', 'generic_ir_thermometer'].includes(i.id));
          }
          if (medicalSubcategory === 'or_icu') {
            return allMed.filter((i) => ['generic_abg_ise_analyzer', 'generic_ir_thermometer'].includes(i.id));
          }
          if (medicalSubcategory === 'hematology') {
            return allMed.filter((i) =>
              ['generic_cbc_hematology', 'generic_coagulation_analyzer', 'generic_blood_bank_analyzer'].includes(i.id)
            );
          }
          if (medicalSubcategory === 'hormone_chem') {
            return allMed.filter((i) =>
              ['generic_clinical_chemistry', 'generic_clia_elisa_analyzer', 'generic_urinalysis_analyzer'].includes(i.id)
            );
          }
          if (medicalSubcategory === 'genetics_molecular') {
            return allMed.filter((i) => autoExpandedGeneticsIds.has(i.id));
          }
          return allMed;
        })()
      : mobileActiveCategory === 'chromatography'
      ? chromatographyItems
      : mobileActiveCategory === 'spectroscopy'
      ? spectroscopyItems
      : mobileActiveCategory === 'sample_prep'
      ? samplePrepItems
      : mobileActiveCategory === 'balances'
      ? balancesItems
      : physicalTestingItems;

  const bar2Instruments = activeTechnique
    ? matchingTechniqueInstruments
    : currentCategoryInstruments;

  const currentInst =
    allNavItems.find((i) => i.id === currentInstrumentId) ||
    (allInstruments || []).find((i) => i.id === currentInstrumentId) ||
    allNavItems[0];

  // More extensible laboratories list
  const futureLaboratories = [
    { id: 'genetic_lab', nameAr: 'مختبرات التحاليل الوراثية', nameEn: 'Genetic Laboratories' },
    { id: 'pharma_ind_lab', nameAr: 'مختبرات الصناعات الدوائية', nameEn: 'Pharma QC Laboratories' },
    { id: 'food_ind_lab', nameAr: 'مختبرات الصناعات الغذائية', nameEn: 'Food Laboratories' },
    { id: 'petrochem_lab', nameAr: 'مختبرات البترول والبتروكيماويات', nameEn: 'Petrochemical Laboratories' },
    { id: 'construction_lab', nameAr: 'مختبرات مواد البناء والخرسانة', nameEn: 'Building Materials Laboratories' },
    { id: 'environmental_lab', nameAr: 'مختبرات البيئة والمياه', nameEn: 'Environmental & Water Labs' },
    { id: 'cosmetics_lab', nameAr: 'مختبرات الصناعات التجميلية', nameEn: 'Cosmetics Laboratories' },
  ];

  return (
    <header className="sticky top-0 w-full z-50 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 text-slate-900 dark:text-white select-none transition-colors duration-200 shadow-xs">
      {/* =========================================================================
          TIER 1: MAIN LABORATORY CLASSIFICATION BAR & SYSTEM IDENTITY
          ========================================================================= */}
      <div
        className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2 flex items-center justify-between gap-2 sm:gap-4 border-b border-slate-200/70 dark:border-white/5"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {/* BRAND IDENTITY */}
        <div
          onClick={() => {
            if (onSetViewScope) onSetViewScope('laboratory');
            onSelectLevel(1);
          }}
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 cursor-pointer group"
          title={isArabic ? 'العودة إلى المعرض الرئيسي' : 'Return to Home Showroom'}
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-cyan-500 via-sky-600 to-blue-700 flex items-center justify-center text-white shadow-md shadow-cyan-500/25 group-hover:scale-105 transition-transform duration-200">
            <FlaskConical className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-base font-black tracking-widest text-slate-900 dark:text-white uppercase font-sans">
                LAB GUIDE
              </span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-sm shadow-cyan-400/50" />
            </div>
            <span className="hidden sm:inline text-[9px] font-mono font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase -mt-0.5">
              {isArabic ? 'الموسوعة التفاعلية للمختبرات والأجهزة' : '3D LAB & INSTRUMENT PLATFORM'}
            </span>
          </div>
        </div>

        {/* =========================================================================
            PROMINENT LABORATORY CLASSIFICATION TABS (المختبرات الكيميائية / الفيزيائية / الأحياء الدقيقة)
            ========================================================================= */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto scrollbar-none py-0.5">
          {LABORATORIES_DATA.map((lab) => {
            const isSelected = lab.id === currentLabId;
            return (
              <button
                key={lab.id}
                onClick={() => {
                  if (onSelectLaboratory) onSelectLaboratory(lab.id);
                  if (onSetViewScope) onSetViewScope('laboratory');
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                  isSelected
                    ? 'bg-cyan-500/15 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border-cyan-400/50 ring-1 ring-cyan-400/30 font-black shadow-xs'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
                title={isArabic ? lab.nameAr : lab.nameEn}
              >
                <Building2 className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-500' : 'text-slate-400'}`} />
                <span>{isArabic ? lab.nameAr : lab.nameEn}</span>
                {lab.isReady3D && (
                  <span className="hidden md:inline text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300">
                    3D
                  </span>
                )}
              </button>
            );
          })}

          {/* MORE LABORATORIES DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setShowMoreLabsDropdown((prev) => !prev)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-bold text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
            >
              <span>{isArabic ? 'المزيد من المختبرات' : 'More Labs'}</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {showMoreLabsDropdown && (
              <div
                className="absolute top-full mt-1.5 start-0 w-64 rounded-xl bg-white dark:bg-[#0B1320] border border-slate-200 dark:border-white/15 shadow-2xl p-2 z-50 text-xs animate-fade-in"
                onClick={() => setShowMoreLabsDropdown(false)}
              >
                <div className="text-[10px] font-mono font-bold uppercase text-slate-400 px-2 py-1">
                  {isArabic ? 'تصنيفات قيد التوسعة' : 'Future Facility Expansions'}
                </div>
                <div className="space-y-1 mt-1">
                  {futureLaboratories.map((fl) => (
                    <div
                      key={fl.id}
                      className="px-2.5 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition flex items-center justify-between cursor-pointer"
                    >
                      <span>{isArabic ? fl.nameAr : fl.nameEn}</span>
                      <span className="text-[9px] font-mono text-slate-400 font-bold px-1 py-0.2 rounded bg-slate-100 dark:bg-white/5">
                        {isArabic ? 'قريباً' : 'Soon'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* UTILITY BUTTONS (DARK MODE, LANGUAGE, ADMIN, LAB SPECS) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* VIEW SCOPE TOGGLE: 3D LAB MODEL vs INSTRUMENTS VIEW */}
          {onSetViewScope && (
            <div className="flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10">
              <button
                onClick={() => onSetViewScope('laboratory')}
                className={`shiny-spec-badge flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  viewScope === 'laboratory'
                    ? 'bg-white dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                title={isArabic ? 'استكشاف مجسم المختبر ثلاثي الأبعاد' : 'Explore 3D Laboratory Model'}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isArabic ? 'مجسم المختبر' : '3D Lab'}</span>
              </button>

              <button
                onClick={() => onSetViewScope('instrument')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  viewScope === 'instrument'
                    ? 'bg-white dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                title={isArabic ? 'استعراض الأجهزة التفصيلية ومكوناتها' : 'Inspect Instruments & Parts'}
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isArabic ? 'الأجهزة' : 'Instruments'}</span>
              </button>
            </div>
          )}

          {/* LAB SPECS MODAL BUTTON */}
          {onOpenLabSpecs && (
            <button
              onClick={onOpenLabSpecs}
              className="h-8 px-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-xs font-bold transition flex items-center gap-1.5 shrink-0"
              title={isArabic ? 'مواصفات المختبر والمعايير الدستورية' : 'Laboratory Specifications & USP/EP Standards'}
            >
              <FileText className="w-3.5 h-3.5 text-cyan-500" />
              <span className="hidden lg:inline">{isArabic ? 'مواصفات المختبر' : 'Lab Specs'}</span>
            </button>
          )}

          {/* TECHNIQUES DROPDOWN TOGGLE */}
          <div className="relative">
            <button
              onClick={() => setShowTechniquesDropdown((prev) => !prev)}
              className={`h-8 px-2.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                showTechniquesDropdown || selectedTechniqueId
                  ? 'bg-purple-600 text-white border-purple-500 shadow-xs'
                  : 'bg-slate-100 dark:bg-white/10 border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
              title={isArabic ? 'تصفية الأجهزة حسب التقنيات التحليلية' : 'Filter by Analytical Techniques'}
            >
              <Filter className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isArabic ? 'التقنيات' : 'Techniques'}</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>

            {/* TECHNIQUES SELECTION DROPDOWN */}
            {showTechniquesDropdown && (
              <div
                className="absolute top-full mt-1.5 end-0 w-64 sm:w-72 rounded-2xl bg-white dark:bg-[#0B1320] border border-slate-200 dark:border-white/15 shadow-2xl p-2 z-50 text-xs animate-fade-in"
                onClick={() => setShowTechniquesDropdown(false)}
              >
                <div className="flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-white/5 mb-1">
                  <span>{isArabic ? 'تصفية حسب التقنية التحليلية:' : 'Filter by Analytical Technique:'}</span>
                  {selectedTechniqueId && (
                    <button
                      onClick={() => onSelectTechnique && onSelectTechnique(null)}
                      className="text-purple-600 dark:text-purple-400 font-bold hover:underline"
                    >
                      {isArabic ? 'عرض الكل' : 'Clear'}
                    </button>
                  )}
                </div>
                <div className="space-y-1 max-h-64 overflow-y-auto scrollbar-none">
                  {ANALYTICAL_TECHNIQUES.map((tech) => {
                    const isSel = selectedTechniqueId === tech.id;
                    return (
                      <button
                        key={tech.id}
                        onClick={() => onSelectTechnique && onSelectTechnique(isSel ? null : tech.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-start font-bold transition cursor-pointer ${
                          isSel
                            ? 'bg-purple-600 text-white shadow-xs'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/40'
                        }`}
                      >
                        <span>{isArabic ? tech.nameAr : tech.nameEn}</span>
                        <span
                          className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                            isSel ? 'bg-white/20 text-white' : 'bg-slate-200/60 dark:bg-white/10 text-slate-500'
                          }`}
                        >
                          {tech.instrumentIds.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* DAY / NIGHT TOGGLE */}
          <button
            onClick={onToggleDarkMode}
            className={`h-8 px-2.5 rounded-xl border font-bold text-xs transition flex items-center gap-1.5 shrink-0 ${
              isDarkMode
                ? 'bg-amber-400/15 border-amber-400/40 text-amber-300'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700'
            }`}
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
            <span className="text-[11px] font-bold hidden sm:inline">{isDarkMode ? (isArabic ? 'نهاري' : 'Light') : (isArabic ? 'ليلي' : 'Dark')}</span>
          </button>

          {/* LANGUAGE TOGGLE */}
          <button
            onClick={onToggleLanguage}
            className="h-8 px-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white font-bold text-xs transition flex items-center gap-1.5 shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span className="font-mono text-[11px]">{isArabic ? 'EN' : 'عربي'}</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          BAR 1 (الشريط الأول): شريط تبويبات تصنيفات الأجهزة
          ========================================================================= */}
      <div
        className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none border-b border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#070C16]/90"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
          {/* Active Technique Filter Indicator (if filtered) */}
          {activeTechnique && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs shadow-xs shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-purple-200" />
              <span>{isArabic ? `تقنية: ${activeTechnique.nameAr}` : `Technique: ${activeTechnique.nameEn}`}</span>
              <button
                onClick={() => onSelectTechnique && onSelectTechnique(null)}
                className="ms-1 p-0.5 hover:bg-white/20 rounded-full transition cursor-pointer"
                title={isArabic ? 'إلغاء التصفية والعودة للتصنيفات' : 'Clear filter'}
              >
                <RotateCcw className="w-3 h-3 text-white" />
              </button>
            </div>
          )}

          {/* Chromatography Tab */}
          <button
            onClick={() => {
              if (onSelectTechnique) onSelectTechnique(null);
              setMobileActiveCategory('chromatography');
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border cursor-pointer ${
              mobileActiveCategory === 'chromatography' && !activeTechnique
                ? 'bg-sky-600 text-white shadow-sm border-sky-500 font-black ring-1 ring-sky-400/40'
                : 'bg-white/90 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{isArabic ? 'الكروماتوغرافيا' : 'Chromatography'}</span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-black/10 dark:bg-white/10">
              ({chromatographyCount})
            </span>
          </button>

          {/* Spectroscopy Tab */}
          <button
            onClick={() => {
              if (onSelectTechnique) onSelectTechnique(null);
              setMobileActiveCategory('spectroscopy');
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border cursor-pointer ${
              mobileActiveCategory === 'spectroscopy' && !activeTechnique
                ? 'bg-purple-600 text-white shadow-sm border-purple-500 font-black ring-1 ring-purple-400/40'
                : 'bg-white/90 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{isArabic ? 'التحليل الطيفي' : 'Spectroscopy'}</span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-black/10 dark:bg-white/10">
              ({spectroscopyCount})
            </span>
          </button>

          {/* Sample Preparation Tab */}
          <button
            onClick={() => {
              if (onSelectTechnique) onSelectTechnique(null);
              setMobileActiveCategory('sample_prep');
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border cursor-pointer ${
              mobileActiveCategory === 'sample_prep' && !activeTechnique
                ? 'bg-teal-600 text-white shadow-sm border-teal-500 font-black ring-1 ring-teal-400/40'
                : 'bg-white/90 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>{isArabic ? 'تحضير العينات' : 'Sample Prep'}</span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-black/10 dark:bg-white/10">
              ({samplePrepCount})
            </span>
          </button>

          {/* Physical Testing Tab */}
          <button
            onClick={() => {
              if (onSelectTechnique) onSelectTechnique(null);
              setMobileActiveCategory('physical_testing');
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border cursor-pointer ${
              mobileActiveCategory === 'physical_testing' && !activeTechnique
                ? 'bg-emerald-600 text-white shadow-sm border-emerald-500 font-black ring-1 ring-emerald-400/40'
                : 'bg-white/90 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>{isArabic ? 'الاختبارات الفيزيائية' : 'Physical Testing'}</span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-black/10 dark:bg-white/10">
              ({physicalTestingCount})
            </span>
          </button>

          {/* Balances Tab */}
          <button
            onClick={() => {
              if (onSelectTechnique) onSelectTechnique(null);
              setMobileActiveCategory('balances');
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border cursor-pointer ${
              mobileActiveCategory === 'balances' && !activeTechnique
                ? 'bg-cyan-600 text-white shadow-sm border-cyan-500 font-black ring-1 ring-cyan-400/40'
                : 'bg-white/90 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isArabic ? 'الموازين' : 'Balances'}</span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-black/10 dark:bg-white/10">
              ({balancesCount})
            </span>
          </button>

          {/* Medical Devices & Genetic Diagnostics Tab */}
          <button
            onClick={() => {
              if (onSelectTechnique) onSelectTechnique(null);
              setMobileActiveCategory('medical_diagnostic');
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border cursor-pointer ${
              mobileActiveCategory === 'medical_diagnostic' && !activeTechnique
                ? 'bg-rose-600 text-white shadow-sm border-rose-500 font-black ring-1 ring-rose-400/40'
                : 'bg-white/90 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Dna className="w-4 h-4" />
            <span>{isArabic ? MEDICAL_MAIN_SECTION_NAME_AR : MEDICAL_MAIN_SECTION_NAME_EN}</span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-black/10 dark:bg-white/10">
              ({medicalDiagnosticCount})
            </span>
          </button>

          {/* Microbiology QC Tab */}
          <button
            onClick={() => {
              if (onSelectTechnique) onSelectTechnique(null);
              setMobileActiveCategory('microbiology');
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border cursor-pointer ${
              mobileActiveCategory === 'microbiology' && !activeTechnique
                ? 'bg-emerald-600 text-white shadow-sm border-emerald-500 font-black ring-1 ring-emerald-400/40'
                : 'bg-white/90 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Biohazard className="w-4 h-4" />
            <span>{isArabic ? 'الأحياء الدقيقة' : 'Microbiology'}</span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-black/10 dark:bg-white/10">
              ({microbiologyCount})
            </span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          MEDICAL & GENETIC SUBCATEGORIES BAR (5 SUBCATEGORIES INCLUDING GENETICS)
          ========================================================================= */}
      {onSelectInstrument && mobileActiveCategory === 'medical_diagnostic' && !activeTechnique && (
        <div
          className="max-w-[1440px] mx-auto px-3 sm:px-5 py-1.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none border-b border-slate-200/80 dark:border-white/10 bg-rose-50/60 dark:bg-[#0B111E]"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          {(
            [
              { id: 'all', ar: 'الكل', en: 'All' },
              { id: 'triage', ar: '1. الفرز والباركود', en: '1. Triage & LIS' },
              { id: 'or_icu', ar: '2. العمليات والعناية المشددة', en: '2. OR & ICU' },
              { id: 'hematology', ar: '3. أمراض الدم والتخثر', en: '3. Hematology' },
              { id: 'hormone_chem', ar: '4. المخبر الهرموني والكيمياء CLIA', en: '4. Hormone & CLIA' },
              {
                id: 'genetics_molecular',
                ar: `5. ${GENETICS_SUBCATEGORY_NAME_AR} (${autoExpandedGeneticsIds.size})`,
                en: `5. ${GENETICS_SUBCATEGORY_NAME_EN} (${autoExpandedGeneticsIds.size})`,
              },
            ] as const
          ).map((sub) => {
            const active = medicalSubcategory === sub.id;
            const isGen = sub.id === 'genetics_molecular';
            return (
              <button
                key={sub.id}
                onClick={() => setMedicalSubcategory(sub.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                  active
                    ? isGen
                      ? 'bg-purple-600 text-white border-purple-500 shadow-xs'
                      : 'bg-rose-600 text-white border-rose-500 shadow-xs'
                    : isGen
                    ? 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30 hover:bg-purple-500/20'
                    : 'bg-white/90 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                {isArabic ? sub.ar : sub.en}
              </button>
            );
          })}
        </div>
      )}

      {/* =========================================================================
          BAR 2 (الشريط الثاني): شريط الأجهزة التابعة للتصنيف المختار
          ========================================================================= */}
      {onSelectInstrument && (
        <div
          className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none border-b border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#070B14]/95 shadow-inner"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 border-e border-slate-200 dark:border-white/10 pe-2.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
            <span>
              {isArabic
                ? activeTechnique
                  ? `أجهزة التقنية (${bar2Instruments.length}):`
                  : mobileActiveCategory === 'microbiology'
                  ? 'أجهزة الأحياء الدقيقة والتعقيم:'
                  : mobileActiveCategory === 'medical_diagnostic'
                  ? medicalSubcategory === 'genetics_molecular'
                    ? `${GENETICS_SUBCATEGORY_NAME_AR}:`
                    : `${MEDICAL_MAIN_SECTION_NAME_AR}:`
                  : mobileActiveCategory === 'chromatography'
                  ? 'أجهزة الكروماتوغرافيا:'
                  : mobileActiveCategory === 'spectroscopy'
                  ? 'أجهزة التحليل الطيفي:'
                  : mobileActiveCategory === 'sample_prep'
                  ? 'أجهزة تحضير العينات:'
                  : mobileActiveCategory === 'balances'
                  ? 'الموازين المخبرية:'
                  : 'أجهزة الاختبارات الفيزيائية:'
                : 'DEVICES:'}
            </span>
          </div>

          {/* DEDICATED INSTRUMENTS LIST FOR THE CHOSEN CATEGORY */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
            {bar2Instruments.length > 0 ? (
              bar2Instruments.map((item) => {
                const isSelected = item.id === currentInstrumentId;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (onSelectInstrument) onSelectInstrument(item.id);
                      if (viewScope === 'instrument') {
                        onSelectLevel(1);
                      }
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer whitespace-nowrap shrink-0 border shadow-xs ${
                      isSelected
                        ? 'bg-cyan-500/15 dark:bg-cyan-500/25 border-cyan-400 text-cyan-800 dark:text-cyan-200 ring-2 ring-cyan-400/40 shadow-cyan-500/20 font-black'
                        : 'bg-white dark:bg-[#101A2B] border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:border-cyan-400 hover:bg-cyan-50/50 dark:hover:bg-cyan-950/20'
                    }`}
                    title={isArabic ? item.nameAr : item.nameEn}
                  >
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-600 dark:text-cyan-400' : item.accentColor}`} />
                    <span className="font-sans font-bold">{item.shortName}</span>
                    <span
                      className={`font-mono text-[9px] px-1.5 py-0.2 rounded-md font-bold ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="text-xs text-slate-500 italic py-1">
                {isArabic ? 'لا توجد أجهزة مضافة حالياً في هذا القسم.' : 'No devices in this category.'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          TIER 4: RELATIONAL BREADCRUMB & LEVEL STEPPER TRAIL
          ========================================================================= */}
      <div
        className="px-3 sm:px-5 py-1.5 bg-slate-50 dark:bg-[#040810] border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-2 text-xs overflow-x-auto scrollbar-none min-h-[34px] sm:min-h-[38px]"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {/* RELATIONAL BREADCRUMB TRAIL */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* 1. All Laboratories */}
          <button
            onClick={() => {
              if (onSetViewScope) onSetViewScope('laboratory');
            }}
            className="text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 font-bold transition flex items-center gap-1"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>{isArabic ? 'المختبرات' : 'Laboratories'}</span>
          </button>

          <span className="text-slate-300 dark:text-white/20">
            {isArabic ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
          </span>

          {/* 2. Current Laboratory */}
          <button
            onClick={() => {
              if (onSetViewScope) onSetViewScope('laboratory');
            }}
            className={`font-bold transition ${
              viewScope === 'laboratory' && !currentRoom
                ? 'text-cyan-600 dark:text-cyan-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isArabic ? currentLab.nameAr : currentLab.nameEn}
          </button>

          {/* 3. Current Room (if selected) */}
          {currentRoom && (
            <>
              <span className="text-slate-300 dark:text-white/20">
                {isArabic ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
              </span>
              <span
                className={`font-bold ${
                  viewScope === 'laboratory'
                    ? 'text-cyan-600 dark:text-cyan-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {isArabic ? currentRoom.nameAr : currentRoom.nameEn}
              </span>
            </>
          )}

          {/* 4. Current Instrument (if in instrument scope) */}
          {viewScope === 'instrument' && (
            <>
              <span className="text-slate-300 dark:text-white/20">
                {isArabic ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
              </span>
              <span className="font-bold text-cyan-600 dark:text-cyan-400 whitespace-nowrap">
                {isArabic ? currentInst.nameAr : currentInst.nameEn}
              </span>
            </>
          )}

          {/* BACK TO LAB MODEL BUTTON */}
          {viewScope === 'instrument' && onSetViewScope && (
            <button
              onClick={() => onSetViewScope('laboratory')}
              className="ms-2 px-2 py-0.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
            >
              {isArabic ? <ArrowRight className="w-3 h-3" /> : <ArrowLeft className="w-3 h-3" />}
              <span>{isArabic ? 'العودة للمختبر 3D' : 'Back to Lab Model'}</span>
            </button>
          )}
        </div>

        {/* LEVEL STEPPER (WHEN IN INSTRUMENT SCOPE) */}
        {viewScope === 'instrument' ? (
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={() => onSelectLevel(1)}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-md font-bold text-xs transition ${
                currentLevel === 1
                  ? 'bg-white dark:bg-[#132337] shadow-xs text-cyan-600 dark:text-cyan-300 border border-slate-300 dark:border-slate-700'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] bg-cyan-500 text-slate-950 font-black">
                1
              </span>
              <span>{isArabic ? 'المعرض 3D' : '3D'}</span>
            </button>

            <button
              onClick={() => onSelectLevel(2)}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-md font-bold text-xs transition ${
                currentLevel === 2
                  ? 'bg-white dark:bg-[#132337] shadow-xs text-cyan-600 dark:text-cyan-300 border border-slate-300 dark:border-slate-700'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] bg-cyan-500 text-slate-950 font-black">
                2
              </span>
              <span>{isArabic ? 'المخطط الهيكلي' : 'Map'}</span>
            </button>

            <button
              onClick={() => onSelectLevel(3)}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-md font-bold text-xs transition ${
                currentLevel === 3
                  ? 'bg-white dark:bg-[#132337] shadow-xs text-cyan-600 dark:text-cyan-300 border border-slate-300 dark:border-slate-700'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] bg-cyan-500 text-slate-950 font-black">
                3
              </span>
              <span>{isArabic ? 'المكونات' : 'Parts'}</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>{isArabic ? 'وضع استكشاف المنشأة المخبرية' : 'Facility Simulator Mode'}</span>
          </div>
        )}
      </div>
    </header>
  );
};
