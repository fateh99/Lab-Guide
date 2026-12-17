import React, { useEffect, useMemo } from 'react';
import {
  IsoBlueprintDefs,
  IsoBox,
  IsoCylinder,
  IsoFloorPlate,
  IsoFrontPanel,
  IsoModuleGroup,
  getIsoPalette,
  isoProject,
} from './isoPrimitives';
import type { IsoModuleSpec, IsometricBlueprintProps } from './types';

function getClinicalMicroModules(instrumentId: string): {
  variant: 'clinical' | 'pcr' | 'microscope' | 'petro';
  modules: IsoModuleSpec[];
} {
  if (
    instrumentId === 'generic_pcr_thermal_cycler' ||
    instrumentId === 'generic_qpcr_cycler' ||
    instrumentId === 'generic_dna_rna_extractor' ||
    instrumentId === 'generic_electrophoresis_system' ||
    instrumentId === 'generic_ngs_sequencer' ||
    instrumentId === 'generic_sanger_sequencer'
  ) {
    return {
      variant: 'pcr',
      modules: [
        {
          id: 'mol_block',
          code: 'M1',
          nameAr: 'كتلة بلتيير الحرارية ومصفوفة الآبار (96-Well)',
          nameEn: '96-Well Peltier Thermal Block / Flow Cell',
          explodeOffset: [-34, -8],
          matchKeywords: ['block', 'peltier', 'well', 'plate', 'flow_cell', 'thermal'],
          engineeringAr: 'كتلة حرارية فائقة التوصيل بتقنية Peltier ترفع وتخفض الحرارة بسرعة تصل إلى 6°C/ثانية بدقة ±0.1°C.',
          engineeringEn: 'High-conductivity Peltier block executing rapid thermal cycling up to 6°C/s with ±0.1°C uniformity.',
          compendialAr: 'يضمن دقة تضخيم الحمض النووي (Ct) وكفاءة القراءة الجينية في التشخيص الجزيئي والحيوي.',
          compendialEn: 'Ensures uniform amplification efficiency (Ct precision) in molecular diagnostics and QC.',
          compendialRef: 'MIQE / ISO 20395',
        },
        {
          id: 'mol_lid',
          code: 'M2',
          nameAr: 'الغطاء الساخن ووحدة الكشف الفلوري البصري',
          nameEn: 'Heated Lid & Multi-Channel Fluorescence Optics',
          explodeOffset: [0, -52],
          matchKeywords: ['lid', 'optics', 'fluorescence', 'led', 'camera', 'laser', 'detector'],
          engineeringAr: 'غطاء مسخن (105°C) يمنع تبخر العينات مزود بقنوات إثارة LED وكاشف فلوري لقراءة الإشارة لحظياً.',
          engineeringEn: '105°C heated lid preventing condensation coupled to multi-channel LED excitation and fluorescence optics.',
          compendialAr: 'يتيح التكميم الفوري لتركيز المادة الوراثية وكشف التلوث الميكوبلازمي بدقة.',
          compendialEn: 'Enables real-time nucleic acid quantification and pharmacopoeial mycoplasma screening.',
          compendialRef: 'USP <63> / EP 2.6.7',
        },
        {
          id: 'mol_chassis',
          code: 'M3',
          nameAr: 'الهيكل الرئيسي ومنظومة التبريد الحراري',
          nameEn: 'Main Chassis & Heat-Sink Dissipation',
          explodeOffset: [0, 32],
          matchKeywords: ['chassis', 'base', 'cooling', 'power', 'housing'],
          engineeringAr: 'هيكل مدمج بمشتتات حرارية ومراوح منخفضة الضجيج لضمان استقرار الدورات الحرارية المتكررة.',
          engineeringEn: 'Compact chassis with high-flow heat sinks maintaining consistent thermal ramp rates across cycles.',
          compendialAr: 'يمنع الانحراف الحراري بين الآبار الطرفية والمركزية أثناء الفحص.',
          compendialEn: 'Eliminates edge-effect thermal drift across 96-well microplates.',
          compendialRef: 'ISO 15189',
        },
        {
          id: 'mol_ui',
          code: 'M4',
          nameAr: 'شاشة البروتوكول ومنحنيات التضخيم',
          nameEn: 'Protocol Touchscreen & Amplification Curves',
          explodeOffset: [46, 16],
          matchKeywords: ['display', 'screen', 'controller', 'software', 'interface'],
          engineeringAr: 'شاشة لمس مدمجة لبرمجة مراحل التمسخ والالتصاق والاستطالة وعرض منحنيات الذوبان والتضخيم.',
          engineeringEn: 'Integrated touchscreen programming thermal profiles and plotting live amplification and melt curves.',
          compendialAr: 'يوثق نتائج الاختبار وسجل المراجعة الإلكتروني للمختبرات الجزيئية.',
          compendialEn: 'Provides audit-ready molecular run reports and threshold cycle documentation.',
          compendialRef: '21 CFR Part 11 / ISO 15189',
        },
      ],
    };
  }

  if (
    instrumentId === 'generic_biological_microscope' ||
    instrumentId === 'generic_colony_counter' ||
    instrumentId === 'generic_antibiotic_zone_reader'
  ) {
    return {
      variant: 'microscope',
      modules: [
        {
          id: 'mic_optics',
          code: 'M1',
          nameAr: 'العدسات العينية والبرج الدوار للعدسات الشيئية',
          nameEn: 'Binocular Head & Objective Nosepiece',
          explodeOffset: [0, -52],
          matchKeywords: ['objective', 'eyepiece', 'optics', 'lens', 'camera', 'head'],
          engineeringAr: 'منظومة بصرية لا متناهية التصحيح (Plan Achromat) بتكبير حتى 1000× بالزيت الغامر وكاميرا رقمية.',
          engineeringEn: 'Infinity-corrected Plan Achromat optics up to 1000× oil immersion with digital imaging port.',
          compendialAr: 'يسمح بالتعرف الدقيق على مورفولوجيا المستعمرات وصبغة غرام وفق USP <1113>.',
          compendialEn: 'Enables definitive microbial morphology and Gram-stain identification per USP <1113>.',
          compendialRef: 'USP <1113> / EP 2.6.12',
        },
        {
          id: 'mic_stage',
          code: 'M2',
          nameAr: 'المنصة الميكانيكية الدقيقة (XY Stage)',
          nameEn: 'Coaxial Mechanical XY Sample Stage',
          explodeOffset: [-44, 2],
          matchKeywords: ['stage', 'plate', 'slide', 'holder', 'tray'],
          engineeringAr: 'منصة حركة دقيقة بمحورين X-Y ومقبض ضبط بؤري خشن وناعم (1 µm) لتثبيت الشريحة أو طبق بتري.',
          engineeringEn: 'Precision coaxial X-Y mechanical stage with 1 µm fine focus mechanism for slides or Petri dishes.',
          compendialAr: 'يضمن مسحاً منهجياً كاملاً لعدّ المستعمرات أو قياس هالات التثبيط (USP <81>).',
          compendialEn: 'Supports systematic field scanning for CFU counting and USP <81> zone measurements.',
          compendialRef: 'USP <81> / USP <61>',
        },
        {
          id: 'mic_illum',
          code: 'M3',
          nameAr: 'نظام الإضاءة (Köhler LED) والمكثف',
          nameEn: 'Köhler LED Illumination & Abbe Condenser',
          explodeOffset: [0, 32],
          matchKeywords: ['led', 'lamp', 'condenser', 'illumination', 'base'],
          engineeringAr: 'إضاءة LED باردة متجانسة مع مكثف آبي وحجاب قزحي لضبط التباين وعمق المجال البصري.',
          engineeringEn: 'Cool uniform Köhler LED illuminator with Abbe condenser and iris diaphragm for crisp contrast.',
          compendialAr: 'يوفر تبايناً عالياً لتمييز الخلايا الدقيقة دون تسخين العينة الحيوية.',
          compendialEn: 'Delivers high-contrast cellular imaging without thermal stress to viable specimens.',
          compendialRef: 'USP <1113>',
        },
        {
          id: 'mic_frame',
          code: 'M4',
          nameAr: 'الذراع الحاملة ومحلل الصور الرقمي',
          nameEn: 'Ergonomic Stand & Digital Analysis Interface',
          explodeOffset: [46, -12],
          matchKeywords: ['frame', 'stand', 'arm', 'display', 'controller'],
          engineeringAr: 'ذراع معدنية ممتصة للاهتزازات مع واجهة عرض ومعايرة ميكرومترية للقياسات الرقمية.',
          engineeringEn: 'Vibration-damped frame paired with calibrated digital micrometer analysis display.',
          compendialAr: 'يوثق صور الفحص المجهري ونتائج العدّ في سجل الجودة الميكروبيولوجي.',
          compendialEn: 'Archives calibrated micrographs and colony count audit trails for QC release.',
          compendialRef: 'ISO 17025 / GMP',
        },
      ],
    };
  }

  if (
    instrumentId === 'generic_bomb_calorimeter' ||
    instrumentId === 'generic_flash_point_tester' ||
    instrumentId === 'generic_astm_distillation' ||
    instrumentId === 'generic_pour_cloud_point' ||
    instrumentId === 'generic_rvp_vapor_pressure' ||
    instrumentId === 'generic_octane_cetane_analyzer' ||
    instrumentId === 'generic_gas_generator' ||
    instrumentId === 'generic_vacuum_desiccator' ||
    instrumentId === 'generic_antistatic_ionizer' ||
    instrumentId === 'generic_ir_thermometer' ||
    instrumentId === 'generic_thermo_hygrometer'
  ) {
    return {
      variant: 'petro',
      modules: [
        {
          id: 'pet_vessel',
          code: 'M1',
          nameAr: 'حجرة الاختبار القياسية (ASTM Vessel / Cell)',
          nameEn: 'Standardized Test Vessel / Combustion Cell',
          explodeOffset: [-42, -16],
          matchKeywords: ['bomb', 'cup', 'vessel', 'flask', 'chamber', 'cell', 'cylinder'],
          engineeringAr: 'وعاء اختبار فولاذي أو نحاسي معاير يتحمل الضغط والحرارة العالية وفق المواصفات القياسية ASTM.',
          engineeringEn: 'Precision stainless or brass pressure/thermal vessel engineered to exact ASTM geometry.',
          compendialAr: 'يحقق مطابقة معايير ASTM D93 / D86 / D240 / D5191 لفحص الوقود والمشتقات البترولية.',
          compendialEn: 'Guarantees compliance with ASTM D93 / D86 / D240 / D5191 petroleum test standards.',
          compendialRef: 'ASTM D93 / D86 / D240',
        },
        {
          id: 'pet_head',
          code: 'M2',
          nameAr: 'رأس القياس ومجس الإشعال / الضغط / الحرارة',
          nameEn: 'Measurement Head, Igniter & Precision Sensors',
          explodeOffset: [0, -50],
          matchKeywords: ['igniter', 'sensor', 'head', 'probe', 'condenser', 'pressure', 'valve'],
          engineeringAr: 'مجموعة حساسات عالية الدقة (PT100، محول ضغط، أو مشعل كهربائي) ترصد نقطة التحول الفيزيائي فوراً.',
          engineeringEn: 'Calibrated PT100, pressure transducer, or electric igniter head detecting physical transitions instantly.',
          compendialAr: 'يضمن دقة التكرارية (Repeatability) وإزالة الأخطاء البشرية في اختبارات السلامة والجودة.',
          compendialEn: 'Delivers automated repeatability and eliminates operator bias in safety-critical assays.',
          compendialRef: 'ASTM / ISO Standards',
        },
        {
          id: 'pet_base',
          code: 'M3',
          nameAr: 'الهيكل العازل ونظام التبريد والتسخين',
          nameEn: 'Insulated Base & Thermal Control Unit',
          explodeOffset: [0, 32],
          matchKeywords: ['base', 'chassis', 'heater', 'cooler', 'bath', 'compressor'],
          engineeringAr: 'وحدة تسخين أو تبريد مضبوطة مع حماية ضد الاشتعال الزائد وإخماد تلقائي لضمان سلامة المختبر.',
          engineeringEn: 'Closed-loop heating/cooling module with over-temperature and safety fire-suppression interlocks.',
          compendialAr: 'يحافظ على معدل تغير حراري ثابت مطابق تماماً لبروتوكولات الاختبار القياسية.',
          compendialEn: 'Maintains exact standardized heating/cooling ramp rates required by ASTM methods.',
          compendialRef: 'ASTM / IP Methods',
        },
        {
          id: 'pet_console',
          code: 'M4',
          nameAr: 'وحدة التحكم الرقمية وتصحيح الضغط الجوي',
          nameEn: 'Digital Controller & Barometric Correction',
          explodeOffset: [46, 16],
          matchKeywords: ['display', 'controller', 'screen', 'barometer', 'workstation'],
          engineeringAr: 'معالج رقمي يصحح القراءات تلقائياً للضغط الجوي القياسي (101.3 kPa) ويعرض النتائج لحظياً.',
          engineeringEn: 'Digital processor applying automatic 101.3 kPa barometric correction and printing certified reports.',
          compendialAr: 'يوثق نتائج الاختبار النهائية المعتمدة لشهادات التحليل (CoA).',
          compendialEn: 'Produces standardized final metrics ready for Certificate of Analysis (CoA) release.',
          compendialRef: 'ISO 17025 / ASTM',
        },
      ],
    };
  }

  // Clinical Diagnostic & Automated Microbiology Analyzers
  return {
    variant: 'clinical',
    modules: [
      {
        id: 'clin_loader',
        code: 'M1',
        nameAr: 'وحدة تحميل العينات وقارئ الباركود',
        nameEn: 'Automated Sample Rack Loader & Barcode Reader',
        explodeOffset: [-46, 14],
        matchKeywords: ['sample', 'loader', 'rack', 'vial', 'tube', 'autosampler', 'carousel'],
        engineeringAr: 'نظام تحميل مستمر لأنابيب العينات مع قارئ باركود ثنائي الأبعاد للتعرف الآلي ومنع تبديل العينات.',
        engineeringEn: 'Continuous-access sample tube rack loader with integrated barcode identification preventing mix-ups.',
        compendialAr: 'يضمن تتبع العينة من الاستلام حتى النتيجة وفق معايير المختبرات الطبية ISO 15189.',
        compendialEn: 'Ensures positive patient/sample chain-of-custody per ISO 15189 clinical quality standards.',
        compendialRef: 'ISO 15189 / CLSI',
      },
      {
        id: 'clin_probe',
        code: 'M2',
        nameAr: 'ذراع السحب الروبوتية ومجس مستوى السائل',
        nameEn: 'Robotic Pipetting Arm & Liquid Level Sensor',
        explodeOffset: [0, -50],
        matchKeywords: ['probe', 'arm', 'needle', 'pipette', 'reagent', 'dispenser', 'pump'],
        engineeringAr: 'ذراع ميكانيكية عالية السرعة مزودة بكاشف تخثر وحساس سعوي لمستوى السائل وغسيل آلي فوري.',
        engineeringEn: 'High-speed robotic probe with capacitive liquid-level sensing, clot detection, and auto-wash station.',
        compendialAr: 'يضمن دقة سحب الميكروليترات ومنع التلوث التبادلي (Carryover < 0.01%) بين العينات.',
        compendialEn: 'Guarantees microliter aspiration accuracy and negligible sample carryover (< 0.01%).',
        compendialRef: 'CLSI EP10 / ISO 15189',
      },
      {
        id: 'clin_reaction',
        code: 'M3',
        nameAr: 'وحدة التفاعل والكشف البصري / المناعي / الميكروبي',
        nameEn: 'Optical / Impedance / Reaction Measurement Core',
        explodeOffset: [0, 26],
        matchKeywords: ['detector', 'optics', 'photometer', 'reaction', 'cuvette', 'chamber', 'sensor', 'reader'],
        engineeringAr: 'دوار كيوفيتات حراري (37°C) مع مطياف ضوئي أو كاشف كيميائي ضوئي أو عداد مقاومة كهربائية للخلايا.',
        engineeringEn: '37°C reaction rotor coupled to multi-wavelength photometry, chemiluminescence, or impedance detection.',
        compendialAr: 'يحقق دقة وتشخيصية عالية مدعومة بمراقبة الجودة الداخلية (Levey-Jennings / Westgard).',
        compendialEn: 'Delivers validated analytical precision tracked via Levey-Jennings and Westgard QC rules.',
        compendialRef: 'ISO 15189 / USP <85>',
      },
      {
        id: 'clin_console',
        code: 'M4',
        nameAr: 'محطة التحليل والربط المخبري (LIS)',
        nameEn: 'Diagnostic Touchscreen & LIS Workstation',
        explodeOffset: [48, -10],
        matchKeywords: ['display', 'workstation', 'screen', 'controller', 'software', 'lis'],
        engineeringAr: 'واجهة عرض رسومية للمخططات الخلوية والمنحنيات التحليلية مع ربط مباشر بنظام معلومات المختبر.',
        engineeringEn: 'Graphical console displaying scattergrams, reaction curves, QC flags, and bi-directional LIS interface.',
        compendialAr: 'يسرّع إصدار التقارير المعتمدة ويدعم مراجعة القيم الحرجة آلياً.',
        compendialEn: 'Streamlines validated report release and automated critical-value flagging.',
        compendialRef: 'ISO 15189 / CAP',
      },
    ],
  };
}

export const IsoClinicalMicroSvg: React.FC<IsometricBlueprintProps> = ({
  instrumentId,
  isDarkMode,
  isExploded,
  selectedModuleId,
  onSelectModule,
  onModulesReady,
}) => {
  const pal = getIsoPalette(isDarkMode);
  const { variant, modules } = useMemo(() => getClinicalMicroModules(instrumentId), [instrumentId]);

  useEffect(() => {
    onModulesReady?.(modules);
  }, [modules, onModulesReady]);

  const strokeFor = (id: string) => (selectedModuleId === id ? '#0D9488' : pal.stroke);
  const swFor = (id: string) => (selectedModuleId === id ? 2.2 : 1.25);
  const ox = 320;
  const oy = 358;

  if (variant === 'pcr') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Molecular PCR Instrument Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="pcr" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-114, 58, 28, ox, oy)}>
          <IsoBox x={-114} y={-76} z={0} w={228} d={152} h={56} topFill="url(#pcr-body-top)" leftFill="url(#pcr-body-left)" rightFill="url(#pcr-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-104, -22, 92, ox, oy)}>
          <IsoBox x={-94} y={-56} z={58} w={118} d={96} h={28} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
          {/* 96-well grid markers */}
          {[-72, -46, -20, 4].map((wx) =>
            [-36, -12, 12].map((wy) => {
              const [cx, cy] = isoProject(wx, wy, 87, ox, oy);
              return <circle key={`${wx}-${wy}`} cx={cx} cy={cy} r="3" fill={pal.accent} opacity="0.85" />;
            })
          )}
        </IsoModuleGroup>

        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-18, -62, 168, ox, oy)}>
          <IsoBox x={-100} y={-64} z={104} w={132} d={112} h={42} topFill="url(#pcr-body-top)" leftFill="url(#pcr-body-left)" rightFill="url(#pcr-body-right)" stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          <IsoBox x={-64} y={-34} z={146} w={60} d={52} h={14} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={pal.accent} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(118, 44, 118, ox, oy)}>
          <IsoBox x={36} y={-58} z={58} w={74} d={118} h={94} topFill="url(#pcr-body-top)" leftFill="url(#pcr-body-left)" rightFill="url(#pcr-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={44} y={60} z={82} w={58} h={54} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
          <polyline
            points={[
              isoProject(48, 60, 92, ox, oy),
              isoProject(64, 60, 94, ox, oy),
              isoProject(78, 60, 118, ox, oy),
              isoProject(96, 60, 128, ox, oy),
            ].map((p) => p.join(',')).join(' ')}
            fill="none" stroke="#14B8A6" strokeWidth="1.6"
          />
        </IsoModuleGroup>
      </svg>
    );
  }

  if (variant === 'microscope') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Microscope Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="mic" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-84, 72, 24, ox, oy)}>
          <IsoBox x={-78} y={-78} z={0} w={156} d={156} h={34} topFill="url(#mic-body-top)" leftFill="url(#mic-body-left)" rightFill="url(#mic-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={-12} cy={14} z={34} r={22} h={24} bodyFill="url(#mic-metal-cyl)" topFill={pal.accent} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(86, -42, 134, ox, oy)}>
          <IsoBox x={28} y={-56} z={34} w={42} d={58} h={168} topFill="url(#mic-body-top)" leftFill="url(#mic-body-left)" rightFill="url(#mic-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoBox x={-34} y={-44} z={172} w={96} d={46} h={32} topFill="url(#mic-body-top)" leftFill="url(#mic-body-left)" rightFill="url(#mic-body-right)" stroke={strokeFor(m4.id)} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-82, 26, 98, ox, oy)}>
          <IsoBox x={-64} y={-28} z={86} w={104} d={84} h={12} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          <IsoBox x={-36} y={-8} z={98} w={48} d={24} h={3} topFill="url(#mic-glass-grad)" leftFill="url(#mic-glass-grad)" rightFill="url(#mic-glass-grad)" stroke={pal.glassStroke} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-24, -14, 246, ox, oy)}>
          <IsoCylinder cx={-12} cy={14} z={122} r={24} h={18} bodyFill={pal.darkLeft} topFill={pal.metalTop} stroke={strokeFor(m1.id)} strokeWidth={1.1} originX={ox} originY={oy} />
          <IsoCylinder cx={-12} cy={14} z={104} r={7} h={20} bodyFill="url(#mic-metal-cyl)" topFill={pal.accent} stroke={pal.stroke} strokeWidth={0.9} originX={ox} originY={oy} />
          <IsoBox x={-44} y={-14} z={202} w={68} d={58} h={36} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={-26} cy={46} z={226} r={8} h={26} bodyFill={pal.darkLeft} topFill={pal.accent} stroke={strokeFor(m1.id)} strokeWidth={1} originX={ox} originY={oy} />
          <IsoCylinder cx={2} cy={46} z={226} r={8} h={26} bodyFill={pal.darkLeft} topFill={pal.accent} stroke={strokeFor(m1.id)} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  if (variant === 'petro') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Petrochemical & Auxiliary Analyzer Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="pet" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-114, 52, 28, ox, oy)}>
          <IsoBox x={-114} y={-72} z={0} w={228} d={144} h={54} topFill="url(#pet-body-top)" leftFill="url(#pet-body-left)" rightFill="url(#pet-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-92, -16, 124, ox, oy)}>
          <IsoCylinder cx={-48} cy={-8} z={54} r={42} h={84} bodyFill="url(#pet-metal-cyl)" topFill={pal.metalTop} stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-32, -48, 198, ox, oy)}>
          <IsoCylinder cx={-48} cy={-8} z={138} r={34} h={22} bodyFill={pal.darkLeft} topFill={pal.amber} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={-48} cy={-8} z={160} r={10} h={32} bodyFill="url(#pet-metal-cyl)" topFill={pal.accent} stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(114, 46, 124, ox, oy)}>
          <IsoBox x={22} y={-62} z={54} w={84} d={124} h={112} topFill="url(#pet-body-top)" leftFill="url(#pet-body-left)" rightFill="url(#pet-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={32} y={62} z={94} w={64} h={52} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  // Automated Clinical / Diagnostic / Microbiology Analyzer
  const [m1, m2, m3, m4] = modules;
  return (
    <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Automated Clinical Analyzer Isometric Blueprint">
      <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="clin" />
      <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

      <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(14, 78, 36, ox, oy)}>
        <IsoBox x={-122} y={-76} z={0} w={244} d={152} h={76} topFill="url(#clin-body-top)" leftFill="url(#clin-body-left)" rightFill="url(#clin-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        <IsoCylinder cx={-12} cy={-16} z={76} r={44} h={14} bodyFill={pal.darkLeft} topFill={pal.metalTop} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-126, 48, 86, ox, oy)}>
        <IsoBox x={-124} y={14} z={76} w={74} d={64} h={34} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        {[-106, -86, -66].map((tx) => (
          <IsoCylinder key={tx} cx={tx} cy={46} z={110} r={5} h={22} bodyFill="url(#clin-glass-grad)" topFill="#EF4444" stroke={pal.glassStroke} strokeWidth={0.9} originX={ox} originY={oy} />
        ))}
      </IsoModuleGroup>

      <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-14, -56, 178, ox, oy)}>
        <IsoBox x={-114} y={-72} z={76} w={172} d={78} h={94} topFill="url(#clin-glass-grad)" leftFill="url(#clin-glass-grad)" rightFill="url(#clin-glass-grad)" stroke={selectedModuleId === m2.id ? '#0D9488' : pal.glassStroke} strokeWidth={selectedModuleId === m2.id ? 2.1 : 1.2} originX={ox} originY={oy} />
        <IsoBox x={-96} y={-44} z={142} w={132} d={12} h={12} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m2.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        <IsoCylinder cx={-12} cy={-38} z={102} r={4} h={42} bodyFill="url(#clin-accent-grad)" topFill={pal.accent} stroke={pal.stroke} strokeWidth={0.9} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(124, 24, 152, ox, oy)}>
        <IsoBox x={64} y={-68} z={76} w={58} d={134} h={108} topFill="url(#clin-body-top)" leftFill="url(#clin-body-left)" rightFill="url(#clin-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
        <IsoFrontPanel x={72} y={66} z={106} w={42} h={62} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
      </IsoModuleGroup>
    </svg>
  );
};
