import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  FileText,
  ShieldCheck,
  FlaskConical,
  Activity,
  Layers,
  ChevronDown,
  ChevronUp,
  Award,
  Zap,
  Target,
  BarChart3,
  Scale,
  Microscope,
  Info,
} from 'lucide-react';
import { Instrument } from '../types/models';
import { AnimatedNumericString, NumberTicker, SpotlightCard } from './MotionPrimitives';
import { RichScientificText, BidiText } from './RichScientificText';
import type {
  ApplicationItem,
  InstrumentProfileData,
} from '../data/instrumentDossierProfilesExtra';

let cachedExtraProfiles: Record<string, InstrumentProfileData> | null = null;
let extraProfilesPromise: Promise<Record<string, InstrumentProfileData>> | null = null;

function loadExtraDossierProfiles(): Promise<Record<string, InstrumentProfileData>> {
  if (cachedExtraProfiles) return Promise.resolve(cachedExtraProfiles);
  if (!extraProfilesPromise) {
    extraProfilesPromise = import('../data/instrumentDossierProfilesExtra').then((m) => {
      cachedExtraProfiles = m.EXTRA_INSTRUMENT_PROFILES;
      return cachedExtraProfiles;
    });
  }
  return extraProfilesPromise;
}

interface InstrumentOverviewDossierProps {
  instrument: Instrument;
  language: 'ar' | 'en';
  isDarkMode: boolean;
}

// Master scientific definitions, principles, and practical real-world applications by instrument ID
const INSTRUMENT_PROFILES_DATABASE: Record<string, InstrumentProfileData> = {
  generic_hplc: {
    preciseDefinitionAr:
      'كروماتوغرافيا السائل عالية الأداء (HPLC) هي منظومة تحليلية فيزيائية-كيميائية دقيقة ومتقدمة مخصصة لفصل، وتعريف، وتعيين التراكيز الكمية والنوعية لمركبات الخلائط الكيميائية والبيولوجية المعقدة. تعتمد على ضخ طور متحرك سائل (Mobile Phase) تحت ضغوط هيدروليكية مرتفعة تصل إلى 400-600 بار عبر عمود ستانلس ستيل محشو بطور ساكن صلب ممتز عالي الانتقائية (حبيبات سيليكا مسامية كروية مرتبطة بسلاسل الأوكتاديسيل C18). تنفصل مكونات العينة وفق معامل توزعها التفاضلي (Differential Partitioning) قبل وصولها إلى كواشف الامتصاص الضوئي أو الفلوري.',
    preciseDefinitionEn:
      'High Performance Liquid Chromatography (HPLC) is an advanced physicochemical analytical system designed to separate, identify, and precisely quantify individual chemical and biological entities within complex mixtures. A liquid mobile phase is forced under high hydraulic pressures (up to 400–600 bar) through a packed stainless-steel column containing a micro-particulate stationary phase (typically 3.5–5 µm porous spherical silica bonded with octadecylsilane C18). Solutes separate based on differential partition coefficients before detection by optical absorption or fluorescence detectors.',
    physicochemicalPrincipleAr:
      'تعتمد على مبدأ كروماتوغرافيا التوزيع بالطور المعكوس (Reversed-Phase Partitioning). تمتلك جزيئات العينة ألفة تآثرية متفاوتة؛ حيث تستبقى المركبات غير القطبية (الكارهة للماء) لفترة أطول عبر قوى فان دير فالس على سلاسل C18، في حين تعبر المركبات القطبية سريعاً مع تيار الطور المتحرك المائي/العضوي. يتم تحديد هوية المركب بدقة من خلال زمن الاحتفاظ المرجعي (Retention Time - Rt)، وتُحدد كميته من خلال المساحة التكاملية للقمة الكروماتوغرافية (Peak Area) وفق قانون المعايرة الطردي.',
    physicochemicalPrincipleEn:
      'Operates on reversed-phase partition chromatography principles. Solutes distribute dynamically between a polar aqueous/organic mobile phase and a non-polar hydrophobic C18 stationary phase. Non-polar analytes are retained longer via hydrophobic dispersion interactions, while polar compounds elute earlier. Qualitative identification is confirmed by retention time (Rt), while quantitative assay is determined through baseline-integrated peak area calibration.',
    governingStandards: ['USP <621>', 'EP 2.2.46', 'ICH Q2(R1)', 'ISO 17025'],
    keyApplications: [
      {
        sectorAr: 'الرقابة النوعية الدوائية (Pharma QC)',
        sectorEn: 'Pharmaceutical Quality Control',
        icon: '💊',
        titleAr: 'فحص العيار ونقاوة المادة الفعالة (API Assay & Purity)',
        titleEn: 'Active Pharmaceutical Ingredient (API) Assay & Uniformity',
        descriptionAr:
          'تعيين النسبة المئوية للمادة الفعالة في الأقراص والحقن والكبسولات بدقة فائقة تتجاوز 99.5% وتكرارية RSD < 1.0% وفق دساتير الأدوية.',
        descriptionEn:
          'Quantitative potency assay of active drug substances and finished dosage forms with precision exceeding 99.5% and RSD < 1.0% under USP monographs.',
        standardCode: 'USP <621> / EP 2.2.46',
      },
      {
        sectorAr: 'دراسات الشوائب والتفكك (Impurities & Degradation)',
        sectorEn: 'Related Substances & Stability',
        icon: '🔬',
        titleAr: 'كشف الشوائب ونواتج التفكك الجانبية (Organic Impurities)',
        titleEn: 'Degradation Products & Synthesis Impurity Profiling',
        descriptionAr:
          'فصل وقياس الشوائب التخليقية ونواتج تفكك الدواء الناتجة عن الحرارة والرطوبة والأكسدة عند مستويات نزرة (حد التعيين الكمي LOQ ≤ 0.05%).',
        descriptionEn:
          'Separating and quantifying degradation products and synthesis by-products under forced stress testing at trace thresholds (LOQ ≤ 0.05%).',
        standardCode: 'ICH Q3A/B / USP <621>',
      },
      {
        sectorAr: 'دراسات الانحلال الصيدلاني (Dissolution Testing)',
        sectorEn: 'In-Vitro Drug Release',
        icon: '🧪',
        titleAr: 'تحليل عينات اختبار الانحلال المقارن (Dissolution Profiles)',
        titleEn: 'Comparative Dissolution & Drug Release Profiling',
        descriptionAr:
          'قياس تراكيز المادة الفعالة المتحررة في أوساط المعدة والأمعاء الاصطناعية على مدار فترات زمنية محددة لمطابقة مكافئة الدواء الجنيس مع الأصيل.',
        descriptionEn:
          'Quantifying dissolved drug kinetics across biorelevant media at scheduled timepoints to determine f1/f2 similarity factors for generic bioequivalence.',
        standardCode: 'USP <711> / EP 2.9.3',
      },
      {
        sectorAr: 'الصناعات الغذائية وسلامة الأغذية (Food Safety)',
        sectorEn: 'Food & Beverage Analysis',
        icon: '🍏',
        titleAr: 'فحص الفيتامينات والسموم الفطرية (Vitamins & Mycotoxins)',
        titleEn: 'Fat/Water-Soluble Vitamins & Aflatoxin Detection',
        descriptionAr:
          'تحليل الفيتامينات A, D, E, K وفيتامينات B، وكشف سموم الأفلاتوكسين والباتولين وبقايا المبيدات في الحبوب والمشروبات.',
        descriptionEn:
          'Simultaneous quantitation of vitamins, artificial preservatives (benzoate, sorbate), and trace carcinogenic mycotoxins (Aflatoxins B1, G1) in foods.',
        standardCode: 'AOAC 999.07 / ISO 14501',
      },
      {
        sectorAr: 'التحاليل الطبية والسموم السريرية (Clinical Toxicology)',
        sectorEn: 'Therapeutic Drug Monitoring',
        icon: '🩸',
        titleAr: 'المراقبة العلاجية لتراكيز الأدوية في الدم (TDM)',
        titleEn: 'Therapeutic Drug Monitoring & Bioanalysis',
        descriptionAr:
          'قياس مستويات الأدوية ذات النطاق العلاجي الضيق في بلازما المرضى (مثل مثبطات المناعة، ومضادات الصرع واللانظميات) لمنع السمية.',
        descriptionEn:
          'Monitoring narrow therapeutic index therapeutics (cyclosporine, tacrolimus, vancomycin) in serum to balance efficacy and eliminate organ toxicity.',
        standardCode: 'CLSI C62-A',
      },
      {
        sectorAr: 'الرقابة البيئية والبتروكيماويات (Environmental)',
        sectorEn: 'Environmental Monitoring',
        icon: '🌱',
        titleAr: 'رصد الملوثات العضوية الثابتة في المياه والتربة (POPs)',
        titleEn: 'Polycyclic Aromatic Hydrocarbons & Pesticide Residues',
        descriptionAr:
          'تحديد بقايا المبيدات الحشرية والهيدروكربونات العطرية متعددة الحلقات (PAHs) في مياه الشرب والمخلفات الصناعية وفق معايير EPA وWHO.',
        descriptionEn:
          'Screening polar herbicides, carbamates, and polycyclic aromatic hydrocarbons (PAHs) in municipal drinking water and wastewater effluents.',
        standardCode: 'EPA Method 8310 / ISO 11369',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'الضغط التشغيلي الأقصى',
        labelEn: 'Max Operating Pressure',
        valueAr: '400 - 600 bar (حسب النظام)',
        valueEn: '400 - 600 bar (Analytical)',
      },
      {
        labelAr: 'نطاق معدل التدفق الحجمي',
        labelEn: 'Flow Rate Range',
        valueAr: '0.05 إلى 5.0 mL/min (بدقة ±0.1%)',
        valueEn: '0.05 to 5.0 mL/min (±0.1% RSD)',
      },
      {
        labelAr: 'دقة وتكرارية الحقن',
        labelEn: 'Injection Precision',
        valueAr: 'RSD < 0.25% لحجم 5 إلى 100 µL',
        valueEn: 'RSD < 0.25% (5–100 µL)',
      },
      {
        labelAr: 'حد الكشف والتعيين الكمي',
        labelEn: 'LOD & LOQ Thresholds',
        valueAr: 'LOD: 0.01 µg/mL • LOQ: 0.05 µg/mL',
        valueEn: 'LOD: ~0.01 µg/mL • LOQ: ~0.05 µg/mL',
      },
    ],
  },

  generic_uv_vis: {
    preciseDefinitionAr:
      'مقياس الطيف الضوئي للأشعة المرئية وفوق البنفسجية ذو الحزمة المزدوجة (Double-Beam UV-Vis Spectrophotometer) هو جهاز تحليل طيفي ضوئي عالي الحساسية يقيس امتصاص أو نفاذ الفوتونات الكهرومغناطيسية عبر المحاليل الكيميائية في المجالين فوق البنفسجي (190-400 نانومتر) والمرئي (400-1100 نانومتر). يتيح التعيين الكمي المباشر والتعريف النوعي للمركبات التي تمتلك إلكترونات تكافؤ قابلة للإثارة أو روابط مضاعفة مقترنة (Chromophores) مع مقارنة شعاع العينة وشعاع المرجع آنياً لضمان استقرار خط الأساس.',
    preciseDefinitionEn:
      'The Double-Beam UV-Vis Spectrophotometer is an optical analytical instrument that measures photon attenuation (absorbance or transmittance) of monochromatic radiation passing through a liquid sample across UV (190–400 nm) and Visible (400–1100 nm) spectral bands. It enables direct quantitative determination and qualitative fingerprinting of molecules containing conjugate bonds, aromatic rings, or transition metal complexes (chromophores), utilizing synchronized dual-beam splitting to nullify lamp fluctuations.',
    physicochemicalPrincipleAr:
      'يعتمد على قانون بير-لامبرت الأساسي (Beer-Lambert Law): A = ε · b · c، حيث يتناسب الامتصاص الضوئي (A) طردياً مع الامتصاصية المولية للنوع الكيميائي (ε)، وطول المسار الضوئي للخلية الكوارتزية (b = 1.00 cm)، وتركيز المادة الممتصة (c). يؤدي امتصاص فوتونات الأشعة فوق البنفسجية والمرئية إلى انتقال الإلكترونات من المدارات الجزيئية الرابطة (π أو n) إلى المدارات المضادة للترابط (π*). تُستخدم قيمة الطول الموجي للامتصاص الأعظمي (λmax) كبصمة نوعية، وشدة الامتصاص كمعيار كمي.',
    physicochemicalPrincipleEn:
      'Governed strictly by the fundamental Beer-Lambert Law: A = ε · b · c, stating that absorbance (A) correlates linearly with the molar absorptivity coefficient (ε), optical pathlength (b = 1.00 cm in quartz cuvette), and analyte concentration (c). Photon absorption induces electronic transitions from bonding or non-bonding orbitals (π, n) to anti-bonding molecular orbitals (π*). Wavelength of maximum absorbance (λmax) provides qualitative identification, while absorbance amplitude yields exact quantitative concentration.',
    governingStandards: ['USP <857>', 'EP 2.2.25', 'ASTM E275', 'ISO 17025'],
    keyApplications: [
      {
        sectorAr: 'التحليل الصيدلاني الروتيني (Pharma QC)',
        sectorEn: 'Routine Pharmaceutical Assays',
        icon: '💊',
        titleAr: 'التعيين الكمي السريع للعيار (Rapid Assay Quantification)',
        titleEn: 'Finished Product Assay & Content Uniformity',
        descriptionAr:
          'قياس تركيز المادة الفعالة في المحاليل المائية والقطرات والحقن التي لا تتطلب فصلاً كروماتوغرافياً معقداً بدقة عالية وسرعة فائقة.',
        descriptionEn:
          'Rapid potency assay of pure pharmaceutical active ingredients, ophthalmic solutions, and injectables without complex chromatographic separation.',
        standardCode: 'USP <857> / EP 2.2.25',
      },
      {
        sectorAr: 'اختبارات الانحلال المباشر (Dissolution Testing)',
        sectorEn: 'Dissolution Photometry',
        icon: '🧪',
        titleAr: 'قياس تحرر الدواء في جهاز الانحلال (Dissolution Monitoring)',
        titleEn: 'Automated Tablet Dissolution Release Testing',
        descriptionAr:
          'سحب العينات وقياس امتصاصها الضوئي عند فترات زمنية (5, 10, 15, 30, 45 دقيقة) لمتابعة تحرر الدواء من الحبوب والكبسولات.',
        descriptionEn:
          'Measuring dissolution release profiles of solid dosage tablets and capsules across aqueous buffers using automated flow-cell cuvettes.',
        standardCode: 'USP <711> / EP 2.9.3',
      },
      {
        sectorAr: 'التعريف النوعي ودراسة البنية (Identification)',
        sectorEn: 'Qualitative Identification',
        icon: '🔍',
        titleAr: 'تحديد الطول الموجي الأعظمي (λmax Verification)',
        titleEn: 'Spectral Scanning & Absorbance Ratio Verification',
        descriptionAr:
          'مسح طيفي كامل للعينة لمطابقة قمم الامتصاص والنسب الضوئية مع المعايير الدستورية كشرط أساسي للتأكد من هوية المادة الخام.',
        descriptionEn:
          'Recording continuous absorption spectra (190–800 nm) to verify characteristic maxima (λmax), minima, and absorbance ratios against reference standards.',
        standardCode: 'USP <857> Monograph IDs',
      },
      {
        sectorAr: 'الكيمياء الحيوية والبيولوجيا الجزيئية (Biochemistry)',
        sectorEn: 'Molecular Biology & Biotech',
        icon: '🧬',
        titleAr: 'قياس نقاوة وتركيز الحمض النووي والبروتينات (DNA/Protein)',
        titleEn: 'Nucleic Acid (A260/A280) & Protein Quantitation',
        descriptionAr:
          'تحديد تركيز DNA/RNA عند 260 nm والبروتينات عند 280 nm، وفحص نسبة النقاوة A260/A280 للتأكد من خلو الأحماض النووية من التلوث البروتيني.',
        descriptionEn:
          'Direct determination of DNA/RNA concentration at 260 nm and protein at 280 nm, utilizing the A260/A280 ratio to evaluate nucleic acid purity.',
        standardCode: 'CLSI C38-A',
      },
      {
        sectorAr: 'الرقابة البيئية والمياه (Water & Environmental)',
        sectorEn: 'Water Quality & Environment',
        icon: '💧',
        titleAr: 'قياس الأيونات والملوثات اللونية (Nitrates & Metal Complexes)',
        titleEn: 'Nitrates, Phosphates & Heavy Metal Colorimetry',
        descriptionAr:
          'تقدير تراكيز النترات والنتريت والفوسفات والحديد بعد مفاعلتها مع كواشف لونية لتشكيل معقدات ملونة قابلة للقياس الضوئي بدقة.',
        descriptionEn:
          'Quantitative determination of nitrates, nitrites, phosphates, and transition metals in drinking water following chromogenic complexation.',
        standardCode: 'EPA 352.1 / ISO 7887',
      },
      {
        sectorAr: 'الصناعات الغذائية والمشروبات (Food QC)',
        sectorEn: 'Food & Beverage Industry',
        icon: '🍷',
        titleAr: 'قياس مضادات الأكسدة والملونات الطبيعية (Polyphenols)',
        titleEn: 'Total Phenolic Content & Antioxidant Capacity',
        descriptionAr:
          'قياس محتوى الفينولات الكلية والأنثوسيانينات في العصائر وزيوت الزيتون والعسل وفق كاشف فولين-سيوكالتو Folin-Ciocalteu.',
        descriptionEn:
          'Assessing total antioxidant capacity, anthocyanins, and polyphenol index in olive oils, wines, juices, and botanical extracts.',
        standardCode: 'AOAC 2017.13 / ISO 14502',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'النطاق الطيفي الشامل',
        labelEn: 'Spectral Range',
        valueAr: '190 إلى 1100 nm (UV + Visible)',
        valueEn: '190 to 1100 nm (Continuum)',
      },
      {
        labelAr: 'دقة الطول الموجي',
        labelEn: 'Wavelength Accuracy',
        valueAr: '±0.1 nm (معاير بهولميوم وديوتيريوم)',
        valueEn: '±0.1 nm (Holmium/D2 calibrated)',
      },
      {
        labelAr: 'المدى الضوئي الخطي',
        labelEn: 'Photometric Linear Range',
        valueAr: '-4.0 إلى +4.0 Absorbance',
        valueEn: '-4.0 to +4.0 Abs',
      },
      {
        labelAr: 'عرض الحزمة الطيفية',
        labelEn: 'Spectral Bandwidth (SBW)',
        valueAr: '1.0 nm قياسي (0.5–4.0 nm اختياري)',
        valueEn: '1.0 nm standard (variable 0.5–4 nm)',
      },
    ],
  },

  generic_gc: {
    preciseDefinitionAr:
      'كروماتوغرافيا الغاز (Gas Chromatography - GC) هي تقنية تحليلية فيزيائية حرارية متخصصة لفصل وتعريف وتقدير تراكيز المركبات الكيميائية المتطايرة وشبه المتطايرة وثابتة حرارياً. يعتمد الجهاز على استخدام غاز خامل كطور متحرك (مثل الهيليوم أو النيتروجين أو الهيدروجين) لدفع العينة المتبخرة عبر عمود شعري فائق الطول (Capillary Column من السيليكا المصهورة بطول 30-60 متراً) محاط بفرن حراري مبرمج بدقة تصل إلى 0.1°C.',
    preciseDefinitionEn:
      'Gas Chromatography (GC) is a high-resolution thermo-analytical technique engineered for the separation, identification, and quantitation of volatile and semi-volatile, thermally stable organic compounds. An inert carrier gas (He, N2, or H2) transports vaporized analytes through an ultra-thin capillary column (fused-silica open tubular, 30–60 m) mounted in a high-precision programmable column oven (±0.1°C accuracy).',
    physicochemicalPrincipleAr:
      'تعتمد على التوزيع التفاضلي للمركبات بين الطور الغازي المتحرك وطور سائل غير متطاير مثبت على الجدران الداخلية للعمود (Gas-Liquid Partition Chromatography). تنفصل المركبات وفق نقطة غليانها (درجة التطاير) ومدى تآثرها الكيميائي مع الطور الساكن. كلما كانت المادة أكثر تطايراً وأقل قطبية مع الطور الساكن، انطلقت أسرع نحو الكاشف (FID أو MS أو TCD).',
    physicochemicalPrincipleEn:
      'Based on gas-liquid partition equilibria. Vaporized solutes partition between the mobile carrier gas and a micro-film stationary phase immobilised on the capillary wall. Separation is driven by analyte boiling point volatility and thermodynamic polarity interactions with the stationary phase. Solutes reaching the flame ionization detector (FID) or mass spectrometer (MS) generate electric signals proportional to carbon mass.',
    governingStandards: ['USP <467>', 'USP <621>', 'EP 2.2.28', 'EPA 8260'],
    keyApplications: [
      {
        sectorAr: 'الرقابة الدوائية (Pharma QC)',
        sectorEn: 'Pharmaceutical QC',
        icon: '💊',
        titleAr: 'تحليل المذيبات المتبقية (Residual Solvents USP <467>)',
        titleEn: 'Residual Solvents Analysis (USP <467>)',
        descriptionAr:
          'كشف وتعيين بقايا المذيبات العضوية المستخدمة في تصنيع الدواء (مثل البنزين، الميثانول، ثنائي كلورو ميثان) بتقنية حقن الحيز الرأسي Headspace.',
        descriptionEn:
          'Quantifying trace toxic organic solvents retained in APIs and finished drug products utilizing static headspace extraction under USP <467>.',
        standardCode: 'USP <467> / EP 2.4.24',
      },
      {
        sectorAr: 'البتروكيماويات والوقود (Petrochemicals)',
        sectorEn: 'Petroleum & Natural Gas',
        icon: '🛢️',
        titleAr: 'تحليل الغاز الطبيعي والمشتقات النفطية (Hydrocarbon Profiling)',
        titleEn: 'Natural Gas & Refinery Gas Composition',
        descriptionAr:
          'فصل وتحديد نسب الهيدروكربونات من الميثان C1 حتى C40، وقياس نسبة البنزين والتولوين والزايلين (BTEX) في البنزين والوقود.',
        descriptionEn:
          'Speciation of hydrocarbon fractions (C1–C40) and aromatic BTEX compounds in gasoline, crude oils, and refined petrochemical streams.',
        standardCode: 'ASTM D2163 / GPA 2261',
      },
      {
        sectorAr: 'الزيوت الأساسية والعطور (Flavors & Fragrances)',
        sectorEn: 'Flavors & Essential Oils',
        icon: '🌿',
        titleAr: 'توصيف الزيوت العطرية والنكهات (Terpenes & Aromatics)',
        titleEn: 'Essential Oil Terpenoids & Flavor Authenticity',
        descriptionAr:
          'فصل وتحديد مئات المركبات العطرية والتربينات في الزيوت النباتية والنكهات وكشف الغش التجاري.',
        descriptionEn:
          'Profiling volatile monoterpenes and sesquiterpenes in botanical extracts and verifying natural versus synthetic flavor components.',
        standardCode: 'ISO 11024 / AOAC 972.10',
      },
      {
        sectorAr: 'السموم والأدلة الجنائية (Forensics)',
        sectorEn: 'Forensic & Breathalyzer',
        icon: '⚖️',
        titleAr: 'فحص الكحول والمخدرات في الدم (Blood Alcohol Content - BAC)',
        titleEn: 'Blood Alcohol Content & Arson Accelerant Analysis',
        descriptionAr:
          'التعيين القانوني القطعي لنسبة الكحول في الدم، وكشف مسرعات الحرائق والسموم المتطايرة في التحقيقات الجنائية.',
        descriptionEn:
          'Definitive medico-legal quantification of ethanol in whole blood and identifying volatile hydrocarbon residues from arson evidence.',
        standardCode: 'CLSI C51-A',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'درجة حرارة الفرن القصوى',
        labelEn: 'Max Oven Temperature',
        valueAr: 'حتى 450°C بمعدل تسخين 120°C/min',
        valueEn: 'Up to 450°C (ramp 120°C/min)',
      },
      {
        labelAr: 'نوع الغاز الحامل والضغط',
        labelEn: 'Carrier Gas & Pressure',
        valueAr: 'He, H2, N2 بضغط حتى 150 psi',
        valueEn: 'He, H2, N2 up to 150 psi (EPC)',
      },
      {
        labelAr: 'حساسية كاشف التأين باللهب FID',
        labelEn: 'FID Sensitivity Threshold',
        valueAr: '< 1.4 pg C/sec (نطاق خطي > 10^7)',
        valueEn: '< 1.4 pg C/s (linear > 10^7)',
      },
      {
        labelAr: 'أطوال الأعمدة الشعرية',
        labelEn: 'Capillary Column Dimensions',
        valueAr: '15 إلى 60 متر (قطر 0.1 إلى 0.53 mm)',
        valueEn: '15 to 60 m (0.10–0.53 mm ID)',
      },
    ],
  },
  generic_magnetic_stirrer: {
    preciseDefinitionAr:
      'جهاز التحريك المغناطيسي مع التسخين الرقمي ومستشعر الحرارة المغمور (Digital Hotplate Magnetic Stirrer) هو منظومة مختبرية كهروكيميائية-حرارية متطورة مخصصة للإذابة المتجانسة، والتحكم الحراري المغلق للعينات والمحاليل التحليلية. يعتمد على توليد مجال كهرومغناطيسي دوراني فائق الاستقرار عبر محرك حثي مغناطيسي يقترن بقضيب تحريك مغلف بالتيفلون PTFE داخل الوعاء، مع سطح تسخين زجاجي-سيراميكي خامل ونظام تحكم تناسبي-تكاملي-تفاضلي (PID) متصل بمسبار بلاتيني Pt1000 مغمور لقياس حرارة السائل المباشرة دون أي تجاوز حراري.',
    preciseDefinitionEn:
      'The Digital Hotplate Magnetic Stirrer with external immersion temperature sensor is an essential thermochemical preparation system designed for homogeneous dissolution and closed-loop thermal equilibration of analytical solutions. It couples a rotating electromagnetic flux drive with a PTFE-encapsulated magnetic bar, combined with a chemically-inert Pyroceram top plate and a closed-loop PID thermal control loop governed by a submerged Pt1000 Class A platinum RTD sensor.',
    physicochemicalPrincipleAr:
      'يعتمد على الحث المغناطيسي الدوراني وتأثير لورنتز لتدوير قضيب الخلط هيدروديناميكياً لتوليد دوامة خلط متجانسة دون تلامس ميكانيكي، مع نقل حراري بالأشعة تحت الحمراء والتوصيل المصمت مضبوط رقمياً بنظام تغذية راجعة مغلقة من مسبار Pt1000 بدقة ±0.2 °C.',
    physicochemicalPrincipleEn:
      'Operates via rotating magnetic dipole-dipole torque creating vortex fluid mixing, coupled with infrared and conductive thermal delivery regulated by closed-loop PID algorithms reading a submerged Pt1000 RTD sensor.',
    governingStandards: ['USP <621>', 'USP <791>', 'EP 2.2.3', 'DIN 12878'],
    keyApplications: [
      {
        sectorAr: 'التحضيرات الكروماتوغرافية (HPLC/GC Mobile Phases)',
        sectorEn: 'Chromatographic Solvent Preparation',
        icon: '🧪',
        titleAr: 'إذابة أملاح الدارئات ومعدلات القوة الشاردية',
        titleEn: 'Buffer Salt & Ion-Pairing Dissolution',
        descriptionAr: 'الإذابة التامة لأملاح الفوسفات، والأسيتات، وكواشف الاقتران الأيوني دون ترك أي جزيئات مجهرية غير ذائبة.',
        descriptionEn: 'Complete dissolution of phosphate/acetate buffers and alkylsulfonate ion-pairing agents prior to filtration.',
        standardCode: 'USP <621> Mobile Phase Prep',
      },
      {
        sectorAr: 'المعايرات الحجمية والرقم الهيدروجيني (Titration & pH)',
        sectorEn: 'pH Buffers & Potentiometry',
        icon: '⚖️',
        titleAr: 'ضبط وتحضير المحاليل المنظمة للعيارية',
        titleEn: 'Standard Buffer & Titrant Homogenization',
        descriptionAr: 'خلط مستمر وسلس أثناء معايرة الرقم الهيدروجيني pH والإضافات التدريجية للحمض أو القلوي حتى نقطة التكافؤ.',
        descriptionEn: 'Bubble-free continuous agitation during pH electrode calibration and standardized titrant adjustments.',
        standardCode: 'USP <791> pH Determination',
      },
      {
        sectorAr: 'التحليل الصيدلاني (Dissolution & Standard Prep)',
        sectorEn: 'Standard API Dissolution',
        icon: '💊',
        titleAr: 'إذابة المعايير المرجعية للمواد الفعالة الحساسة للحرارة',
        titleEn: 'Temperature-Controlled API Dissolution',
        descriptionAr: 'إذابة المواد الفعالة الحساسة بحرارة معتدلة مضبوطة بدقة تحمي المركب من التفكك الحراري.',
        descriptionEn: 'Controlled kinetic dissolution of thermo-labile reference standards with exact PID thermal ceilings.',
        standardCode: 'USP Reference Standards',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'نطاق سرعة التحريك',
        labelEn: 'Stirring Speed Range',
        valueAr: '50 إلى 1500 دورة/دقيقة (تحكم رقمي)',
        valueEn: '50 to 1,500 rpm (digital display)',
      },
      {
        labelAr: 'نطاق التسخين ودقة المسبار',
        labelEn: 'Heating Range & Sensor Accuracy',
        valueAr: 'من الحرارة المحيطة حتى 350°C (دقة ±0.2°C عبر Pt1000)',
        valueEn: 'Ambient to 350°C (±0.2°C via Pt1000)',
      },
      {
        labelAr: 'مادة سطح التسخين',
        labelEn: 'Top Plate Material',
        valueAr: 'سيراميك زجاجي مصمت أبيض فائق المقاومة للأحماض',
        valueEn: 'Seamless White Pyroceram Glass-Ceramic',
      },
      {
        labelAr: 'سعة التحريك القصوى (H2O)',
        labelEn: 'Max Stirring Capacity',
        valueAr: 'حتى 20 لتراً',
        valueEn: 'Up to 20 Liters',
      },
    ],
  },
  generic_solvent_filtration: {
    preciseDefinitionAr:
      'منظومة ترشيح وتفريغ غازات الأطوار المتحركة بالتفريغ (All-Glass Vacuum Solvent Filtration Assembly) هي منظومة مخبرية زجاجية كيميائية فائقة النقاوة، مخصصة للتنقية الميكروبية والمجهرية وإزالة الغازات المذابة من المحاليل المنظمة والمذيبات العضوية المخصصة لأجهزة الكروماتوغرافيا السائلة HPLC و UHPLC. تتكون المنظومة من قمع علوي مدرج، وقاعدة دعم ذات قرص تلبيد زجاجي مسامي (Porosity 2 / Porosity 3)، وقارورة تجميع تفريغ زجاجية ثقيلة الجدار مع تفريغ جانبي، ومشبك تثبيت من الألمنيوم المؤكسد.',
    preciseDefinitionEn:
      'The All-Glass Vacuum Solvent Filtration and Degassing Assembly is a high-purity borosilicate glass system engineered for sub-micron particulate filtration and dissolved gas evacuation from HPLC/UHPLC mobile phases. Built with a 300 mL graduated funnel, a 47 mm fritted glass disc support base, an anodized aluminum spring clamp, and a heavy-wall 1000 mL receiving flask with vacuum tubulation.',
    physicochemicalPrincipleAr:
      'تعتمد على الترشيح بغشاء مسامي (0.22 أو 0.45 ميكرومتر من النايلون أو PTFE) تحت ضغط تفريغ سالب يصل إلى -85 kPa، مما يحجز الشوائب الجسيمية ويسبب انخفاضاً حاداً في قابلية ذوبان الغازات (قانون هنري)، مؤدياً إلى تفريغ وطرد فقاعات الأكسجين والنيتروجين المذابة.',
    physicochemicalPrincipleEn:
      'Combines microporous membrane sieving (0.22/0.45 µm) with negative vacuum pressure (-85 kPa). The pressure drop drives dissolved gas desolvation (Henry\'s law), eliminating micro-bubbles while capturing colloidal particulates.',
    governingStandards: ['USP <621>', 'EP 2.2.46', 'ISO 8655', 'ASTM E128'],
    keyApplications: [
      {
        sectorAr: 'الكروماتوغرافيا السائلة فائقة الأداء (UHPLC/HPLC)',
        sectorEn: 'Chromatographic Solvent Degassing',
        icon: '🌊',
        titleAr: 'ترشيح وتفريغ الأطوار المتحركة والمحاليل المائية',
        titleEn: 'Mobile Phase Clarification & Degassing',
        descriptionAr: 'إزالة الغازات والجسيمات لمنع انسداد صمامات فحص المضخة (Check Valves) وتآكل حواشي الختم وضمان استقرار خط الأساس.',
        descriptionEn: 'Preventing check valve cavitation, seal abrasion, and baseline baseline UV noise by total particulate/gas removal.',
        standardCode: 'USP <621> Mobile Phase Prep',
      },
      {
        sectorAr: 'حماية أعمدة الفصل الكروماتوغرافي (Column Protection)',
        sectorEn: 'UHPLC Column Longevity',
        icon: '🛡️',
        titleAr: 'منع انسداد فريتات أعمدة الفصل الدقيقة (Sub-2µm Frit Defense)',
        titleEn: 'Sub-2 Micron Frit Blockage Prevention',
        descriptionAr: 'حجز الجزيئات الغروية العالقة التي قد تسد الفريتات المعدنية للأعمدة وترفع الضغط الخلفي لنظام الحقن بشكل حرج.',
        descriptionEn: 'Trapping colloidal particulates before they can foul column inlet frits and trigger high-pressure cutoffs.',
        standardCode: 'USP Column Care Directives',
      },
      {
        sectorAr: 'الأبحاث والتحاليل الطيفية (Spectroscopy & Buffer Prep)',
        sectorEn: 'Optical Reagent Purification',
        icon: '🔬',
        titleAr: 'تنقية الكواشف الحساسة للجسيمات العالقة',
        titleEn: 'Particulate-Free Reagent Clarification',
        descriptionAr: 'ترشيح المحاليل المرجعية للتخلص من تشتت الضوء (Light Scattering) وضمان نقاوة بصرية تامة.',
        descriptionEn: 'Clarification of optical buffers to eliminate Tyndall scattering in fluorometric and spectroscopic assays.',
        standardCode: 'ISO 17025 Method Standards',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'نوع الزجاج المقاوم',
        labelEn: 'Glass Specification',
        valueAr: 'زجاج بوروسيليكات 3.3 عالي المقاومة الكيميائية والحرارية',
        valueEn: 'Type 1 Class A Borosilicate 3.3',
      },
      {
        labelAr: 'قطر مرشح الغشاء ومتوسط المسامية',
        labelEn: 'Filter Membrane & Fritted Disc',
        valueAr: '47 مم (مسامية القرص المسامي: 10 إلى 16 ميكرومتر)',
        valueEn: '47 mm diameter (Disc porosity: 10–16 µm)',
      },
      {
        labelAr: 'سعة قارورة التجميع والتفريغ',
        labelEn: 'Receiving Flask & Funnel Volume',
        valueAr: 'قارورة 1000 مل مع قمع مدرج 300 مل ومشبك ألمنيوم',
        valueEn: '1000 mL flask, 300 mL graduated funnel',
      },
      {
        labelAr: 'مقاومة التفريغ الأقصى',
        labelEn: 'Vacuum Rating',
        valueAr: 'حتى -95 kPa (تحمل ضغط تفريغي كامل)',
        valueEn: 'Up to -95 kPa (Full laboratory vacuum)',
      },
    ],
  },
  generic_bottle_top_dispenser: {
    preciseDefinitionAr:
      'موزع السوائل الرقمي عالي الدقة لزجاجات الكواشف (Precision Digital Bottle-Top Liquid Dispenser) هو جهاز عياري ميكانيكي-إلكتروني دقيق يُثبت مباشرة على عنق زجاجات الكواشف والمذيبات (GL45). مخصص للسحب والضخ المتكرر للمحاليل والأحماض والقلويات والمذيبات العضوية بدقة حجمية متناهية (خطأ نظامي < ±0.5%) وتكرارية (RSD < 0.1%) متوافقة مع معيار ISO 8655-5. يتضمن مكبس أسطوانة من السيراميك الألوميني المصقول أو الزجاج البوروسيليكاتي مع صمامات من الياقوت/البلاتين وغطاء أمان ونظام إعادة تدوير السائل لمنع الهدر والانسكاب.',
    preciseDefinitionEn:
      'The Precision Digital Bottle-Top Liquid Dispenser is a compendial volumetric instrument mounted directly on GL45 reagent bottles for precise, reproducible dispensing of analytical solvents, aggressive acids, and bases. Compliant with ISO 8655-5, it features an inert ceramic/borosilicate piston, sapphire/platinum valving, a digital stepping volume indicator, and a closed-loop recirculation safety valve to eliminate reagent loss during priming.',
    physicochemicalPrincipleAr:
      'يعتمد على مبدأ الإزاحة الإيجابية المباشرة (Positive Displacement). يرتفع المكبس المحكم ساحباً حجماً محسوباً هندسياً بدقة، ثم يدفعه عبر صمام الإخراج غير الرجوعي المصنوع من كرات الياقوت وحواشي التيفلون، مما يقضي تماماً على أخطاء الضغط البخاري للمذيبات المتطايرة.',
    physicochemicalPrincipleEn:
      'Operates on positive displacement dispensing. The hermetic piston draws a fixed geometrical volume directly from the reservoir and ejects it through spring-less sapphire ball check valves, eliminating vapor-pressure errors with volatile solvents.',
    governingStandards: ['ISO 8655-5', 'USP <31>', 'DIN 12650', 'GLP Requirements'],
    keyApplications: [
      {
        sectorAr: 'تحضير محاليل الكروماتوغرافيا (HPLC Mobile Phase Preparation)',
        sectorEn: 'Organic Modifier Metering',
        icon: '⚗️',
        titleAr: 'إضافة المذيبات العضوية الحجمية (Acetonitrile/Methanol)',
        titleEn: 'Volumetric Dispensing of Volatile Modifiers',
        descriptionAr: 'سحب وضخ دقيق للمذيبات المتطايرة مع تكرارية حجمية متناهية تمنع انزياح أزمنة الاحتفاظ الكروماتوغرافية.',
        descriptionEn: 'Dispensing volatile HPLC-grade organic modifiers with zero vapor-loss errors, maintaining constant retention times.',
        standardCode: 'USP <621> Mobile Phase Composition',
      },
      {
        sectorAr: 'التحليل الحجمي الدوائي (Volumetric Solutions & Titration)',
        sectorEn: 'Corrosive Acid & Alkali Handling',
        icon: '🧪',
        titleAr: 'توزيع الأحماض والقلويات الكاوية بأمان تام (Safety Dispensing)',
        titleEn: 'Closed-System Hazardous Chemical Transfer',
        descriptionAr: 'سحب حمض كلور الماء والنتريك وهيدروكسيد الصوديوم دون فتح العبوات أو التعرض للأبخرة الحارقة.',
        descriptionEn: 'Hermetic transfer of fuming HCl, HNO3, and 50% NaOH directly from reservoir bottles without fume exposure.',
        standardCode: 'ISO 8655-5 Dispenser Safety',
      },
      {
        sectorAr: 'تحضير العينات المتكرر (High-Throughput Sample Preparation)',
        sectorEn: 'High-Throughput QC Batching',
        icon: '📋',
        titleAr: 'إضافة حجوم متطابقة للمذيبات الاستخلاصية في أنابيب الطرد',
        titleEn: 'Repetitive Extraction Solvent Dispensing',
        descriptionAr: 'توزيع متكرر وسريع لحجوم استخلاصية محددة بدقة على عشرات الأنابيب بتكرارية RSD < 0.1%.',
        descriptionEn: 'Rapid serial dispensing of exact extraction solvent volumes into centrifuge racks with CV < 0.1%.',
        standardCode: 'GLP Standard Operating Procedures',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'نطاق الحجم القابل للضبط',
        labelEn: 'Adjustable Volume Range',
        valueAr: '1.0 إلى 10.0 مل (بدقة تدريج 0.05 مل، تكرارية < 0.1%)',
        valueEn: '1.0 to 10.0 mL (0.05 mL increments, CV < 0.1%)',
      },
      {
        labelAr: 'دقة المطابقة المعيارية',
        labelEn: 'Compendial Accuracy Rating',
        valueAr: 'وفق ISO 8655-5 فئة A (خطأ نظامي ≤ ±0.5%)',
        valueEn: 'ISO 8655-5 Class A (Inaccuracy ≤ ±0.5%)',
      },
      {
        labelAr: 'المواد الملامسة للمحلول',
        labelEn: 'Wetted Materials Integrity',
        valueAr: 'بوروسيليكات 3.3، ياقوت صناعي، PEEK، زنبرك بلاتين-إيريديوم',
        valueEn: 'Borosilicate 3.3, Al2O3 ceramic, PTFE, Sapphire, Pt-Ir',
      },
      {
        labelAr: 'عنق التثبيت ومقاومة التعقيم',
        labelEn: 'Thread Mounting & Autoclavability',
        valueAr: 'عنق GL45 قياسي مع قابلية كاملة للتعقيم بالبخار 121°C',
        valueEn: 'GL45 standard thread, 121°C fully autoclavable',
      },
    ],
  },
  generic_ultrapure_water: {
    preciseDefinitionAr:
      'محطة إنتاج المياه فائقة النقاء للصناعات الدوائية Type 1 (Ultrapure Water Purification System 18.2 MΩ·cm) هي منظومة مائية متطورة متعددة الحواجز مخصصة لتوليد مياه استثنائية النقاوة مطابقة لمواصفات دستور الأدوية الأمريكي USP <1231> ودستور الأدوية الأوروبي للمياه المعقمة والقابلة للحقن ومطيافية الكتلة LC-MS. توفر المنظومة مياهاً بمقاومة نوعية كهربائية ثابتة تبلغ 18.2 ميغا أوم.سم عند 25°C، ومستوى كربون عضوي كلي TOC يقل عن 2 ppb، وخلو تام من السموم الداخلية البكتيرية (< 0.001 EU/mL) والنوكليازات عبر تقنيات التناضح العكسي، التأين الكهربائي المستمر CEDI، الأكسدة الضوئية 185/254nm، والترشيح الفائق 5kDa.',
    preciseDefinitionEn:
      'The Type 1 Ultrapure Water System is a multi-barrier purification station delivering compendial analytical-grade water conforming to USP <1231>, EP Water for Injections, and ISO 3696 Type 1. Delivering uncompromised 18.2 MΩ·cm resistivity at 25 °C, TOC < 2 ppb, and endotoxin levels < 0.001 EU/mL, it couples reverse osmosis, Continuous Electrodeionization (CEDI), 185/254 nm photo-oxidation, 5,000 Da ultrafiltration, and 0.22 µm terminal filtration.',
    physicochemicalPrincipleAr:
      'تعتمد على الترشيح الغشائي عالي الضغط، ونزع الأيونات الكهروكيميائي المستمر بحقل تيار مستمر DC، والأكسدة الضوئية الجذرية بفوتونات 185 نانومتر المولدة لجذور الهيدروكسيل الحرة •OH، يتبعها تلميع أيوني نووي وترشيح إقصائي حجمي بالألياف المجوفة 5kDa.',
    physicochemicalPrincipleEn:
      'Combines high-pressure membrane separation, continuous electrochemical ion transport under DC electric fields, 185 nm hydroxyl radical (•OH) photo-oxidation, nuclear-grade mixed-bed ion polishing, and hollow-fiber 5 kDa ultrafiltration.',
    governingStandards: ['USP <1231>', 'USP <645>', 'USP <643>', 'EP 2.2.44', 'ISO 3696 Type 1'],
    keyApplications: [
      {
        sectorAr: 'الكروماتوغرافيا ومطيافية الكتلة (HPLC / UHPLC / LC-MS)',
        sectorEn: 'LC-MS & Trace Chromatography',
        icon: '🌊',
        titleAr: 'تحضير الأطوار المتحركة ومحاليل الحقن فائقة الحساسية',
        titleEn: 'Ultra-Trace Mobile Phase Preparation',
        descriptionAr: 'منع الضجيج والقمم الشبحية في كواشف DAD و MS الناتجة عن بقايا الكربون العضوي أو الأيونات النزرة.',
        descriptionEn: 'Eliminating baseline drift and ghost peaks in sub-ppb LC-MS/MS and high-sensitivity UV gradient runs.',
        standardCode: 'USP <621> Mobile Phase Standards',
      },
      {
        sectorAr: 'التحاليل الطيفية العنصرية (ICP-MS / ICP-OES / AAS)',
        sectorEn: 'Trace Elemental Spectroscopy',
        icon: '🔬',
        titleAr: 'تحضير العينات الشاهدة والمحاليل العيارية للعناصر النزرة',
        titleEn: 'Sub-ppb Blank & Standard Dilution',
        descriptionAr: 'توفير وسط مائي بمستويات شوائب عنصرية دون أجزاء من التريليون (sub-ppt) لمنع التداخلات الطيفية.',
        descriptionEn: 'Sub-ppt blank background matrix ensuring certified limits of detection for heavy metal screening.',
        standardCode: 'USP <232> / <233> Elemental Impurities',
      },
      {
        sectorAr: 'الفحوصات البيولوجية والسموم الداخلية (LAL & Cell Culture)',
        sectorEn: 'Pyrogen & Bio-Assay Testing',
        icon: '🧬',
        titleAr: 'فحوصات الذيفانات الداخلية والبيروجينات الدستورية',
        titleEn: 'Endotoxin & Nuclease-Free Bio-Assays',
        descriptionAr: 'مياه خالية تماماً من إنزيمات RNase/DNase والسموم الداخلية لضمان دقة فحوصات الأدوية البيولوجية والحقنية.',
        descriptionEn: 'Certified endotoxin-free water (< 0.001 EU/mL) preventing false positives in LAL clot assays.',
        standardCode: 'USP <85> Bacterial Endotoxins',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'المقاومة النوعية للمياه عند 25°C',
        labelEn: 'Resistivity at 25°C',
        valueAr: '18.2 ميغا أوم.سم (الحد الفيزيائي النظري)',
        valueEn: '18.2 MΩ·cm (Theoretical limit)',
      },
      {
        labelAr: 'الكربون العضوي الكلي (TOC)',
        labelEn: 'Total Organic Carbon (TOC)',
        valueAr: '< 2 جزء في المليار (ppb) مع مراقبة آنية',
        valueEn: '< 2 ppb with real-time in-line analyzer',
      },
      {
        labelAr: 'مستوى البيروجينات والسموم الداخلية',
        labelEn: 'Bacterial Endotoxins Rating',
        valueAr: '< 0.001 EU/mL (مطابق للحقن المعقم)',
        valueEn: '< 0.001 EU/mL (Sterile injectable grade)',
      },
      {
        labelAr: 'معدل التوزيع الحجمي النهائي',
        labelEn: 'Point-of-Use Dispense Rate',
        valueAr: 'من نقطة بنقطة حتى 2.0 لتر/دقيقة',
        valueEn: 'Drop-by-drop up to 2.0 L/min',
      },
    ],
  },
  generic_glassware_washer: {
    preciseDefinitionAr:
      'غسالة ومجففة الزجاجيات المخبرية الأوتوماتيكية الحرارية (Automatic Laboratory Glassware Washer & Hot-Air Drying Station) هي منظومة ميكانيكية-حرارية متقدمة لتنظيف، تطهير، وتجفيف الأواني الزجاجية التحليلية وفق معايير ISO 15883 ودساتير الأدوية العالمية للممارسات المخبرية الجيدة (GLP). تتضمن حجرة مصقولة من الفولاذ 316L، ومضخات دوران هيدروليكية مزدوجة متغيرة التردد تضخ حتى 500 لتر/دقيقة عبر مغازل حقن نفاثة وأذرع رش، مع تطهير حراري عند 93°C (A0 = 3000)، ومضخات جرعات تمعجية، وشطف نهائي بمياه نقية مراقب بالناقلية، وتجفيف قسري بهواء معقم مفلتر عبر HEPA H14.',
    preciseDefinitionEn:
      'The Automatic Laboratory Glassware Washer and Hot-Air Dryer is an advanced thermal disinfection and cleaning system complying with ISO 15883 and GLP regulations. Featuring an electropolished 316L chamber, dual variable-frequency circulation pumps (500 L/min), direct-injection spindle racks, 93 °C thermal disinfection (A0 = 3,000), automated peristaltic detergent dosing, conductivity-monitored pure water rinsing, and HEPA H14 forced-air drying.',
    physicochemicalPrincipleAr:
      'تعتمد على الارتطام الهيدروديناميكي عالي الضغط لقوة القص الميكانيكية، مع التحلل الكيميائي القلوي والتحييد الحمضي، والتطهير الحراري الرطب عند 93°C، والتبخير بالحمل الحراري القسري بالهواء الساخن المفلتر عبر HEPA H14.',
    physicochemicalPrincipleEn:
      'Combines high-velocity hydraulic impingement shearing, automated alkaline saponification and acid neutralization, 93 °C moist-heat thermal disinfection, and convective HEPA H14 hot-air evaporation.',
    governingStandards: ['ISO 15883-1/-2', 'GLP Requirements', 'FDA 21 CFR Part 11', 'USP Glassware Washing Guidelines'],
    keyApplications: [
      {
        sectorAr: 'الأواني الزجاجية الحجمية فئة A (Volumetric Glassware)',
        sectorEn: 'Volumetric Flask Cleaning',
        icon: '⚗️',
        titleAr: 'تنظيف الدوارق الحجمية والمخبارات دون فقدان دقة المعايرة',
        titleEn: 'Thermal Cleaning Preserving Glass Volume Calibration',
        descriptionAr: 'غسيل داخلي كامل للأعناق الضيقة يضمن جداراً مائياً متجانساً ومقعراً مثالياً دون خدش الأسطح.',
        descriptionEn: 'Thorough narrow-neck irrigation ensuring continuous water sheeting and perfect meniscus reading.',
        standardCode: 'ISO 4787 / ASTM E542',
      },
      {
        sectorAr: 'التحقق من كفاءة التنظيف الدوائي (Cleaning Validation)',
        sectorEn: 'Pharma Cleaning Validation',
        icon: '🧼',
        titleAr: 'إزالة المواد الفعالة والبقايا الدوائية بنسبة 100%',
        titleEn: 'Total Residual API Removal & Zero Carryover',
        descriptionAr: 'القضاء التام على التلوث المتبادل للمركبات شديدة الفعالية وضمان خلو مياه الصرف النهائي من المنظفات.',
        descriptionEn: 'Zero carryover of potent APIs confirmed by documented final rinse conductivity < 1.3 µS/cm.',
        standardCode: 'ICH Q7 / FDA Cleaning Directives',
      },
      {
        sectorAr: 'كروماتوغرافيا السائل والغاز (HPLC / GC Vials & Liners)',
        sectorEn: 'Chromatography Consumable Decontamination',
        icon: '🧪',
        titleAr: 'غسيل وتجفيف قوارير الحقن الآلي وأنابيب الطرد المركزي',
        titleEn: 'Trace Residue-Free HPLC Vial Washing',
        descriptionAr: 'تنظيف قوارير الحقن والماصات الزجاجية وتجفيفها بهواء معقم يمنع أي قمم شبحية في الحقن الدقيق.',
        descriptionEn: 'HEPA hot-air dried vials ready for immediate trace analytical injection without ghost peaks.',
        standardCode: 'USP <621> System Suitability',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'معدل تدفق مضخات الدوران الهيدروليكي',
        labelEn: 'Hydraulic Circulation Flow',
        valueAr: 'حتى 500 لتر/دقيقة بمضختين مستقلتين',
        valueEn: 'Up to 500 L/min via dual pumps',
      },
      {
        labelAr: 'درجة حرارة التطهير الحراري القصوى',
        labelEn: 'Thermal Disinfection Peak',
        valueAr: '93°C مع معامل تعقيم A0 = 3000',
        valueEn: '93°C with A0 = 3,000 disinfection',
      },
      {
        labelAr: 'نظام التجفيف ونقاء الهواء',
        labelEn: 'Drying System & Air Purity',
        valueAr: 'هواء ساخن 115°C مفلتر عبر HEPA H14 (99.995%)',
        valueEn: 'Forced air up to 115°C via HEPA H14 (99.995%)',
      },
      {
        labelAr: 'مادة حجرة الغسيل والأنابيب',
        labelEn: 'Chamber & Manifold Metallurgy',
        valueAr: 'فولاذ أوستنيتي 316L مصقول كهربائياً Ra < 0.4 µm',
        valueEn: 'AISI 316L electropolished (Ra < 0.4 µm)',
      },
    ],
  },
  generic_dumas_analyzer: {
    preciseDefinitionAr:
      'محلل نيتروجين وبروتين آلي يعمل بطريقة الاحتراق الفوري عند ~950–1050 °C مع عمود اختزال نحاسي لفصل غاز N₂ وقياسه عبر كاشف الناقلية الحرارية (TCD) وفق USP <1057> وAOAC 990.03.',
    preciseDefinitionEn:
      'Automated Dumas combustion nitrogen/protein analyzer employing 950–1050 °C pure-O₂ flash combustion, CO₂/H₂O scrubbing, heated Cu reduction of NOₓ to N₂, and thermal conductivity detection (TCD) per USP <1057> & AOAC 990.03.',
    physicochemicalPrincipleAr:
      'تُؤكسد العينة في أفران الكوارتز بالأكسجين النقي لتحرير أكاسيد النيتروجين، ثم تُختزل فوق نحاس ساخن (650 °C) إلى N₂ النقي مع حجز الرطوبة وثاني أكسيد الكربون قبل قياس فرق الناقلية الحرارية في تيار الهيليوم.',
    physicochemicalPrincipleEn:
      'Pure-O₂ flash combustion oxidizes organic matrices to NOₓ/CO₂/H₂O; water and CO₂ are scrubbed while metallic Cu at 650 °C reduces NOₓ to N₂, quantified via bridge imbalance across a precision He/CO₂-referenced TCD cell.',
    governingStandards: ['USP <1057>', 'Ph. Eur. 2.5.33', 'AOAC 990.03', 'ISO 16634'],
    keyApplications: [
      {
        sectorAr: 'الدساتير الدوائية وتقدير البروتين (Pharma & Biologics)',
        sectorEn: 'Compendial Total Nitrogen & Protein Assay',
        icon: '🧬',
        titleAr: 'البديل الأخضر الأسرع لطريقة كيلدال دون أحماض خطرة',
        titleEn: 'Acid-Free 4-Minute Replacement for Kjeldahl Nitrogen',
        descriptionAr: 'تحديد النيتروجين الكلي والمحتوى البروتيني للهيبارين والأحماض الأمينية واللقاحات خلال أقل من 4 دقائق.',
        descriptionEn: 'Determines total N and protein content in APIs, heparin, amino acids, and excipients within 4 minutes per run.',
        standardCode: 'USP <1057> / EP 2.5.33',
      },
      {
        sectorAr: 'الأغذية والأعلاف والألبان (Food, Dairy & Feed QC)',
        sectorEn: 'Food, Infant Formula & Animal Feed Protein',
        icon: '🌾',
        titleAr: 'فحص البروتين الخام عالي الإنتاجية حتى 120 عينة',
        titleEn: 'High-Throughput Crude Protein Verification',
        descriptionAr: 'أتمتة كاملة لتسلسل 60–120 عينة صلبة أو سائلة مع ضبط معامل تحويل النيتروجين إلى بروتين (6.25 / 6.38).',
        descriptionEn: 'Unattended 60–120 position autosampler analysis using matrix-specific Jones factors (6.25, 6.38, 5.70).',
        standardCode: 'AOAC 990.03 / ISO 16634',
      },
      {
        sectorAr: 'المواد الكيميائية والأسمدة (Petrochemicals & Fertilizers)',
        sectorEn: 'Nitrogen Assay in Chemicals & Fertilizers',
        icon: '⚗️',
        titleAr: 'التقاط النيتروجين غير المتجانس والمحلق بدقة عالية',
        titleEn: 'Complete Recovery of Heterocyclic & Refractory N',
        descriptionAr: 'تغليف القصدير يعزز طاقة الاحتراق الموضعية لتأين الحلقات النيتروجينية المقاومة بالكامل.',
        descriptionEn: 'Tin capsule exothermic combustion boosts local plasma temperature for quantitative refractory ring cleavage.',
        standardCode: 'ASTM D5291 / ISO 16948',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'نطاق كشف النيتروجين المطلق',
        labelEn: 'Absolute Nitrogen Range',
        valueAr: '0.002 إلى 200 mg N (0.01% – 100%)',
        valueEn: '0.002 to 200 mg N (0.01% – 100%)',
      },
      {
        labelAr: 'درجة حرارة فرن الاحتراق والاختزال',
        labelEn: 'Combustion / Reduction Temp',
        valueAr: 'احتراق 950–1050 °C / اختزال Cu عند 650 °C',
        valueEn: 'Combustion 950–1050 °C / Cu Reduction 650 °C',
      },
      {
        labelAr: 'زمن التحليل والدقة المعيارية',
        labelEn: 'Cycle Time & EDTA %RSD',
        valueAr: '3.5 – 4.5 دقيقة/عينة (تكرارية RSD < 0.5%)',
        valueEn: '3.5 – 4.5 min/sample (EDTA %RSD < 0.5%)',
      },
      {
        labelAr: 'كاشف القياس وغاز الحمل',
        labelEn: 'Detector & Carrier Gas',
        valueAr: 'TCD ثنائي القنوات بغاز He فائق النقاوة 99.999%',
        valueEn: 'Dual-channel Wheatstone TCD (UHP He 5.0)',
      },
    ],
  },
  generic_kjeldahl_system: {
    preciseDefinitionAr:
      'منظومة الهضم الحمضي الحراري والتقطير بالبخار وفق طريقة كيلدال داخل ساحبة أبخرة مخصصة (Fume Hood) لتحديد النيتروجين الأميني والأمونيومي المرجعي طبقاً لـ USP <461> وEP 2.5.9.',
    preciseDefinitionEn:
      'Integrated Kjeldahl aluminum block acid digester, neutralization scrubber, and automated steam distillation unit housed inside a chemical fume hood for compendial nitrogen determination per USP <461> and EP 2.5.9.',
    physicochemicalPrincipleAr:
      'يُهضم النيتروجين العضوي بحمض الكبريتيك المركز (H₂SO₄) وحفازات السيلينيوم/النحاس عند 420 °C ليتحول إلى كبريتات الأمونيوم، ثم يُقَلوَن بهيدروكسيد الصوديوم ويُقطَّر غاز الأمونيا (NH₃) بالبخار إلى محلول حمض البوريك للمعايرة.',
    physicochemicalPrincipleEn:
      'Sulfuric acid digestion at 420 °C converts organic nitrogen into (NH₄)₂SO₄; excess NaOH alkalinization releases NH₃ gas which is steam-distilled into boric acid receiver solution for standardized acidimetric titration.',
    governingStandards: ['USP <461>', 'Ph. Eur. 2.5.9', 'AOAC 984.13', 'ISO 5663'],
    keyApplications: [
      {
        sectorAr: 'المصادقة الدستورية الدوائية (USP <461> Nitrogen)',
        sectorEn: 'Pharmacopeial Monograph Nitrogen Assay',
        icon: '📜',
        titleAr: 'الطريقة المرجعية الإلزامية لدساتير الأدوية في المعايرة',
        titleEn: 'Primary Compendial Method for Nitrogenous APIs',
        descriptionAr: 'تطبيق مباشر لبروتوكولات USP <461> وEP 2.5.9 لتحليل السلفوناميدات والأحماض الأمينية والأملاح الأمونيومية.',
        descriptionEn: 'Direct execution of USP <461> and EP 2.5.9 monographs on APIs, ammonium salts, and complex excipients.',
        standardCode: 'USP <461> / EP 2.5.9',
      },
      {
        sectorAr: 'تحليل المياه ومخلفات التصنيع (TKN Analysis)',
        sectorEn: 'Total Kjeldahl Nitrogen in Water & Effluent',
        icon: '💧',
        titleAr: 'قياس النيتروجين العضوي والأمونيومي الكلي في عينات كبيرة',
        titleEn: 'Macro-Sample TKN Environmental Compliance',
        descriptionAr: 'استيعاب عينات كبيرة غير متجانسة (1–5 g أو 50 mL) تعجز عن تمثيلها كبسولات الميكروغرام.',
        descriptionEn: 'Digests large 1–5 g or 50 mL liquid aliquots ideal for heterogeneous sludge and wastewater TKN testing.',
        standardCode: 'EPA 351.2 / ISO 5663',
      },
      {
        sectorAr: 'صناعة الألبان واللحوم والبيرة (Food & Beverage Reference)',
        sectorEn: 'AOAC Reference Protein Benchmarking',
        icon: '🥛',
        titleAr: 'المرجع الذهبي لمعايرة طرق الأشعة تحت الحمراء (NIR)',
        titleEn: 'Golden Calibration Anchor for Rapid NIR Protein',
        descriptionAr: 'يعتمد مصنّعو الألبان والقمح على نتائج التقطير البخاري لمعايرة أجهزة الفحص السريع.',
        descriptionEn: 'Provides traceable reference %N values required to calibrate rapid FT-NIR production line analyzers.',
        standardCode: 'AOAC 984.13 / ISO 8968',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'وحدة الهضم الحراري وسعتها',
        labelEn: 'Block Digester Capacity',
        valueAr: 'بلوك ألمنيوم 20 أنبوباً بقدرة حرارية حتى 450 °C',
        valueEn: '20-tube anodized Al block (50–450 °C)',
      },
      {
        labelAr: 'جهاز الغسيل والتعادل (Scrubber)',
        labelEn: 'Acid Fume Scrubber',
        valueAr: 'تبريد + امتصاص NaOH + ترشيح كربوني لحماية الساحبة',
        valueEn: 'Condenser + NaOH trap + active carbon scrubbing',
      },
      {
        labelAr: 'نظام التقطير البخاري وحساس الأمان',
        labelEn: 'Steam Distillation & Safety',
        valueAr: 'مولد بخار متغير (10–100%) مع مستشعر وجود الأنبوب والباب',
        valueEn: 'Variable steam (10–100%) + optical tube & door interlocks',
      },
      {
        labelAr: 'معدل الاسترداد ومستوى الدقة',
        labelEn: 'Ammonium Sulfate Recovery',
        valueAr: 'استرداد > 99.5% لمحاليل (NH₄)₂SO₄ القياسية',
        valueEn: '> 99.5% recovery on certified (NH₄)₂SO₄ standards',
      },
    ],
  },
  generic_muffle_furnace: {
    preciseDefinitionAr:
      'فرن الترميد الخزفي عالي الحرارة (1000–1200 °C) المزود بعزل ألياف الألومينا ومتحكم PID متعدد المقاطع ومدخنة أبخرة لإجراء اختبارات الرماد الكبريتي وبقايا الحرق وفق USP <281> وUSP <733>.',
    preciseDefinitionEn:
      'High-temperature ceramic-lined muffle furnace (1000–1200 °C) equipped with programmable multi-ramp PID control, Type K/S thermocouple sensing, and exhaust chimney for compendial Residue on Ignition (USP <281> / EP 2.4.14) and Loss on Ignition.',
    physicochemicalPrincipleAr:
      'يخضع المركب الصيدلاني بعد ترطيبه بحمض الكبريتيك والتفحيم المسبق لحرق حراري هوائي تام عند 600 ± 50 °C (أو 800 °C للرماد الكلي) لأكسدة المادة العضوية بالكامل وتحويل الأملاح المعدنية غير العضوية إلى كبريتات مستقرة وزناً.',
    physicochemicalPrincipleEn:
      'Pre-charred sulfated pharmaceutical samples undergo complete aerobic thermal mineralization at 600 ± 50 °C (or 800–1000 °C for total ash), volatilizing carbon matrices until metallic impurities reach constant gravimetric sulfate weight.',
    governingStandards: ['USP <281>', 'Ph. Eur. 2.4.14', 'USP <733>', 'USP <561>'],
    keyApplications: [
      {
        sectorAr: 'بقايا الحرق / الرماد الكبريتي (USP <281> / EP 2.4.14)',
        sectorEn: 'Residue on Ignition / Sulfated Ash',
        icon: '🔥',
        titleAr: 'كشف الشوائب المعدنية غير العضوية في المواد الفعالة',
        titleEn: 'Quantifying Inorganic Residue in APIs & Excipients',
        descriptionAr: 'تثبيت حراري صارم عند 600 ± 50 °C حتى ثبات وزن بوتقة البلاتين أو البورسلين (< 0.5 mg فرق).',
        descriptionEn: 'Maintains 600 ± 50 °C until constant crucible weight (< 0.5 mg delta) following H₂SO₄ sulfation.',
        standardCode: 'USP <281> / EP 2.4.14',
      },
      {
        sectorAr: 'الفاقد بالحرق والرماد الكلي للأعشاب (USP <561> / <733>)',
        sectorEn: 'Loss on Ignition (LOI) & Botanical Total Ash',
        icon: '🌿',
        titleAr: 'تقدير الرماد الكلي والرماد غير الذائب في الحمض',
        titleEn: 'Total & Acid-Insoluble Ash for Botanicals & Minerals',
        descriptionAr: 'برامج تسخين تدريجية (550–900 °C) تمنع تطاير الجسيمات أثناء تفحيم المستخلصات النباتية.',
        descriptionEn: 'Stepped ramp programs prevent sample spattering when ashing botanicals and mineral excipients.',
        standardCode: 'USP <561> / USP <733>',
      },
      {
        sectorAr: 'اختبارات السيراميك وتنظيف البوتقات (Gravimetric Conditioning)',
        sectorEn: 'High-Temperature Crucible Conditioning',
        icon: '🏺',
        titleAr: 'تثبيت أوزان بوتقات الكوارتز والألومينا والبلاتين',
        titleEn: 'Pre-Ignition Taring & Refractory Thermal Cycling',
        descriptionAr: 'إزالة الآثار الرطوبية والعضوية من البوتقات قبل التجفيف في المجفف الزجاجي والوزن الميكروني.',
        descriptionEn: 'Bakes out adsorbed volatiles and moisture from Pt/porcelain crucibles prior to desiccator equilibration.',
        standardCode: 'ISO 1171 / ASTM D3174',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'الحد الأقصى والاستقرار الحراري',
        labelEn: 'Max Temp & Chamber Uniformity',
        valueAr: 'حتى 1200 °C بتجانس حجرة ±5 °C وفق AMS 2750',
        valueEn: 'Up to 1200 °C with ±5 °C chamber uniformity',
      },
      {
        labelAr: 'نظام التسخين وحساس الحرارة',
        labelEn: 'Heating Elements & Sensor',
        valueAr: 'ملفات Kanthal محمية داخل سيراميك + مزدوجة Type K/S',
        valueEn: 'SiC/ceramic-embedded Kanthal coils + Type K/S probe',
      },
      {
        labelAr: 'حماية الباب والتهوية العلوية',
        labelEn: 'Door Safety & Exhaust Chimney',
        valueAr: 'قاطع أمان يقطع الطاقة عند فتح الباب + مدخنة للساحبة',
        valueEn: 'Door micro-switch power cutoff + insulated fume flue',
      },
      {
        labelAr: 'قدرة البرمجة الحرارية PID',
        labelEn: 'Multi-Segment Ramp Controller',
        valueAr: 'حتى 16 مرحلة تسخين/تثبيت (Ramp & Dwell) مع حرارة زائدة OTP',
        valueEn: '16-segment Ramp/Soak PID + independent OTP cut-off',
      },
    ],
  },
  generic_microwave_digester: {
    preciseDefinitionAr:
      'نظام الهضم الحمضي عالي الضغط بالميكروويف داخل أوعية مغلقة من TFM-PTFE مع مراقبة لحظية لدرجة الحرارة والضغط لتحضير عينات الشوائب العنصرية وفق USP <233> وICH Q3D.',
    preciseDefinitionEn:
      'Closed-vessel high-pressure microwave acid digestion platform employing TFM-PTFE/quartz vessels, contactless IR and fiber-optic thermal feedback, and pressure-relief protection for trace elemental impurities per USP <233> and ICH Q3D.',
    physicochemicalPrincipleAr:
      'يمتص الخليط الحمضي (HNO₃ / HCl / H₂O₂) طاقة الميكروويف (2.45 GHz) بالتسخين الأيوني المباشر داخل أوعية مغلقة عند 200–260 °C وضغط حتى 40–100 bar، مما يذيب المعادن والعناصر المتطايرة (As, Cd, Hg, Pb) دون فقدان أو تلوث بيئي.',
    physicochemicalPrincipleEn:
      '2.45 GHz microwave radiation couples directly with polar HNO₃/HCl/H₂O₂ molecules inside sealed TFM-PTFE vessels up to 240 °C and 45 bar, achieving complete mineralization without volatilization losses of As, Cd, Hg, or Pb.',
    governingStandards: ['USP <233>', 'ICH Q3D', 'Ph. Eur. 2.4.20', 'EPA 3052'],
    keyApplications: [
      {
        sectorAr: 'تحضير عينات الشوائب العنصرية الدوائية (USP <233> / ICH Q3D)',
        sectorEn: 'Pharmaceutical Elemental Impurities Prep',
        icon: '⚛️',
        titleAr: 'هضم تام للمستحضرات الصلبة والزيوت واللاصقات بدون فقدان للزئبق',
        titleEn: 'Quantitative Closed-Vessel Recovery of Class 1–3 Elements',
        descriptionAr: 'منع تطاير الزئبق والزرنيخ والسيلينيوم قبل الحقن في أجهزة ICP-MS وICP-OES.',
        descriptionEn: 'Prevents Hg, As, and Se volatilization prior to ICP-MS / ICP-OES trace quantification.',
        standardCode: 'USP <233> / ICH Q3D / EP 2.4.20',
      },
      {
        sectorAr: 'البيئة والأغذية والمعادن الثقيلة (EPA 3051A / 3052)',
        sectorEn: 'Environmental, Food & Soil Heavy Metals',
        icon: '🌍',
        titleAr: 'تحليل التربة والبوليمرات والحبوب بهضم حمضي سريع (25 دقيقة)',
        titleEn: 'Rapid HF/HNO₃ Matrix Dissolution in < 25 Minutes',
        descriptionAr: 'تكسير الشبكات السيليكاتية والبوليمرية المستعصية في دورة مبرمجة واحدة ذات استهلاك أحماض أقل بنسبة 80%.',
        descriptionEn: 'Dissolves silicates, polymers, and botanicals in single 25-min runs using 80% less acid than open vessels.',
        standardCode: 'EPA 3052 / EN 13805',
      },
      {
        sectorAr: 'البتروكيماويات والمحفزات (Catalyst & Polymer Prep)',
        sectorEn: 'Refractory APIs, Polymers & Catalysts',
        icon: '🧪',
        titleAr: 'أمان عالٍ مع التفاعلات الطاردة للحرارة بفضل التنفيس التدريجي',
        titleEn: 'Safe Digestion of Exothermic Organic Excipients',
        descriptionAr: 'تخفيض قدرة الماغنترون لحظياً عند رصد ارتفاع مفاجئ في معدل تغير الضغط dP/dt.',
        descriptionEn: 'Real-time magnetron power throttling suppresses exothermic CO₂/NOₓ pressure surges across every vessel.',
        standardCode: 'ASTM D5513 / USP <232>',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'قدرة الميكروويف وتوزيع المجال',
        labelEn: 'Dual-Magnetron Power Field',
        valueAr: '1600–1800 W ثنائي الماغنترون مع توجيه متجانس في التجويف',
        valueEn: '1600–1800 W dual-magnetron homogeneous cavity',
      },
      {
        labelAr: 'أوعية الضغط والمواد المقاومة',
        labelEn: 'Closed Pressure Vessels',
        valueAr: 'دوار 12–24 وعاءً من TFM-PTFE محاطاً بأغلفة PEEK عالية التحمل',
        valueEn: '12–24 position TFM-PTFE liners in PEEK safety shields',
      },
      {
        labelAr: 'حدود الحرارة والضغط التشغيلي',
        labelEn: 'Thermal & Pressure Envelope',
        valueAr: 'حتى 260 °C وضغط 60 bar مع استشعار ليزري IR وألياف ضوئية',
        valueEn: 'Up to 260 °C & 60 bar via IR + fiber-optic feedback',
      },
      {
        labelAr: 'حماية التجويف والانفجار',
        labelEn: 'Explosion-Proof Containment',
        valueAr: 'غرفة 316L مطلية بـ PTFE مع باب مصفح وتفريغ فوري للأبخرة',
        valueEn: 'PTFE-lined 316L armored cavity + high-flow acid exhaust',
      },
    ],
  },
  generic_pharma_refrigerator: {
    preciseDefinitionAr:
      'ثلاجة حفظ صيدلانية مخصصة للحجر والعينات المرجعية عند 2–8 °C مزودة بمروحة تبريد قسري وباب زجاجي مزدوج العزل مع مسبار Pt100 مغمور في الغليسرول وحساب آلي للحرارة الحركية الوسطية MKT.',
    preciseDefinitionEn:
      'Compendial 2–8 °C forced-air pharmaceutical sample retention and reagent quarantine refrigerator integrating Class A Pt100 glycerol core probing, audible alarm relays, and continuous 21 CFR Part 11 MKT data logging.',
    physicochemicalPrincipleAr:
      'يحافظ التبريد القسري بالهواء الدوراني مع مسبار الكتلة الحرارية (Glycerol Vial) على استقرار درجة حرارة العينة ضمن ±1.0 °C، ويُحسب متوسط الحرارة الحركية (MKT) عبر معادلة أرهينيوس (ΔH = 83.144 kJ/mol) لتقييم أثر أي تذبذب حراري عابر.',
    physicochemicalPrincipleEn:
      'Forced laminar cold-air circulation coupled with a high-thermal-mass Pt100 glycerol surrogate probe stabilizes product core temperature within ±1.0 °C, while Arrhenius Mean Kinetic Temperature (MKT) quantifies cumulative thermal stress.',
    governingStandards: ['USP <1079>', 'USP <659>', 'WHO TRS 961', 'ICH Q5C / GDP'],
    keyApplications: [
      {
        sectorAr: 'سلسلة التبريد الصيدلانية (USP <1079> Cold Chain)',
        sectorEn: 'Pharmaceutical Quarantine & Retention',
        icon: '❄️',
        titleAr: 'حفظ العينات المستلمة والمحاليل البيولوجية الحساسة (2–8 °C)',
        titleEn: '2–8 °C Quarantine of Biologics, Sera & Reference Reagents',
        descriptionAr: 'تأمين عينات الاستلام قبل الفحص ومنع تجمد اللقاحات والمحاليل البروتينية بفضل نظام منع التجمد.',
        descriptionEn: 'Protects incoming QC samples, vaccines, and enzymatic reagents with zero freeze excursion risk.',
        standardCode: 'USP <1079> / <659>',
      },
      {
        sectorAr: 'المواد القياسية الأولية والثانوية (Reference Standards)',
        sectorEn: 'Cold-Stored USP Reference Standards',
        icon: '🧪',
        titleAr: 'حفظ المواد القياسية الطيارة والحساسة للحرارة في درجة مضبوطة',
        titleEn: 'Controlled Storage of Thermolabile Standards & Antisera',
        descriptionAr: 'توثيق 24/7 لدرجة الحرارة عبر مسبار مزدوج ومسجل PDF غير قابل للتعديل لمتطلبات ISO 17025.',
        descriptionEn: 'Continuous dual-channel thermal audit trails supporting ISO/IEC 17025 and FDA 21 CFR Part 11 inspections.',
        standardCode: 'WHO TRS 961 Annex 9',
      },
      {
        sectorAr: 'تحليل الأغذية والميكروبيولوجيا التمهيدية',
        sectorEn: 'Food Quality & Shelf-Life Controls',
        icon: '🥛',
        titleAr: 'حفظ الأوساط المحضرة والعينات المبردة ضمن ±1 °C',
        titleEn: 'Homogeneous Cold Storage for Perishable QC Batches',
        descriptionAr: 'إعادة التبريد السريعة خلال دقائق بعد فتح الباب عبر ستارة هوائية ومبخر مزود بمروحة EC.',
        descriptionEn: 'Rapid door-opening recovery via EC forced-convection evaporator maintains tight shelf uniformity.',
        standardCode: 'GDP / DIN 58345',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'نطاق التحكم والاستقرارية',
        labelEn: 'Set-Point & Stability',
        valueAr: '2.0 – 8.0 °C (هدف 5.0 °C ± 1.0 °C)',
        valueEn: '2.0 – 8.0 °C (5.0 °C nominal ± 1.0 °C)',
      },
      {
        labelAr: 'مسبار قلب العينة',
        labelEn: 'Glycerol Core Sensor',
        valueAr: 'Pt100 Class A في غليسرول 50/50 + مستشعر هواء',
        valueEn: 'Class A Pt100 in 50/50 glycerol + fast air probe',
      },
      {
        labelAr: 'إنذارات الأمان والبطارية',
        labelEn: 'Alarm & Battery Backup',
        valueAr: 'بطارية تحذير 72 ساعة + إنذار فتح باب وتجاوز حراري',
        valueEn: '72 h backup battery + door-ajar & Hi/Lo relay',
      },
      {
        labelAr: 'التوثيق والمصادقة',
        labelEn: 'MKT & Data Logging',
        valueAr: 'تخطيط 9 نقاط + حساب MKT تلقائي 21 CFR Part 11',
        valueEn: '9-pt IQ/OQ mapping + automated USP <1079> MKT',
      },
    ],
  },
  generic_ir_thermometer: {
    preciseDefinitionAr:
      'مقياس حرارة ليزري بالأشعة تحت الحمراء غير تلامسي (8–14 µm) مع معامل انبعاثية قابل للضبط (ε = 0.10–1.00) ومزدوج تصويب ليزري مزدوج للتحقق الفوري غير المتلف من درجة حرارة شحنات سلسلة التبريد عند الاستلام.',
    preciseDefinitionEn:
      'Calibrated non-contact 8–14 µm infrared pyrometer with adjustable surface emissivity (ε = 0.10–1.00), dual-beam laser optical cone targeting, and K-type reference jack for non-destructive cold-chain receiving checks.',
    physicochemicalPrincipleAr:
      'تقيس عدسة الجرمانيوم الإشعاع الحراري المنبعث من سطح العبوة وفق قانون ستيفان–بولتزمان P = ε·σ·(T⁴ − T_amb⁴) وتحوّله عبر كاشف Thermopile إلى قراءة حرارية فورية دون لمس العينة أو تلويثها.',
    physicochemicalPrincipleEn:
      'Precision Germanium/ZnSe optics focus 8–14 µm thermal radiation onto a MEMS thermopile detector applying Stefan-Boltzmann emissivity compensation P = ε·σ·(T⁴ − T_amb⁴) for instant non-contact surface thermometry.',
    governingStandards: ['USP <1079>', 'USP <659>', 'ASTM E2847', 'WHO PQS E006'],
    keyApplications: [
      {
        sectorAr: 'استلام شحنات سلسلة التبريد (Incoming QC Gate)',
        sectorEn: 'Cold-Chain Package Inspection',
        icon: '📦',
        titleAr: 'فحص درجة حرارة الطرود والأمبولات المبردة فور وصولها دون فتح الختم',
        titleEn: 'Non-Destructive Receiving Verification of Cold-Chain Cartons',
        descriptionAr: 'تحديد الانحراف الحراري الفوري للشحنات الواردة قبل إدخالها لغرفة الحجر وفق USP <1079>.',
        descriptionEn: 'Flags inbound temperature excursions across insulated gel-pack shippers before quarantine intake.',
        standardCode: 'USP <1079> / GDP',
      },
      {
        sectorAr: 'مراقبة أسطح التبريد والكواشف',
        sectorEn: 'Cryo Vial & Surface Emissivity Audit',
        icon: '🎯',
        titleAr: 'تصحيح معامل الانبعاثية للزجاج والملصقات والألومنيوم المصقول',
        titleEn: 'Emissivity-Corrected Measurement Across Glass, HDPE & Foil',
        descriptionAr: 'ضبط ε = 0.95 للملصقات الورقية والبلاستيك مقابل 0.85–0.92 للزجاج وتجنب انعكاس المعدن اللامع.',
        descriptionEn: 'Switches ε presets between matte carton labels (0.95) and amber vials while avoiding specular foil errors.',
        standardCode: 'ASTM E2847',
      },
      {
        sectorAr: 'تحقق حرارة البلوكات والمواقد',
        sectorEn: 'Hotplate & Heater Block Quick-Check',
        icon: '🔥',
        titleAr: 'التحقق السريع من تجانس أسطح التسخين والمبادلات الحرارية',
        titleEn: 'Fast Thermal Screening of Dry Blocks & Instrument Chassis',
        descriptionAr: 'قياس حراري آمن من مسافة بنسبة بصرية D:S = 50:1 للأسطح الساخنة أو المبردة.',
        descriptionEn: 'Safe standoff thermometry at 50:1 optical resolution for hot blocks, motors, and chillers.',
        standardCode: 'ISO 17025 Check',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'نطاق القياس والدقة',
        labelEn: 'IR Range & Accuracy',
        valueAr: '−50 إلى +500 °C (دقة ±0.5 °C عند التبريد)',
        valueEn: '−50 to +500 °C (±0.5 °C in cold-chain span)',
      },
      {
        labelAr: 'النسبة البصرية D:S والانبعاثية',
        labelEn: 'Optics D:S & Emissivity',
        valueAr: 'D:S = 30:1–50:1 • ε قابل للضبط 0.10–1.00',
        valueEn: 'D:S = 30:1–50:1 • Adjustable ε 0.10–1.00',
      },
      {
        labelAr: 'المدى الطيفي والليزر',
        labelEn: 'Spectral & Dual Laser',
        valueAr: '8–14 µm + ليزر مزدوج الفئة II لتحديد القطر',
        valueEn: '8–14 µm band + Class II dual spot-diameter laser',
      },
      {
        labelAr: 'التحقق التلامسي المدمج',
        labelEn: 'Type-K Verification Jack',
        valueAr: 'مدخل Type-K لمطابقة الانبعاثية بالملامسة',
        valueEn: 'Integrated Type-K contact probe calibration check',
      },
    ],
  },
  generic_vacuum_desiccator: {
    preciseDefinitionAr:
      'مجفف زجاجي سميك الجدران من البوروسيليكات مع حافة إحكام مصنفرة بالشحم التفريغي وصمام توقف PTFE للحفاظ على جفاف المواد القياسية المرجعية (USP RS) وتبريد البوتقات بعد التجفيف أو الترميد حتى ثبات الوزن.',
    preciseDefinitionEn:
      'Heavy-wall borosilicate vacuum desiccator featuring ground-glass vacuum flange, 3-way PTFE stopcock, vacuum gauge, and indicator desiccant bed for zero-humidity preservation of hygroscopic reference standards and ignited crucibles.',
    physicochemicalPrincipleAr:
      'يخفض التفريغ الهوائي (~100–200 mbar) مع المادة المجففة النشطة (SiO₂ الأزرق/البرتقالي أو P₂O₅) الرطوبة النسبية الداخلية إلى < 2% RH، مما يمنع امتصاص الماء في المعايير الاسترطابية ويحقق ثبات الوزن الدستوري وفق USP <731> و<281>.',
    physicochemicalPrincipleEn:
      'Reduced internal pressure (100–200 mbar) paired with self-indicating silica gel or molecular sieves drives internal headspace below 2% RH, stopping moisture uptake by hygroscopic standards and hot ignited crucibles per USP <731> and <281>.',
    governingStandards: ['USP <731>', 'USP <281>', 'USP <11>', 'EP 2.2.32'],
    keyApplications: [
      {
        sectorAr: 'حفظ المعايير المرجعية الصيدلانية (USP RS Storage)',
        sectorEn: 'Hygroscopic Reference Standard Preservation',
        icon: '💊',
        titleAr: 'منع تميّع أو تغير معامل تصحيح الرطوبة للمواد القياسية الأولية',
        titleEn: 'Maintaining As-Is Assay Water Content of Primary Standards',
        descriptionAr: 'حفظ أمبولات وقوارير المعايير المفتوحة بعيداً عن رطوبة الجو قبل الوزن الميكروي.',
        descriptionEn: 'Keeps opened hygroscopic USP/EP reference standard vials free from atmospheric water gain before micro-weighing.',
        standardCode: 'USP <11> / <731>',
      },
      {
        sectorAr: 'التبريد الدستوري بعد التجفيف والترميد',
        sectorEn: 'Constant-Weight Crucible Cooling',
        icon: '🔥',
        titleAr: 'تبريد بوتقات الرماد الكبريتي وقنينات الفاقد بالتجفيف إلى حرارة الغرفة',
        titleEn: 'Cooling Ignited Crucibles & LOD Bottles to Ambient Zero-RH',
        descriptionAr: 'يسمح ببلوغ التوازن الحراري مع غرفة الميزان دون إعادة امتصاص بخار الماء من الهواء.',
        descriptionEn: 'Equilibrates crucibles to balance-room temperature without re-absorbing atmospheric moisture prior to Δm ≤ 0.5 mg check.',
        standardCode: 'USP <281> / EP 2.2.32',
      },
      {
        sectorAr: 'المحاليل المجفدة والبلورات المائية',
        sectorEn: 'Lyophilized Powders & Anhydrous Salts',
        icon: '💎',
        titleAr: 'حماية الأملاح اللامائية والإنزيمات والعينات المجفدة تحت التفريغ',
        titleEn: 'Vacuum Desiccation of Anhydrous Reagents & Freeze-Dried Cakes',
        descriptionAr: 'مؤشر لوني مرئي لتشبع السليكا جيل (أزرق ← وردي / برتقالي ← أخضر) يضمن فعالية التجفيف.',
        descriptionEn: 'Visual silica-gel color transition signals timely desiccant regeneration at 120 °C.',
        standardCode: 'ISO 17025 / GLP',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'زجاج البناء والتفريغ',
        labelEn: 'Borosilicate & Vacuum Rating',
        valueAr: 'بوروسيليكات 3.3 مقاوم للتفريغ حتى ≤ 10 mbar',
        valueEn: 'Heavy-wall 3.3 borosilicate rated ≤ 10 mbar vacuum',
      },
      {
        labelAr: 'الصمام والقرص الداعم',
        labelEn: 'Stopcock & Perforated Plate',
        valueAr: 'صمام PTFE ثلاثي بمقياس ضغط + قرص خزفي مثقب',
        valueEn: '3-way PTFE stopcock w/ dial gauge + porcelain plate',
      },
      {
        labelAr: 'حاجز الرطوبة والمادة المجففة',
        labelEn: 'Internal RH & Desiccant',
        valueAr: 'رطوبة داخلية < 2% RH مع سليكا جيل متغيرة اللون',
        valueEn: '< 2% RH headspace via self-indicating silica gel',
      },
      {
        labelAr: 'أمان فتح التفريغ',
        labelEn: 'Controlled Pressure Bleed',
        valueAr: 'تنفيس هواء بطيء عبر صمام إبرة لمنع تطاير البودرة',
        valueEn: 'Fine bleed orifice prevents powder blow-off on venting',
      },
    ],
  },
  generic_antistatic_ionizer: {
    preciseDefinitionAr:
      'مؤيّن تيار متردد عالي التردد ثنائي القطبية (Bipolar AC Ionizer) يولّد أيونات موجبة وسالبة متوازنة عبر إبر تنغستن عالية النقاوة لتحييد الشحنات الكهروستاتيكية على القوارير والمرشحات قبل الوزن على الموازين التحليلية والميكروية.',
    preciseDefinitionEn:
      'Compact bipolar high-frequency AC corona ionizer generating balanced positive and negative air-ion clouds from pure tungsten emitters to neutralize static charges (kV) on glass vials, weighing boats, and PTFE membranes per USP <41>.',
    physicochemicalPrincipleAr:
      'تؤثر الشحنات الساكنة المتراكمة على البلاستيك والزجاج بقوة كولوم كهربائية (F = q·E) تجذب أو تنافر كفة الميزان وتسبب انحرافاً ظاهرياً يصل لعشرات المليغرامات؛ تعادل الأيونات الثنائية الشحنة السطحية إلى < ±10 V خلال ≤ 1.5 ثانية دون تحريك هواء يؤثر على الميزان.',
    physicochemicalPrincipleEn:
      'Electrostatic charges on glass or polymer tare vessels induce Coulombic attraction forces against balance pans, drifting readings by milligrams; balanced AC corona ions neutralize surface potential to < ±10 V within 1.5 s without air turbulence.',
    governingStandards: ['USP <41>', 'USP <1251>', 'ANSI/ESD STM3.1', 'EURAMET cg-18'],
    keyApplications: [
      {
        sectorAr: 'تحييد قوارير الحقن وأكياس الوزن الميكروي',
        sectorEn: 'Micro-Balance Tare Vial Neutralization',
        icon: '⚡',
        titleAr: 'إلغاء انجراف الوزن الاستاتيكي في الموازين الميكروية 0.001 mg',
        titleEn: 'Eliminating Static Drift on 1 µg / 0.1 mg Analytical Weighing',
        descriptionAr: 'تفريغ كامل لقوارير الزجاج البوروسيليكاتي والقفازات وأطباق الوزن البلاستيكية وفق USP <1251>.',
        descriptionEn: 'Discharges glass HPLC vials, aluminum pans, and plastic weigh boats before draft-shield insertion.',
        standardCode: 'USP <41> / <1251>',
      },
      {
        sectorAr: 'وزن مرشحات الغبار والهباء الجوي',
        sectorEn: 'PTFE & Glass-Fiber Filter Gravimetry',
        icon: '🌫️',
        titleAr: 'تفريغ شحنات مرشحات PTFE وPVDF التي لا تستقر أبداً بدون تأيين',
        titleEn: 'Static Removal on High-Impedance PTFE & PVDF Filters',
        descriptionAr: 'تراكم الشحنة العالي في مرشحات البوليمر يجعل الميزان يتذبذب بلا توقف حتى مرور العينة عبر المؤيّن.',
        descriptionEn: 'Prevents persistent oscillating digits when weighing hydrophobic polymer membrane filters.',
        standardCode: 'EPA PM2.5 / ISO 17025',
      },
      {
        sectorAr: 'تحضير المعايير المرجعية في الرطوبة المنخفضة',
        sectorEn: 'Low-RH Winter Weighing Stabilization',
        icon: '🔬',
        titleAr: 'تأمين توازن فوري للقراءة وتقليل زمن الاستقرار داخل الميزان بنسبة 75%',
        titleEn: '75% Faster Reading Stabilization in Dry Air Environments',
        descriptionAr: 'تجاوز مشكلة القفز المتكرر لأرقام الميزان في الغرف ذات الرطوبة النسبية الأقل من 40%.',
        descriptionEn: 'Neutralizes triboelectric charging induced by wiping flasks in rooms below 40% RH.',
        standardCode: 'USP <1251> Compliance',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'تقنية التأيين والقطبية',
        labelEn: 'High-Freq AC Bipolar',
        valueAr: 'تفريغ ثنائي القطب متوازن (جهد إزاحة < ±10 V)',
        valueEn: 'Balanced HF-AC corona discharge (< ±10 V offset)',
      },
      {
        labelAr: 'زمن التحييد القياسي',
        labelEn: 'Static Decay Time',
        valueAr: 'من ±5000 V إلى ±50 V في ≤ 1.5 ثانية',
        valueEn: '±5000 V down to ±50 V in ≤ 1.5 seconds',
      },
      {
        labelAr: 'تشغيل بدون مروحة قوية',
        labelEn: 'Turbulence-Free Delivery',
        valueAr: 'انسياب أيوني هادئ أو بوابات مدمجة لا تزعج الميزان',
        valueEn: 'Zero-draft electrode zone protects 0.1 µg pan stability',
      },
      {
        labelAr: 'أقطاب التنغستن والحساس IR',
        labelEn: 'Tungsten Emitters & IR Trigger',
        valueAr: 'مستشعر حركة بالأشعة تحت الحمراء وإبر قابلة للتنظيف',
        valueEn: 'Hands-free IR proximity activation + replaceable needles',
      },
    ],
  },
  generic_thermo_hygrometer: {
    preciseDefinitionAr:
      'مقياس رقمي معاير للحرارة والرطوبة النسبية والضغط الجوي (NIST Thermo-Hygro-Barometer) مزود بحساب لحظي لكثافة الهواء ρ_air لتطبيق تصحيح الطفو الهوائي وتوثيق الظروف البيئية لغرفة الموازين وفق USP <1251> وOIML R111.',
    preciseDefinitionEn:
      'NIST-traceable digital thermo-hygrometer and precision barometer monitoring analytical balance room temperature (±0.1 °C), relative humidity (±1.5% RH), and barometric pressure (±0.5 hPa) for OIML air-buoyancy density correction per USP <1251>.',
    physicochemicalPrincipleAr:
      'يستشعر حساس Pt100، ومكثف الرطوبة السعوي، ومحول الضغط السيليكوني بارامترات الجو لحساب كثافة الهواء ρ_a وفق صيغة CIPM-2007 (~1.2 kg/m³)، مما يتيح للموازين تصحيح قوة الطفو المؤثرة على العينات ذات الكثافة المنخفضة وتثبيت الرطوبة بين 45–55% RH للحد من الكهرباء الساكنة.',
    physicochemicalPrincipleEn:
      'Combines capacitive polymer RH sensing, Pt100 thermometry, and MEMS barometry to compute CIPM air density ρ_a (~1.2 mg/cm³), enabling buoyancy mass correction and verifying 45–55% RH anti-static room equilibrium.',
    governingStandards: ['USP <1251>', 'USP <41>', 'OIML R111', 'EURAMET cg-18'],
    keyApplications: [
      {
        sectorAr: 'حساب تصحيح الطفو الهوائي للمعايرة الكتلية',
        sectorEn: 'Air-Buoyancy Correction (OIML / CIPM)',
        icon: '⚖️',
        titleAr: 'تصحيح أخطاء الطفو عند معايرة أوزان OIML E1/E2 ووزن السوائل قليلة الكثافة',
        titleEn: 'Buoyancy Compensation for Reference Mass & Low-Density Samples',
        descriptionAr: 'فرق الكثافة بين فولاذ المعايرة (7.95 g/cm³) ومحلول عضوي أو ماء (1.0 g/cm³) يتطلب ρ_air دقيقة.',
        descriptionEn: 'Resolves systematic 0.1% buoyancy bias between stainless calibration weights and organic/aqueous samples.',
        standardCode: 'OIML R111 / EURAMET',
      },
      {
        sectorAr: 'مراقبة غرفة الموازين الحساسة',
        sectorEn: 'Balance Room Environmental Audit',
        icon: '🌡️',
        titleAr: 'ضمان بقاء الحرارة ضمن 20 ± 2 °C والرطوبة 45–55% RH لمنع التمدد والشحنات',
        titleEn: 'Enforcing 20 ± 2 °C Thermal Stability & 45–55% RH Control',
        descriptionAr: 'توصيل إنذار مبكر إذا انخفضت الرطوبة < 35% (خطر الكهرباء الساكنة) أو ارتفعت > 65% (امتصاص رطوبة).',
        descriptionEn: 'Alarms immediately when dry air (<35% RH) triggers static drift or high RH (>65%) causes moisture uptake.',
        standardCode: 'USP <1251> / GLP',
      },
      {
        sectorAr: 'ربط السجلات الإلكترونية بالبارامترات الجوية',
        sectorEn: 'Automated LIMS/Balance Audit Integration',
        icon: '📊',
        titleAr: 'إرفاق الحرارة والضغط والرطوبة تلقائياً مع كل شهادة وزن يومية',
        titleEn: 'Automated Environmental Tagging for Daily Balance Checks',
        descriptionAr: 'توفير شهادة معايرة سنوية ثلاثية القنوات (T / RH / P) متسلسلة الأثر لـ ISO 17025.',
        descriptionEn: 'Maintains unbroken ISO/IEC 17025 three-channel calibration traceability across weighing benches.',
        standardCode: 'ISO/IEC 17025',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'دقة الحرارة والرطوبة',
        labelEn: 'Thermal & RH Accuracy',
        valueAr: '±0.1 °C (Pt100) • ±1.5% RH (10–90% RH)',
        valueEn: '±0.1 °C (Pt100) • ±1.5% RH (10–90% RH)',
      },
      {
        labelAr: 'مقياس الضغط الجوي',
        labelEn: 'Barometric Pressure Span',
        valueAr: '500 – 1100 hPa بدقة ±0.5 hPa (حساب ρ_a)',
        valueEn: '500 – 1100 hPa (±0.5 hPa) for real-time ρ_a',
      },
      {
        labelAr: 'حساب نقطة الندى والطفو',
        labelEn: 'Dew Point & Buoyancy Engine',
        valueAr: 'عرض لحظي لنقطة الندى Td وكثافة الهواء mg/cm³',
        valueEn: 'Instant dew-point Td & CIPM air-density readout',
      },
      {
        labelAr: 'واجهة التنبيه والتسجيل',
        labelEn: 'GLP Logging & Alarm',
        valueAr: 'ذاكرة 50,000 قراءة + منبه حدود 21 CFR Part 11',
        valueEn: '50,000-pt circular buffer + audible Hi/Lo thresholds',
      },
    ],
  },
  generic_gas_generator: {
    preciseDefinitionAr:
      'محطة توليد غازات مخبرية عالية النقاوة تضم وحدة الهيدروجين بالتحليل الكهربائي بغشاء البروتون (PEM H₂ 99.9999%) ووحدة النيتروجين بالامتزاز المتأرجح PSA (N₂ 99.999%) ومفاعل الهواء الصفري الحفزي (Zero-Air < 0.1 ppm THC) لتغذية أجهزة GC-FID وLC-MS بأمان تام دون أسطوانات مضغوطة.',
    preciseDefinitionEn:
      'Integrated multi-gas laboratory generator stack combining Proton Exchange Membrane (PEM) H₂ electrolysis (99.9999%), Pressure Swing Adsorption (PSA) N₂ separation (99.999%), and heated Pt/Pd catalytic Zero-Air purification (<0.1 ppm THC) for safe cylinder-free GC-FID & LC-MS supply.',
    physicochemicalPrincipleAr:
      'تفصل خلية التحليل الكهربائي PEM الماء فائق النقاوة (<1 µS/cm) إلى H₂ عالي النقاوة مع تجفيف بـ Nafion، وتفصل أعمدة المنخل الجزيئي الكربوني (CMS) جزيئات O₂ عن N₂، بينما يؤكسد المحفز البلاتيني عند 350–400 °C الهيدروكربونات إلى CO₂ وH₂O لتأمين خط أساس خالٍ من الضوضاء في كاشف FID.',
    physicochemicalPrincipleEn:
      'PEM electrolysis splits Type-II DI water into 99.9999% H₂ dried over molecular sieves; dual CMS PSA beds reject O₂ to deliver 99.999% N₂; and a 400 °C Pd-catalyst reactor oxidizes ambient hydrocarbons below 0.1 ppm for quiet GC-FID baselines.',
    governingStandards: ['USP <467>', 'USP <621>', 'ASTM D1945', 'NFPA 45 / ISO 17025'],
    keyApplications: [
      {
        sectorAr: 'تغذية كاشف التأين باللهب للغاز GC-FID',
        sectorEn: 'GC-FID Fuel H₂ & Zero-Air Flame Supply',
        icon: '🔥',
        titleAr: 'تأمين وقود H₂ وهواء صفري خالٍ من الهيدروكربونات لكشف المذيبات USP <467>',
        titleEn: 'Ultra-Pure Fuel H₂ & <0.1 ppm THC Air for Residual Solvents',
        descriptionAr: 'تثبيت خط الأساس وخفض الضوضاء دون تخزين أسطوانات هيدروجين متفجرة داخل الغرفة.',
        descriptionEn: 'Stabilizes FID flame sensitivity while eliminating high-pressure H₂ cylinders from analytical suites.',
        standardCode: 'USP <467> / <621>',
      },
      {
        sectorAr: 'غاز الحمل والتطهير في GC-ECD / TCD / LC-MS',
        sectorEn: 'UHP N₂ Carrier, Make-Up & Desolvation Gas',
        icon: '💨',
        titleAr: 'إنتاج نيتروجين مستمر بنقاوة 99.999% كغاز تكميلي أو للتجفيف في LC-MS',
        titleEn: 'Continuous 99.999% N₂ for GC Make-Up & Nebulizer Curtain Gas',
        descriptionAr: 'تشغيل 24/7 بمراقبة أوتوماتيكية للنقاوة وجودة ماء التغذية وقطع فوري عند أي تسريب.',
        descriptionEn: 'Uninterrupted 24/7 gas generation with internal leak-rate shutoff and DI-water resistivity guard.',
        standardCode: 'ISO 17025 / NFPA 45',
      },
      {
        sectorAr: 'السلامة الصناعية في مختبرات الرقابة النوعية',
        sectorEn: 'Explosion-Safe Cylinder-Free Laboratory Design',
        icon: '🛡️',
        titleAr: 'حجم غاز مخزن < 50 mL عند ضغط منخفض يمنع مخاطر انفجار الأسطوانات',
        titleEn: 'Minimal Internal H₂ Hold-Up (<50 mL) Eliminates Cylinder Hazards',
        descriptionAr: 'استبدال نقل الأسطوانات الثقيلة بتغذية فورية عند الطلب مزودة بمستشعرات الضغط والتسرب.',
        descriptionEn: 'Replaces heavy high-pressure 200-bar cylinders with fail-safe on-demand pneumatic manifold.',
        standardCode: 'NFPA 45 / OSHA Lab',
      },
    ],
    operationalCapabilities: [
      {
        labelAr: 'نقاوة الهيدروجين PEM H₂',
        labelEn: 'PEM Hydrogen Purity',
        valueAr: '> 99.9999% (نقطة ندى −65 °C) حتى 11 bar',
        valueEn: '> 99.9999% (−65 °C dew point) up to 11 bar',
      },
      {
        labelAr: 'نقاوة النيتروجين PSA N₂',
        labelEn: 'PSA Nitrogen Purity',
        valueAr: '> 99.999% (< 5 ppm O₂) مع ضغط 5–8 bar',
        valueEn: '> 99.999% (< 5 ppm O₂) at 5–8 bar regulated',
      },
      {
        labelAr: 'مفاعل الهواء الصفري الحفزي',
        labelEn: 'Zero-Air Hydrocarbon Limit',
        valueAr: 'THC < 0.05 – 0.1 ppm عبر مفاعل Pd عند 400 °C',
        valueEn: 'THC < 0.05 – 0.1 ppm via 400 °C Pd catalyst',
      },
      {
        labelAr: 'حماية التسرب وجودة الماء',
        labelEn: 'Fail-Safe Interlocks',
        valueAr: 'فحص تسرب تلقائي + مراقب توصيلية الماء < 1.0 µS/cm',
        valueEn: 'Auto pressure-decay leak lock + DI water <1.0 µS/cm',
      },
    ],
  },
  generic_weight_variation_balance: {
    preciseDefinitionAr:
      'ميزان تحليلي مخصص لفحوصات تجانس الوزن وتجانس وحدات الجرعات للأقراص والكبسولات بدقة 0.1 ملغ وفق دستور الأدوية USP <905> وEP 2.9.5، مزود بحساب آلي لقيمة القبول الإحصائية AV ومؤيّن شحنات ساكنة.',
    preciseDefinitionEn:
      'Draft-shielded 0.1 mg electromagnetic force restoration (EMFC) analytical balance configured for USP <905> / EP 2.9.5 dosage unit weight variation, featuring automated Acceptance Value (AV) computation, %RSD press control, and bipolar anti-static ionization.',
    physicochemicalPrincipleAr:
      'تقارن خلية التعويض الكهرومغناطيسي القوة الوزنية لكل وحدة دوائية بتيار ملف معوّض دقيق، وتطبق خوارزمية USP <905> (AV = |M - X̄| + k·s) على الأوزان الفردية للتحقق من مطابقة التوزيع الدوائي للجرعة.',
    physicochemicalPrincipleEn:
      'Electromagnetic force compensation converts individual tablet gravitational force into proportional coil current, computing USP <905> Acceptance Value (AV = |M - X̄| + k·s) and ±5%–10% compendial deviation limits.',
    governingStandards: ['USP <905>', 'Ph. Eur. 2.9.5', 'USP <41>', 'FDA 21 CFR Part 11'],
    keyApplications: [
      {
        sectorAr: 'تجانس وحدات الجرعة للمضغوطات (USP <905>)',
        sectorEn: 'Solid Dosage Unit Weight Uniformity',
        icon: '💊',
        titleAr: 'فحص 10/20 قرصاً وحساب قيمة القبول الإحصائية L1 ≤ 15.0',
        titleEn: 'Automated AV Calculation for Uncoated & Film-Coated Tablets',
        descriptionAr: 'تقييم فوري لثبات كتلة الجرعة الصيدلانية وإصدار تقارير إحصائية مرتبطة مباشرة بآلات الكبس.',
        descriptionEn: 'Instant L1/L2 statistical validation tied directly to in-process tableting press compression controls.',
        standardCode: 'USP <905> / EP 2.9.5',
      },
      {
        sectorAr: 'ضبط الكبسولات الجيلاتينية ومحاليل التعبئة',
        sectorEn: 'Hard/Soft Capsule Net-Content Assay',
        icon: '⚖️',
        titleAr: 'تفريغ الشحنات الاستاتيكية وضبط صافي وزن محتوى الكبسولات',
        titleEn: 'Static-Free Tare & Net Fill Weighing of Gelatin Capsules',
        descriptionAr: 'منع تذبذب القراءات الناتج عن الكهرباء الساكنة على أغلفة الجيلاتين والـ HPMC.',
        descriptionEn: 'Eliminates electrostatic balance drift across empty shells and filled hard-gelatin/HPMC capsules.',
        standardCode: 'USP <905> / <1251>',
      },
      {
        sectorAr: 'مراقبة أثناء التصنيع (IPC Batch Release)',
        sectorEn: 'In-Process Compression Quality Control',
        icon: '📊',
        titleAr: 'رصد انحراف الوزن المستمر %RSD وتنبيهات الخروج عن المواصفة',
        titleEn: 'Continuous %RSD Trending & Out-of-Spec Batch Lockout',
        descriptionAr: 'تنبيه فوري عند اقتراب متوسط الأوزان من حدود التنبيه الدنيا أو العليا خلال الإنتاج.',
        descriptionEn: 'Alerts press operators instantly when sequential unit mass trends drift toward USP warning limits.',
        standardCode: 'cGMP / 21 CFR Part 11',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الدقة والمدى الكتلي', labelEn: 'Readability & Capacity', valueAr: '0.1 mg حتى 220 g مع زمن استقرار < 1.5 s', valueEn: '0.1 mg up to 220 g (<1.5 s settling)' },
      { labelAr: 'حساب قيمة القبول الدستوري', labelEn: 'Built-in USP <905> SQC', valueAr: 'حساب AV آلي لعينات n=10 و n=30 (L1/L2)', valueEn: 'Automated AV engine (k=2.4 / k=2.0)' },
      { labelAr: 'التأيين ومعايرة isoCAL', labelEn: 'Deionizer & Auto-Cal', valueAr: 'مؤين مدمج + معايرة داخلية عند ΔT = 1.5 K', valueEn: 'Integrated ionizer + motorized internal cal' },
      { labelAr: 'النزاهة الرقمية والربط', labelEn: 'LIMS & Part 11', valueAr: 'توقيع إلكتروني وتصدير مشفر عبر Ethernet/USB', valueEn: '21 CFR Part 11 audit trail & LIMS export' },
    ],
  },
  generic_media_degasser: {
    preciseDefinitionAr:
      'وحدة تسخين ونزع الغازات وصرف أوساط الانحلال الدوائي وفق دستور الأدوية USP <1092> وUSP <711>، تضمن خفض الأكسجين والنيتروجين المذاب دون 4.0 mg/L وتعبئة الأوعية بدقة ±0.5% عند 37.0 °C.',
    preciseDefinitionEn:
      'Pre-heated vacuum dissolution media preparation, degassing, and precision gravimetric/volumetric dispensing workstation ensuring dissolved gas stays below USP <1092> thresholds (<4 mg/L O₂) at 37.0 °C.',
    physicochemicalPrincipleAr:
      'بتطبيق قانون هنري (C = k_H · P)، يخفض التفريغ المزدوج مع التسخين إلى 40–45 °C والتحريك الدوامي الضغط الجزئي للغازات فوق الوسط، مما يجرد السائل من فقاعات الهواء التي قد تلتصق بالأقراص وتشوّه منحنى الانحلال.',
    physicochemicalPrincipleEn:
      'Following Henry’s Law (C = k_H·P), combining 40–45 °C inline heating with ≤100 mbar rotary vortex vacuum strips dissolved O₂ and N₂ rapidly, preventing micro-bubble nucleation on USP <711> tablet surfaces.',
    governingStandards: ['USP <1092>', 'USP <711>', 'FDA Dissolution Guidance', 'Ph. Eur. 2.9.3'],
    keyApplications: [
      {
        sectorAr: 'إزالة فقاعات أوساط الانحلال (USP <1092>)',
        sectorEn: 'Pre-Test Dissolution Media Degassing',
        icon: '🫧',
        titleAr: 'تخفيض الأكسجين المذاب لأقل من 4.0 mg/L في دقائق معدودة',
        titleEn: 'Strips Dissolved Gases Below Supersaturation Limits',
        descriptionAr: 'يمنع تشكل الفقاعات على السلال والمجاديف والأقراص التي ترفع %RSD وتعطل الفحص.',
        descriptionEn: 'Prevents bubble shielding on tablets and 40-mesh baskets that causes artificial release retardation.',
        standardCode: 'USP <1092> / <711>',
      },
      {
        sectorAr: 'الصرف المتساوي الحجم للأوعية الدوائية',
        sectorEn: 'Rapid 500–1000 mL Vessel Filling',
        icon: '🧪',
        titleAr: 'تعبئة 6 أو 8 أوعية بوزن وحجم موحد (900 mL ± 1%) عند 37 °C',
        titleEn: 'Precision Dosing into Dissolution Vessels Within ±0.5%',
        descriptionAr: 'توفير الوقت وتلافي خطأ المخابير المدرجة اليدوية وفقدان الحرارة.',
        descriptionEn: 'Eliminates manual graduated cylinder imprecision and cooling lag between vessels.',
        standardCode: 'USP <711> Vessel Vol',
      },
      {
        sectorAr: 'التعامل مع محاليل الفاعلات بالسطح (SDS / Buffers)',
        sectorEn: 'Surfactant & Acidic Media Prep',
        icon: '⚗️',
        titleAr: 'تفريغ لطيف مضبوط يمنع الرغوة في أوساط SDS و Polysorbate 80',
        titleEn: 'Controlled Anti-Foam Vacuum Cycling for Biorelevant Media',
        descriptionAr: 'مسار داخلي من PTFE والستانلس ستيل 316L يتحمل 0.1 N HCl والمحاليل المنظمة.',
        descriptionEn: '316L/PTFE fluidics safely prepare 0.1 N HCl, phosphate buffers, and surfactant media.',
        standardCode: 'USP <1092> Surfactants',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'سعة الخزان والتسخين', labelEn: 'Tank Volume & Heating', valueAr: 'خزان 10–20 لتر + سخان مدمج 25–45 °C', valueEn: '10–20 L vessel + inline heating to 45 °C' },
      { labelAr: 'كفاءة نزع الغاز', labelEn: 'Residual Dissolved O₂', valueAr: 'تفريغ ≤ 80 mbar يُبقي DO ≤ 3.5–4.0 mg/L', valueEn: '≤ 80 mbar pump achieving DO ≤ 3.5 mg/L' },
      { labelAr: 'دقة الصرف الحجمية', labelEn: 'Dispensing Accuracy', valueAr: '250 – 1000 mL بدقة وزن/حجم ±0.5%', valueEn: '250–1000 mL precision within ±0.5%' },
      { labelAr: 'مادة التماس الكيميائي', labelEn: 'Wetted Fluidic Path', valueAr: 'ستانلس ستيل 316L + تيفلون PTFE + بولي بروبلين', valueEn: 'AISI 316L, virgin PTFE & borosilicate' },
    ],
  },
  generic_polarimeter: {
    preciseDefinitionAr:
      'مقياس الاستقطاب الضوئي الرقمي التلقائي ذو الدقة 0.001° المعاير عند خط الصوديوم D (589.3 nm) مع تحكم حراري ببيلتيير (20.00 °C) لقياس الدوران البصري النوعي والنقاوة المتماكبة وفق USP <781>.',
    preciseDefinitionEn:
      'Automatic digital Faraday-modulated polarimeter operating at 589.3 nm (Na D-line) with Peltier-thermostatted sample cell (20.00 ± 0.05 °C) for high-precision specific optical rotation [α] and chiral purity per USP <781>.',
    physicochemicalPrincipleAr:
      'تدور المركبات الفعالة ضوئياً (الكيرالية) مستوى استقطاب الضوء المستوي بمقدار يتناسب خطياً مع التركيز وطول مسار الأنبوب (قانون بيو: [α]^T_λ = 100·α / l·c) ويقاس بخلية فاراداي الكهرومغناطيسية دون احتكاك ميكانيكي.',
    physicochemicalPrincipleEn:
      'Optically active chiral APIs rotate plane-polarized 589.3 nm light proportional to path length and concentration (Biot’s Law: [α] = 100·α / l·c), tracked via solid-state Faraday magneto-optical null modulation.',
    governingStandards: ['USP <781>', 'Ph. Eur. 2.2.7', 'ICUMSA Sugar Scale', '21 CFR Part 11'],
    keyApplications: [
      {
        sectorAr: 'النقاوة الكيرالية والمواد الفعالة (USP <781>)',
        sectorEn: 'API Chiral Identity & Optical Purity',
        icon: '🔬',
        titleAr: 'التحقق من الهوية الفراغية لـ Dextrose وLevothyroxine والأحماض الأمينية',
        titleEn: 'Measuring Specific Rotation [α]²⁰_D to ±0.002°',
        descriptionAr: 'تأكيد خلو المادة الدوائية من المتماكب المرآوي غير الفعال أو المعاكس.',
        descriptionEn: 'Confirms enantiomeric integrity of chiral APIs, antibiotics, and amino acids.',
        standardCode: 'USP <781> / EP 2.2.7',
      },
      {
        sectorAr: 'عيار المحاليل السكرية والأدوية الوريدية (Brix / ISS)',
        sectorEn: 'Dextrose Infusion & Sucrose Calibration',
        icon: '💧',
        titleAr: 'مقياس السكر الدولي °Z وتحديد تركيز محاليل الدكستروز الوريدية',
        titleEn: 'International Sugar Scale (°Z) & IV Dextrose Assay',
        descriptionAr: 'قراءة سريعة ومباشرة دون استهلاك كواشف كيميائية في خطوط التعبئة الصيدلانية.',
        descriptionEn: 'Reagent-free rapid quality release for IV dextrose and oral syrup formulations.',
        standardCode: 'ICUMSA / USP Monograph',
      },
      {
        sectorAr: 'معايرة التحقق بألواح الكوارتز المرجعية',
        sectorEn: 'Traceable Quartz Control Plate Checks',
        icon: '💎',
        titleAr: 'المعايرة اليومية ضد صفائح كوارتز موثقة من ±0° إلى ±89°',
        titleEn: 'Automated NIST-Traceable Quartz Calibration Audit',
        descriptionAr: 'ضمان الاستقرار البصري طويل الأمد وفق متطلبات ISO 17025.',
        descriptionEn: 'Documents optical linearity and zero drift across full ±89.9° arc for QA audits.',
        standardCode: 'PTB / NIST / ISO 17025',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق ودقة الزاوية', labelEn: 'Rotation Range & Accuracy', valueAr: '±89.9° بدقة ±0.002° وتكرارية 0.001°', valueEn: '±89.9° arc • ±0.002° accuracy (0.001° res)' },
      { labelAr: 'الطول الموجي المدمج', labelEn: 'Spectral Wavelengths', valueAr: '589.3 nm (Na-D) + خيار 365 / 436 / 546 nm', valueEn: '589.3 nm Na-D standard (opt. multi-λ)' },
      { labelAr: 'الضبط الحراري بيلتيير', labelEn: 'Peltier Cell Control', valueAr: '10 – 45 °C (معيار 20.00 ± 0.05 °C)', valueEn: '10–45 °C Peltier (20.00 ± 0.05 °C)' },
      { labelAr: 'أنابيب القياس القياسية', labelEn: 'Polarimeter Tubes', valueAr: '100 mm (1 dm) و 200 mm (2 dm) زجاج/فولاذ', valueEn: '100 mm & 200 mm Pt100-monitored tubes' },
    ],
  },
  generic_tapped_density_sieve: {
    preciseDefinitionAr:
      'منظومة مزدوجة لتوصيف المساحيق والحبيبات الدوائية تشمل جهاز قياس الكثافة الظاهرية والمطروقة وفق USP <616> ومهزّز المناخل الكهرومغناطيسي ثلاثي الأبعاد وفق USP <786>.',
    preciseDefinitionEn:
      'Dual powder physical characterization station combining an automated USP <616> bulk/tapped density tester (14 mm / 3 mm drops) with an electromagnetic 3D sieve shaker (ASTM E11 / USP <786>) for Carr Index and granule sizing.',
    physicochemicalPrincipleAr:
      'يعيد الطرق الميكانيكي المنتظم ترتيب الجسيمات لتقليص الفراغات الهوائية حتى ثبات الحجم النهائي V_f، مما يسمح بحساب مؤشر كار [(ρ_tap - ρ_bulk)/ρ_tap]×100 ونسبة هاوسنر، بينما يفرز الاهتزاز الكهرومغناطيسي الحبيبات حسب فتحات المناخل.',
    physicochemicalPrincipleEn:
      'Controlled free-fall mechanical tapping consolidates powder void spaces to terminal tapped volume V_f for Carr Index & Hausner Ratio flowability scoring, while 3D orbital-vertical vibration classifies dry granules across calibrated wire meshes.',
    governingStandards: ['USP <616>', 'USP <786>', 'Ph. Eur. 2.9.34 / 2.9.38', 'ASTM B527 / E11'],
    keyApplications: [
      {
        sectorAr: 'انسيابية مساحيق الكبس الدوائي (USP <616>)',
        sectorEn: 'Powder Compressibility & Flow Prediction',
        icon: '⏳',
        titleAr: 'حساب مؤشر كار ومعامل هاوسنر لتلافي تفاوت أوزان الأقراص',
        titleEn: 'Carr Index & Hausner Ratio for Die-Fill Uniformity',
        descriptionAr: 'تقييم قابلية الخلطة الجافة للتدفق السلس داخل قمع آلة الكبس أو تعبئة الكبسولات.',
        descriptionEn: 'Predicts hopper bridging and punch sticking before full-scale tablet press runs.',
        standardCode: 'USP <616> / EP 2.9.34',
      },
      {
        sectorAr: 'التحليل المنخلي الجاف للحبيبات (USP <786>)',
        sectorEn: 'Granulation Sieve Mesh Distribution',
        icon: '🕸️',
        titleAr: 'فرز النسب المئوية للأقطار عبر مناخل ASTM E11 القياسية',
        titleEn: 'Cumulative % Retained Mass on Certified Mesh Tiers',
        descriptionAr: 'ضبط نسبة المسحوق الناعم (Fines) بعد التحبيب الرطب أو الجاف لضمان الصلابة.',
        descriptionEn: 'Monitors granulation fines fraction (<75 µm) affecting tablet capping and dissolution.',
        standardCode: 'USP <786> / ASTM E11',
      },
      {
        sectorAr: 'اختبارات المواد الغذائية والسيراميك',
        sectorEn: 'Bulk Density of Excipients & Powders',
        icon: '📦',
        titleAr: 'تقدير حجم العبوة الملائم للخلطات والمساحيق عالية النقاوة',
        titleEn: 'Packing Volume & Aerated vs Tapped Ratio QC',
        descriptionAr: 'توحيد كثافة الشحنات المستلمة من السواغات مثل اللاكتوز والسليولوز المجهري.',
        descriptionEn: 'Verifies incoming lot-to-lot bulk density of lactose, MCC, and magnesium stearate.',
        standardCode: 'ISO 3953 / EP 2.9.34',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'أساليب الطرق الدستورية', labelEn: 'USP <616> Tap Drives', valueAr: 'ارتفاع سقوط مزدوج 14 mm (300/د) و 3 mm (250/د)', valueEn: 'Method 1 (14 mm) & Method 2 (3 mm) selectable' },
      { labelAr: 'أحجام المخابير المدعومة', labelEn: 'Graduated Cylinders', valueAr: 'مخابير بوروسيليكات معايرة 100 mL و 250 mL', valueEn: 'Certified 100 mL & 250 mL borosilicate' },
      { labelAr: 'مدى مناخل التحليل 3D', labelEn: 'Electromagnetic Sieves', valueAr: 'مناخل ستانلس ستيل من 20 µm حتى 25 mm', valueEn: '20 µm to 25 mm 316L ASTM E11 stack' },
      { labelAr: 'التشغيل الهادئ والشفط', labelEn: 'Enclosure & Extraction', valueAr: 'غطاء عازل للضجيج (<65 dB) مع مأخذ شفط غبار', valueEn: '<65 dB acoustic hood + dust port interface' },
    ],
  },
  generic_vacuum_leak_tester: {
    preciseDefinitionAr:
      'جهاز اختبار سلامة الإغلاق والتسرب للعبوات الدوائية والبليسترات بالتفريغ وصبغة أزرق الميثيلين وفق USP <1207> وASTM D3078 للكشف عن الثقوب المجهرية والتسربات الخيطية.',
    preciseDefinitionEn:
      'Automated pharmaceutical Container Closure Integrity (CCI) vacuum leak tester combining thick polycarbonate vacuum chamber, PID transducer, and methylene blue dye / bubble emission verification per USP <1207> and ASTM D3078.',
    physicochemicalPrincipleAr:
      'ينشئ سحب الهواء فرق ضغط حاداً (ΔP) عبر جدار البليستر أو سدادة القارورة المغمورة: تخرج فقاعات الغاز أثناء التفريغ أو يتسرب محلول أزرق الميثيلين (0.05%) للداخل عند إعادة الضغط الجوي ليكشف المسام دون الميكرون.',
    physicochemicalPrincipleEn:
      'Controlled vacuum evacuation creates a large outward pressure differential across submerged blisters/vials; defective micro-channels emit visible gas bubble streams under vacuum or aspirate methylene blue dye upon venting.',
    governingStandards: ['USP <1207>', 'ASTM D3078', 'ASTM F2096', 'Annex 1 Sterile CCI'],
    keyApplications: [
      {
        sectorAr: 'سلامة أشرطة البليستر والأقراص (Blister Leak QC)',
        sectorEn: 'Blister Pack Seal & Foil Pinhole Testing',
        icon: '💊',
        titleAr: 'كشف تشققات اللحام الحراري وثقوب الألمنيوم لمنع دخول الرطوبة',
        titleEn: 'Methylene Blue Ingress Check on Alu-Alu & PVC-Alu Strips',
        descriptionAr: 'فحص روتيني أثناء التعبئة الدوائية (IPC) يحمي الأقراص الاسترطابية طوال فترة الصلاحية.',
        descriptionEn: 'Routine packaging-line IPC verifying moisture barrier sealing on blister cards.',
        standardCode: 'USP <1207> / ASTM D3078',
      },
      {
        sectorAr: 'سلامة القوارير والأمبولات المعبأة (Sterile Vial CCI)',
        sectorEn: 'Parenteral Ampoule & Crimp Vial Integrity',
        icon: '🧪',
        titleAr: 'اختبار صبغة أزرق الميثيلين 0.05% لسلامة الإغلاق المطاطي والزجاجي',
        titleEn: 'Dye Penetration Audit for Sterile Ampoules & Stoppered Vials',
        descriptionAr: 'تأكيد خلو الحقن والأمبولات الزجاجية من أي شرخ شعري أو خلل في كبس الألمنيوم.',
        descriptionEn: 'Confirms sterile container closure integrity for ampoules and lyophilized vials.',
        standardCode: 'EU GMP Annex 1 / USP <1207>',
      },
      {
        sectorAr: 'سلامة الأكياس والعبوات الغذائية المرنة',
        sectorEn: 'Flexible Pouch & Sachet Burst/Leak QC',
        icon: '📦',
        titleAr: 'ملاحظة انبعاث الفقاعات المغمورة عند تفريغ -30 إلى -85 kPa',
        titleEn: 'Submerged Gross-Bubble Leak Detection Under Hold Timer',
        descriptionAr: 'اختبار سريع غير ملوث بالماء المقطر لتحديد موضع التسرب في لحام الأكياس.',
        descriptionEn: 'Rapid underwater bubble emission locates exact heat-seal channel leaks.',
        standardCode: 'ASTM D3078 / ASTM F2096',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق التفريغ والتحكم', labelEn: 'Vacuum Span & Stability', valueAr: '0 إلى -90 kPa بدقة تنظيم ±1.0 kPa (PID)', valueEn: '0 to -90 kPa (±1.0 kPa PID digital hold)' },
      { labelAr: 'حجرة الفحص الآمنة', labelEn: 'Vacuum Desiccator Jar', valueAr: 'بولي كربونات سميك شفاف 360° مقاوم للانفجار', valueEn: 'Heavy polycarbonate implosion-safe chamber' },
      { labelAr: 'مؤقت الثبات والتنفيس', labelEn: 'Timer & Bleed Valve', valueAr: 'مؤقت مبرمج (10–999 ثانية) مع تنفيس هوائي ناعم', valueEn: '10–999 s automated dwell + metered bleed' },
      { labelAr: 'المضخة الخالية من الزيت', labelEn: 'Oil-Free Diaphragm Pump', valueAr: 'مضخة غشائية نظيفة متوافقة مع غرف التغليف', valueEn: 'Cleanroom-safe dry diaphragm pump' },
    ],
  },
  generic_cbc_hematology: {
    preciseDefinitionAr:
      'محلل أمراض الدم الأوتوماتيكي خماسي التفريق (5-Part Differential CBC Analyzer) الذي يجمع بين الممانعة الكهربائية (مبدأ كولتر) والتدفق الخلوي الليزري والهيموغلوبين الخالي من السيانيد بدقة سريرية ISO 15189.',
    preciseDefinitionEn:
      'Automated 5-part differential clinical hematology analyzer combining hydrodynamically focused Coulter electrical impedance, multi-angle semiconductor laser flow cytometry, and cyanide-free SLS hemoglobinometry per ISO 15189 and CLSI H20.',
    physicochemicalPrincipleAr:
      'يمر سيل مفرد من الخلايا عبر فتحة ياقوت 50–75 µm لتوليد نبضات ممانعة تتناسب مع حجم الخلية (RBC/PLT/MCV)، بينما يقيس ليزر 633 nm التشتت الأمامي والجانبي ومحتوى الأحماض النووية لتمييز أنواع الكريات البيضاء الخمسة.',
    physicochemicalPrincipleEn:
      'Hydrodynamic sheath flow aligns erythrocytes and platelets single-file through a ruby aperture so impedance pulses resolve MCV and RDW, while 633 nm laser forward/side scatter and nucleic fluorescence differentiate all 5 WBC lineages.',
    governingStandards: ['ISO 15189', 'CLSI H20-A2', 'ICSH Reference', 'FDA 510(k) / IVDR'],
    keyApplications: [
      {
        sectorAr: 'تشخيص فقر الدم وتعداد الدم الكامل (Routine CBC)',
        sectorEn: 'Erythrocyte Indices & Anemia Screening',
        icon: '🩸',
        titleAr: 'قياس دقيق لـ HGB وHCT وMCV وMCH وRDW ومؤشرات الصفائح',
        titleEn: 'High-Precision RBC, HGB, MCV, RDW & Platelet Profiling',
        descriptionAr: 'تشخيص فقر الدم الصغير والكبير الكريات ونقص الصفيحات بانحراف أقل من 1.5%.',
        descriptionEn: 'Identifies microcytic, macrocytic, and hemolytic anemias with <1.5% MCV/HGB imprecision.',
        standardCode: 'CLSI H20-A2 / ICSH',
      },
      {
        sectorAr: 'التفريق الخماسي للكريات البيضاء (5-Part WBC Diff)',
        sectorEn: 'Leukocyte Lineage & Infection Triage',
        icon: '🔬',
        titleAr: 'فصل العدلات واللمفاويات والوحيدات والحمضات والأسسات والخلايا الفتية',
        titleEn: 'Laser Scattergram Separation of NEU, LYM, MON, EOS, BAS & IG',
        descriptionAr: 'رسم مبعثر ثلاثي الأبعاد يرصد العدوى البكتيرية والفيروسية والخلايا اللانمطية تلقائياً.',
        descriptionEn: 'Generates automated 3D scattergrams flagging left-shifts, blasts, and atypical lymphocytes.',
        standardCode: 'ISO 15189 / CAP HEM',
      },
      {
        sectorAr: 'مراقبة الجودة الإحصائية (Westgard & X-B)',
        sectorEn: '3-Level Control & Moving-Average QC',
        icon: '📈',
        titleAr: 'تطبيق قواعد ويستغارد اليومية وتحليل متوسط المرضى المتحرك Bull’s X-B',
        titleEn: 'Multi-Rule Westgard IQC & Bull’s X-B Patient Drift Tracking',
        descriptionAr: 'توثيق لحظي وربط ثنائي الاتجاه مع نظام LIS قبل تحرير أي نتيجة سريرية.',
        descriptionEn: 'Continuous assay calibration lock with bi-directional HL7 LIS reporting.',
        standardCode: 'ISO 15189 QC Rule',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الإنتاجية وحجم السحب', labelEn: 'Throughput & Sample Vol', valueAr: 'حتى 90 عينة/ساعة من سحب 20 µL فقط', valueEn: 'Up to 90 samples/hr on 20 µL whole blood' },
      { labelAr: 'العد البصري والممانعة', labelEn: 'Laser & Coulter Tech', valueAr: 'فتحة ياقوت 50/75 µm + ليزر 633 nm ثنائي الزوايا', valueEn: 'Hydrodynamic impedance + 633 nm flow laser' },
      { labelAr: 'كيمياء الهيموغلوبين الآمنة', labelEn: 'Cyanide-Free HGB', valueAr: 'طريقة SLS الصديقة للبيئة عند 540 nm', valueEn: 'Cyanide-free SLS spectrophotometry (540 nm)' },
      { labelAr: 'الأمان والاتصال HL7', labelEn: 'Safety & LIS HL7', valueAr: 'ثقب آلي للغطاء المغلق + ربط LIS ثنائي', valueEn: 'Closed-tube cap piercing + HL7 LIS link' },
    ],
  },
  generic_coagulation_analyzer: {
    preciseDefinitionAr:
      'محلل التخثر وإرقاء الدم الآلي المبرد للكواشف الذي يقيس أزمنة البروثرومبين (PT/INR) وAPTT والفيبرينوجين والـ D-Dimer بالكشف البصري متعدد الأطوال الموجية عند 37.0 °C.',
    preciseDefinitionEn:
      'Automated random-access clinical hemostasis and coagulation analyzer using 37.0 ± 0.1 °C cuvettes, multi-wavelength optical clot turbidity (671 nm) and chromogenic/immunoturbidimetric optics for PT/INR, APTT, Fibrinogen, and D-Dimer.',
    physicochemicalPrincipleAr:
      'تُخلط بلازما السترات المحضونة عند 37.0 °C مع محفزات الثرومبوبلاستين أو الكاولين/إيلاجيك، ليرصد الكاشف الضوئي 671 nm نقطة التسارع الأعظم لتكوّن شبكة الفبرين غير الذائبة ويحوّل الزمن مباشرة إلى نسبة INR عبر معامل ISI.',
    physicochemicalPrincipleEn:
      'Warm 3.2% citrated plasma mixed with thromboplastin or contact activators undergoes fibrin polymerization tracked via 671 nm turbidity kinetics; clot-time inflection converts into International Normalized Ratio using ISI power scaling.',
    governingStandards: ['ISO 15189', 'CLSI H47-A2', 'WHO ISI Standard', 'CLSI H21'],
    keyApplications: [
      {
        sectorAr: 'مراقبة مميعات الدم والوارفارين (PT / INR)',
        sectorEn: 'Oral Anticoagulant Monitoring (INR)',
        icon: '🩺',
        titleAr: 'حساب INR المعياري بدقة عبر معامل ISI ومعايرة MNPT',
        titleEn: 'Standardized PT & WHO-Traceable INR Reporting',
        descriptionAr: 'ضبط الجرعات العلاجية للوارفارين والكشف عن قصور عوامل المسار الخارجي.',
        descriptionEn: 'Guides warfarin dosing precision and preoperative coagulation clearance.',
        standardCode: 'CLSI H47-A2 / WHO ISI',
      },
      {
        sectorAr: 'مراقبة الهيبارين ومسار التخثر الداخلي (APTT & Anti-Xa)',
        sectorEn: 'Intrinsic Pathway & Heparin Therapy',
        icon: '🧪',
        titleAr: 'فحص APTT والفيبرينوجين بطريقة كلاوس لتشخيص اضطرابات النزف',
        titleEn: 'APTT, Thrombin Time & Clauss Fibrinogen Assay',
        descriptionAr: 'تقييم متوازن لمسارات التخثر وكشف عوز العوامل VIII/IX أو موانع الذئبة.',
        descriptionEn: 'Evaluates UFH heparin infusions, hemophilia screening, and DIC panels.',
        standardCode: 'ISO 15189 / CAP COAG',
      },
      {
        sectorAr: 'طوارئ الجلطات واستبعاد الخثار (D-Dimer)',
        sectorEn: 'Quantitative Immunoturbidimetric D-Dimer',
        icon: '⚡',
        titleAr: 'استبعاد الصمة الرئوية والخثار الوريدي العميق خلال دقائق',
        titleEn: 'Rapid Stat D-Dimer Cut-Off Exclusion (< 500 ng/mL FEU)',
        descriptionAr: 'قراءة مناعية ضوئية عند 800 nm تقاوم تداخلات اليرقان والهيموليز.',
        descriptionEn: '800 nm latex immunoturbidimetry resists icteric and hemolytic sample interference.',
        standardCode: 'CLSI H59-A / IVDR',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'ثبات حرارة التفاعل', labelEn: 'Incubation Precision', valueAr: '37.0 ± 0.1 °C مع تدفئة مسبقة لمسبار الكاشف', valueEn: '37.0 ± 0.1 °C cuvette block + heated probe' },
      { labelAr: 'تقنيات القياس المتعددة', labelEn: 'Multi-Mode Detection', valueAr: 'تخثري بصري (671 nm) + لوني (405 nm) + مناعي (800 nm)', valueEn: 'Clotting 671nm • Chromogenic 405nm • Immuno 800nm' },
      { labelAr: 'فحص HIL المدمج', labelEn: 'Pre-Analytical HIL Check', valueAr: 'كشف تلقائي للانحلال واليرقان والشحوم قبل الحقن', valueEn: 'Automated hemolysis/icterus/lipemia flagging' },
      { labelAr: 'تبريد الكواشف والإنتاجية', labelEn: 'Cooling & Throughput', valueAr: 'دوار كواشف عند 15 °C • 150 اختبار PT/ساعة', valueEn: '15 °C onboard reagent tray • 150 PT/hr' },
    ],
  },
  generic_clinical_chemistry: {
    preciseDefinitionAr:
      'محلل الكيمياء الحيوية السريرية عالي الإنتاجية ذو الوصول العشوائي، المزود بمطياف شبكة حيود 12 طولاً موجياً (340–800 nm) وغسالة كوفيتات كوارتز وحاضنة 37.0 °C ووحدة شوارد ISE لقياس الأنزيمات ووظائف الأعضاء.',
    preciseDefinitionEn:
      'High-throughput random-access clinical biochemistry analyzer equipped with 12-wavelength holographic grating photometry (340–800 nm), reusable quartz cuvettes at 37.0 ± 0.1 °C, automated wash stations, and an indirect ISE Na⁺/K⁺/Cl⁻ module.',
    physicochemicalPrincipleAr:
      'تقيس الفوتومترية الحركية تغير الامتصاصية ΔA/min عند 340 nm لتحول NADH ↔ NAD⁺ في التفاعلات الأنزيمية وفق عامل التحويل الدولي IFCC، أو الامتصاصية النهائية ثنائية الطول الموجي لتقدير الركائز الأيضية في المصل.',
    physicochemicalPrincipleEn:
      'Holographic diffraction optics track kinetic NADH molar absorptivity rates (ΔA/min at 340 nm) for IFCC enzyme assays (U/L) and bichromatic endpoint absorbance for glucose, creatinine, urea, and lipid profiles.',
    governingStandards: ['ISO 15189', 'IFCC Reference', 'CLSI EP05 / C45', 'CLSI CLRW Water'],
    keyApplications: [
      {
        sectorAr: 'أنزيمات الكبد والقلب الحركية (ALT, AST, ALP, LDH, CK)',
        sectorEn: 'IFCC Kinetic Enzymatic Profiling',
        icon: '🧬',
        titleAr: 'مراقبة خطية التفاعل اللحظية (ΔA/min عند 340 nm) مع إعادة التخفيف الآلي',
        titleEn: 'Real-Time Reaction Kinetics & Substrate-Depletion Auto-Rerun',
        descriptionAr: 'تطبيق عامل التحويل المولي (ε = 6.22 × 10³) مع كشف استنزاف الركيزة في التراكيز المرضية العالية.',
        descriptionEn: 'Prevents false-low results in fulminant enzyme elevations via continuous absorbance slope monitoring.',
        standardCode: 'IFCC / CLSI EP05',
      },
      {
        sectorAr: 'وظائف الكلى والأيض والشحوم (Basic/Comp Metabolic Panel)',
        sectorEn: 'Renal, Glycemic & Lipid Panel Automation',
        icon: '⚗️',
        titleAr: 'فحص الغلوكوز واليوريا والكرياتينين وحمض البول والكولسترول بـ 400–800 تحليل/ساعة',
        titleEn: 'High-Throughput Bichromatic Endpoint Clinical Assays',
        descriptionAr: 'دقة ثنائية الطول الموجي تلغي أثر فقاعات الهواء وخدوش الكوفيت.',
        descriptionEn: 'Bichromatic primary/secondary subtraction cancels serum turbidity and cuvette artifacts.',
        standardCode: 'ISO 15189 / CDC Lipid',
      },
      {
        sectorAr: 'شوارد المصل غير المباشرة (Indirect ISE)',
        sectorEn: 'Integrated Na⁺ / K⁺ / Cl⁻ Electrolyte Block',
        icon: '⚡',
        titleAr: 'قراءة الشوارد الأيونية بالتوازي مع الكيمياء العامة عبر مسبار مزدوج',
        titleEn: 'Parallel Crown-Ether & Valinomycin ISE Serum Profiling',
        descriptionAr: 'تكامل تام عبر أنابيب الباركود دون نقل العينة بين أجهزة منفصلة.',
        descriptionEn: 'Seamless single-tube workflow combining ISE electrolytes with hepatic and renal chemistry.',
        standardCode: 'CLSI C29 / ISO 15189',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الإنتاجية وحجم الحجرة', labelEn: 'Throughput & Micro-Vol', valueAr: '400–800 اختبار/ساعة • حجم تفاعل ≥ 80 µL', valueEn: '400–800 tests/hr • 80 µL min reaction' },
      { labelAr: 'الطيف الضوئي المتزامن', labelEn: 'Concave Grating Optics', valueAr: '12 طولاً موجياً (340–800 nm) بدقة ±2 nm', valueEn: '12 simultaneous λ (340–800 nm) bichromatic' },
      { labelAr: 'التنظيف وحساس المستوى', labelEn: 'Wash & Clot/Liquid Sensor', valueAr: 'غسيل كوفيتات 8 مراحل + كشف الجلطات والاصطدام', valueEn: '8-stage cuvette wash + capacitance/clot guard' },
      { labelAr: 'حفظ الكواشف والمياه', labelEn: 'Reagent Cooling & CLRW', valueAr: 'تبريد الكواشف 2–8 °C • مياه نقية < 0.1 µS/cm', valueEn: '2–8 °C R1/R2 cooling • CLSI CLRW feed' },
    ],
  },
  generic_clia_elisa_analyzer: {
    preciseDefinitionAr:
      'محلل المناعة الآلي بالتألق الكيميائي المباشر (CLIA) المعتمد على الكريات البارامغناطيسية وموسمات إستر الأكريدينيوم وعداد الفوتونات الفردية (PMT) لقياس الهرمونات والواسمات القلبية والفيروسية بدقة بيكومولارية.',
    preciseDefinitionEn:
      'Automated paramagnetic-microparticle Flash Chemiluminescence Immunoassay (CLIA) system utilizing Acridinium Ester chemiluminescent labels and single-photon counting PMT detection for ultra-sensitive hormone, cardiac troponin, tumor, and infectious markers.',
    physicochemicalPrincipleAr:
      'ترتبط المعقدات المناعية على خرزات مغناطيسية لتغسل بكفاءة فائقة دون تداخل مصفوفة المصل، ثم يُحفز انبعاث ومضة ضوئية لحظية (RLU) تتناسب مع التركيز عبر منحنى المعايرة اللوجستي رباعي المعاملات (4PL).',
    physicochemicalPrincipleEn:
      'Magnetic-bead solid-phase separation isolates antigen-antibody complexes cleanly before H₂O₂/NaOH oxidation triggers Acridinium Ester photon emission (RLU), quantified via Four-Parameter Logistic (4PL) calibration across 5–6 decades.',
    governingStandards: ['ISO 15189', 'WHO International Standards', 'CLSI EP17 (LoQ)', 'IVDR Class D'],
    keyApplications: [
      {
        sectorAr: 'طوارئ القلبية فائقة الحساسية (hs-Troponin I / BNP)',
        sectorEn: 'High-Sensitivity Cardiac Biomarkers',
        icon: '❤️',
        titleAr: 'كشف احتشاء عضلة القلب دون بيكوغرام/مل خلال 15 دقيقة',
        titleEn: 'Sub-pg/mL hs-cTnI Precision at 99th Percentile Cutoff',
        descriptionAr: 'حساسية فوتونية فائقة ومعامل تباين %CV < 10% عند حدود التشخيص السريري المبكر.',
        descriptionEn: 'Single-photon PMT sensitivity achieves <10% CV at the 99th-percentile upper reference limit.',
        standardCode: 'IFCC Cardiac / ESC',
      },
      {
        sectorAr: 'الغدد الصماء والهرمونات والخصوبة (Endocrinology)',
        sectorEn: 'Thyroid, Pituitary & Reproductive Hormones',
        icon: '🧪',
        titleAr: 'قياس TSH فائق الحساسية الجيل الثالث وFT4 وCortisol وβ-hCG',
        titleEn: '3rd-Generation TSH, Fertility & Cortisol Panels',
        descriptionAr: 'مجال قياس ديناميكي عريض من 5–6 مراتب يغني عن التخفيفات المتكررة.',
        descriptionEn: 'Broad 5-log dynamic range tracks suppressed hyperthyroid and extreme gestational titers.',
        standardCode: 'WHO IS / CLSI EP06',
      },
      {
        sectorAr: 'الواسمات الورمية وفحص العدوى الفيروسية (Serology)',
        sectorEn: 'Oncology Markers & Infectious Serology',
        icon: '🛡️',
        titleAr: 'حماية تامة من الانتقال العكسي باستخدام رؤوس السحب وحيدة الاستعمال',
        titleEn: 'Zero-Carryover Disposable Tip Hepatitis, HIV & PSA Testing',
        descriptionAr: 'إلغاء التلوث المتبادل بين العينات عالية التتر والعينات السالبة.',
        descriptionEn: 'Conductive disposable tips guarantee zero carryover in high-titer viral serology.',
        standardCode: 'IVDR Class D / ISO 15189',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الديناميكي والحساسية', labelEn: 'Sensitivity & Range', valueAr: 'حد كشف femtomolar عبر عداد فوتونات PMT (5–6 log)', valueEn: 'Femtomolar LoD via single-photon PMT' },
      { labelAr: 'تقنية منع التلوث العكسي', labelEn: 'Carryover Elimination', valueAr: 'رؤوس ماصة أحادية الاستعمال (< 0.1 ppm انتقال)', valueEn: 'Conductive disposable tips (<0.1 ppm carryover)' },
      { labelAr: 'زمن إصدار النتيجة الأولى', labelEn: 'STAT First Result', valueAr: '12 – 18 دقيقة • إنتاجية حتى 200 اختبار/ساعة', valueEn: '12–18 min STAT • up to 200 tests/hr' },
      { labelAr: 'إدارة الكواشف المبردة', labelEn: 'Onboard RFID Carousel', valueAr: 'تبريد دائم 2–8 °C مع خلط مغناطيسي آلي للخرز', valueEn: 'Continuous 2–8 °C tray + vortex bead resuspension' },
    ],
  },
  generic_abg_ise_analyzer: {
    preciseDefinitionAr:
      'محلل غازات الدم الشرياني والشوارد المباشرة والأيضيات ومقياس أجزاء الهيموغلوبين (ABG / Direct-ISE / Lactate / CO-Oximetry) المصمم لوحدات الطوارئ والعناية المشددة ISO 15189.',
    preciseDefinitionEn:
      'Automated Point-of-Care & Core-STAT arterial blood gas, direct-ISE electrolyte, glucose/lactate biosensor, and optical CO-oximetry analyzer reporting complete acid-base and oxygenation status from 65 µL heparinized whole blood in 45 seconds.',
    physicochemicalPrincipleAr:
      'يقيس المسبار الجهدي pH (وزن زجاجي) وpCO₂ (قطب سيفيرينغهاوس) والأكسجين pO₂ (خلية كلارك الأمبيرومترية)، وتحسب معادلة هندرسون–هاسلبالخ [HCO₃⁻] مباشرة، بينما يقيس الـ Direct ISE الشوارد دون تخفيف لتلافي أخطاء البروتين والدهون.',
    physicochemicalPrincipleEn:
      'Potentiometric glass pH, gas-permeable Severinghaus pCO₂, Clark amperometric pO₂, and Direct-ISE membranes feed the Henderson-Hasselbalch model (pH = 6.10 + log([HCO₃⁻]/0.0307·pCO₂)), while acoustic hemolysis enables multi-λ CO-oximetry.',
    governingStandards: ['ISO 15189', 'CLSI C46-A2', 'ISO 22870 POCT', 'CAP Critical Care'],
    keyApplications: [
      {
        sectorAr: 'توازن الحمض والقاعدة والتنفس (Acid-Base & Ventilation)',
        sectorEn: 'Arterial pH, pCO₂, pO₂ & Bicarbonate STAT',
        icon: '🫁',
        titleAr: 'التفريق اللحظي بين الحماض التنفسي والاستقلابي في العناية المركزة',
        titleEn: '45-Second Respiratory & Metabolic Acid-Base Triage',
        descriptionAr: 'توجيه فوري لضبط أجهزة التنفس الصناعي ومعالجة القلاء والحماض الحاد.',
        descriptionEn: 'Guides immediate ICU ventilator titration, O₂ therapy, and Base Excess resuscitation.',
        standardCode: 'CLSI C46-A2 / ATS',
      },
      {
        sectorAr: 'قياس الشوارد المباشر ومكافحة الأخطاء الكاذبة (Direct ISE)',
        sectorEn: 'Lipemia-Immune Direct Na⁺ / K⁺ / iCa²⁺',
        icon: '⚡',
        titleAr: 'دقة الكالسيوم المتأين iCa²⁺ والبوتاسيوم في الدم الكامل دون طرد مركزي',
        titleEn: 'Whole-Blood Direct-ISE Bypassing Pseudohyponatremia',
        descriptionAr: 'تلافي انخفاض الصوديوم الكاذب الناتج عن فرط الشحوم أو البروتين في المصل.',
        descriptionEn: 'Avoids electrolyte exclusion errors caused by severe hyperlipidemia or paraproteinemia.',
        standardCode: 'CLSI C29 / ISO 15189',
      },
      {
        sectorAr: 'اللاكتات والتسمم بأول أكسيد الكربون (CO-Oximetry)',
        sectorEn: 'Sepsis Lactate & COHb/MetHb Emergency Scan',
        icon: '🚑',
        titleAr: 'رصد إنتان الدم باللاكتات وفحص التسمم الغازي COHb وميثيموغلوبين',
        titleEn: 'Rapid Lactate Clearance & Carboxyhemoglobin Detection',
        descriptionAr: 'اختبار متكامل دون كواشف خارجية من قطرة دم شعرية أو شريانية.',
        descriptionEn: 'Quantifies sepsis resuscitation lactate and CO poisoning from a single 65 µL syringe.',
        standardCode: 'Surviving Sepsis / POCT',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'زمن الإجابة وحجم الدم', labelEn: 'Turnaround & Volume', valueAr: '≤ 45 ثانية من 65 – 95 µL دم هيباريني متوازن', valueEn: '≤ 45 s from 65–95 µL balanced Li-heparin' },
      { labelAr: 'القائمة التشخيصية المتكاملة', labelEn: '20-Parameter STAT Panel', valueAr: 'pH, pCO₂, pO₂, Na⁺, K⁺, Ca²⁺, Cl⁻, Glu, Lac, tHb, COHb', valueEn: 'Blood Gas + Direct ISE + Metabolites + CO-Ox' },
      { labelAr: 'ضبط الجودة الآلي iQM', labelEn: 'Autonomous Quality Management', valueAr: 'معايرة متكررة آلية كل 30 دقيقة + مصيدة جلطات', valueEn: 'Continuous 30-min auto-cal & clot catcher' },
      { labelAr: 'التحكم الحراري للحجرة', labelEn: 'Sensor Block Control', valueAr: '37.0 ± 0.05 °C (مع تصحيح حرارة المريض)', valueEn: '37.0 ± 0.05 °C + patient temp correction' },
    ],
  },
  generic_dna_rna_extractor: {
    preciseDefinitionAr:
      'جهاز الاستخلاص والتنقية الآلي للأحماض النووية (DNA/RNA) بتقنية الخرز المغناطيسي المغلف بالسيليكا داخل مقصورة مغلقة مزودة بتعقيم UV-C وفلتر HEPA في غرفة الضغط الموجب Pre-PCR (+15 Pa).',
    preciseDefinitionEn:
      'Walk-away automated magnetic-bead DNA & RNA purification workstation housed inside a UV-C & HEPA-filtered enclosure in the +15 Pa Pre-PCR room, automating heated chaotropic lysis, ethanol wash steps, and nuclease-free elution.',
    physicochemicalPrincipleAr:
      'تمزق أملاح الغوانيدينيوم وبروتيناز K الأغشية الخلوية والفيروسية عند 56–70 °C وتثبط إنزيمات النيوكلياز، ليرتبط الحمض النووي بجسر ملحي على خرز السيليكا المغناطيسي وتُغسل الشوائب قبل الاسترجاع النقي.',
    physicochemicalPrincipleEn:
      'Chaotropic guanidinium lysis denatures nucleases so negatively charged DNA/RNA phosphodiester backbones adsorb selectively onto silica-coated paramagnetic beads across ethanol washes before warm low-salt elution.',
    governingStandards: ['ISO 15189', 'MIQE Guidelines', 'WHO Molecular BSL-2', 'Pre-PCR +15 Pa Spec'],
    keyApplications: [
      {
        sectorAr: 'استخلاص الحمض النووي الفيروسي والجرثومي (Clinical Pathogens)',
        sectorEn: 'Automated Viral RNA & Bacterial DNA Prep',
        icon: '🧬',
        titleAr: 'تحضير 32–96 مسحة تنفسية أو عينة دم مفرز خالٍ من مثبطات الـ PCR',
        titleEn: 'High-Recovery Extraction Free of Heme & Polysaccharide Inhibitors',
        descriptionAr: 'ضمان نقاوة A260/A280 ≈ 1.8–2.0 لتفادي النتائج السلبية الكاذبة في تفاعل qPCR.',
        descriptionEn: 'Delivers consistent A260/280 ratios minimizing PCR amplification inhibition.',
        standardCode: 'ISO 15189 / MIQE',
      },
      {
        sectorAr: 'الوراثة السريرية والخزعة السائلة (Genomic & cfDNA)',
        sectorEn: 'Human Genomic DNA & Cell-Free Oncology Prep',
        icon: '🔬',
        titleAr: 'التخلص من مخاطر التلوث المتبادل عبر أغطية قضبان مغناطيسية أحادية',
        titleEn: 'Gentle Magnetic Transfer Preserving High-Molecular-Weight DNA',
        descriptionAr: 'تجنب القص الميكانيكي الناتج عن أعمدة الطرد المركزي التقليدية.',
        descriptionEn: 'Low-shear magnetic bead handling preserves intact genomic fragments for sequencing.',
        standardCode: 'CLSI MM01 / IVDR',
      },
      {
        sectorAr: 'حماية الغرفة النظيفة قبل التضخيم (+15 Pa Pre-PCR)',
        sectorEn: 'Closed Pre-PCR Decontamination Workflow',
        icon: '🛡️',
        titleAr: 'دورة تعقيم مبرمجة بالأشعة UV-C 254 nm ومنع تسرب الرذاذ بالفلتر HEPA',
        titleEn: 'Interlocked UV-C Chamber Sterilization Between Batches',
        descriptionAr: 'تقليص زمن التحضير اليدوي بنسبة 80% مع تطبيق صارم لخط السير أحادي الاتجاه.',
        descriptionEn: 'Slashes hands-on prep by 80% while enforcing strict +15 Pa Pre-PCR isolation.',
        standardCode: 'BSL-2 / ISO 20395',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'طاقة الدفعة وسرعتها', labelEn: 'Batch Capacity & Speed', valueAr: '32 / 96 عينة في 25 – 40 دقيقة آلياً', valueEn: '32–96 samples per 25–40 min run' },
      { labelAr: 'نطاق التسخين بالمنصة', labelEn: 'Thermal Lysis & Elution', valueAr: 'بلوكات تحلل واسترداد مضبوطة حتى 100 °C', valueEn: 'Heated lysis & elution slots (30–100 °C)' },
      { labelAr: 'التعقيم والأمان الحيوي', labelEn: 'UV-C & HEPA Exhaust', valueAr: 'مصباح UV-C (254 nm) + فلتر HEPA H14', valueEn: '254 nm UV-C interlock + HEPA H14 exhaust' },
      { labelAr: 'مؤشر النقاوة المحقق', labelEn: 'Spectrophotometric Yield', valueAr: 'A260/A280 ≈ 1.80–2.05 (استرداد > 90%)', valueEn: 'A260/A280 = 1.80–2.05 (>90% recovery)' },
    ],
  },
  generic_qpcr_cycler: {
    preciseDefinitionAr:
      'جهاز تفاعل البوليميراز المتسلسل الكمي في الزمن الحقيقي (Real-Time qPCR Thermal Cycler) المزود ببلوك بيلتيير 96 بئراً ومسح فلوري متعدد القنوات داخل غرفة التضخيم ذات الضغط السالب (−15 Pa Post-PCR).',
    preciseDefinitionEn:
      'Fast 96-well Peltier Real-Time quantitative PCR thermal cycler integrating a 105 °C heated lid and multiplexed fluorescence optics (FAM, HEX/VIC, ROX, Cy5) dedicated exclusively to the -15 Pa Post-PCR amplification suite.',
    physicochemicalPrincipleAr:
      'تتحكم 6 مناطق بيلتيير في دورات التفريغ (95 °C) والالتصاق والاستطالة (60 °C) لتضاعف الحمض النووي أسياً (N = N₀·(1+E)ⁿ)، بينما ترصد الثنائيات الضوئية انطلاق الفلورة من مسابر TaqMan لتحديد دورة العتبة Ct.',
    physicochemicalPrincipleEn:
      'A 6-zone Peltier block cycles rapid thermal denaturation (95 °C) and TaqMan probe hydrolysis/extension (60 °C), tracking exponential amplicon accumulation (N = N₀·(1+E)ⁿ) to determine quantitative cycle threshold (Ct).',
    governingStandards: ['MIQE Guidelines', 'ISO 20395', 'ISO 15189', 'Post-PCR -15 Pa Spec'],
    keyApplications: [
      {
        sectorAr: 'التشخيص الجزيئي الكمي للفيروسات (Viral Load qPCR)',
        sectorEn: 'Quantitative Viral Load & Pathogen Multiplexing',
        icon: '🦠',
        titleAr: 'كشف متزامن حتى 4–6 أهداف جينية في تفاعل واحد (Multiplex TaqMan)',
        titleEn: 'Simultaneous 4-Target Quantification (FAM/HEX/ROX/Cy5)',
        descriptionAr: 'تقدير الحمل الفيروسي بدقة 10¹ إلى 10⁹ نسخ/مل مع ضابط داخلي مدمج IPC.',
        descriptionEn: 'Quantifies pathogen load across 8–9 dynamic logs paired with multiplexed internal controls.',
        standardCode: 'ISO 20395 / MIQE',
      },
      {
        sectorAr: 'تعبير الجينات والطفرات (Gene Expression & HRM)',
        sectorEn: 'ΔΔCt Relative Expression & High-Res Melt Curve',
        icon: '📈',
        titleAr: 'تحديد كفاءة التضخيم (90–110%) وتحليل منحنى الذوبان (Melt Curve)',
        titleEn: 'Efficiency Calibration & Specificity Melt Profiling',
        descriptionAr: 'فحص نوعية الناتج المضخم واستبعاد ثنائيات البوادئ (Primer Dimers) بمسح حراري تدريجي.',
        descriptionEn: 'Post-PCR melt ramping confirms single-peak amplicon specificity free of primer dimers.',
        standardCode: 'MIQE / ISO 15189',
      },
      {
        sectorAr: 'احتواء تلوث الأمبليكون (-15 Pa Airlock Flow)',
        sectorEn: 'Negative-Pressure Amplicon Containment',
        icon: '🔒',
        titleAr: 'تشغيل مغلق كلياً لصفيحة الـ 96 بئراً دون فتحها بعد التضخيم نهائياً',
        titleEn: 'Sealed-Plate Walk-Away Readout Preventing Carryover',
        descriptionAr: 'الحفاظ على بيئة الضغط السالب −15 Pa لحماية غرف تحضير العينات النظيفة من التلوث الجيني.',
        descriptionEn: 'Maintains -15 Pa room cascade protecting upstream +15 Pa Pre-PCR rooms from aerosols.',
        standardCode: 'CLSI MM03 / BSL-2',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الكتلة الحرارية والسرعة', labelEn: 'Thermal Block & Ramp', valueAr: '96 بئراً بيلتيير 6 مناطق • سرعة 6.0 °C/s', valueEn: '96-well 6-zone Peltier • up to 6.0 °C/s' },
      { labelAr: 'القنوات الضوئية الفلورية', labelEn: 'Optical Multiplexing', valueAr: '4–6 قنوات فلورية (FAM, HEX, ROX, Cy5)', valueEn: '4–6 LED/PD channels (FAM–Cy5) + ROX ref' },
      { labelAr: 'دقة وتجانس الحرارة', labelEn: 'Block Uniformity', valueAr: 'دقة ±0.2 °C • تجانس ≤ ±0.3 °C على الصفيحة', valueEn: '±0.2 °C accuracy • ≤ ±0.3 °C uniformity' },
      { labelAr: 'ضغط الغرفة والتحقق', labelEn: 'Containment & QC', valueAr: 'غرفة Post-PCR (-15 Pa) • معايرة كفاءة 90–110%', valueEn: '-15 Pa room cascade • MIQE E=90–110%' },
    ],
  },
  generic_pcr_thermal_cycler: {
    preciseDefinitionAr:
      'جهاز تفاعل البوليميراز المتسلسل التقليدي والمتدرج حرارياً (Endpoint & Gradient PCR Thermal Cycler) بكتلة بيلتيير 96 بئراً لتحضير مكتبات الـ DNA ومضاعفة الجينات المستهدفة بدقة عالية.',
    preciseDefinitionEn:
      'Endpoint and Gradient 96-well Peltier PCR Thermal Cycler enabling simultaneous 12-column annealing optimization (30–99 °C), heated evaporation-proof lid compression, and preparative nucleic acid amplification.',
    physicochemicalPrincipleAr:
      'تعاقب ثلاث مراحل حرارية مضبوطة إنزيمياً: تفريغ السلاسل (94–95 °C)، التحام البادئات المتدرج (50–68 °C)، والاستطالة ببوليميراز Taq عند (72 °C) لإنتاج ملايين النسخ المتماثلة.',
    physicochemicalPrincipleEn:
      'Drives sequential enzymatic cycles of dsDNA strand denaturation (95 °C), temperature-gradient primer annealing (50–68 °C), and Taq polymerase 5′→3′ strand extension (72 °C).',
    governingStandards: ['CLSI MM03', 'ISO 15189', 'ISO 20395', 'Pre/Post-PCR Segregation'],
    keyApplications: [
      {
        sectorAr: 'الفحص الوراثي والطفرات المندلية (Genetic Screening)',
        sectorEn: 'Monogenic Mutation & Exon Amplification',
        icon: '🧬',
        titleAr: 'مضاعفة إكسونات الجينات الوراثية تمهيداً للترحيل الكهربائي أو التسلسل',
        titleEn: 'Targeted Gene Exon Amplification Prior to Electrophoresis/Sanger',
        descriptionAr: 'تحديد أمراض الثلاسيميا وفقر الدم المنجلي وطفرات الجينات الوراثية بدقة عالية.',
        descriptionEn: 'Amplifies diagnostic β-globin, CFTR, and BRCA gene fragments for gel sizing or sequencing.',
        standardCode: 'ISO 15189 / CLSI MM03',
      },
      {
        sectorAr: 'تحسين حرارة التحام البادئات (12-Column Gradient)',
        sectorEn: 'One-Run Annealing Temperature Optimization',
        icon: '🌡️',
        titleAr: 'تدرج حراري متزامن بفارق حتى 24 °C عبر أعمدة الصفيحة الـ 12',
        titleEn: '24 °C Linear Column Gradient Spanning Rows A–H × Columns 1–12',
        descriptionAr: 'ضبط حرارة Tm المثالية للبادئات الجديدة في تشغيل واحد دون الحاجة لعدة دورات.',
        descriptionEn: 'Simultaneously tests 12 annealing temperatures to eliminate non-specific bands.',
        standardCode: 'ISO 20395',
      },
      {
        sectorAr: 'تحضير مكتبات التسلسل الجيني (NGS & Cloning PCR)',
        sectorEn: 'NGS Library Amplification & Pathogen Typing',
        icon: '🧪',
        titleAr: 'ضغط غطاء ميكانيكي مسخّن حتى 105 °C للحفاظ على أحجام 10–50 µL',
        titleEn: 'Motorized 105 °C Compression Lid Eliminating Oil Overlay',
        descriptionAr: 'توزيع حراري فائق التجانس يضمن ثبات نتائج تضخيم العينات القليلة.',
        descriptionEn: 'Zero sample evaporation across low-volume multiplex endpoint PCR reactions.',
        standardCode: 'CLSI MM03',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الكتلة الحرارية', labelEn: 'Thermal Block', valueAr: '96 بئراً × 0.2 mL بيلتيير سريع 5.0 °C/s', valueEn: '96-well × 0.2 mL • 5.0 °C/s ramp' },
      { labelAr: 'نطاق التدرج الحراري', labelEn: 'Gradient Range', valueAr: 'تدرج 1–24 °C (30–99 °C عبر 12 عموداً)', valueEn: '1–24 °C span across 12 columns' },
      { labelAr: 'الغطاء الساخن', labelEn: 'Heated Lid', valueAr: 'ضغط متكيف حتى 105–112 °C', valueEn: 'Self-adjusting up to 105–112 °C' },
      { labelAr: 'تجانس البلوك', labelEn: 'Block Uniformity', valueAr: '≤ ±0.25 °C بعد 15 ثانية من التثبيت', valueEn: '≤ ±0.25 °C uniformity' },
    ],
  },
  generic_electrophoresis_system: {
    preciseDefinitionAr:
      'منظومة الفصل والترحيل الكهربائي للأحماض النووية (Agarose Gel & UV/Blue Transilluminator Electrophoresis System) مزودة بمصدر جهد عالٍ منظم وغرفة هجرة وبصريات كشف الحزم الجينية.',
    preciseDefinitionEn:
      'Submerged horizontal agarose gel electrophoresis workstation integrated with a regulated 300V CV/CC power supply and blue-LED/UV imaging transilluminator for DNA/RNA fragment sizing and purity audit.',
    physicochemicalPrincipleAr:
      'تهاجر جزيئات DNA/RNA سالبة الشحنة (بفعل مجموعات الفوسفات) نحو القطب الموجب (Anode +) عبر مصفوفة هلام الأغاروز بتناسب عكسي لوغاريتمي مع الحجم الجزيئي (bp) تحت مجال كهربائي منتظم (E = V/L).',
    physicochemicalPrincipleEn:
      'Negatively charged nucleic acid phosphodiester backbones migrate toward the anode under a constant electric field through sieving agarose pores at mobility inversely proportional to log₁₀(bp).',
    governingStandards: ['CLSI MM03', 'ISO 15189', 'USP <1057>', 'IEC 61010 Safety'],
    keyApplications: [
      {
        sectorAr: 'التحقق من نواتج PCR والأطوال الجينية (Amplicon Sizing)',
        sectorEn: 'PCR Amplicon Length & Ladder Sizing (bp)',
        icon: '📏',
        titleAr: 'مقارنة الحزم المفصولة مع سلم DNA المرجعي (100 bp – 10 kb Ladder)',
        titleEn: 'Quantitative Base-Pair Calibration vs Reference DNA Ladders',
        descriptionAr: 'تأكيد الوزن الجزيئي لنواتج التضخيم واستبعاد ثنائيات البوادئ قبل التشخيص.',
        descriptionEn: 'Confirms expected amplicon bp length and absence of non-specific smear/primer dimers.',
        standardCode: 'CLSI MM03 / ISO 15189',
      },
      {
        sectorAr: 'سلامة وجودة الحمض النووي المستخلص (gDNA / rRNA QC)',
        sectorEn: 'Genomic DNA & Total RNA Integrity Audit',
        icon: '🧬',
        titleAr: 'تقييم نسبتي 28S:18S rRNA وكشف تكسر الحمض النووي (Degradation Smear)',
        titleEn: '28S/18S rRNA Band Ratio & gDNA High-MW Verification',
        descriptionAr: 'ضمان صلاحية العينات المستخلصة قبل تطبيق فحوصات qPCR أو التسلسل الجيني.',
        descriptionEn: 'Validates high-molecular-weight nucleic acid integrity prior to downstream sequencing.',
        standardCode: 'ISO 20395',
      },
      {
        sectorAr: 'تشخيص التعدد الشكلي RFLP والاعتلالات الوراثية',
        sectorEn: 'Restriction Fragment Length Polymorphism (RFLP)',
        icon: '🔬',
        titleAr: 'فصل نواتج الهضم الإنزيمي للكشف السريري عن الطفرات الجينية',
        titleEn: 'Restriction Digest Band Fingerprinting for Mutation Genotyping',
        descriptionAr: 'تمييز الأليلات المتماثلة والمخالطة وراثياً عبر أنماط حزم واضحة وحادة.',
        descriptionEn: 'Resolves wild-type vs mutant restriction patterns with high agarose pore resolution.',
        standardCode: 'ISO 15189',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'وحدة التغذية الكهربائية', labelEn: 'Regulated Power Supply', valueAr: 'جهد مستمر 10–300 V / تيار حتى 500 mA', valueEn: '10–300 V CV/CC • up to 500 mA' },
      { labelAr: 'خزان الهلام والدارات', labelEn: 'Gel Chamber', valueAr: 'خزان مقاوم للحرارة مع أقطاب بلاتين 99.9%', valueEn: 'UV-transparent tray • 99.9% Pt electrodes' },
      { labelAr: 'كاشف التصوير الرقمي', labelEn: 'Gel Transilluminator', valueAr: 'إضاءة LED زرقاء 470 nm / UV 302 nm آمنة', valueEn: '470 nm Blue-LED & 302 nm UV optics' },
      { labelAr: 'حماية الأمان الكهربائي', labelEn: 'Interlock Safety', valueAr: 'فصل فوري للجهد عند رفع الغطاء + إنذار جفاف', valueEn: 'Lid-open HV cutoff + no-load alarm' },
    ],
  },
};

export const InstrumentOverviewDossier: React.FC<InstrumentOverviewDossierProps> = React.memo(({
  instrument,
  language,
  isDarkMode,
}) => {
  const isAr = language === 'ar';
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const hasCoreProfile = Boolean(INSTRUMENT_PROFILES_DATABASE[instrument.id]);
  const [extraProfile, setExtraProfile] = useState<InstrumentProfileData | null>(
    () => (!hasCoreProfile && cachedExtraProfiles ? cachedExtraProfiles[instrument.id] || null : null)
  );

  useEffect(() => {
    if (INSTRUMENT_PROFILES_DATABASE[instrument.id]) {
      setExtraProfile(null);
      return;
    }
    if (cachedExtraProfiles) {
      setExtraProfile(cachedExtraProfiles[instrument.id] || null);
      return;
    }
    let cancelled = false;
    loadExtraDossierProfiles()
      .then((map) => {
        if (!cancelled) {
          setExtraProfile(map[instrument.id] || null);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [instrument.id]);

  // Look up dedicated profile from primary or lazy-loaded extended database (71/71 coverage)
  const profile: InstrumentProfileData = useMemo(() => {
    return (
      INSTRUMENT_PROFILES_DATABASE[instrument.id] ||
      extraProfile || {
        preciseDefinitionAr:
          instrument.descriptionAr ||
          `${instrument.nameAr} هو جهاز مخبري متخصص للمعايرة أو القياس أو التحضير وفق المواصفات الدستورية والقياسية المعتمدة.`,
        preciseDefinitionEn:
          instrument.descriptionEn ||
          `${instrument.nameEn} is a specialized laboratory instrument utilized for compendial testing, sample preparation, or physical measurement.`,
        physicochemicalPrincipleAr:
          instrument.taglineAr ||
          `يعتمد على مبادئ ${instrument.techniqueAr} لتحقيق قياسات أو عمليات مخبرية قابلة للتتبع.`,
        physicochemicalPrincipleEn:
          instrument.taglineEn ||
          `Operates based on ${instrument.techniqueEn} principles for traceable laboratory workflows.`,
        governingStandards: ['ISO/IEC 17025', 'USP Standards', 'EP Monographs'],
        keyApplications: [
          {
            sectorAr: 'مختبرات الرقابة النوعية والاختبارات القياسية',
            sectorEn: 'Accredited Quality Control Testing',
            icon: '🔬',
            titleAr: 'الفحوصات المعتمدة والتحقق من المواصفات',
            titleEn: 'Standardized Testing & Specification Verification',
            descriptionAr: `تطبيق إجراءات ${instrument.techniqueAr} وفق متطلبات نظام الجودة المخبري ISO/IEC 17025 والدساتير المعتمدة.`,
            descriptionEn: `Executing ${instrument.techniqueEn} workflows under ISO/IEC 17025 quality assurance and traceable calibration protocols.`,
            standardCode: 'ISO/IEC 17025',
          },
        ],
        operationalCapabilities: [
          {
            labelAr: 'نوع التقنية المعتمدة',
            labelEn: 'Analytical Technique',
            valueAr: instrument.techniqueAr,
            valueEn: instrument.techniqueEn,
          },
          {
            labelAr: 'الامتثال الدستوري',
            labelEn: 'Compendial Compliance',
            valueAr: 'ISO/IEC 17025, USP, EP',
            valueEn: 'ISO/IEC 17025, USP, EP',
          },
        ],
      }
    );
  }, [
    instrument.id,
    instrument.descriptionAr,
    instrument.descriptionEn,
    instrument.nameAr,
    instrument.nameEn,
    instrument.taglineAr,
    instrument.taglineEn,
    instrument.techniqueAr,
    instrument.techniqueEn,
    extraProfile,
  ]);

  return (
    <div className="w-full rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-md overflow-hidden mb-8 transition-all" dir={isAr ? 'rtl' : 'ltr'}>
      {/* 1. TOP HEADER BANNER & COLLAPSE TOGGLE */}
      <div
        onClick={() => setIsExpanded((prev) => !prev)}
        className="px-5 sm:px-6 py-4 bg-blueprint-grid bg-[#F4F7F9] dark:bg-[#090D16] border-b border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between gap-4 cursor-pointer select-none group"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-teal-600/25 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="tech-spec-tag">
                {isAr ? 'البطاقة العلمية المعتمدة' : 'Official Scientific Dossier'}
              </span>
              <span className="text-[11px] font-mono text-teal-600 dark:text-teal-400 font-bold hidden sm:inline">
                {instrument.techniqueEn}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight flex items-center gap-2">
              <span>{isAr ? 'التعريف العلمي الدقيق ومجالات الاستخدام' : 'Precise Scientific Definition & Applications'}</span>
              <span className="shiny-spec-badge text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30 font-bold hidden md:inline-flex items-center gap-1 font-mono">
                <Sparkles className="w-3 h-3" />
                {isAr ? 'محدث وفق دساتير الأدوية' : 'Pharmacopeial Gold Standard'}
              </span>
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 hidden sm:inline">
            {isExpanded ? (isAr ? 'طي البطاقة' : 'Collapse') : (isAr ? 'عرض التفاصيل' : 'Expand')}
          </span>
          <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 group-hover:bg-teal-600 group-hover:text-white transition">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </div>
      </div>

      {/* 2. EXPANDED DOSSIER CONTENT */}
      {isExpanded && (
        <div className="p-5 sm:p-7 space-y-6 animate-fadeIn">
          
          {/* SECTION A: PRECISE DEFINITION & GOVERNING PRINCIPLE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* DEFINITION BLOCK (7 COLS) */}
            <div className="lg:col-span-7 rounded-2xl bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-black text-teal-600 dark:text-teal-400 uppercase tracking-wider mb-2">
                  <FileText className="w-4 h-4" />
                  <span>{isAr ? 'التعريف العلمي الدقيق للجهاز' : 'Precise Scientific Definition'}</span>
                </div>
                <p className={`text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-normal text-start ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                  <RichScientificText
                    text={isAr ? profile.preciseDefinitionAr : profile.preciseDefinitionEn}
                    isAr={isAr}
                    maxStandardBadges={4}
                    maxNumericHighlights={5}
                  />
                </p>
              </div>

              {/* Governing Standards Badges */}
              <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 me-1 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-500" />
                  {isAr ? 'المواصفات الحاكمة:' : 'Standards:'}
                </span>
                {profile.governingStandards.map((std) => (
                  <span
                    key={std}
                    dir="ltr"
                    className="tech-spec-tag font-mono text-[10px] [unicode-bidi:isolate]"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>

            {/* PHYSICOCHEMICAL PRINCIPLE & CAPABILITIES (5 COLS) */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-teal-500/5 to-slate-500/5 dark:from-teal-500/10 dark:to-slate-900/40 border border-teal-500/25 dark:border-teal-500/25 border-s-4 border-s-teal-600/75 dark:border-s-teal-400/75 p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-black text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-2">
                  <Zap className="w-4 h-4" />
                  <span>{isAr ? 'مبدأ القياس الفيزيوكيميائي الحاكم' : 'Physicochemical Working Principle'}</span>
                </div>
                <p className={`text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 font-normal text-start mb-4 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                  <RichScientificText
                    text={isAr ? profile.physicochemicalPrincipleAr : profile.physicochemicalPrincipleEn}
                    isAr={isAr}
                    maxStandardBadges={3}
                    maxNumericHighlights={5}
                  />
                </p>
              </div>

              {/* Quick Spec Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-teal-500/20">
                {profile.operationalCapabilities.slice(0, 4).map((cap, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B]"
                  >
                    <span className="text-[10px] font-bold text-slate-400 block break-words">
                      {isAr ? cap.labelAr : cap.labelEn}
                    </span>
                    <AnimatedNumericString
                      text={isAr ? cap.valueAr : cap.valueEn}
                      className="text-[11px] font-bold text-slate-900 dark:text-white block break-words font-mono"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION B: CORE REAL-WORLD APPLICATIONS (GRID BY SECTOR) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  {isAr ? 'أهم الاستخدامات والتطبيقات الميدانية للجهاز' : 'Primary Real-World Applications & Use Cases'}
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400 font-semibold">
                <NumberTicker value={profile.keyApplications.length} durationMs={520} /> {isAr ? 'مجالات تطبيقية رئيسية' : 'Sectors'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {profile.keyApplications.map((app, idx) => (
                <SpotlightCard
                  key={idx}
                  staggerIndex={idx}
                  spotlightColor="rgba(20, 184, 166, 0.13)"
                  spotlightBorderColor="rgba(20, 184, 166, 0.42)"
                  className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-teal-500/50 transition-all flex flex-col justify-between shadow-xs hover:shadow-md"
                >
                  <div>
                    {/* Header: Sector & Standard Code */}
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mb-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-base shrink-0">{app.icon}</span>
                        <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 break-words leading-snug">
                          <BidiText text={isAr ? app.sectorAr : app.sectorEn} />
                        </span>
                      </div>
                      <bdi dir="ltr" className="tech-spec-tag font-mono text-[9px] shrink-0 max-w-full [unicode-bidi:isolate]">
                        {app.standardCode}
                      </bdi>
                    </div>

                    {/* Title */}
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1.5 leading-snug">
                      <BidiText text={isAr ? app.titleAr : app.titleEn} />
                    </h4>

                    {/* Description */}
                    <p className={`text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 ${isAr ? 'leading-6' : 'leading-relaxed'}`}>
                      <RichScientificText
                        text={isAr ? app.descriptionAr : app.descriptionEn}
                        isAr={isAr}
                        maxStandardBadges={2}
                        maxNumericHighlights={3}
                      />
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between text-[10px] text-teal-600 dark:text-teal-400 font-bold">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      {isAr ? 'معتمد في الرقابة النوعية' : 'QC Validated Method'}
                    </span>
                    <span className="font-mono text-slate-400">#0{idx + 1}</span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
});
