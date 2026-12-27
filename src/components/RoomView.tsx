import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Box,
  Layers,
  Award,
  Video,
  Play,
  Info,
  Thermometer,
  Wind,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  FlaskConical,
  Activity,
  FileCheck,
  AlertTriangle,
} from 'lucide-react';
import { LaboratoryRoom } from '../types/laboratoryModels';
import { BackToTopButton } from './BackToTopButton';
import { Instrument } from '../types/models';
import { COMPENDIAL_TESTS_DATA } from '../data/laboratoriesData';
import { getCentralRoom } from '../data/labDatabase';
import type { EducationalVideo } from '../types/labDatabaseSchema';
import { AnimatedNumericString, NumberTicker, SpotlightCard } from './MotionPrimitives';
import { BidiText, RichScientificText } from './RichScientificText';
import { getAdaptedRoomInfo, INDUSTRY_OPTIONS, IndustryFilterId } from '../utils/industryRoomAdaptation';
import { isPlayableInLabCraft } from '../config/labcraftLink';

interface RoomViewProps {
  room: LaboratoryRoom;
  allInstruments: Instrument[];
  onSelectInstrument: (instrumentId: string) => void;
  onBackToLabLayout: () => void;
  language: 'ar' | 'en';
  isDarkMode: boolean;
  selectedIndustry?: IndustryFilterId;
}

interface RoomVideoInfo {
  titleAr: string;
  titleEn: string;
  youtubeId?: string;
  youtubeVideoId?: string;
  duration: string;
  descriptionAr: string;
  descriptionEn: string;
  testTagAr: string;
  testTagEn: string;
}

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

function extractValidYouTubeId(
  video?: { youtubeVideoId?: string; youtubeId?: string } | null
): string | null {
  const raw = (video?.youtubeVideoId || video?.youtubeId || '').trim();
  if (!raw) return null;
  if (YOUTUBE_ID_PATTERN.test(raw)) return raw;
  try {
    const url = new URL(raw);
    const v = url.searchParams.get('v')?.trim();
    if (v && YOUTUBE_ID_PATTERN.test(v)) return v;
    const tail = url.pathname.split('/').filter(Boolean).pop()?.trim();
    if (tail && YOUTUBE_ID_PATTERN.test(tail)) return tail;
  } catch {
    // Non-URL invalid ID
  }
  return null;
}

const ROOM_VIDEOS_MAP: Record<string, RoomVideoInfo[]> = {
  room_sample_receiving: [
    {
      titleAr: 'سلسلة الحيازة واستلام العينات الدوائية عبر نظام LIMS',
      titleEn: 'Sample Chain of Custody, LIMS Logging & Retained Samples',
      duration: '05:40',
      descriptionAr: 'تطبيق عملي لفحص الأختام وسلسلة التبريد (2–8 °C)، التكويد بالباركود، وأرشفة العينات المرجعية وفق cGMP.',
      descriptionEn: 'Practical workflow for tamper-seal inspection, cold-chain audit (2–8 °C), barcode registration, and retained sample custody.',
      testTagAr: 'إدارة العينات EU Annex 19',
      testTagEn: 'Custody & Retention Annex 19',
    },
  ],
  room_documentation_standards: [
    {
      titleAr: 'إدارة المواد القياسية المرجعية USP <11> وسلامة البيانات ALCOA+',
      titleEn: 'Reference Standards Control (USP <11>) & 21 CFR Part 11 Data Integrity',
      duration: '06:20',
      descriptionAr: 'طريقة حفظ المعايير الأولية في Desiccators وتتبع شهادات CoA وبروتوكولات المراجعة في أنظمة LIMS و CDS.',
      descriptionEn: 'Managing primary reference standards inside desiccators, CoA traceability, and ALCOA+ audit trails in LIMS & CDS.',
      testTagAr: 'سلامة البيانات ISO 17025',
      testTagEn: 'USP <11> & ALCOA+ QA',
    },
  ],
  room_analytical_balance: [
    {
      titleAr: 'الموازين التحليلية الدقيقة ومعايير الوزن الدستورية USP <41>',
      titleEn: 'Analytical Balance Calibration & USP <41> Weighing Accuracy',
      duration: '06:10',
      descriptionAr: 'معايرة نقطة الصفر، تأثير الطاولات الرخامية ومنع التيارات الهوائية المباشرة فوق الميزان لتحديد Minimum Weight.',
      descriptionEn: 'Zero-point calibration, anti-vibration marble isolation, draft-free airflow, and minimum weight per USP <41>.',
      testTagAr: 'معايير الوزن الدستورية USP <41>',
      testTagEn: 'USP <41> Balances & Weighing',
    },
  ],
  room_sample_prep: [
    {
      titleAr: 'طرق استخلاص العينات والترشيح عبر الطور الصلب (SPE)',
      titleEn: 'Solid Phase Extraction (SPE) & Fume Hood Wet Chemistry Prep',
      duration: '07:20',
      descriptionAr: 'خطوات تفعيل العمود داخل ساحبات الأبخرة ذات السحب السالب واستخلاص المركبات الهدف وتجهيز الأطوار المتحركة.',
      descriptionEn: 'Conditioning, sample loading, and elution inside negative-pressure fume hoods for chromatographic cleanup.',
      testTagAr: 'تحضير العينات والكيمياء الرطبة',
      testTagEn: 'Wet Chem & SPE Prep',
    },
    {
      titleAr: 'المبخر الدوراني (Rotary Evaporator) لتركيز وتجفيف المذيبات',
      titleEn: 'Rotary Evaporation & Controlled Vacuum Distillation',
      duration: '04:50',
      descriptionAr: 'التحكم في ضغط التفريغ ودرجة حرارة الحمام المائي لمنع الغليان الفجائي واستخلاص المادة الفعالة بنقاوة تامة.',
      descriptionEn: 'Vacuum pressure and water bath temperature optimization to prevent bumping and recover concentrated analytes.',
      testTagAr: 'استخلاص وتركيز المذيبات',
      testTagEn: 'Extraction & Concentration',
    },
  ],
  room_titration: [
    {
      titleAr: 'تعيين الرطوبة بتقنية كارل فيشر (USP <921>) والمعايرات الجهدية (USP <541>)',
      titleEn: 'Karl Fischer Moisture & Automated Potentiometric Titration',
      duration: '07:15',
      descriptionAr: 'تشغيل خلية كارل فيشر الكولومترية والحجمية، فرن الاستخلاص الحراري، ومعايرة أقطاب pH و USP <645> عند 25 °C.',
      descriptionEn: 'Running Karl Fischer coulometric/volumetric cells, KF headspace oven, and USP <791>/<645> calibration at 25 °C.',
      testTagAr: 'المعايرة و KF و pH الدستوري',
      testTagEn: 'USP <921> / <541> / <791>',
    },
  ],
  room_instrumental_analysis: [
    {
      titleAr: 'مبدأ عمل وتشغيل جهاز الكروماتوغرافيا السائلة عالية الأداء (HPLC)',
      titleEn: 'HPLC Principle, Solvent Flow & Isocratic/Gradient Separation',
      duration: '08:45',
      descriptionAr: 'شرح تطبيقي لحركة الطور المتحرك عبر المضخة الترددية، الحقن الآلي، وفصل المركبات على عمود C18 ورصدها بكاشف DAD.',
      descriptionEn: 'Practical demonstration of mobile phase delivery, autosampler injection, C18 column separation, and DAD UV detection.',
      testTagAr: 'فحص العيار والنقاوة USP <621>',
      testTagEn: 'Assay & Purity USP <621>',
    },
    {
      titleAr: 'كروماتوغرافيا الغاز (GC-FID) لفحص المذيبات المتبقية',
      titleEn: 'Gas Chromatography (GC-FID) Residual Solvents Analysis',
      duration: '06:30',
      descriptionAr: 'آلية حقن حيز الرأس (Headspace) وتغذية غاز الهيليوم والهيدروجين لفصل المذيبات المتطايرة في عمود شعري.',
      descriptionEn: 'Static headspace injection with ultra-pure carrier gases and capillary separation for volatile solvents.',
      testTagAr: 'فحص المذيبات المتبقية USP <467>',
      testTagEn: 'Residual Solvents USP <467>',
    },
  ],
  room_spectroscopy_suite: [
    {
      titleAr: 'مطيافية الأشعة تحت الحمراء FTIR لتأكيد الهوية الجزيئية',
      titleEn: 'FTIR ATR Spectroscopy for Molecular Fingerprinting',
      duration: '05:15',
      descriptionAr: 'وضع بلورة الألماز ATR، قياس طيف الامتصاص الجزيئي، ومطابقة بصمة الإصبع 4000-400 cm⁻¹ مع المرجع الدستوري.',
      descriptionEn: 'ATR diamond crystal placement, molecular absorption measurement, and spectral library correlation.',
      testTagAr: 'تأكيد الهوية الجزيئية USP <197>',
      testTagEn: 'Molecular Identification USP <197>',
    },
  ],
  room_elemental_ashing: [
    {
      titleAr: 'تعيين المتبقي عند الاشتعال USP <281> وتقدير النيتروجين بطريقة كلدال ودوماس',
      titleEn: 'Residue on Ignition (Muffle Furnace 1000°C), Kjeldahl & Dumas Assays',
      duration: '06:50',
      descriptionAr: 'بروتوكول الترميد الكبريتي في فرن Muffle Furnace والهضم الحمضي داخل ساحبة كلدال والتحليل الآلي بطريقة دوماس.',
      descriptionEn: 'Sulfated ash muffle ignition protocol, acid-scrubbed Kjeldahl digestion, and automated Dumas nitrogen combustion.',
      testTagAr: 'الترميد والنيتروجين USP <281>',
      testTagEn: 'USP <281> & <461> Elemental',
    },
  ],
  room_stability_testing: [
    {
      titleAr: 'غرف اختبارات الثبات والتخزين الدستوري ICH Q1A',
      titleEn: 'ICH Q1A Climatic Stability Chambers & Accelerated Testing',
      duration: '08:00',
      descriptionAr: 'ضبط شروط الثبات المسرّع (40°C / 75% RH) والثبات طويل الأمد (25°C / 60% RH) لتعيين مدة صلاحية المنتجات.',
      descriptionEn: 'Accelerated and real-time climatic stability storage protocols determining shelf-life and degradation pathways.',
      testTagAr: 'دراسات الثبات ICH Q1A',
      testTagEn: 'Stability Studies ICH Q1A',
    },
  ],
  room_chemical_storage: [
    {
      titleAr: 'التخزين الكيميائي الآمن بضغط سالب والتحقق من غسيل الزجاجيات',
      titleEn: 'Negative-Pressure Segregated Storage & Acid Glassware Washing',
      duration: '05:55',
      descriptionAr: 'تصنيف الأحماض والقواعد والمذيبات المشتعلة والسموم، وتشغيل غسالة الزجاجيات الآلية تحت ضغط سالب -15 Pa.',
      descriptionEn: 'NFPA/OSHA chemical cabinet segregation, automatic washer validation, and -15 Pa negative-pressure vapor containment.',
      testTagAr: 'السلامة والتخزين -15 Pa',
      testTagEn: 'ATEX Storage & Wash Zone',
    },
  ],
  room_physical_receiving: [
    {
      titleAr: 'استلام عينات الأشكال الصيدلانية واللوجستيات الفيزيائية',
      titleEn: 'Physical QC Sample Receiving, Chain of Custody & Archiving',
      duration: '05:10',
      descriptionAr: 'توثيق شروط الحرارة والرطوبة والتحقق من الموازين التحليلية قبل بدء فحوصات المضغوطات والأشكال الصيدلانية.',
      descriptionEn: 'Environmental thermohygrometer verification, analytical weighing prep, and batch registration prior to physical QC.',
      testTagAr: 'الاستلام والأرشفة الفيزيائية',
      testTagEn: 'Physical Custody & Logs',
    },
  ],
  room_mechanical_tablets: [
    {
      titleAr: 'فحوصات الصلابة (USP <1217>)، الهشاشة (USP <1216>)، والتفكك (USP <701>)',
      titleEn: 'Solid Dosage Hardness, Roche Friability, Disintegration & Weight Variation',
      duration: '06:45',
      descriptionAr: 'تطبيق عملي لفحوصات المقاومة الميكانيكية وتجانس الكتلة USP <905> على طاولات معزولة الاهتزاز.',
      descriptionEn: 'Compendial solid oral dosage form testing on anti-vibration benches following USP <1217>, <1216>, <701>, and <905>.',
      testTagAr: 'رقابة المضغوطات الصلبة',
      testTagEn: 'Solid Dosage Mechanics',
    },
  ],
  room_dissolution_testing: [
    {
      titleAr: 'اختبارات الانحلال الدوائي USP <711> ونزع الغازات الحجمي للأوساط',
      titleEn: 'USP <711> Dissolution Apparatus 1/2 & USP <1092> Media Degassing',
      duration: '07:30',
      descriptionAr: 'إعداد وسط الانحلال عند 37.0 °C ونزع الهواء المذاب لتجنب التصاق الفقاعات بالأقراص ورسم منحنيات f2.',
      descriptionEn: 'Preparing degassed dissolution media per USP <1092> and executing Apparatus 1 basket and Apparatus 2 paddle release curves.',
      testTagAr: 'الانحلال والتحرر USP <711>',
      testTagEn: 'USP <711> & <1092> Degas',
    },
  ],
  room_rheology_thermal: [
    {
      titleAr: 'قياسات اللزوجة الدورانية، الكثافة، الاستقطاب الضوئي، ونقطة الانصهار',
      titleEn: 'Rheology, Oscillating U-Tube Density, Polarimetry & Video Melting Point',
      duration: '06:15',
      descriptionAr: 'تحديد الاستقطاب النوعي [α] وفق USP <781> ومعامل الانكسار والانسياب غير النيوتوني والتحول الطوري.',
      descriptionEn: 'Measuring optical rotation (USP <781>), refractive index, Brookfield viscosity, and capillary melting points.',
      testTagAr: 'الريولوجيا والخواص البصرية',
      testTagEn: 'Rheology & Polarimetry',
    },
  ],
  room_particle_characterization: [
    {
      titleAr: 'توزيع حجم الجسيمات بالليزر (USP <429>) ومؤشر كار للانسيابية (USP <616>)',
      titleEn: 'Laser Diffraction Particle Sizing & Tapped Density / Sieve Flowability',
      duration: '05:50',
      descriptionAr: 'تعيين قيم Dv10/Dv50/Dv90 وحساب معامل هاوسنر ومؤشر كار لضمان انسيابية المساحيق أثناء الكبس.',
      descriptionEn: 'Evaluating Dv50 distribution and powder compressibility (Carr Index & Hausner Ratio) under dust-extracted canopies.',
      testTagAr: 'فيزياء المساحيق والليزر',
      testTagEn: 'Powder Flow USP <616>',
    },
  ],
  room_packaging_leak: [
    {
      titleAr: 'اختبار سلامة العبوات بالتفريغ وصبغة الميثيلين (USP <1207> / ASTM D3078)',
      titleEn: 'Vacuum Bubble Emission & Blue Dye Blister Container Closure Integrity',
      duration: '04:40',
      descriptionAr: 'الكشف غير المتلف عن التسريبات الميكرونية في البليسترات والقوارير تحت تفريغ مضبوط -50 kPa.',
      descriptionEn: 'Detecting micron-scale pinholes in pharmaceutical blister packs and vials using controlled vacuum chambers.',
      testTagAr: 'سلامة التغليف USP <1207>',
      testTagEn: 'CCI Vacuum Leak <1207>',
    },
  ],
  room_medical_triage_lis: [
    {
      titleAr: 'الفرز المخبري، نظام LIS للباركود، وتثقيل العينات السريرية (Pre-Analytical QC)',
      titleEn: 'Clinical Sample Triage, Dual-LIS Accessioning & Refrigerated Centrifugation',
      duration: '05:25',
      descriptionAr: 'استلام عينات EDTA والسترات والسيروم، الفصل بالطرد المركزي المبرد، وضبط سلسلة التبريد 2–8 °C.',
      descriptionEn: 'Pre-analytical barcoded sample sorting (EDTA/Citrate/SST), refrigerated serum separation, and ISO 15189 chain of custody.',
      testTagAr: 'الفرز السريري ISO 15189',
      testTagEn: 'LIS Triage & Pre-Analytics',
    },
  ],
  room_operating_theater: [
    {
      titleAr: 'مواصفات غرفة العمليات الجراحية عقيمة التدفق (+15 Pa) ومراقبة غازات الدم الفورية',
      titleEn: 'Sterile Operating Theater (+15 Pa Laminar HEPA) & Intraoperative STAT Monitoring',
      duration: '06:30',
      descriptionAr: 'تجهيز طاولة العمليات ومصابيح الإضاءة عديمة الظل وأنظمة التخدير ومراقبة غازات الدم والحرارة أثناء الجراحة.',
      descriptionEn: 'Positive-pressure (+15 Pa HEPA) surgical theater engineering, shadowless LED dome lighting, anesthesia workstation, and STAT ABG monitoring.',
      testTagAr: 'غرفة العمليات (+15 Pa)',
      testTagEn: 'Operating Theater Suite',
    },
  ],
  room_hematology_coag: [
    {
      titleAr: 'مبدأ محلل الدم الخماسي CBC (التدفق الخلوي الليزري) وأجهزة التخثر البصرية PT/INR',
      titleEn: '5-Part Differential CBC Hematology & Optical Clot Coagulation Analyzers',
      duration: '07:10',
      descriptionAr: 'فصل الخلايا البيضاء بالليزر والممانعة الكهربائية (Coulter) وقياس زمن البروثرومبين (INR) بدقة سريرية.',
      descriptionEn: 'Laser flow cytometry + electrical impedance WBC/RBC/PLT counting paired with 671 nm optical fibrin clot detection.',
      testTagAr: 'أمراض الدم والتخثر CLSI',
      testTagEn: 'CBC & Coagulation Suite',
    },
  ],
  room_chemistry_immuno: [
    {
      titleAr: 'محللات الكيمياء السريرية الأوتوماتيكية والمناعة بالتألق الكيميائي CLIA',
      titleEn: 'Automated Clinical Chemistry Photometry & Chemiluminescence (CLIA) Immunoassay',
      duration: '07:45',
      descriptionAr: 'حساب الفعاليات الأنزيمية (ALT/AST) بالفوتومتري الحركي وقياس الهرمونات والواسمات بالخرز المغناطيسي وتفاعل الأكريدينيوم.',
      descriptionEn: 'High-throughput kinetic enzymatic clinical chemistry alongside paramagnetic microparticle CLIA hormone & troponin assays.',
      testTagAr: 'الكيمياء والمناعة السريرية',
      testTagEn: 'Chemistry & CLIA Lab',
    },
  ],
  room_blood_gas_poc: [
    {
      titleAr: 'تحليل غازات الدم الشرياني pH / pCO₂ / pO₂ والشوارد المباشرة بالإلكترود ISE',
      titleEn: 'Arterial Blood Gas (ABG), Co-Oximetry & Direct ISE Electrolyte Testing',
      duration: '05:15',
      descriptionAr: 'تطبيق معادلة هندرسون-هاسلبالخ للتحقق من توازن الحمض-قاعدة، اللاكتات، والهيموغلوبين عند بوابة الطوارئ.',
      descriptionEn: 'STAT capillary/arterial syringe analysis using Severinghaus CO₂, Clark O₂, and direct ISE sensors.',
      testTagAr: 'غازات الدم والطوارئ STAT',
      testTagEn: 'STAT Blood Gas & ISE',
    },
  ],
  room_molecular_pcr: [
    {
      titleAr: 'سير العمل أحادي الاتجاه لغرف PCR واستخلاص الأحماض النووية وتضخيم Real-Time qPCR',
      titleEn: 'Unidirectional Airlock Workflow (+15/-15 Pa): Magnetic Extraction & Real-Time qPCR',
      duration: '08:20',
      descriptionAr: 'تطبيق الضبط الهندسي لغرفة الضغط الموجب (+15 Pa) للتحضير وغرفة الضغط السالب (-15 Pa) للتضخيم وحساب كفاءة التضاعف Ct.',
      descriptionEn: 'Strict unidirectional contamination control across airlock doors: automated magnetic bead DNA/RNA lysis and 96-well fluorescence qPCR.',
      testTagAr: 'البيولوجيا الجزيئية MIQE',
      testTagEn: 'Unidirectional qPCR Suite',
    },
  ],
  room_mb_sample_receiving: [
    {
      titleAr: 'استلام العينات الميكروبيولوجية وفحص العبوات عبر نافذة التمرير UV-C Pass-Box',
      titleEn: 'Microbiology Sample Receiving, Integrity Audit & UV-C Pass-Box Transfer',
      duration: '05:20',
      descriptionAr: 'فحص سلامة أغطية العينات، التكويد بالباركود، وتمرير العينات المعقمة عبر نافذة تمرير مزودة بقفل هوائي وأشعة 254 nm.',
      descriptionEn: 'Verifying container closure integrity, tamper seals, barcode logging, and sanitized transfer through interlocked UV-C pass-boxes.',
      testTagAr: 'سلسلة الحيازة USP <1117>',
      testTagEn: 'USP <1117> Sample Custody',
    },
  ],
  room_mb_documentation: [
    {
      titleAr: 'إدارة ملفات الـ ISO وسجلات قراءات المستعمرات والأرشفة الدستورية ALCOA+',
      titleEn: 'Microbiology QA Documentation, ISO 17025 Binders & ALCOA+ Data Integrity',
      duration: '05:45',
      descriptionAr: 'توثيق خرائط التلوث البيئي (EM Trend Analysis) وسجلات اختبار الأوساط وتدقيق بيانات OOS الميكروبية.',
      descriptionEn: 'Managing environmental monitoring trend charts, media GPT records, and OOS microbial investigation SOPs.',
      testTagAr: 'التوثيق والجودة ISO 17025',
      testTagEn: 'ISO 17025 & ALCOA+ QA',
    },
  ],
  room_mb_media_prep: [
    {
      titleAr: 'تحضير الأوساط الزرعية وضبط الـ pH (±0.2 عند 25 °C) والحضن الحراري في الحاضنة الدوارة',
      titleEn: 'Culture Media Hydration, pH Verification & Agar Tempering (45–50 °C)',
      duration: '06:15',
      descriptionAr: 'وزن البودرة الجافة بدقة، إذابتها بالتحريك الحراري، ضبط الـ pH، وإبقاء الآجار منصهراً في الحمام المائي قبل التعقيم.',
      descriptionEn: 'Gravimetric dehydration media weighing, heated magnetic stirring, post-cooling pH verification, and water bath tempering.',
      testTagAr: 'تحضير الأوساط USP <61>',
      testTagEn: 'Media Prep USP <61>',
    },
  ],
  room_mb_sterilization: [
    {
      titleAr: 'بروتوكول التعقيم بالبخار (121 °C) وإزالة البيروجينات بالحرارة الجافة (250 °C) وفحص المؤشر الحيوي',
      titleEn: 'Clean Media vs. Kill Autoclaving (121 °C), Dry-Heat Depyrogenation (250 °C) & BI Testing',
      duration: '07:10',
      descriptionAr: 'شرح الفصل الإلزامي بين أوتوكلاف الأوساط النظيفة وأوتوكلاف إعدام النفايات الجرثومية، وفحص Bowie-Dick و Geobacillus stearothermophilus.',
      descriptionEn: 'Mandatory physical segregation of Clean Media vs Biohazard Kill autoclaves alongside Bowie-Dick air-removal and spore BI checks.',
      testTagAr: 'التعقيم وإزالة البيروجينات USP <1229>',
      testTagEn: 'USP <1229.1> & <1228.1>',
    },
  ],
  room_mb_incubation: [
    {
      titleAr: 'الحضن المزدوج الدستوري (30-35 °C للبكتيريا و 20-25 °C للفطور) والعد الدقيق للمستعمرات CFU',
      titleEn: 'Segregated Dual Incubation (30–35 °C / 20–25 °C) & Validated CFU Colony Counting',
      duration: '06:00',
      descriptionAr: 'منع التلوث المتبادل داخل الحاضنات المصنفة وتطبيق قواعد العد الإحصائي الدستورية (25–250 CFU للبكتيريا، 8–80 للخمائر).',
      descriptionEn: 'Separate thermal zones for bacterial/fungal recovery and countable plate range determination (25–250 CFU).',
      testTagAr: 'التحضين والعد USP <61>',
      testTagEn: 'USP <61> Incubation & CFU',
    },
  ],
  room_mb_washing: [
    {
      titleAr: 'غسيل الأدوات الزجاجية في ضغط سالب (-5 Pa) وتحريرها من بقايا المنظفات السامة للميكروبات',
      titleEn: 'Negative-Pressure (-5 Pa) Glassware Washing & Acid/Detergent Residue Rinsing',
      duration: '04:55',
      descriptionAr: 'غسل القوارير بدرجة حرارة عالية وشطفها بالماء المنقى PW لإزالة أي مثبطات كيميائية قد تقتل الجراثيم أثناء الفحص.',
      descriptionEn: 'High-temperature detergent cycles and final PW/WFI rinsing to eliminate inhibitory chemical residues.',
      testTagAr: 'التنظيف والتجفيف (-5 Pa)',
      testTagEn: 'Wash Zone (-5 Pa Exhaust)',
    },
  ],
  room_mb_media_pouring: [
    {
      titleAr: 'صب أطباق الآجار تحت تدفق هوائي صفائحي ISO 5 واختبار خصوبة الأوساط GPT',
      titleEn: 'Grade A (ISO 5) Laminar Flow Agar Pouring & Growth Promotion Testing (GPT)',
      duration: '05:50',
      descriptionAr: 'توزيع الأوساط المعقمة داخل كبينة LAF تحت ضغط +15 Pa وإجراء اختبارات التحدي بسلالات ATCC (50–200% استرداد).',
      descriptionEn: 'Aseptic petri dish pouring inside a +15 Pa cleanroom Grade A hood followed by ATCC reference strain GPT challenge.',
      testTagAr: 'اختبار الخصوبة GPT <61>',
      testTagEn: 'Grade A Pouring & GPT',
    },
  ],
  room_mb_water_testing: [
    {
      titleAr: 'الترشيح الغشائي لمياه PW و WFI (USP <1231>) وفحص السموم البكتيرية LAL (USP <85>)',
      titleEn: 'Pharmaceutical Water Membrane Filtration (R2A) & Kinetic Chromogenic LAL Endotoxin Assay',
      duration: '08:15',
      descriptionAr: 'مقارنة حدود الشرب vs PW vs WFI والكشف المبكر عن Pseudomonas aeruginosa و Burkholderia cepacia وسموم LPS.',
      descriptionEn: 'Membrane filtration bioburden testing (10 CFU/100 mL WFI) and sub-0.25 EU/mL endotoxin quantification via USP <85>.',
      testTagAr: 'المياه والسموم USP <1231>/<85>',
      testTagEn: 'PW / WFI & LAL <85>',
    },
  ],
  room_mb_mlt_testing: [
    {
      titleAr: 'فحوصات الحدود الميكروبية للأدوية غير العقيمة USP <61>/<62> وتحييد المواد الحافظة',
      titleEn: 'Microbial Enumeration (TAMC/TYMC) & Specified Microorganisms USP <61>/<62>',
      duration: '07:25',
      descriptionAr: 'تطبيق التحضير بالترشيح الغشائي وصب الأطباق والبحث النوعي عن E. coli و Salmonella و S. aureus و C. albicans.',
      descriptionEn: 'Neutralizer validation, membrane filtration bioburden counts, and absence of specified pathogens.',
      testTagAr: 'الحدود الميكروبية <61>/<62>',
      testTagEn: 'MLT Bioburden <61>/<62>',
    },
  ],
  room_mb_black_zone: [
    {
      titleAr: 'بروتوكول المنطقة السوداء (+15 Pa) ونزع ملابس الشارع والانتقال الأولي عبر Step-Over Bench',
      titleEn: 'Black Gowning Airlock (+15 Pa): De-Gowning, Sanitization & Step-Over Protocol',
      duration: '04:40',
      descriptionAr: 'المرحلة الأولى من سلسلة غرف التبديل العقيمة: حفظ الأمتعة، غسل وتعقيم اليدين، والعبور إلى المنطقة الرمادية.',
      descriptionEn: 'Stage 1 EU GMP Annex 1 personnel gowning flow: street garment lockup, aseptic handwashing, and airlock entry.',
      testTagAr: 'المنطقة السوداء +15 Pa',
      testTagEn: 'Black Zone +15 Pa Airlock',
    },
  ],
  room_mb_grey_zone: [
    {
      titleAr: 'ارتداء البدلة العقيمة (Tyvek) والقفازات المزدوجة في المنطقة الرمادية (+30 Pa)',
      titleEn: 'Grey Zone (+30 Pa) Aseptic Tyvek Suiting, Hood, Goggles & Double-Gloving',
      duration: '05:35',
      descriptionAr: 'ارتداء البذلة المعقمة بالضغط بدون ملامسة السطح الخارجي وفحص سلامة الارتداء بالمرآة قبل دخول المنطقة البيضاء.',
      descriptionEn: 'No-touch sterile coverall donning, boot covers, double sterile gloves, and mirror audit before entering Grade A/B.',
      testTagAr: 'المنطقة الرمادية +30 Pa',
      testTagEn: 'Grey Zone +30 Pa Airlock',
    },
  ],
  room_mb_white_zone: [
    {
      titleAr: 'اختبار العقامة الدستوري USP <71> بالنظام المغلق (Steritest) في المنطقة البيضاء (+45 Pa)',
      titleEn: 'White Zone (+45 Pa / Grade A LAF) Closed-System Steritest® Sterility Assay USP <71>',
      duration: '08:40',
      descriptionAr: 'أعلى نقطة ضغط (+45 Pa) لتنفيذ اختبار العقامة على الحقن واللقاحات في عبوات FTM و TSB على مدى 14 يوماً.',
      descriptionEn: 'Highest cleanroom overpressure (+45 Pa) executing closed-canister Steritest filtration with 14-day TSB/FTM incubation.',
      testTagAr: 'اختبار العقامة USP <71>',
      testTagEn: 'Sterility Test USP <71>',
    },
  ],
};

// Default fallback video if room has no specific video entry
const DEFAULT_FALLBACK_VIDEO: RoomVideoInfo = {
  titleAr: 'الممارسات المخبرية الجيدة والرقابة النوعية التحليلية (GLP)',
  titleEn: 'Good Laboratory Practices (GLP) & Quality Control Protocols',
  duration: '05:40',
  descriptionAr: 'المعايير المعتمدة لإدارة العينات، توثيق البيانات التحليلية، ومعايرة الأجهزة وفق متطلبات ISO/IEC 17025.',
  descriptionEn: 'Accredited workflows for sample custody, data integrity, and instrument qualification under ISO/IEC 17025.',
  testTagAr: 'الممارسات المخبرية الجيدة GLP',
  testTagEn: 'Good Laboratory Practices GLP',
};

export const RoomView: React.FC<RoomViewProps> = React.memo(({
  room,
  allInstruments,
  onSelectInstrument,
  onBackToLabLayout,
  language,
  isDarkMode,
  selectedIndustry = 'all',
}) => {
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const adaptedRoom = useMemo(
    () => getAdaptedRoomInfo(room, selectedIndustry, isAr),
    [room, selectedIndustry, isAr]
  );
  const activeIndustryMeta = useMemo(
    () => INDUSTRY_OPTIONS.find((opt) => opt.id === selectedIndustry),
    [selectedIndustry]
  );

  // Find assigned instruments (O(1) map lookup, memoized across theme/video toggles)
  const assignedInstruments = useMemo(() => {
    const byId = new Map(allInstruments.map((inst) => [inst.id, inst]));
    return room.assignedInstrumentIds
      .map((id) => byId.get(id))
      .filter(Boolean) as Instrument[];
  }, [room.assignedInstrumentIds, allInstruments]);

  // Retrieve central room record from database
  const centralRoom = useMemo(() => getCentralRoom(room.id), [room.id]);

  // Find compendial tests for this room from central database or fallback
  const rawCompendialTests = useMemo(
    () => centralRoom?.compendialTests || COMPENDIAL_TESTS_DATA.filter((t) => t.roomId === room.id),
    [centralRoom, room.id]
  );

  // Videos list for this room — strictly filtered to entries with a real, non-empty YouTube ID
  const roomVideos = useMemo(() => {
    const source =
      centralRoom?.educationalVideos && centralRoom.educationalVideos.length > 0
        ? centralRoom.educationalVideos
        : ROOM_VIDEOS_MAP[room.id] || [DEFAULT_FALLBACK_VIDEO];
    return source
      .map((video) => {
        const validYouTubeId = extractValidYouTubeId(video);
        return validYouTubeId ? { ...video, validYouTubeId } : null;
      })
      .filter(Boolean) as Array<RoomVideoInfo & { validYouTubeId: string }>;
  }, [centralRoom, room.id]);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const safeVideoIndex = roomVideos.length === 0 ? 0 : Math.min(activeVideoIndex, roomVideos.length - 1);
  const currentVideo = roomVideos[safeVideoIndex] || null;
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  return (
    <div className="w-full max-w-md md:max-w-5xl lg:max-w-7xl mx-auto px-4 py-6 pb-24 transition-colors duration-200 box-border overflow-x-hidden">
      
      {/* 1. ROOM HEADER HERO & RETURN BUTTON */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <button
              onClick={onBackToLabLayout}
              className="adaptive-hover-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer border border-[#E2E8F0] dark:border-[#1E293B]"
            >
              {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{isAr ? 'الرجوع لمخطط المخبر 3D' : 'Back to 3D Floor Plan'}</span>
            </button>
            <span className="tech-spec-tag font-mono">
              {room.code}
            </span>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              {isAr ? 'المستوى 3: تفاصيل الغرفة والاختبارات' : 'Level 3: Room View & Compendial Assays'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-1">
            {selectedIndustry !== 'all' && activeIndustryMeta && (
              <span
                className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border ${
                  adaptedRoom.isOutOfScope
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                    : 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30'
                }`}
              >
                {isAr ? activeIndustryMeta.labelAr : activeIndustryMeta.labelEn}
                {adaptedRoom.isOutOfScope ? (isAr ? ' · خارج النطاق' : ' · Inactive') : ''}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            <BidiText text={isAr ? adaptedRoom.nameAr : adaptedRoom.nameEn} />
          </h1>
          <p className="text-xs sm:text-sm font-mono text-slate-400 dark:text-slate-500 mt-1">
            {isAr ? adaptedRoom.nameEn : adaptedRoom.nameAr}
          </p>
        </div>

        {/* Environmental Criteria Chips */}
        <div data-tour="room-env-criteria" className="grid grid-cols-2 sm:flex sm:items-center gap-2 shrink-0">
          <div className="p-2.5 rounded-2xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xs flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-amber-500 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block font-mono">{isAr ? 'الحرارة والرطوبة' : 'Temp / RH'}</span>
              <AnimatedNumericString
                text={room.environmentalCriteriaAr.temperature}
                className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono"
              />
            </div>
          </div>

          <div className="p-2.5 rounded-2xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xs flex items-center gap-2">
            <Wind className="w-4 h-4 text-teal-500 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block font-mono">{isAr ? 'تبادل الهواء' : 'Air Exchange'}</span>
              <AnimatedNumericString
                text={room.environmentalCriteriaAr.airExchangeRate}
                className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Room Purpose Banner */}
      <div className="mb-6 p-4 sm:p-5 rounded-3xl bg-blueprint-grid bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] flex items-start gap-3">
        <div className="w-9 h-9 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
          <Info className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
              {isAr ? 'الوظيفة المعمارية والتشغيلية للغرفة' : 'Operational & Compendial Purpose'}
            </span>
            {room.pressureDifferentialPa !== undefined && (
              <span dir="ltr" className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-mono text-[10px] font-black">
                {room.pressureDifferentialPa > 0 ? `+${room.pressureDifferentialPa} Pa` : `${room.pressureDifferentialPa} Pa`}
              </span>
            )}
            {room.isAirlockProtected && (
              <span className="px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 font-mono text-[10px] font-bold">
                {isAr ? 'محمية بقفل هوائي (Airlock)' : 'Interlocked Airlock'}
              </span>
            )}
          </div>
          <p className={`text-xs sm:text-sm text-slate-700 dark:text-slate-300 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
            <RichScientificText
              text={isAr ? adaptedRoom.functionAr : adaptedRoom.functionEn}
              isAr={isAr}
              maxStandardBadges={3}
              maxNumericHighlights={4}
            />
          </p>
        </div>
      </div>

      {/* BESPOKE MICROBIOLOGY SCIENTIFIC PROTOCOL CARDS */}
      {room.id === 'room_mb_water_testing' && (
        <div className="mb-8 p-5 rounded-3xl bg-white dark:bg-[#131B2E] border border-cyan-500/35 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-cyan-500" />
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                {isAr
                  ? 'المقارنة الدستورية لدرجات المياه الصيدلانية والملوثات الحرجة (USP <1231> & <85>)'
                  : 'Compendial Pharmaceutical Water Matrix & Clinical Hazard Alerts'}
              </h2>
            </div>
            <span className="tech-spec-tag font-mono text-[10px]">Potable vs PW vs WFI</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-bold">
                  <th className="p-2.5 rounded-s-xl">{isAr ? 'نوع المياه' : 'Water Grade'}</th>
                  <th className="p-2.5">{isAr ? 'الحد الميكروبي (Action Limit)' : 'Microbial Action Limit'}</th>
                  <th className="p-2.5">{isAr ? 'السموم البكتيرية LAL' : 'Endotoxin Limit'}</th>
                  <th className="p-2.5 rounded-e-xl">{isAr ? 'الموصلية / TOC' : 'Conductivity & TOC'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-mono text-[11px]">
                <tr>
                  <td className="p-2.5 font-bold text-slate-800 dark:text-slate-200">Potable Water (مياه الشرب)</td>
                  <td className="p-2.5"><bdi dir="ltr" className="tabular-nums [unicode-bidi:isolate]">≤ 500 CFU/mL</bdi> (Heterotrophic)</td>
                  <td className="p-2.5 text-slate-400">{isAr ? 'غير محدد للحقن' : 'Not regulated'}</td>
                  <td className="p-2.5">{isAr ? 'أولية فقط (تغذية)' : 'Feedwater only'}</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-cyan-700 dark:text-cyan-300">Purified Water (PW)</td>
                  <td className="p-2.5"><bdi dir="ltr" className="tabular-nums [unicode-bidi:isolate]">≤ 100 CFU/mL</bdi> (R2A 5–7d)</td>
                  <td className="p-2.5 text-slate-400">{isAr ? 'غير مطلوب للحبوب/الشرابات' : 'N/A (Non-parenteral)'}</td>
                  <td className="p-2.5"><bdi dir="ltr" className="tabular-nums [unicode-bidi:isolate]">≤ 1.3 µS/cm @25°C · TOC ≤ 500 ppb</bdi></td>
                </tr>
                <tr className="bg-emerald-50/60 dark:bg-emerald-950/20">
                  <td className="p-2.5 font-black text-emerald-700 dark:text-emerald-300">Water for Injection (WFI)</td>
                  <td className="p-2.5 font-bold"><bdi dir="ltr" className="tabular-nums [unicode-bidi:isolate]">≤ 10 CFU / 100 mL</bdi></td>
                  <td className="p-2.5 font-black text-rose-600 dark:text-rose-400"><bdi dir="ltr" className="tabular-nums [unicode-bidi:isolate]">&lt; 0.25 EU/mL</bdi></td>
                  <td className="p-2.5"><bdi dir="ltr" className="tabular-nums [unicode-bidi:isolate]">≤ 1.3 µS/cm @25°C · TOC ≤ 500 ppb</bdi></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              <strong className="text-rose-600 dark:text-rose-400 block mb-0.5">
                {isAr
                  ? 'تنبيه الممرضات والخطر السريري للسموم الداخلية (Endotoxin Shock):'
                  : 'Objectionable Waterborne Pathogens & Pyrogenic Endotoxin Shock Alert:'}
              </strong>
              {isAr
                ? 'الكشف عن Pseudomonas aeruginosa أو Burkholderia cepacia complex (BCC) يُبطل دفعات المستحضرات السائلة والمائية فوراً لتشكيلها Biofilms مقاومة للمطهرات. أما بقايا الجدار الخلوي للبكتيريا سالبة الغرام (LPS Endotoxins) في WFI فتسبب صدمة إنتانية وحمى قاتلة حتى لو كانت البكتيريا ميتة، ولا تُدمَّر بالأوتوكلاف العادي بل بفرن 250 °C أو بترشيح فائق.'
                : 'Any recovery of Pseudomonas aeruginosa or Burkholderia cepacia complex (BCC) triggers immediate batch rejection due to disinfectant-resistant biofilm formation. Gram-negative LPS endotoxins in WFI survive standard autoclaving and induce lethal pyrogenic shock unless eliminated via 250 °C depyrogenation or ultrafiltration.'}
            </div>
          </div>
        </div>
      )}

      {room.id === 'room_mb_sterilization' && (
        <div className="mb-8 p-5 rounded-3xl bg-white dark:bg-[#131B2E] border border-orange-500/35 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-orange-500" />
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                {isAr
                  ? 'بروتوكول الفصل الإلزامي بين الأوتوكلاف النظيف وأوتوكلاف الإعدام الحيوي'
                  : 'Mandatory Dual-Autoclave Segregation & Validation Indicators'}
              </h2>
            </div>
            <span className="tech-spec-tag font-mono text-[10px]">USP &lt;1229.1&gt; / &lt;1228.1&gt;</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/30">
              <strong className="text-sky-700 dark:text-sky-300 block mb-1">
                {isAr ? '1. أوتوكلاف تحضير الأوساط النظيفة (Clean Media - أزرق)' : '1. Clean Media Autoclave (Blue)'}
              </strong>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {isAr
                  ? 'مخصص حصراً لتعقيم أوساط TSA و SDA والمرشحات عند 121 °C لمدة 15–20 دقيقة دون تعريضها لمصادر ملوثة لمنع أي تلوث متبادل أو روائح كيميائية.'
                  : 'Dedicated strictly to sterilizing pristine TSA/SDA media, dilution buffers, and filter funnels at 121 °C without biohazard cross-contamination.'}
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30">
              <strong className="text-rose-700 dark:text-rose-300 block mb-1">
                {isAr ? '2. أوتوكلاف إعدام النفايات الملوثة (Biohazard Kill - أحمر)' : '2. Biohazard Waste Kill Autoclave (Red)'}
              </strong>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {isAr
                  ? 'مخصص لإعدام الأطباق النامية والمزارع البكتيرية بدورة 134 °C أو دورة قتل ممددة قبل التخلص الآمن، مع التحقق اليومي باختبار Bowie-Dick وأبواغ Geobacillus stearothermophilus.'
                  : 'Dedicated exclusively to bioburden kill cycles on incubated plates and cultures prior to disposal, verified daily via Bowie-Dick & G. stearothermophilus BIs.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {(room.id === 'room_mb_black_zone' || room.id === 'room_mb_grey_zone' || room.id === 'room_mb_white_zone') && (
        <div className="mb-8 p-5 rounded-3xl bg-white dark:bg-[#131B2E] border border-emerald-500/35 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Wind className="w-5 h-5 text-emerald-500" />
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                {isAr
                  ? 'سلسلة تدرج الضغط والأقفال الهوائية لجناح العقامة (EU GMP Annex 1)'
                  : 'Sterility Suite Progressive Pressure Cascade & Airlock Gowning'}
              </h2>
            </div>
            <span className="tech-spec-tag font-mono text-[10px]">+15 Pa → +30 Pa → +45 Pa</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className={`p-3 rounded-2xl border ${room.id === 'room_mb_black_zone' ? 'bg-slate-900 text-white border-amber-400 ring-2 ring-amber-400/40' : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10'}`}>
              <div className="flex items-center justify-between font-mono font-black mb-1">
                <span>BLACK ZONE</span>
                <span className="text-cyan-500">+15 Pa</span>
              </div>
              <p className="text-[11px] opacity-90">
                {isAr ? 'نزع ملابس الشارع، خزائن الأمتعة، غسل وتعقيم اليدين وتجاوز مقعد Step-Over.' : 'Street garment removal, hand sanitization & initial step-over bench.'}
              </p>
            </div>
            <div className={`p-3 rounded-2xl border ${room.id === 'room_mb_grey_zone' ? 'bg-indigo-950 text-white border-amber-400 ring-2 ring-amber-400/40' : 'bg-indigo-500/10 border-indigo-500/30'}`}>
              <div className="flex items-center justify-between font-mono font-black mb-1">
                <span>GREY ZONE (Grade C/B)</span>
                <span className="text-indigo-400">+30 Pa</span>
              </div>
              <p className="text-[11px] opacity-90">
                {isAr ? 'ارتداء البدلة المعقمة Tyvek والغطاء والقفازات المزدوجة دون ملامسة السطح الخارجي.' : 'Sterile Tyvek coverall, hood, goggles & double sterile gloving.'}
              </p>
            </div>
            <div className={`p-3 rounded-2xl border ${room.id === 'room_mb_white_zone' ? 'bg-emerald-950 text-white border-amber-400 ring-2 ring-amber-400/40' : 'bg-emerald-500/10 border-emerald-500/30'}`}>
              <div className="flex items-center justify-between font-mono font-black mb-1">
                <span>WHITE ZONE (Grade B/A)</span>
                <span className="text-emerald-400">+45 Pa</span>
              </div>
              <p className="text-[11px] opacity-90">
                {isAr ? 'كبينة ISO 5 LAF ومضخة Steritest لاختبار العقامة USP <71> مع عداد الجسيمات المستمر.' : 'Grade A LAF cabinet & Steritest pump for USP <71> sterility testing.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION A: ASSIGNED ROOM INSTRUMENTS (FULL WIDTH) */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Box className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                {isAr ? (
                  <>
                    الأجهزة المخبرية الموجودة داخل هذه الغرفة (<NumberTicker value={assignedInstruments.length} durationMs={520} />)
                  </>
                ) : (
                  <>
                    Installed Room Instruments (<NumberTicker value={assignedInstruments.length} durationMs={520} />)
                  </>
                )}
              </h2>
              <span className="text-[11px] text-slate-400">
                {isAr ? 'انقر على أي جهاز للانتقال إلى وضع التشريح العميق 3D والمواد' : 'Click any instrument to enter 3D Deep Anatomy & Materials'}
              </span>
            </div>
          </div>
        </div>

        {assignedInstruments.length > 0 ? (
          <div data-tour="room-instruments-list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {assignedInstruments.map((inst, idx) => (
              <SpotlightCard
                key={inst.id}
                staggerIndex={idx}
                spotlightColor="rgba(20, 184, 166, 0.14)"
                spotlightBorderColor="rgba(20, 184, 166, 0.45)"
                onClick={() => onSelectInstrument(inst.id)}
                className="adaptive-hover-card group relative p-4 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-teal-500/50 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="tech-spec-tag font-mono text-[10px]">
                      {isAr ? inst.techniqueAr : inst.techniqueEn}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      <NumberTicker value={inst.components?.length || inst.componentCount || 8} durationMs={500} /> {isAr ? 'مكونات' : 'parts'}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors leading-snug break-words">
                    {isAr ? inst.nameAr : inst.nameEn}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5 break-words leading-tight">
                    {inst.nameEn}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed break-words">
                    {isAr ? inst.descriptionAr : inst.descriptionEn}
                  </p>
                  {isPlayableInLabCraft(inst.id) && (
                    <div className="mt-2.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/25">
                        <Play className="w-2.5 h-2.5 fill-current shrink-0" />
                        <span>{isAr ? 'تدرّب عملياً (LabCraft)' : 'LabCraft Simulation'}</span>
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:underline flex items-center gap-1">
                    <span>{isAr ? 'تشريح الجهاز 3D' : 'Deep Anatomy'}</span>
                    <Arrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-teal-500 group-hover:bg-teal-500/10 transition">
                    <Box className="w-3.5 h-3.5" />
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        ) : (
          <div className="p-6 rounded-3xl bg-slate-50 dark:bg-white/5 border border-dashed border-slate-300 dark:border-slate-700 text-center text-slate-500 text-xs">
            {isAr
              ? 'هذه الغرفة تضم أدوات ومعدات دعم تحضيرية عامة (انظر التجهيزات الملحقة أدناه).'
              : 'This room houses general preparatory and auxiliary lab instruments.'}
          </div>
        )}
      </div>

      {/* SECTION B & C: COMPENDIAL ASSAYS & VIDEO STUDIO (BALANCED GRID) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SECTION B: COMPENDIAL TESTS (الاختبارات الدستورية) (7 COLS) */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                    {isAr ? (
                      <>
                        الاختبارات الدستورية المعتمدة في هذه الغرفة (<NumberTicker value={rawCompendialTests.length} durationMs={520} />)
                      </>
                    ) : (
                      <>
                        Compendial Tests & Assays (<NumberTicker value={rawCompendialTests.length} durationMs={520} />)
                      </>
                    )}
                  </h2>
                  <span className="text-[11px] text-slate-400">
                    {isAr ? 'شرح علمي مبسط لكل فحص وفق دستور الأدوية الأمريكي والأوروبي' : 'Simplified scientific explanations under USP / EP standards'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {rawCompendialTests.length > 0 ? (
                rawCompendialTests.map((test: any, idx: number) => {
                  const chapter = test.pharmacopeialCode || test.chapterCode || 'USP Standard';
                  const desc = isAr
                    ? (test.scientificPrincipleAr || test.descriptionAr)
                    : (test.scientificPrincipleEn || test.descriptionEn);
                  const instId = test.associatedInstrumentId || test.instrumentId;
                  const criteria = isAr
                    ? (test.acceptanceCriteriaAr || '')
                    : (test.acceptanceCriteriaEn || '');

                  return (
                    <SpotlightCard
                      key={test.id}
                      staggerIndex={idx}
                      spotlightColor="rgba(14, 165, 233, 0.12)"
                      spotlightBorderColor="rgba(20, 184, 166, 0.42)"
                      className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xs space-y-2.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {isAr ? test.nameAr : test.nameEn}
                        </h3>
                        <span className="self-start sm:self-auto tech-spec-tag font-mono text-[11px]">
                          {chapter}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed tabular-nums">
                        <RichScientificText text={desc} isAr={isAr} maxStandardBadges={2} maxNumericHighlights={3} />
                      </p>

                      {criteria && (
                        <div className="p-2.5 rounded-2xl bg-teal-50/60 dark:bg-teal-950/20 border border-teal-500/20 text-xs">
                          <span className="font-bold text-teal-700 dark:text-teal-300 block text-[11px] mb-0.5">
                            {isAr ? 'معايير القبول الدستورية (Acceptance Criteria):' : 'Pharmacopeial Acceptance Criteria:'}
                          </span>
                          <span className="text-slate-700 dark:text-slate-300 text-[11px] leading-relaxed tabular-nums">
                            <RichScientificText text={criteria} isAr={isAr} maxStandardBadges={2} maxNumericHighlights={3} />
                          </span>
                        </div>
                      )}

                      <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 font-mono text-[11px] tabular-nums">
                          <BidiText text={isAr ? `نوع العينة: ${test.sampleTypeAr}` : `Sample: ${test.sampleTypeEn}`} />
                        </span>

                        {instId && (
                          <button
                            onClick={() => onSelectInstrument(instId)}
                            className="text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1 font-bold cursor-pointer text-xs"
                          >
                            <span>{isAr ? 'فتح جهاز الفحص' : 'Open Instrument'}</span>
                            <Arrow className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </SpotlightCard>
                  );
                })
              ) : (
                <div className="p-4 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 text-xs text-slate-500">
                  {isAr ? 'تُجرى في هذه الغرفة العمليات التمهيدية والتحضيرية العامة للمحاليل والعينات.' : 'General preparatory operations and volumetric reagent prep.'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT / BOTTOM: OPTIONAL LITE YOUTUBE PLAYER + ALWAYS-VISIBLE AUXILIARY EQUIPMENT (5 COLS) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-20 space-y-4">
            {/* Render Educational Demo Player ONLY when a real, valid YouTube ID exists */}
            {currentVideo && (
              <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm space-y-4">
                {/* Player Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                      <Video className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {isAr ? 'المشغل التعليمي التوضيحي' : 'Educational Demo Player'}
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        {isAr ? 'فيديوهات تطبيقية للمختبر' : 'Practical Lab SOP Demos'}
                      </span>
                    </div>
                  </div>

                  <span className="tech-spec-tag font-mono text-[10px]">
                    <bdi dir="ltr" className="tabular-nums">{currentVideo.duration}</bdi>
                  </span>
                </div>

                {/* Lite YouTube Embed — iframe mounts strictly after user click */}
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-[#E2E8F0] dark:border-[#1E293B] shadow-inner group">
                  {isPlayingVideo ? (
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${currentVideo.validYouTubeId}?autoplay=1&rel=0`}
                      title={isAr ? currentVideo.titleAr : currentVideo.titleEn}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsPlayingVideo(true)}
                      aria-label={isAr ? `تشغيل الفيديو: ${currentVideo.titleAr}` : `Play video: ${currentVideo.titleEn}`}
                      className="w-full h-full relative flex flex-col items-center justify-center text-center p-4 cursor-pointer select-none bg-gradient-to-t from-black/80 via-black/40 to-black/20"
                    >
                      <img
                        src={`https://img.youtube.com/vi/${currentVideo.validYouTubeId}/hqdefault.jpg`}
                        alt={isAr ? currentVideo.titleAr : currentVideo.titleEn}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:opacity-80 group-hover:scale-105 transition-all duration-300"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />

                      <div className="relative z-10 w-14 h-14 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-xl shadow-teal-600/40 group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-white ms-0.5" />
                      </div>

                      <div className="relative z-10 mt-3 max-w-xs">
                        <span className="tech-spec-tag font-mono text-[10px]">
                          <BidiText text={isAr ? currentVideo.testTagAr : currentVideo.testTagEn} />
                        </span>
                      </div>
                    </button>
                  )}
                </div>

                {/* Video Title & Explanation */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    <BidiText text={isAr ? currentVideo.titleAr : currentVideo.titleEn} />
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1.5 tabular-nums">
                    <RichScientificText
                      text={isAr ? currentVideo.descriptionAr : currentVideo.descriptionEn}
                      isAr={isAr}
                      maxStandardBadges={2}
                      maxNumericHighlights={3}
                    />
                  </p>
                </div>

                {/* Video Selector Tabs (when multiple real videos exist) */}
                {roomVideos.length > 1 && (
                  <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                    <span className="text-[11px] font-bold text-slate-400 block">
                      {isAr ? 'فيديوهات توضيحية أخرى لهذه الغرفة:' : 'Other Available Room Demos:'}
                    </span>
                    <div className="space-y-1.5">
                      {roomVideos.map((vid, idx) => {
                        const isSelected = idx === safeVideoIndex;
                        return (
                          <button
                            key={vid.validYouTubeId + '-' + idx}
                            type="button"
                            onClick={() => {
                              setActiveVideoIndex(idx);
                              setIsPlayingVideo(false);
                            }}
                            className={`w-full p-2.5 rounded-xl text-xs text-start font-medium flex items-center justify-between gap-2 transition cursor-pointer border ${
                              isSelected
                                ? 'bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 font-bold border-teal-500/30'
                                : 'bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 border-transparent'
                            }`}
                          >
                            <span className="break-words leading-tight flex-1">
                              <BidiText text={isAr ? vid.titleAr : vid.titleEn} />
                            </span>
                            <span className="text-[10px] font-mono shrink-0">
                              <bdi dir="ltr" className="tabular-nums">{vid.duration}</bdi>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Auxiliary Lab Equipment — ALWAYS visible */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {isAr ? 'التجهيزات الملحقة والمقاعد المخبرية' : 'Auxiliary Lab Equipment'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(isAr ? room.keyEquipmentsListAr : room.keyEquipmentsListEn).map((eq, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-[#1E293B]/90 border border-[#E2E8F0] dark:border-[#2A374F] text-slate-700 dark:text-slate-200 text-[11px] font-medium tabular-nums leading-relaxed"
                  >
                    <BidiText text={eq} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      <BackToTopButton isAr={isAr} />
    </div>
  );
});
