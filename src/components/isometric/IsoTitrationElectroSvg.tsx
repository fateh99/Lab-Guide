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

function getTitrationElectroModules(instrumentId: string): {
  variant: 'titrator' | 'meter';
  modules: IsoModuleSpec[];
} {
  if (
    instrumentId.includes('titrator') ||
    instrumentId === 'generic_kf_oven' ||
    instrumentId === 'generic_digital_burette'
  ) {
    return {
      variant: 'titrator',
      modules: [
        {
          id: 'tit_burette',
          code: 'M1',
          nameAr: 'وحدة الجرعات الآلية والأسطوانة الزجاجية',
          nameEn: 'Precision Motorized Burette & Exchange Unit',
          explodeOffset: [0, -52],
          matchKeywords: ['burette', 'dosing', 'cylinder', 'piston', 'dispenser'],
          engineeringAr: 'أسطوانة زجاجية بوروسيليكات مع مكبس PTFE محرك خطوياً بدقة 1/20,000 من الحجم لحقن المعاير بدقة ميكروليترية.',
          engineeringEn: 'Borosilicate dosing cylinder with stepper-driven PTFE piston delivering microliter titrant increments.',
          compendialAr: 'يضمن دقة التكميم الحجمي ومعايرة الرطوبة وفق USP <921> (كارل فيشر) و USP <541>.',
          compendialEn: 'Ensures volumetric assay precision and water determination accuracy per USP <921> & <541>.',
          compendialRef: 'USP <921> / USP <541>',
        },
        {
          id: 'tit_reagent',
          code: 'M2',
          nameAr: 'زجاجة الكاشف الكهرمانية وأنبوب التجفيف',
          nameEn: 'Amber Reagent Bottle & Molecular Sieve Tube',
          explodeOffset: [-48, -14],
          matchKeywords: ['reagent', 'bottle', 'desiccant', 'sieve', 'solvent'],
          engineeringAr: 'زجاجة كهرمانية تحمي الكاشف من الضوء مزودة بأنبوب منخل جزيئي يمنع دخول الرطوبة الجوية.',
          engineeringEn: 'UV-protective amber reagent bottle fitted with a desiccant drying tube preventing atmospheric moisture ingress.',
          compendialAr: 'يحافظ على ثبات عيار الكاشف (Titer) ويمنع الانحراف الصفري (Drift) أثناء التحليل.',
          compendialEn: 'Preserves titrant titer stability and minimizes background drift during Karl Fischer runs.',
          compendialRef: 'USP <921> Method I',
        },
        {
          id: 'tit_vessel',
          code: 'M3',
          nameAr: 'وعاء المعايرة والمحرك المغناطيسي والمجس',
          nameEn: 'Titration Vessel, Stirrer & Sensing Electrode',
          explodeOffset: [48, 8],
          matchKeywords: ['vessel', 'beaker', 'electrode', 'probe', 'stirrer', 'sensor'],
          engineeringAr: 'وعاء معايرة محكم مزود بمحرك مغناطيسي وقطب بلاتيني مزدوج أو قطب pH/mV لتحديد نقطة التكافؤ بدقة.',
          engineeringEn: 'Sealed titration cell with magnetic stirrer and dual-pin platinum / glass pH electrode for endpoint detection.',
          compendialAr: 'يكشف نقطة النهاية الكهركيميائية بدقة فائقة دون خطأ بصري بشري.',
          compendialEn: 'Detects inflection/potentiometric endpoints objectively without visual indicator error.',
          compendialRef: 'USP <541> Titrimetry',
        },
        {
          id: 'tit_console',
          code: 'M4',
          nameAr: 'وحدة التحكم الرقمية ومنحنى المعايرة',
          nameEn: 'Titration Controller & Curve Display',
          explodeOffset: [0, 32],
          matchKeywords: ['controller', 'display', 'screen', 'chassis', 'workstation'],
          engineeringAr: 'وحدة معالجة رقمية تعرض منحنى المعايرة (mV/mL) والمشتقة الأولى لحظياً لحساب التركيز تلقائياً.',
          engineeringEn: 'Digital processor plotting real-time titration curve (mV/mL) and first-derivative equivalence calculation.',
          compendialAr: 'يوثق سجل التعيير وحسابات التركيز وفق متطلبات سلامة البيانات المخبرية.',
          compendialEn: 'Documents titer standardization and final assay calculations under GMP data integrity.',
          compendialRef: 'USP <541> / 21 CFR Part 11',
        },
      ],
    };
  }

  // Benchtop Electrochemistry / pH / Conductivity / ISE / DO / TOC / COD
  return {
    variant: 'meter',
    modules: [
      {
        id: 'el_console',
        code: 'M1',
        nameAr: 'جهاز القياس الرقمي ذو المعاوقة العالية',
        nameEn: 'High-Impedance Benchtop Meter Console',
        explodeOffset: [-34, 24],
        matchKeywords: ['meter', 'console', 'display', 'chassis', 'controller'],
        engineeringAr: 'دائرة قياس جهد فائقة المعاوقة (> 10¹² Ω) مع تعويض حراري تلقائي (ATC) وشاشة عرض متعددة القنوات.',
        engineeringEn: 'Ultra-high-impedance (> 10¹² Ω) benchtop meter with Automatic Temperature Compensation (ATC).',
        compendialAr: 'يتوافق مع متطلبات معايرة الميل (Slope 95–102%) والانزياح وفق USP <791> و <645>.',
        compendialEn: 'Verifies Nernstian slope (95–102%) and offset tolerances per USP <791> and <645>.',
        compendialRef: 'USP <791> pH / USP <645>',
      },
      {
        id: 'el_arm',
        code: 'M2',
        nameAr: 'الذراع المفصلية الحاملة للأقطاب',
        nameEn: 'Articulated Electrode Holder Arm',
        explodeOffset: [16, -46],
        matchKeywords: ['arm', 'holder', 'stand', 'support'],
        engineeringAr: 'ذراع متوازنة قابلة للحركة العمودية تضمن غمر القطب بعمق ثابت دون ملامسة قاع الكأس أو المحرك.',
        engineeringEn: 'Balanced articulated arm positioning probes at repeatable immersion depth clear of stir bars.',
        compendialAr: 'يحمي الغشاء الزجاجي الحساس للقطب ويمنع أخطاء التدفق أثناء قياس الماء النقي.',
        compendialEn: 'Protects fragile sensing membranes and ensures reproducible positioning during purified water testing.',
        compendialRef: 'USP <791>',
      },
      {
        id: 'el_probe',
        code: 'M3',
        nameAr: 'المجس التحليلي (قطب pH / الناقلية / ISE / DO)',
        nameEn: 'Analytical Sensing Electrode & ATC Probe',
        explodeOffset: [44, -22],
        matchKeywords: ['electrode', 'probe', 'sensor', 'cell', 'membrane'],
        engineeringAr: 'قطب مدمج مزود بوصلة مرجعية Ag/AgCl ومجس حرارة لقياس نشاط الأيونات أو الناقلية النوعية (µS/cm).',
        engineeringEn: 'Combined Ag/AgCl sensing electrode with integrated temperature probe for ion activity or conductivity (µS/cm).',
        compendialAr: 'يحقق دقة قياس مياه الحقن (WFI) والماء النقي وفق المراحل الثلاث في USP <645>.',
        compendialEn: 'Enables 3-stage Purified Water and WFI compliance testing under USP <645>.',
        compendialRef: 'USP <645> / USP <643>',
      },
      {
        id: 'el_beaker',
        code: 'M4',
        nameAr: 'كأس العينة والمحرك المغناطيسي',
        nameEn: 'Sample Beaker & Magnetic Stirrer Base',
        explodeOffset: [46, 26],
        matchKeywords: ['beaker', 'sample', 'stirrer', 'vessel', 'reactor'],
        engineeringAr: 'كأس عينة زجاجي فوق منصة تحريك مغناطيسي بطيء لتحقيق تجانس الأيونات دون إحداث دوامات هوائية.',
        engineeringEn: 'Borosilicate sample beaker seated on a low-speed magnetic stirrer ensuring ionic equilibrium.',
        compendialAr: 'يمنع امتصاص CO2 الجوي المسبب لانجراف قراءات pH والناقلية المنخفضة.',
        compendialEn: 'Minimizes atmospheric CO2 absorption drift during low-ionic-strength measurements.',
        compendialRef: 'USP <791> / <645>',
      },
    ],
  };
}

export const IsoTitrationElectroSvg: React.FC<IsometricBlueprintProps> = ({
  instrumentId,
  isDarkMode,
  isExploded,
  selectedModuleId,
  onSelectModule,
  onModulesReady,
}) => {
  const pal = getIsoPalette(isDarkMode);
  const { variant, modules } = useMemo(() => getTitrationElectroModules(instrumentId), [instrumentId]);

  useEffect(() => {
    onModulesReady?.(modules);
  }, [modules, onModulesReady]);

  const strokeFor = (id: string) => (selectedModuleId === id ? '#0D9488' : pal.stroke);
  const swFor = (id: string) => (selectedModuleId === id ? 2.2 : 1.25);
  const ox = 320;
  const oy = 358;

  if (variant === 'titrator') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Automated Titrator Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="tit" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        {/* M4: Main Controller Base */}
        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(6, 108, 28, ox, oy)}>
          <IsoBox x={-110} y={-72} z={0} w={220} d={144} h={42} topFill="url(#tit-body-top)" leftFill="url(#tit-body-left)" rightFill="url(#tit-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={-64} y={72} z={10} w={128} h={24} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M2: Amber Reagent Bottle & Drying Tube */}
        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-104, -22, 134, ox, oy)}>
          <IsoCylinder cx={-74} cy={-16} z={42} r={28} h={76} bodyFill={pal.amber} topFill="#FBBF24" stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} opacity={0.82} />
          <IsoCylinder cx={-74} cy={-16} z={118} r={12} h={24} bodyFill={pal.darkLeft} topFill={pal.metalTop} stroke={strokeFor(m2.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M1: Motorized Burette Tower */}
        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-14, -46, 212, ox, oy)}>
          <IsoBox x={-32} y={-56} z={42} w={64} d={64} h={102} topFill="url(#tit-body-top)" leftFill="url(#tit-body-left)" rightFill="url(#tit-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={0} cy={-24} z={144} r={16} h={68} bodyFill="url(#tit-glass-grad)" topFill={pal.accent} stroke={pal.glassStroke} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M3: Titration Vessel & Electrode Stand */}
        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(108, 22, 128, ox, oy)}>
          <IsoCylinder cx={68} cy={12} z={42} r={32} h={14} bodyFill={pal.metalLeft} topFill={pal.metalTop} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
          <IsoCylinder cx={68} cy={12} z={56} r={26} h={64} bodyFill="url(#tit-glass-grad)" topFill={pal.topLight} stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={68} cy={12} z={88} r={4} h={68} bodyFill="url(#tit-metal-cyl)" topFill={pal.accent} stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  // Benchtop pH / Conductivity / ISE / DO / TOC Meter
  const [m1, m2, m3, m4] = modules;
  return (
    <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Electrochemistry Meter Isometric Blueprint">
      <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="el" />
      <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

      <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-114, 54, 48, ox, oy)}>
        <IsoBox x={-114} y={-68} z={0} w={132} d={136} h={52} topFill="url(#el-body-top)" leftFill="url(#el-body-left)" rightFill="url(#el-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        <IsoFrontPanel x={-100} y={68} z={12} w={104} h={30} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        {(() => {
          const [tx, ty] = isoProject(-48, 68, 25, ox, oy);
          return (
            <text x={tx} y={ty} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#2DD4BF">
              7.00 pH
            </text>
          );
        })()}
      </IsoModuleGroup>

      <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(36, -42, 188, ox, oy)}>
        <IsoCylinder cx={6} cy={-38} z={0} r={9} h={172} bodyFill="url(#el-metal-cyl)" topFill={pal.metalTop} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
        <IsoBox x={4} y={-44} z={154} w={86} d={16} h={14} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m2.id)} strokeWidth={1.2} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(98, -28, 126, ox, oy)}>
        <IsoCylinder cx={78} cy={-36} z={58} r={6} h={98} bodyFill="url(#el-accent-grad)" topFill={pal.darkTop} stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        <IsoCylinder cx={62} cy={-26} z={64} r={4} h={92} bodyFill="url(#el-metal-cyl)" topFill={pal.metalTop} stroke={pal.stroke} strokeWidth={0.9} originX={ox} originY={oy} />
      </IsoModuleGroup>

      <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(118, 16, 46, ox, oy)}>
        <IsoCylinder cx={74} cy={-26} z={0} r={38} h={16} bodyFill={pal.darkLeft} topFill={pal.metalTop} stroke={strokeFor(m4.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        <IsoCylinder cx={74} cy={-26} z={16} r={30} h={64} bodyFill="url(#el-glass-grad)" topFill={pal.topLight} stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
      </IsoModuleGroup>
    </svg>
  );
};
