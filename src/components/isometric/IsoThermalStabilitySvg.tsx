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

function getThermalModules(instrumentId: string): {
  variant: 'chamber' | 'digestion';
  modules: IsoModuleSpec[];
} {
  if (
    instrumentId === 'generic_dumas_analyzer' ||
    instrumentId === 'generic_kjeldahl_system' ||
    instrumentId === 'generic_microwave_digester' ||
    instrumentId === 'generic_soxhlet_fat_extractor' ||
    instrumentId === 'generic_fiber_analyzer' ||
    instrumentId === 'generic_rancimat_stability'
  ) {
    return {
      variant: 'digestion',
      modules: [
        {
          id: 'dig_block',
          code: 'M1',
          nameAr: 'كتلة الهضم / التسخين عالي القدرة',
          nameEn: 'High-Power Digestion / Heating Cavity',
          explodeOffset: [0, 32],
          matchKeywords: ['heater', 'block', 'cavity', 'magnetron', 'furnace', 'base'],
          engineeringAr: 'كتلة تسخين غرافيتية أو حجرة ميكروويف فولاذية محمية لتفكيك المصفوفة العضوية بسرعة وتجانس.',
          engineeringEn: 'Graphite heating block or shielded microwave cavity delivering uniform high-temperature matrix digestion.',
          compendialAr: 'يحقق الهضم التام للعينات لتحليل النيتروجين/البروتين أو المعادن الثقيلة وفق USP <233> و AOAC.',
          compendialEn: 'Ensures complete sample mineralization for nitrogen/protein or USP <233> elemental assays.',
          compendialRef: 'USP <233> / USP <461> / AOAC',
        },
        {
          id: 'dig_vessels',
          code: 'M2',
          nameAr: 'دوار الأوعية المضغوطة (PTFE / Borosilicate)',
          nameEn: 'Pressurized Vessel Rotor & Digestion Tubes',
          explodeOffset: [-42, -16],
          matchKeywords: ['vessel', 'tube', 'rotor', 'carousel', 'flask'],
          engineeringAr: 'أوعية تفلون عالية الضغط أو أنابيب هضم زجاجية تتحمل الأحماض المركزة ودرجات الحرارة العالية.',
          engineeringEn: 'High-pressure PTFE vessels or borosilicate digestion tubes engineered for concentrated mineral acids.',
          compendialAr: 'يمنع فقدان العناصر المتطايرة (كالزئبق والزرنيخ) أثناء الهضم الحمضي المغلق.',
          compendialEn: 'Prevents loss of volatile analytes (Hg, As, Se) during closed-vessel acid digestion.',
          compendialRef: 'USP <233> Closed-Vessel Digestion',
        },
        {
          id: 'dig_scrubber',
          code: 'M3',
          nameAr: 'برج التكثيف وسحب الأبخرة الحمضية',
          nameEn: 'Acid Fume Scrubber & Condenser Manifold',
          explodeOffset: [0, -50],
          matchKeywords: ['scrubber', 'condenser', 'exhaust', 'manifold', 'distillation'],
          engineeringAr: 'منظومة سحب وتعديل أبخرة الأحماض أو تقطير الأمونيا مع صمامات تنفيس أمان آلية.',
          engineeringEn: 'Acid fume neutralization manifold and distillation condenser with automatic pressure relief valves.',
          compendialAr: 'يضمن سلامة المختبر ويمنع التآكل الحمضي للأجهزة الحساسة المجاورة.',
          compendialEn: 'Ensures laboratory safety and prevents corrosive vapor exposure to surrounding equipment.',
          compendialRef: 'AOAC / EPA 3052',
        },
        {
          id: 'dig_console',
          code: 'M4',
          nameAr: 'وحدة مراقبة الضغط والحرارة (PID)',
          nameEn: 'Thermal & Pressure PID Controller',
          explodeOffset: [46, 16],
          matchKeywords: ['controller', 'sensor', 'display', 'screen', 'pid'],
          engineeringAr: 'متحكم رقمي يراقب الحرارة والضغط لحظياً داخل كل وعاء ويطبق منحنيات تسخين متعددة المراحل.',
          engineeringEn: 'Real-time IR/fiber-optic thermal and pressure controller running multi-stage digestion ramps.',
          compendialAr: 'يوثق اكتمال دورة الهضم ويوفر إنذار إيقاف آلي عند تجاوز حدود الأمان.',
          compendialEn: 'Logs complete digestion temperature/pressure profiles with automated safety shutoff.',
          compendialRef: 'ISO 17025 / USP <233>',
        },
      ],
    };
  }

  // Stability Chamber / Autoclave / Oven / Incubator / Furnace / Pharma Fridge
  return {
    variant: 'chamber',
    modules: [
      {
        id: 'ch_housing',
        code: 'M1',
        nameAr: 'الهيكل المعزول حرارياً وغرفة الفولاذ 316L',
        nameEn: 'Insulated Cabinet & 316L Inner Chamber',
        explodeOffset: [-34, 24],
        matchKeywords: ['chamber', 'cabinet', 'insulation', 'housing', 'oven', 'furnace', 'autoclave'],
        engineeringAr: 'جدران مزدوجة معزولة حرارياً مع حجرة داخلية من الفولاذ المقاوم للصدأ بزوايا دائرية سهلة التعقيم.',
        engineeringEn: 'Double-wall thermally insulated cabinet with coved-corner 316L stainless chamber for uniform heating.',
        compendialAr: 'يحقق التجانس الحراري المطلوب لاختبارات الثباتية ICH Q1A(R2) أو التعقيم البخاري USP <1229>.',
        compendialEn: 'Delivers spatial thermal uniformity required for ICH Q1A(R2) stability or USP <1229> sterilization.',
        compendialRef: 'ICH Q1A(R2) / USP <1229>',
      },
      {
        id: 'ch_shelves',
        code: 'M2',
        nameAr: 'الرفوف المثقبة لتدوير الهواء القسري',
        nameEn: 'Perforated Airflow Shelves & Sample Racks',
        explodeOffset: [0, -18],
        matchKeywords: ['shelf', 'rack', 'tray', 'airflow', 'fan', 'baffle'],
        engineeringAr: 'رفوف فولاذية مثقبة تسمح بمرور الهواء أو البخار حول جميع العينات دون تكوّن بقع ساخنة أو باردة.',
        engineeringEn: 'Perforated stainless shelves promoting forced-air or steam circulation with zero cold spots.',
        compendialAr: 'يضمن تطابق ظروف التعرض الحراري والرطوبي لجميع نقاط التخريط الحراري (Thermal Mapping).',
        compendialEn: 'Maintains uniform temperature/humidity across every thermal-mapping qualification probe.',
        compendialRef: 'WHO / ICH Q1A(R2)',
      },
      {
        id: 'ch_door',
        code: 'M3',
        nameAr: 'الباب المحكم والزجاج الداخلي للمعاينة',
        nameEn: 'Sealed Gasket Door & Observation Window',
        explodeOffset: [46, 26],
        matchKeywords: ['door', 'gasket', 'seal', 'glass', 'window', 'lock'],
        engineeringAr: 'باب محكم الإغلاق بحشوة سيليكونية مقاومة للحرارة ونافذة زجاجية لفحص العينات دون كسر التوازن الحراري.',
        engineeringEn: 'Silicone-gasketed door with heated viewing window allowing inspection without disturbing chamber equilibrium.',
        compendialAr: 'يمنع تقلبات الرطوبة النسبية (±2% RH) أو فقدان الضغط أثناء التعقيم.',
        compendialEn: 'Prevents humidity excursions (±2% RH) and guarantees pressure integrity during sterilization.',
        compendialRef: 'ICH Q1A(R2) / USP <1229.1>',
      },
      {
        id: 'ch_pid',
        code: 'M4',
        nameAr: 'وحدة التحكم PID والترطيب / البخار',
        nameEn: 'PID Controller, Steam & Humidity Manifold',
        explodeOffset: [0, -52],
        matchKeywords: ['controller', 'pid', 'humidity', 'steam', 'heater', 'display', 'sensor'],
        engineeringAr: 'وحدة تحكم PID مزدوجة الحساسات مع مولد بخار نقي ونظام إنذار وتسجيل مستمر لدرجة الحرارة والرطوبة.',
        engineeringEn: 'Dual-sensor PID controller with clean steam/humidity generator and continuous audit data logger.',
        compendialAr: 'يضمن الامتثال الكامل لتسجيل الانحرافات والتأهيل التشغيلي والأدائي (OQ/PQ).',
        compendialEn: 'Ensures continuous excursion logging and OQ/PQ thermal qualification compliance.',
        compendialRef: '21 CFR Part 11 / ICH Q1A',
      },
    ],
  };
}

export const IsoThermalStabilitySvg: React.FC<IsometricBlueprintProps> = ({
  instrumentId,
  isDarkMode,
  isExploded,
  selectedModuleId,
  onSelectModule,
  onModulesReady,
}) => {
  const pal = getIsoPalette(isDarkMode);
  const { variant, modules } = useMemo(() => getThermalModules(instrumentId), [instrumentId]);

  useEffect(() => {
    onModulesReady?.(modules);
  }, [modules, onModulesReady]);

  const strokeFor = (id: string) => (selectedModuleId === id ? '#0D9488' : pal.stroke);
  const swFor = (id: string) => (selectedModuleId === id ? 2.2 : 1.25);
  const ox = 320;
  const oy = 365;

  if (variant === 'digestion') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Digestion & Extraction Unit Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="dig" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-114, 52, 34, ox, oy)}>
          <IsoBox x={-110} y={-70} z={0} w={220} d={140} h={64} topFill="url(#dig-body-top)" leftFill="url(#dig-body-left)" rightFill="url(#dig-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-84, -22, 134, ox, oy)}>
          {[
            [-64, -24], [-22, -24], [20, -24],
            [-64, 22], [-22, 22], [20, 22],
          ].map(([vx, vy], i) => (
            <IsoCylinder key={i} cx={vx} cy={vy} z={64} r={14} h={74} bodyFill="url(#dig-glass-grad)" topFill={pal.accent} stroke={strokeFor(m2.id)} strokeWidth={1.1} originX={ox} originY={oy} />
          ))}
        </IsoModuleGroup>

        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-22, -52, 206, ox, oy)}>
          <IsoBox x={-86} y={-48} z={146} w={132} d={96} h={28} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={-20} cy={-10} z={174} r={18} h={32} bodyFill="url(#dig-metal-cyl)" topFill={pal.darkTop} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(116, 46, 118, ox, oy)}>
          <IsoBox x={48} y={-64} z={64} w={60} d={128} h={102} topFill="url(#dig-body-top)" leftFill="url(#dig-body-left)" rightFill="url(#dig-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={56} y={64} z={96} w={44} h={54} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  // Stability Chamber / Autoclave / Oven / Incubator / Furnace
  const [m1, m2, m3, m4] = modules;
  return (
    <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Thermal & Stability Chamber Isometric Blueprint">
      <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="ch" />
      <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

      {/* M1: Insulated Cabinet Body */}
      <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-104, 34, 96, ox, oy)}>
        <IsoBox x={-96} y={-74} z={0} w={192} d={126} h={206} topFill="url(#ch-body-top)" leftFill="url(#ch-body-left)" rightFill="url(#ch-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
      </IsoModuleGroup>

      {/* M2: Internal Perforated Shelves (Visible inside cavity) */}
      <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-88, -14, 152, ox, oy)}>
        <IsoFrontPanel x={-80} y={52} z={24} w={160} h={158} fill={pal.darkLeft} stroke={strokeFor(m2.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        {[64, 108, 152].map((sz) => (
          <IsoBox key={sz} x={-76} y={-52} z={sz} w={152} d={100} h={6} topFill={pal.metalTop} leftFill={pal.accent} rightFill={pal.metalRight} stroke={strokeFor(m2.id)} strokeWidth={1} originX={ox} originY={oy} />
        ))}
      </IsoModuleGroup>

      {/* M3: Sealed Glazed Door */}
      <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(104, 72, 104, ox, oy)}>
        <IsoBox x={-94} y={54} z={8} w={188} d={16} h={194} topFill="url(#ch-body-top)" leftFill="url(#ch-body-left)" rightFill="url(#ch-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        <IsoFrontPanel x={-74} y={70} z={30} w={148} h={148} fill="url(#ch-glass-grad)" stroke={selectedModuleId === m3.id ? '#0D9488' : pal.glassStroke} strokeWidth={1.25} originX={ox} originY={oy} />
      </IsoModuleGroup>

      {/* M4: Top PID Control & Steam/Humidity Head */}
      <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(78, -42, 246, ox, oy)}>
        <IsoBox x={-96} y={-74} z={208} w={192} d={142} h={42} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
        <IsoFrontPanel x={-74} y={68} z={216} w={88} h={26} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        <IsoFrontPanel x={24} y={68} z={220} w={50} h={18} fill={pal.metalLeft} stroke={pal.amber} strokeWidth={1} originX={ox} originY={oy} />
      </IsoModuleGroup>
    </svg>
  );
};
