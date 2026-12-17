export type Language = 'en' | 'ar';

export interface UIStrings {
  appTitle: string;
  appSubtitle: string;
  manufacturer: string;
  modelSubtitle: string;
  langToggle: string;
  
  // Navigation & Zoom
  fullView: string;
  level1Pump: string;
  level2Head: string;
  level3Seal: string;
  zoomIn: string;
  zoomOut: string;
  resetView: string;
  back: string;
  home: string;
  inspecting: string;
  
  // Canvas Controls & Badges
  cadSchematic: string;
  photographic: string;
  traceFlowPath: string;
  hideFlowPath: string;
  axialExplodedView: string;
  officialImageRequired: string;
  officialImageDesc: string;
  switchToCad: string;
  canvasHints: string;
  
  // Inspector Tabs
  tabs: {
    overview: string;
    function: string;
    how_it_works: string;
    types: string;
    materials: string;
    importance: string;
    maintenance: string;
    troubleshooting: string;
    installation: string;
    application: string;
    references: string;
  };
  
  // Badges & Labels
  subAssembly: string;
  instrumentModule: string;
  configDependent: string;
  officialSpecNotice: string;
  internalParts: string;
  zoomIntoPump: string;
  inspectCavity: string;
  zoomIntoHead: string;
  openInspector: string;
  
  // Maintenance Headers
  dailyMaintenance: string;
  routineMaintenance: string;
  preventiveMaintenance: string;
  serviceEngineer: string;
  serviceEngineerWarning: string;
  safetyWarningTitle: string;
  safetyWarningBrief: string;
  troubleshootingDisclaimer: string;
  possibleCauses: string;
  potentialConsequences: string;
  investigationSteps: string;
  
  // Modals
  categoriesModalTitle: string;
  categoriesModalDesc: string;
  searchPlaceholder: string;
  materialsModalTitle: string;
  materialsModalDesc: string;
  materialsRuleTitle: string;
  materialsRuleDesc: string;
  materialsWhyTitle: string;
  safetyModalTitle: string;
  safetyModalDesc: string;
  safetyAcknowledge: string;
  closeBtn: string;
  
  // Exploded View
  explodedTitle: string;
  explodedSubtitle: string;
  assembled: string;
  explodedPct: string;
  assembleBtn: string;
  showAllParts: string;
  exitExploded: string;
  selectedComponent: string;
  isolatePart: string;
  showFullAssembly: string;
  viewFullSpecs: string;
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    appTitle: 'LAB GUIDE',
    appSubtitle: 'INTERACTIVE ENCYCLOPEDIA',
    manufacturer: 'Shimadzu Corporation',
    modelSubtitle: 'LC-2030C / LC-2030C 3D Integrated HPLC',
    langToggle: 'العربية',
    
    fullView: 'FULL INSTRUMENT VIEW · LC-2030C',
    level1Pump: 'LEVEL 1 · SOLVENT DELIVERY PUMP MODULE',
    level2Head: 'LEVEL 2 · SUS316L PUMP HEAD ASSEMBLY',
    level3Seal: 'LEVEL 3 · PLUNGER SEAL MICROSCOPIC CROSS-SECTION',
    zoomIn: 'Zoom In',
    zoomOut: 'Zoom Out',
    resetView: 'Reset Camera & Pan',
    back: 'Back',
    home: 'HPLC Full System',
    inspecting: 'INSPECTING:',
    
    cadSchematic: 'Engineering CAD Schematic',
    photographic: 'Photographic Layout',
    traceFlowPath: 'Trace HPLC Fluid Path',
    hideFlowPath: 'Hide Flow Path Trace',
    axialExplodedView: 'Axial Exploded View',
    officialImageRequired: 'Official product image required',
    officialImageDesc: 'In accordance with project licensing guidelines, AI-generated synthetic product photographs are strictly prohibited. Switch to Engineering CAD Schematic mode to inspect verified component architecture.',
    switchToCad: 'Switch to Interactive CAD Schematic',
    canvasHints: 'Scroll / Pinch to Zoom · Drag to Pan · Click Hotspot to Inspect',
    
    tabs: {
      overview: 'OVERVIEW',
      function: 'FUNCTION',
      how_it_works: 'HOW IT WORKS',
      types: 'TYPES',
      materials: 'MATERIALS',
      importance: 'IMPORTANCE',
      maintenance: 'MAINTENANCE',
      troubleshooting: 'TROUBLESHOOTING',
      installation: 'INSTALL / REMOVAL',
      application: 'APP IMPACT',
      references: 'REFERENCES',
    },
    
    subAssembly: 'SUB-ASSEMBLY',
    instrumentModule: 'INSTRUMENT MODULE',
    configDependent: 'Configuration Dependent',
    officialSpecNotice: 'Official LC-2030C NT Technical Specifications',
    internalParts: 'Internal Sub-Assemblies Available:',
    zoomIntoPump: 'Zoom into Pump Module',
    inspectCavity: 'Inspect Internal Cavity:',
    zoomIntoHead: 'Zoom into Pump Head',
    openInspector: 'Open Technical Inspector',
    
    dailyMaintenance: 'DAILY USER MAINTENANCE',
    routineMaintenance: 'ROUTINE MAINTENANCE',
    preventiveMaintenance: 'PREVENTIVE MAINTENANCE',
    serviceEngineer: 'SERVICE ENGINEER MAINTENANCE',
    serviceEngineerWarning: 'Service-level procedure — follow official manufacturer service manual.',
    safetyWarningTitle: 'SAFETY WARNING & PROTOCOL',
    safetyWarningBrief: 'Before servicing: stop pump flow, confirm pressure is 0.0 MPa, disconnect power if opening covers, wear certified PPE, and consult solvent SDS.',
    troubleshootingDisclaimer: 'Possible causes — verify according to manufacturer service documentation.',
    possibleCauses: 'Possible Causes:',
    potentialConsequences: 'Potential Consequences:',
    investigationSteps: 'Investigation Steps:',
    
    categoriesModalTitle: 'LABORATORY TAXONOMY & INSTRUMENT CATEGORIES',
    categoriesModalDesc: 'Multi-domain classification covering Analytical Chemistry, Life Sciences, Molecular Genetics, and Clinical Pathology',
    searchPlaceholder: 'Search category, technology (e.g. HPLC, PCR, NGS, Hematology)...',
    materialsModalTitle: 'LIQUID-CONTACT MATERIALS SPECIFICATION',
    materialsModalDesc: 'Shimadzu LC-2030C NT Confirmed Hydraulic & Wetted Material Compatibility',
    materialsRuleTitle: 'Official Manufacturer Material Disclaimer',
    materialsRuleDesc: 'Mapped only where confirmed by official manufacturer technical data. Not every listed material is present in every individual module or component.',
    materialsWhyTitle: 'Why Material Compatibility Dictates HPLC Performance',
    safetyModalTitle: 'PERMANENT LABORATORY SAFETY NOTICE',
    safetyModalDesc: 'Mandatory Operational Guidelines for High-Pressure Liquid Chromatography',
    safetyAcknowledge: 'I Acknowledge Safety Procedures',
    closeBtn: 'Close',
    
    explodedTitle: 'PUMP ASSEMBLY · AXIAL EXPLODED VIEW SIMULATOR',
    explodedSubtitle: 'Shimadzu LC-2030C NT Pump Head Mechanical Disassembly Sequence',
    assembled: 'Assembled',
    explodedPct: 'Exploded',
    assembleBtn: 'Assemble',
    showAllParts: 'Show All Parts',
    exitExploded: 'Exit Exploded View',
    selectedComponent: 'SELECTED COMPONENT:',
    isolatePart: 'Isolate This Part',
    showFullAssembly: 'Show Full Assembly',
    viewFullSpecs: 'View Full Specs',
  },
  ar: {
    appTitle: 'دليل الأجهزة المخبرية التفاعلي',
    appSubtitle: 'موسوعة الأجهزة المخبرية التفاعلية',
    manufacturer: 'شركة Shimadzu',
    modelSubtitle: 'نظام HPLC المتكامل LC-2030C / LC-2030C 3D',
    langToggle: 'English',
    
    fullView: 'عرض كامل الجهاز · LC-2030C',
    level1Pump: 'المستوى 1 · وحدة مضخة إمداد المذيبات Solvent Pump',
    level2Head: 'المستوى 2 · رأس المضخة SUS316L Pump Head',
    level3Seal: 'المستوى 3 · مقطع مجهري لمانع تسريب المكبس Plunger Seal',
    zoomIn: 'تكبير (+)',
    zoomOut: 'تصغير (-)',
    resetView: 'إعادة ضبط الكاميرا والرؤية',
    back: 'رجوع للمستوى السابق',
    home: 'نظام HPLC الكامل',
    inspecting: 'المكون قيد الفحص:',
    
    cadSchematic: 'المخطط الهندسي التفاعلي CAD',
    photographic: 'التصميم الفوتوغرافي',
    traceFlowPath: 'تتبع مسار تدفق المذيب HPLC',
    hideFlowPath: 'إخفاء مسار التدفق',
    axialExplodedView: 'العرض المنفجر المحوري Exploded View',
    officialImageRequired: 'مطلوب صورة المنتج الرسمية Official Image Required',
    officialImageDesc: 'التزاماً بإرشادات الترخيص والدقة العلمية، يُمنع توليد صور منتجات اصطناعية. يرجى التبديل إلى وضع المخطط الهندسي CAD لفحص المعمارية الحقيقية الموثقة للمكونات.',
    switchToCad: 'التبديل إلى المخطط الهندسي التفاعلي CAD',
    canvasHints: 'عجلة الفأرة / اللمس للتكبير · السحب للتحريك · انقر فوق أي نقطة لفحص المكون',
    
    tabs: {
      overview: 'نظرة عامة',
      function: 'الوظيفة',
      how_it_works: 'آلية العمل',
      types: 'الأنواع',
      materials: 'المواد المصنعة',
      importance: 'الأهمية العلمية',
      maintenance: 'إجراءات الصيانة',
      troubleshooting: 'استكشاف الأعطال',
      installation: 'التركيب والفك',
      application: 'التأثير الكروماتوغرافي',
      references: 'المراجع والتوثيق',
    },
    
    subAssembly: 'تجميعة فرعية SUB-ASSEMBLY',
    instrumentModule: 'وحدة رئيسية MODULE',
    configDependent: 'يعتمد على التكوين (Configuration Dependent)',
    officialSpecNotice: 'المواصفات الفنية الرسمية المعتمدة لـ LC-2030C NT',
    internalParts: 'المكونات الداخلية المتاحة للاستكشاف:',
    zoomIntoPump: 'تكبير واستكشاف وحدة المضخة',
    inspectCavity: 'فحص التجويف الداخلي:',
    zoomIntoHead: 'تكبير واستكشاف رأس المضخة',
    openInspector: 'فتح لوحة الفحص الفني',
    
    dailyMaintenance: 'الصيانة اليومية للمستخدم (DAILY USER)',
    routineMaintenance: 'الصيانة الروتينية (ROUTINE)',
    preventiveMaintenance: 'الصيانة الوقائية (PREVENTIVE)',
    serviceEngineer: 'صيانة مهندس الخدمة المعتمد (SERVICE ENGINEER)',
    serviceEngineerWarning: 'إجراء بمستوى مهندس الخدمة — يجب اتباع دليل الصيانة الرسمي الصادر عن الشركة المصنعة.',
    safetyWarningTitle: 'تحذير السلامة المخبرية والبروتوكول الإلزامي',
    safetyWarningBrief: 'قبل أي صيانة: أوقف تدفق المضخة، تأكد أن الضغط 0.0 MPa، افصل التيار الكهربائي عند فتح الأغطية، ارتدِ معدات الوقاية PPE، وراجع صحائف سلامة المواد SDS.',
    troubleshootingDisclaimer: 'أسباب محتملة — يجب التحقق والمطابقة وفقاً لوثائق الخدمة الصادرة عن الشركة المصنعة.',
    possibleCauses: 'الأسباب المحتملة:',
    potentialConsequences: 'النتائج والتداعيات المحتملة:',
    investigationSteps: 'خطوات الفحص والتحقق:',
    
    categoriesModalTitle: 'تصنيفات المختبرات وموسوعة الأجهزة التحليلية',
    categoriesModalDesc: 'تصنيف متعدد المجالات يشمل مراقبة الجودة، العلوم الصيدلانية، البيولوجيا الجزيئية والتحاليل الطبية السريرية',
    searchPlaceholder: 'ابحث عن تصنيف، تقنية (مثل: HPLC, PCR, NGS, Hematology)...',
    materialsModalTitle: 'مواصفات المواد الملامسة للمسار السائل (Liquid-Contact Materials)',
    materialsModalDesc: 'التوافقية الكيميائية والهيدروليكية المعتمدة لطراز Shimadzu LC-2030C NT',
    materialsRuleTitle: 'إخلاء مسؤولية الشركة المصنعة بخصوص المواد',
    materialsRuleDesc: 'تم ربط المواد فقط حيث تم تأكيدها في الوثائق الفنية الرسمية للشركة المصنعة. لا تفترض وجود كل مادة في جميع المكونات.',
    materialsWhyTitle: 'لماذا تحدد توافقية المواد كفاءة ونتائج HPLC؟',
    safetyModalTitle: 'إشعار السلامة المخبرية الدائم',
    safetyModalDesc: 'إرشادات تشغيل إلزامية عند التعامل مع كروماتوغرافيا السائل عالية الضغط HPLC',
    safetyAcknowledge: 'أقر بفهم وتطبيق إجراءات السلامة',
    closeBtn: 'إغلاق',
    
    explodedTitle: 'محاكي العرض المنفجر المحوري لتجميعة المضخة',
    explodedSubtitle: 'تسلسل التفكيك الميكانيكي لرأس المضخة Shimadzu LC-2030C NT',
    assembled: 'مُجمَّع بالكامل',
    explodedPct: 'منفجر',
    assembleBtn: 'إعادة التجميع',
    showAllParts: 'إظهار جميع الأجزاء',
    exitExploded: 'الخروج من العرض المنفجر',
    selectedComponent: 'الجزء المحدد:',
    isolatePart: 'عزل هذا الجزء',
    showFullAssembly: 'عرض التجميعة الكاملة',
    viewFullSpecs: 'عرض المواصفات الكاملة',
  }
};
