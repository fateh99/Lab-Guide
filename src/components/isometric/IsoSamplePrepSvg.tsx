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

function getSamplePrepModules(instrumentId: string): {
  variant: 'hood' | 'centrifuge' | 'rotavap' | 'bench_prep';
  modules: IsoModuleSpec[];
} {
  if (
    instrumentId === 'generic_fume_hood' ||
    instrumentId === 'generic_laminar_flow_cabinet' ||
    instrumentId === 'generic_anaerobic_chamber'
  ) {
    const isLaminar = instrumentId === 'generic_laminar_flow_cabinet';
    return {
      variant: 'hood',
      modules: [
        {
          id: 'hood_plenum',
          code: 'M1',
          nameAr: isLaminar ? 'وحدة مرشح HEPA وتدفق الهواء الصفائحي' : 'نظام السحب والتهوية العلوية (Exhaust Plenum)',
          nameEn: isLaminar ? 'HEPA Filter Plenum & Laminar Blower' : 'Exhaust Plenum & Airflow Baffle',
          explodeOffset: [0, -50],
          matchKeywords: ['hepa', 'exhaust', 'blower', 'filter', 'plenum'],
          engineeringAr: isLaminar
            ? 'مرشح HEPA H14 بكفاءة 99.995% للجسيمات ≥ 0.3 µm يولد تدفق هواء أحادي الاتجاه (0.45 m/s).'
            : 'مجاري سحب علوية وموانع توزيع هواء تسحب الأبخرة الكيميائية السامة بسرعة وجهية 0.5 m/s.',
          engineeringEn: isLaminar
            ? 'HEPA H14 filter (99.995% @ 0.3 µm) producing ISO Class 5 unidirectional airflow (0.45 m/s).'
            : 'Upper exhaust plenum and slotted baffles maintaining 0.5 m/s face velocity for chemical fume capture.',
          compendialAr: isLaminar
            ? 'يحقق بيئة ISO Class 5 (Grade A) الضرورية للفحوصات العقيمة في USP <71> و <797>.'
            : 'يحمي المحللين من الأبخرة العضوية والأحماض القوية وفق معايير ASHRAE 110 و OSHA.',
          compendialEn: isLaminar
            ? 'Maintains ISO Class 5 (Grade A) aseptic zone required for USP <71> sterility testing.'
            : 'Protects analysts from volatile solvents and acid vapors per ASHRAE 110 safety standards.',
          compendialRef: isLaminar ? 'ISO 14644-1 / USP <71>' : 'ASHRAE 110 / EN 14175',
        },
        {
          id: 'hood_sash',
          code: 'M2',
          nameAr: 'الباب الزجاجي المنزلق المقسى (Sash)',
          nameEn: 'Tempered Safety Sliding Glass Sash',
          explodeOffset: [0, -16],
          matchKeywords: ['sash', 'glass', 'window', 'door', 'shield'],
          engineeringAr: 'زجاج أمان مقسى مائل يقلل الانعكاسات ويحجز الرذاذ مع إنذار صوتي عند تجاوز ارتفاع العمل الآمن.',
          engineeringEn: 'Angled laminated safety glass sash with height limit alarm containing splashes and vapors.',
          compendialAr: 'يضمن استقرار حاجز الاحتواء الهوائي أثناء تحضير العينات والمذيبات الخطرة.',
          compendialEn: 'Preserves aerodynamic containment barrier during hazardous reagent preparation.',
          compendialRef: 'EN 14175 / NSF 49',
        },
        {
          id: 'hood_deck',
          code: 'M3',
          nameAr: 'سطح العمل المقاوم للأحماض والخدمات',
          nameEn: 'Epoxy / 316L Work Deck & Utilities',
          explodeOffset: [-38, 16],
          matchKeywords: ['deck', 'surface', 'work', 'chamber', 'epoxy'],
          engineeringAr: 'سطح عمل من الإيبوكسي الكيميائي أو الفولاذ 316L بحافة مانعة للانسكاب ومخارج غاز وكهرباء.',
          engineeringEn: 'Chemical-resistant epoxy or 316L stainless deck with spill-containment lip and utility ports.',
          compendialAr: 'سهل التنظيف والتعقيم ويمنع تراكم الرواسب الكيميائية أو الميكروبية.',
          compendialEn: 'Supports validated sanitization and resists corrosive reagent degradation.',
          compendialRef: 'GMP Cleanroom Standards',
        },
        {
          id: 'hood_base',
          code: 'M4',
          nameAr: 'خزانة القاعدة ومراقب سرعة الهواء',
          nameEn: 'Base Support Cabinet & Airflow Monitor',
          explodeOffset: [34, 34],
          matchKeywords: ['cabinet', 'base', 'monitor', 'controller', 'storage'],
          engineeringAr: 'خزانة تخزين مهواة للأحماض أو المذيبات مع مؤشر رقمي فوري لسرعة السحب والضغط التفاضلي.',
          engineeringEn: 'Ventilated chemical base cabinet paired with a digital face-velocity and pressure monitor.',
          compendialAr: 'يؤكد جاهزية الاحتواء المستمرة قبل بدء أي إجراء مخبري عالي الخطورة.',
          compendialEn: 'Continuously verifies containment readiness prior to analytical sample preparation.',
          compendialRef: 'ISO 14644 / OSHA 29 CFR',
        },
      ],
    };
  }

  if (instrumentId === 'generic_centrifuge') {
    return {
      variant: 'centrifuge',
      modules: [
        {
          id: 'cen_lid',
          code: 'M1',
          nameAr: 'الغطاء المدرع وقفل الأمان الكهرومغناطيسي',
          nameEn: 'Armored Lid & Safety Interlock',
          explodeOffset: [0, -52],
          matchKeywords: ['lid', 'cover', 'lock', 'interlock', 'safety'],
          engineeringAr: 'غطاء فولاذي مع قفل أمان مزدوج يمنع الفتح طالما الدوار في حالة حركة.',
          engineeringEn: 'Reinforced steel lid with dual electromagnetic interlock preventing access during rotation.',
          compendialAr: 'يحمي المشغل من هباء العينات البيولوجية أو كسر الأنابيب عند سرعات RCF العالية.',
          compendialEn: 'Contains bio-aerosols and tube ruptures at high relative centrifugal force (RCF).',
          compendialRef: 'IEC 61010-2-020',
        },
        {
          id: 'cen_rotor',
          code: 'M2',
          nameAr: 'الدوار الموازن وحوامل الأنابيب (Rotor)',
          nameEn: 'Fixed-Angle / Swing-Out Rotor Assembly',
          explodeOffset: [-34, -14],
          matchKeywords: ['rotor', 'bucket', 'tube', 'chamber'],
          engineeringAr: 'دوار ألومنيوم عالي القوة أو تيتانيوم مصمم لتحمل قوى طرد تتجاوز 20,000 ×g مع كاشف عدم توازن.',
          engineeringEn: 'Aerospace-grade aluminum rotor rated above 20,000 ×g with automatic imbalance detection.',
          compendialAr: 'يفصل الراسب عن الطافي بوضوح في تحضير عينات HPLC والفحوصات السريرية.',
          compendialEn: 'Delivers clean supernatant clarification for HPLC extraction and clinical plasma separation.',
          compendialRef: 'ISO 15189 / GLP',
        },
        {
          id: 'cen_motor',
          code: 'M3',
          nameAr: 'محرك الدفع المباشر ووحدة التبريد',
          nameEn: 'Brushless Drive Motor & Refrigeration',
          explodeOffset: [0, 30],
          matchKeywords: ['motor', 'drive', 'cooling', 'compressor', 'chassis'],
          engineeringAr: 'محرك عديم الفحمات هادئ الدوران مع نظام تبريد يحافظ على حرارة العينات الحساسة (4°C).',
          engineeringEn: 'Maintenance-free brushless induction motor with refrigeration maintaining thermally labile samples at 4°C.',
          compendialAr: 'يمنع تحلل البروتينات أو المواد الفعالة الحساسة للحرارة أثناء الطرد المركزي.',
          compendialEn: 'Prevents thermal degradation of proteins and labile APIs during high-speed runs.',
          compendialRef: 'GLP / USP <1058>',
        },
        {
          id: 'cen_console',
          code: 'M4',
          nameAr: 'لوحة ضبط السرعة (RPM/RCF) والزمن',
          nameEn: 'RPM/RCF & Timer Digital Console',
          explodeOffset: [44, 18],
          matchKeywords: ['display', 'panel', 'controller', 'screen'],
          engineeringAr: 'واجهة رقمية للتحويل التلقائي بين RPM وقوة الطرد النسبية (×g) وضبط منحنيات التسارع والفرملة.',
          engineeringEn: 'Digital interface auto-converting RPM to RCF (×g) with programmable acceleration/braking ramps.',
          compendialAr: 'يضمن توحيد معايير تحضير العينات بين مختلف الدفعات والمختبرات.',
          compendialEn: 'Standardizes centrifugal separation protocols across analysts and instruments.',
          compendialRef: 'GLP / ISO 17025',
        },
      ],
    };
  }

  if (instrumentId === 'generic_rotary_evaporator') {
    return {
      variant: 'rotavap',
      modules: [
        {
          id: 'rot_condenser',
          code: 'M1',
          nameAr: 'المكثف الزجاجي الحلزوني ومجمع المذيب',
          nameEn: 'Spiral Borosilicate Condenser & Receiving Flask',
          explodeOffset: [-44, -36],
          matchKeywords: ['condenser', 'coil', 'receiving', 'glass', 'vacuum'],
          engineeringAr: 'مكثف زجاجي مزدوج اللفائف بمساحة تبادل حراري كبيرة لتكثيف أبخرة المذيبات تحت التفريغ.',
          engineeringEn: 'High-surface-area spiral borosilicate condenser recovering evaporated solvent vapors under vacuum.',
          compendialAr: 'يضمن استرداداً فعالاً للمذيبات العضوية ويمنع تلوث هواء المختبر.',
          compendialEn: 'Maximizes solvent recovery efficiency while minimizing laboratory vapor emissions.',
          compendialRef: 'GLP Solvent Recovery',
        },
        {
          id: 'rot_drive',
          code: 'M2',
          nameAr: 'محرك التدوير والذراع الرافعة ومانع التفريغ',
          nameEn: 'Rotation Drive, Motorized Lift & PTFE Seal',
          explodeOffset: [16, -46],
          matchKeywords: ['motor', 'lift', 'seal', 'drive', 'tower'],
          engineeringAr: 'محرك تدوير مضبوط مع مانع تسرب PTFE مقاوم للمذيبات ورافعة أمان تلقائية عند انقطاع الكهرباء.',
          engineeringEn: 'Variable-speed rotation head with chemical-resistant PTFE vacuum seal and auto-safety lift.',
          compendialAr: 'يحافظ على تفريغ ثابت يمنع فوران العينة المفاجئ (Bumping) وفقدان المادة الفعالة.',
          compendialEn: 'Maintains stable vacuum pressure to eliminate sample bumping and analyte loss.',
          compendialRef: 'GLP Sample Concentration',
        },
        {
          id: 'rot_flask',
          code: 'M3',
          nameAr: 'دورق التبخير الدوار (Evaporating Flask)',
          nameEn: 'Rotating Evaporating Flask',
          explodeOffset: [46, -6],
          matchKeywords: ['flask', 'evaporating', 'sample', 'vapor'],
          engineeringAr: 'دورق كمثري يدور باستمرار لتكوين طبقة رقيقة من المحلول ترفع سرعة التبخير بدرجات حرارة منخفضة.',
          engineeringEn: 'Pear-shaped rotating flask forming a thin liquid film for gentle, low-temperature evaporation.',
          compendialAr: 'يحمي المركبات الحساسة للحرارة أثناء تركيز المستخلصات الدوائية والغذائية.',
          compendialEn: 'Protects thermolabile compounds during pharmaceutical and food extract concentration.',
          compendialRef: 'USP Sample Prep',
        },
        {
          id: 'rot_bath',
          code: 'M4',
          nameAr: 'حمام التسخين الرقمي والقاعدة',
          nameEn: 'Digital Heating Bath & Base Console',
          explodeOffset: [0, 32],
          matchKeywords: ['bath', 'heater', 'base', 'controller'],
          engineeringAr: 'حمام مائي/زيتي مضبوط حرارياً بدقة مع حماية ضد الجفاف وشاشة عرض للحرارة وسرعة الدوران.',
          engineeringEn: 'Precision digital water/oil heating bath with dry-run shutoff and temperature/RPM display.',
          compendialAr: 'يؤمّن حرارة تبخير مستقرة وقابلة للتكرار لكل تحضير عينة.',
          compendialEn: 'Delivers reproducible, thermally controlled evaporation across preparation batches.',
          compendialRef: 'GLP / ISO 17025',
        },
      ],
    };
  }

  // General Benchtop Sample Prep / Filtration / Ultrapure Water / Ultrasonic / SPE / Mixer
  return {
    variant: 'bench_prep',
    modules: [
      {
        id: 'prep_base',
        code: 'M1',
        nameAr: 'الهيكل الرئيسي ومصدر الطاقة الميكانيكي',
        nameEn: 'Main Benchtop Chassis & Drive Core',
        explodeOffset: [0, 32],
        matchKeywords: ['chassis', 'base', 'motor', 'pump', 'transducer'],
        engineeringAr: 'هيكل مخبري مقاوم للمذيبات والأحماض يضم وحدة التشغيل (مضخة فراغية، محول أمواج فوق صوتية، أو محرك).',
        engineeringEn: 'Chemical-resistant benchtop enclosure housing the vacuum pump, ultrasonic transducer, or drive assembly.',
        compendialAr: 'يضمن جاهزية وموثوقية خطوة تحضير العينة أو تنقية الماء قبل التحليل الآلي.',
        compendialEn: 'Ensures repeatable sample conditioning, filtration, or water purification prior to instrumental analysis.',
        compendialRef: 'USP <1231> / GLP',
      },
      {
        id: 'prep_chamber',
        code: 'M2',
        nameAr: 'حجرة المعالجة / وحدة الخراطيش والترشيح',
        nameEn: 'Processing Chamber / Cartridges & Manifold',
        explodeOffset: [-42, -18],
        matchKeywords: ['chamber', 'tank', 'manifold', 'cartridge', 'filter', 'vessel', 'column'],
        engineeringAr: 'حوض فولاذي 316L أو خراطيش تنقية/استخلاص (SPE / RO-EDI) لإزالة الشوائب والفقاعات من الوسط السائل.',
        engineeringEn: '316L stainless tank, SPE cartridge rack, or RO/EDI purification cartridges conditioning liquids.',
        compendialAr: 'يزيل الجسيمات والأيونات والمواد المتداخلة لحماية أعمدة HPLC/LC-MS ورفع دقة القياس.',
        compendialEn: 'Removes particulates, ions, and matrix interferences to protect downstream analytical columns.',
        compendialRef: 'USP <1231> / ASTM Type I',
      },
      {
        id: 'prep_head',
        code: 'M3',
        nameAr: 'موزع الصرف / الغطاء العلوي ومنظم الضغط',
        nameEn: 'Dispensing Head / Cover & Vacuum Gauge',
        explodeOffset: [0, -48],
        matchKeywords: ['lid', 'cover', 'dispenser', 'gauge', 'valve', 'head'],
        engineeringAr: 'مقبض صرف دقيق أو غطاء مانع للرذاذ مزود بمقياس ضغط أو صمام تحكم بالتدفق.',
        engineeringEn: 'Precision dispensing arm or anti-splash lid paired with a calibrated vacuum/flow control valve.',
        compendialAr: 'يضمن دقة الحجم أو ضغط الترشيح ومنع إعادة التلوث الجوي للماء أو المذيب.',
        compendialEn: 'Maintains controlled flow/vacuum rates and prevents airborne recontamination.',
        compendialRef: 'GLP / USP <645>',
      },
      {
        id: 'prep_display',
        code: 'M4',
        nameAr: 'لوحة التحكم الرقمية والمؤشرات',
        nameEn: 'Digital Control Panel & Status Readout',
        explodeOffset: [46, 16],
        matchKeywords: ['display', 'panel', 'controller', 'screen', 'timer'],
        engineeringAr: 'واجهة تحكم رقمية لضبط الزمن والحرارة والمقاومية (18.2 MΩ·cm) مع تنبيهات صيانة المرشحات.',
        engineeringEn: 'Digital console monitoring timer, temperature, or 18.2 MΩ·cm resistivity with filter replacement alerts.',
        compendialAr: 'يوثق جودة الماء أو شروط التحضير لضمان سلامة السلسلة التحليلية.',
        compendialEn: 'Verifies reagent quality and preparation parameters across the analytical workflow.',
        compendialRef: 'USP <1231> Water for Pharma',
      },
    ],
  };
}

export const IsoSamplePrepSvg: React.FC<IsometricBlueprintProps> = ({
  instrumentId,
  isDarkMode,
  isExploded,
  selectedModuleId,
  onSelectModule,
  onModulesReady,
}) => {
  const pal = getIsoPalette(isDarkMode);
  const { variant, modules } = useMemo(() => getSamplePrepModules(instrumentId), [instrumentId]);

  useEffect(() => {
    onModulesReady?.(modules);
  }, [modules, onModulesReady]);

  const strokeFor = (id: string) => (selectedModuleId === id ? '#0D9488' : pal.stroke);
  const swFor = (id: string) => (selectedModuleId === id ? 2.2 : 1.25);
  const ox = 320;
  const oy = 365;

  if (variant === 'hood') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Containment Cabinet Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="hood" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        {/* M4: Base Cabinet */}
        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(116, 62, 34, ox, oy)}>
          <IsoBox x={-108} y={-68} z={0} w={216} d={136} h={74} topFill="url(#hood-body-top)" leftFill="url(#hood-body-left)" rightFill="url(#hood-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={-96} y={68} z={10} w={90} h={54} fill={pal.metalLeft} stroke={pal.strokeSoft} strokeWidth={1} originX={ox} originY={oy} />
          <IsoFrontPanel x={6} y={68} z={10} w={90} h={54} fill={pal.metalLeft} stroke={pal.strokeSoft} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M3: Work Deck & Rear Chamber */}
        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-114, 48, 92, ox, oy)}>
          <IsoBox x={-110} y={-70} z={74} w={220} d={140} h={14} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
          <IsoBox x={-106} y={-68} z={88} w={212} d={22} h={114} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M2: Safety Glass Sash Enclosure */}
        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(112, 66, 152, ox, oy)}>
          <IsoBox x={-104} y={-44} z={88} w={208} d={110} h={114} topFill="url(#hood-glass-grad)" leftFill="url(#hood-glass-grad)" rightFill="url(#hood-glass-grad)" stroke={selectedModuleId === m2.id ? '#0D9488' : pal.glassStroke} strokeWidth={selectedModuleId === m2.id ? 2.2 : 1.25} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M1: HEPA / Exhaust Plenum */}
        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(54, -46, 256, ox, oy)}>
          <IsoBox x={-108} y={-68} z={204} w={216} d={136} h={42} topFill="url(#hood-body-top)" leftFill="url(#hood-body-left)" rightFill="url(#hood-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={-86} y={68} z={214} w={84} h={22} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.1} originX={ox} originY={oy} />
          <IsoCylinder cx={0} cy={-16} z={246} r={24} h={24} bodyFill="url(#hood-metal-cyl)" topFill={pal.darkTop} stroke={strokeFor(m1.id)} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  if (variant === 'centrifuge') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Laboratory Centrifuge Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="cen" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-114, 48, 38, ox, oy)}>
          <IsoBox x={-108} y={-84} z={0} w={216} d={168} h={86} topFill="url(#cen-body-top)" leftFill="url(#cen-body-left)" rightFill="url(#cen-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-82, -20, 128, ox, oy)}>
          <IsoCylinder cx={0} cy={-14} z={86} r={58} h={26} bodyFill={pal.darkLeft} topFill={pal.metalTop} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={0} cy={-14} z={112} r={14} h={14} bodyFill="url(#cen-accent-grad)" topFill="#2DD4BF" stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(78, -56, 168, ox, oy)}>
          <IsoBox x={-104} y={-80} z={128} w={208} d={152} h={28} topFill="url(#cen-body-top)" leftFill="url(#cen-body-left)" rightFill="url(#cen-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={0} cy={-10} z={156} r={24} h={4} bodyFill="url(#cen-glass-grad)" topFill="url(#cen-glass-grad)" stroke={pal.glassStroke} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(108, 86, 46, ox, oy)}>
          <IsoBox x={-86} y={84} z={0} w={172} d={34} h={52} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={-68} y={118} z={12} w={136} h={28} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  if (variant === 'rotavap') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Rotary Evaporator Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="rot" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(118, 48, 36, ox, oy)}>
          <IsoBox x={-110} y={-68} z={0} w={220} d={136} h={24} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={56} cy={4} z={24} r={44} h={42} bodyFill="url(#rot-body-left)" topFill={pal.metalTop} stroke={strokeFor(m4.id)} strokeWidth={1.2} originX={ox} originY={oy} />
          <IsoFrontPanel x={-94} y={68} z={4} w={84} h={16} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(26, -54, 198, ox, oy)}>
          <IsoBox x={-26} y={-54} z={24} w={36} d={36} h={164} topFill="url(#rot-body-top)" leftFill="url(#rot-body-left)" rightFill="url(#rot-body-right)" stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          <IsoBox x={-18} y={-32} z={138} w={74} d={46} h={38} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m2.id)} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-96, -12, 186, ox, oy)}>
          <IsoCylinder cx={-68} cy={-8} z={104} r={22} h={108} bodyFill="url(#rot-glass-grad)" topFill={pal.topLight} stroke={selectedModuleId === m1.id ? '#0D9488' : pal.glassStroke} strokeWidth={selectedModuleId === m1.id ? 2.1 : 1.25} originX={ox} originY={oy} />
          <IsoCylinder cx={-68} cy={-8} z={42} r={28} h={42} bodyFill="url(#rot-glass-grad)" topFill={pal.accentSoft} stroke={strokeFor(m1.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(98, 22, 114, ox, oy)}>
          <IsoCylinder cx={56} cy={4} z={74} r={30} h={48} bodyFill="url(#rot-glass-grad)" topFill={pal.accent} stroke={selectedModuleId === m3.id ? '#0D9488' : pal.glassStroke} strokeWidth={selectedModuleId === m3.id ? 2.1 : 1.25} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  // Benchtop Sample Prep / Filtration / Ultrapure Water / Ultrasonic
  const [m1, m2, m3, m4] = modules;
  return (
    <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Sample Preparation Instrument Isometric Blueprint">
      <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="prep" />
      <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

      <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-108, 56, 26, ox, oy)}>
        <IsoBox x={-106} y={-72} z={0} w={212} d={144} h={52} topFill="url(#prep-body-top)" leftFill="url(#prep-body-left)" rightFill="url(#prep-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-92, -24, 128, ox, oy)}>
        <IsoBox x={-96} y={-62} z={54} w={116} d={124} h={98} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
        <IsoCylinder cx={-56} cy={0} z={152} r={16} h={34} bodyFill="url(#prep-glass-grad)" topFill={pal.accent} stroke={pal.glassStroke} strokeWidth={1.1} originX={ox} originY={oy} />
        <IsoCylinder cx={-16} cy={0} z={152} r={16} h={34} bodyFill="url(#prep-glass-grad)" topFill={pal.accent} stroke={pal.glassStroke} strokeWidth={1.1} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(0, -56, 206, ox, oy)}>
        <IsoBox x={-98} y={-64} z={188} w={120} d={128} h={16} topFill="url(#prep-body-top)" leftFill="url(#prep-body-left)" rightFill="url(#prep-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(108, 44, 118, ox, oy)}>
        <IsoBox x={26} y={-62} z={54} w={74} d={124} h={118} topFill="url(#prep-body-top)" leftFill="url(#prep-body-left)" rightFill="url(#prep-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
        <IsoFrontPanel x={34} y={62} z={98} w={58} h={52} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
      </IsoModuleGroup>
    </svg>
  );
};
