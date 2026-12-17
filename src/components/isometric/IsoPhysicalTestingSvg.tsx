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

function getPhysicalModules(instrumentId: string): {
  variant: 'dissolution' | 'tablet_mech' | 'metrology';
  modules: IsoModuleSpec[];
} {
  if (
    instrumentId === 'generic_dissolution' ||
    instrumentId === 'generic_franz_diffusion_tester' ||
    instrumentId === 'generic_jar_tester'
  ) {
    return {
      variant: 'dissolution',
      modules: [
        {
          id: 'phys_bath',
          code: 'M1',
          nameAr: 'الحمام المائي الحراري (37.0 ± 0.5°C)',
          nameEn: 'Thermostatic Acrylic Water Bath',
          explodeOffset: [0, 30],
          matchKeywords: ['bath', 'heater', 'water_bath', 'circulator', 'chassis'],
          engineeringAr: 'حوض أكريليك شفاف عازل حرارياً مع مضخة تدوير وسخان مضبوط بدقة للحفاظ على درجة حرارة الجسم الفسيولوجية.',
          engineeringEn: 'Insulated acrylic water bath with precision circulation heater maintaining 37.0 ± 0.5°C across all vessels.',
          compendialAr: 'يحقق الشرط الحراري الإلزامي لاختبارات التحرر الدوائي وفق USP <711> و EP 2.9.3.',
          compendialEn: 'Satisfies strict USP <711> and EP 2.9.3 thermal uniformity for drug release testing.',
          compendialRef: 'USP <711> Dissolution',
        },
        {
          id: 'phys_vessels',
          code: 'M2',
          nameAr: 'مصفوفة أوعية الانحلال الزجاجية (6 Vessels)',
          nameEn: 'Borosilicate 1 L Dissolution Vessel Array',
          explodeOffset: [-42, -4],
          matchKeywords: ['vessel', 'beaker', 'glass', 'chamber', 'cell'],
          engineeringAr: 'ستة أوعية زجاجية نصف كروية القاع بسعة 1000 مل ممركزة بدقة لمنع الاضطراب الهيدروديناميكي.',
          engineeringEn: 'Six hemispherical-bottom 1000 mL borosilicate vessels centered within ±2 mm to prevent hydrodynamic vortexing.',
          compendialAr: 'يضمن تجانس سرعة التحرر الدوائي (Q-Value) ومنع تشتت النتائج بين الأقراص.',
          compendialEn: 'Ensures consistent drug release profiles (Q-value) and low vessel-to-vessel RSD.',
          compendialRef: 'USP <711> Apparatus I / II',
        },
        {
          id: 'phys_drive',
          code: 'M3',
          nameAr: 'رأس الدوران الآلي والمجاديف / السلال',
          nameEn: 'Motorized Drive Head & Paddles / Baskets',
          explodeOffset: [0, -54],
          matchKeywords: ['paddle', 'basket', 'shaft', 'spindle', 'drive', 'head', 'motor'],
          engineeringAr: 'رأس رفع آلي يحمل ستة محاور فولاذية (Apparatus I/II) بدقة دوران ±1 RPM وارتفاع مضبوط 25 مم.',
          engineeringEn: 'Motorized lift head driving six precision shafts (Apparatus I/II) at ±1 RPM and 25 ± 2 mm clearance.',
          compendialAr: 'يحقق المعايرة الميكانيكية (PVT) والانحراف المحوري (Wobble ≤ 1.0 mm) المطلوب دستورياً.',
          compendialEn: 'Complies with USP Mechanical Calibration and Performance Verification Testing (PVT).',
          compendialRef: 'USP <711> / ASTM E2503',
        },
        {
          id: 'phys_console',
          code: 'M4',
          nameAr: 'وحدة التحكم الرقمية وسحب العينات',
          nameEn: 'Digital Control & Sampling Console',
          explodeOffset: [46, 20],
          matchKeywords: ['controller', 'display', 'sampling', 'manifold', 'workstation'],
          engineeringAr: 'شاشة تحكم تبرمج السرعة ودرجة الحرارة وأزمنة سحب العينات مع توثيق إلكتروني للدفعة.',
          engineeringEn: 'Digital touchscreen programming RPM, bath temperature, and automated sampling intervals.',
          compendialAr: 'يوفر سجلات تدقيق متوافقة مع ممارسات التصنيع الجيد (GMP).',
          compendialEn: 'Generates GMP-compliant batch dissolution logs and time-point verification.',
          compendialRef: 'USP <711> / 21 CFR Part 11',
        },
      ],
    };
  }

  if (
    instrumentId === 'generic_hardness' ||
    instrumentId === 'generic_friability' ||
    instrumentId === 'generic_disintegration' ||
    instrumentId === 'generic_texture_analyzer' ||
    instrumentId === 'generic_torque_seal_tester'
  ) {
    return {
      variant: 'tablet_mech',
      modules: [
        {
          id: 'mech_base',
          code: 'M1',
          nameAr: 'الهيكل المعدني ومنصة التثبيت',
          nameEn: 'Rigid Frame & Sample Platen',
          explodeOffset: [0, 32],
          matchKeywords: ['base', 'chassis', 'frame', 'platen', 'housing'],
          engineeringAr: 'هيكل فولاذي صلب يمنع الانحناء أثناء تطبيق القوة الميكانيكية ويحافظ على محاذاة محور الاختبار.',
          engineeringEn: 'High-rigidity steel frame preventing deflection under load and preserving axial test alignment.',
          compendialAr: 'يضمن دقة قراءة قوة الكسر أو التآكل وفق USP <1216> و <1217> و <701>.',
          compendialEn: 'Ensures calibrated breaking-force, friability, or disintegration compliance per USP standards.',
          compendialRef: 'USP <1217> / <1216> / <701>',
        },
        {
          id: 'mech_actuator',
          code: 'M2',
          nameAr: 'وحدة الاختبار الميكانيكية (الفك / الأسطوانة / السلة)',
          nameEn: 'Mechanical Test Assembly (Jaw / Drum / Basket)',
          explodeOffset: [-42, -26],
          matchKeywords: ['jaw', 'drum', 'basket', 'load_cell', 'probe', 'motor', 'actuator'],
          engineeringAr: 'محرك خطي أو دوار معاير مع خلية حمل دقيقة (Strain Gauge) لقياس القساوة والأبعاد أو الهشاشية.',
          engineeringEn: 'Precision stepper actuator and strain-gauge load cell measuring tablet breaking force or tumbling stress.',
          compendialAr: 'يحقق حدود القبول الدستورية لصلابة الأقراص وفقدان الوزن (< 1.0%) وزمن التفكك.',
          compendialEn: 'Verifies compendial acceptance limits for tablet strength, friability (< 1.0%), and disintegration time.',
          compendialRef: 'USP <1217> / EP 2.9.8',
        },
        {
          id: 'mech_guard',
          code: 'M3',
          nameAr: 'الغطاء الواقي وحجرة جمع الفتات',
          nameEn: 'Acrylic Safety Shield & Debris Tray',
          explodeOffset: [0, -44],
          matchKeywords: ['guard', 'shield', 'tray', 'cover', 'safety'],
          engineeringAr: 'غطاء أكريليك شفاف يحمي المشغل أثناء كسر القرص مع درج قابل للإزالة للتنظيف السريع.',
          engineeringEn: 'Transparent acrylic safety interlock cover with removable crumb tray for clean batch changeover.',
          compendialAr: 'يمنع التلوث التبادلي بين تشغيلات الأقراص الدوائية المختلفة.',
          compendialEn: 'Prevents cross-contamination between pharmaceutical dosage form test batches.',
          compendialRef: 'GMP / EP 2.9.7',
        },
        {
          id: 'mech_console',
          code: 'M4',
          nameAr: 'الشاشة الرقمية ومعالج الإحصاء (Min/Max/SD)',
          nameEn: 'Digital Readout & Statistical Processor',
          explodeOffset: [44, 14],
          matchKeywords: ['display', 'screen', 'controller', 'printer', 'interface'],
          engineeringAr: 'شاشة عالية الدقة تعرض القيم بالنيوتن (N) أو kp مع الحساب الفوري للمتوسط والانحراف المعياري.',
          engineeringEn: 'Digital display reporting force (N / kp), thickness, diameter, mean, and standard deviation.',
          compendialAr: 'يدعم تقارير مراقبة الجودة أثناء التصنيع (IPC) للتحقق الفوري من مطابقة التشغيلة.',
          compendialEn: 'Supports In-Process Control (IPC) statistical batch acceptance reporting.',
          compendialRef: 'USP <1217>',
        },
      ],
    };
  }

  // Benchtop Physical Metrology (Viscometer, Polarimeter, Density/RI, Melting Point, Particle Size, DSC, DLS, Osmometer)
  return {
    variant: 'metrology',
    modules: [
      {
        id: 'met_chassis',
        code: 'M1',
        nameAr: 'الهيكل المعزول ومثبت الحرارة (Peltier)',
        nameEn: 'Thermostatted Base & Peltier Controller',
        explodeOffset: [0, 32],
        matchKeywords: ['chassis', 'base', 'peltier', 'thermal', 'heater'],
        engineeringAr: 'قاعدة معدنية مدمجة بوحدة تثبيت حراري بلتيير (±0.02°C) لضمان ثبات الخواص الفيزيائية أثناء القياس.',
        engineeringEn: 'Precision benchtop chassis integrating Peltier thermal control (±0.02°C) for physical property stability.',
        compendialAr: 'يضمن دقة قياس اللزوجة والكثافة ومعامل الانكسار والانصهار وفق الدساتير الدوائية.',
        compendialEn: 'Ensures compendial accuracy for viscosity, density, refractive index, and thermal transitions.',
        compendialRef: 'USP <841> / <831> / <911>',
      },
      {
        id: 'met_sensor',
        code: 'M2',
        nameAr: 'حجرة القياس والمجس التحليلي',
        nameEn: 'Measurement Cell & Analytical Sensor',
        explodeOffset: [-44, -18],
        matchKeywords: ['cell', 'spindle', 'tube', 'sensor', 'prism', 'laser', 'chamber', 'furnace'],
        engineeringAr: 'خلية قياس مخصصة (أنبوب U مهتز، مغزل لزوجة، خلية ليزر، أو حجرة مسح حراري) لتحليل العينة بدقة.',
        engineeringEn: 'Dedicated sensing chamber (oscillating U-tube, rotational spindle, optical cell, or DSC furnace).',
        compendialAr: 'يحدد النقاوة الفيزيائية وتوزيع حجم الجسيمات (D10/D50/D90) أو نقطة الانصهار بدقة معتمدة.',
        compendialEn: 'Determines physical purity, particle distribution (D10/D50/D90), or thermal transitions.',
        compendialRef: 'USP <429> / <741> / <891>',
      },
      {
        id: 'met_head',
        code: 'M3',
        nameAr: 'الوحدة العلوية / الغطاء البصري والحامل',
        nameEn: 'Upper Optical / Mechanical Measurement Head',
        explodeOffset: [0, -48],
        matchKeywords: ['head', 'lid', 'optics', 'detector', 'stand', 'motor'],
        engineeringAr: 'رأس قياس علوي عالي الدقة يؤمّن العزل البصري أو الميكانيكي وسهولة إدخال العينة وتنظيفها.',
        engineeringEn: 'Precision upper measurement head ensuring optical/mechanical isolation and rapid sample loading.',
        compendialAr: 'يقلل التباين بين المشغلين ويدعم التحقق اليومي بالمعايير المرجعية المعتمدة.',
        compendialEn: 'Minimizes operator bias and supports certified reference material verification.',
        compendialRef: 'USP <781> / <912>',
      },
      {
        id: 'met_display',
        code: 'M4',
        nameAr: 'شاشة التحليل الرقمية ومنافذ التوثيق',
        nameEn: 'Digital Analysis Console & Audit Output',
        explodeOffset: [46, 16],
        matchKeywords: ['display', 'screen', 'controller', 'interface', 'workstation'],
        engineeringAr: 'واجهة عرض فورية للقياسات الرقمية والمنحنيات الفيزيائية مع سجل معايرة مدمج.',
        engineeringEn: 'Live digital console displaying high-precision physical metrics, curves, and calibration logs.',
        compendialAr: 'يوفر قابلية تتبع كاملة للنتائج وفق متطلبات سلامة البيانات المخبرية.',
        compendialEn: 'Provides traceable measurement records compliant with laboratory data integrity standards.',
        compendialRef: 'ALCOA+ / 21 CFR Part 11',
      },
    ],
  };
}

export const IsoPhysicalTestingSvg: React.FC<IsometricBlueprintProps> = ({
  instrumentId,
  isDarkMode,
  isExploded,
  selectedModuleId,
  onSelectModule,
  onModulesReady,
}) => {
  const pal = getIsoPalette(isDarkMode);
  const { variant, modules } = useMemo(() => getPhysicalModules(instrumentId), [instrumentId]);

  useEffect(() => {
    onModulesReady?.(modules);
  }, [modules, onModulesReady]);

  const strokeFor = (id: string) => (selectedModuleId === id ? '#0D9488' : pal.stroke);
  const swFor = (id: string) => (selectedModuleId === id ? 2.2 : 1.25);
  const ox = 320;
  const oy = 358;

  if (variant === 'dissolution') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Dissolution Tester Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="dis" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        {/* M1: Thermostatic Water Bath Base */}
        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-132, 46, 36, ox, oy)}>
          <IsoBox x={-130} y={-74} z={0} w={260} d={148} h={30} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
          <IsoBox x={-122} y={-66} z={30} w={244} d={132} h={76} topFill="url(#dis-glass-grad)" leftFill="url(#dis-glass-grad)" rightFill="url(#dis-glass-grad)" stroke={selectedModuleId === m1.id ? '#0D9488' : pal.glassStroke} strokeWidth={selectedModuleId === m1.id ? 2.1 : 1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M2: 6 Borosilicate Vessels */}
        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-94, -44, 114, ox, oy)}>
          {[
            [-74, -26], [0, -26], [74, -26],
            [-74, 26], [0, 26], [74, 26],
          ].map(([vx, vy], i) => (
            <IsoCylinder
              key={i} cx={vx} cy={vy} z={46} r={22} h={64}
              bodyFill="url(#dis-glass-grad)" topFill={pal.topLight}
              stroke={strokeFor(m2.id)} strokeWidth={1.1} originX={ox} originY={oy}
            />
          ))}
        </IsoModuleGroup>

        {/* M3: Motorized Drive Head & 6 Paddles */}
        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(82, -52, 214, ox, oy)}>
          {/* Support Pillars */}
          <IsoCylinder cx={-106} cy={-50} z={106} r={7} h={86} bodyFill="url(#dis-metal-cyl)" topFill={pal.metalTop} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
          <IsoCylinder cx={106} cy={-50} z={106} r={7} h={86} bodyFill="url(#dis-metal-cyl)" topFill={pal.metalTop} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
          {/* 6 Stainless Shafts */}
          {[
            [-74, -26], [0, -26], [74, -26],
            [-74, 26], [0, 26], [74, 26],
          ].map(([sx, sy], i) => (
            <IsoCylinder key={i} cx={sx} cy={sy} z={80} r={3} h={108} bodyFill="url(#dis-metal-cyl)" topFill={pal.accent} stroke={pal.stroke} strokeWidth={0.8} originX={ox} originY={oy} />
          ))}
          {/* Motorized Top Beam */}
          <IsoBox x={-122} y={-62} z={186} w={244} d={124} h={34} topFill="url(#dis-body-top)" leftFill="url(#dis-body-left)" rightFill="url(#dis-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M4: Front Digital Control Console */}
        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(120, 96, 36, ox, oy)}>
          <IsoBox x={-64} y={76} z={0} w={128} d={46} h={36} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={-50} y={122} z={8} w={100} h={20} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  if (variant === 'tablet_mech') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Tablet Mechanical Tester Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="mech" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-114, 52, 24, ox, oy)}>
          <IsoBox x={-112} y={-68} z={0} w={224} d={136} h={46} topFill="url(#mech-body-top)" leftFill="url(#mech-body-left)" rightFill="url(#mech-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-96, -24, 128, ox, oy)}>
          <IsoBox x={-100} y={-56} z={48} w={116} d={112} h={94} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={-42} cy={0} z={142} r={34} h={16} bodyFill="url(#mech-metal-cyl)" topFill={pal.accent} stroke={strokeFor(m2.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-10, -56, 178, ox, oy)}>
          <IsoBox x={-102} y={-58} z={144} w={120} d={116} h={44} topFill="url(#mech-glass-grad)" leftFill="url(#mech-glass-grad)" rightFill="url(#mech-glass-grad)" stroke={selectedModuleId === m3.id ? '#0D9488' : pal.glassStroke} strokeWidth={selectedModuleId === m3.id ? 2.1 : 1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>

        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(108, 44, 114, ox, oy)}>
          <IsoBox x={22} y={-56} z={48} w={86} d={112} h={108} topFill="url(#mech-body-top)" leftFill="url(#mech-body-left)" rightFill="url(#mech-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={32} y={56} z={88} w={66} h={52} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  // Physical Metrology Unit
  const [m1, m2, m3, m4] = modules;
  return (
    <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Physical Metrology Instrument Isometric Blueprint">
      <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="met" />
      <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

      <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-104, 58, 22, ox, oy)}>
        <IsoBox x={-106} y={-72} z={0} w={212} d={144} h={44} topFill="url(#met-body-top)" leftFill="url(#met-body-left)" rightFill="url(#met-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-88, -16, 108, ox, oy)}>
        <IsoBox x={-96} y={-56} z={46} w={104} d={112} h={68} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
        <IsoCylinder cx={-44} cy={0} z={114} r={24} h={22} bodyFill="url(#met-glass-grad)" topFill={pal.accent} stroke={pal.glassStroke} strokeWidth={1.1} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-24, -46, 198, ox, oy)}>
        <IsoCylinder cx={-74} cy={-38} z={114} r={7} h={84} bodyFill="url(#met-metal-cyl)" topFill={pal.metalTop} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        <IsoBox x={-86} y={-52} z={176} w={88} d={86} h={34} topFill="url(#met-body-top)" leftFill="url(#met-body-left)" rightFill="url(#met-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        <IsoCylinder cx={-44} cy={0} z={136} r={4} h={42} bodyFill="url(#met-metal-cyl)" topFill={pal.accent} stroke={pal.stroke} strokeWidth={0.9} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(106, 48, 118, ox, oy)}>
        <IsoBox x={16} y={-56} z={46} w={86} d={112} h={104} topFill="url(#met-body-top)" leftFill="url(#met-body-left)" rightFill="url(#met-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
        <IsoFrontPanel x={26} y={56} z={82} w={66} h={52} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
      </IsoModuleGroup>
    </svg>
  );
};
