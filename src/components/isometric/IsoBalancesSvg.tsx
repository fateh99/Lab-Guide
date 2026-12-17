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

function getBalanceModules(instrumentId: string): {
  variant: 'analytical' | 'moisture' | 'weights';
  modules: IsoModuleSpec[];
} {
  if (instrumentId === 'generic_calibration_weights') {
    return {
      variant: 'weights',
      modules: [
        {
          id: 'wt_case',
          code: 'M1',
          nameAr: 'الحقيبة الواقية المبطنة',
          nameEn: 'Protective Anti-Static Storage Case',
          explodeOffset: [0, 26],
          matchKeywords: ['case', 'box', 'storage'],
          engineeringAr: 'حقيبة محكمة مبطنة بأسفنج غير مخدش لحماية الأوزان المرجعية من الرطوبة والغبار.',
          engineeringEn: 'Sealed anti-static lined case protecting reference masses from abrasion, dust, and humidity.',
          compendialAr: 'يحافظ على ثبات الكتلة المرجعية ومنع التآكل بين فترات المعايرة الدورية.',
          compendialEn: 'Preserves mass stability and prevents surface oxidation between calibration intervals.',
          compendialRef: 'OIML R111 / USP <41>',
        },
        {
          id: 'wt_masses',
          code: 'M2',
          nameAr: 'طقم الأوزان القياسية (OIML E1/E2)',
          nameEn: 'OIML Class E1/E2 Stainless Weights',
          explodeOffset: [0, -34],
          matchKeywords: ['weight', 'mass', 'oiml', 'standard'],
          engineeringAr: 'أوزان من الفولاذ الأوستنيتي غير المغناطيسي مصقولة بدقة مرآتية ومثبتة الكثافة (7.95 g/cm³).',
          engineeringEn: 'Non-magnetic austenitic stainless steel masses mirror-polished to tight density tolerance (7.95 g/cm³).',
          compendialAr: 'مرجع أساسي لاختبارات الدقة والتكرارية والخطية للموازين التحليلية وفق USP <41>.',
          compendialEn: 'Primary traceability standard for balance repeatability, accuracy, and linearity per USP <41>.',
          compendialRef: 'USP <41> / OIML R111',
        },
        {
          id: 'wt_tools',
          code: 'M3',
          nameAr: 'ملقط المناولة والغطاء العلوي',
          nameEn: 'Handling Forceps & Dust Cover',
          explodeOffset: [42, -24],
          matchKeywords: ['forceps', 'tweezers', 'glove', 'certificate'],
          engineeringAr: 'ملقط برؤوس كربونية ناعمة يمنع انتقال الزيوت البشرية وبصمات الأصابع إلى سطح الأوزان.',
          engineeringEn: 'Soft-tipped handling forceps preventing skin oils and fingerprints from altering reference mass.',
          compendialAr: 'يضمن التزام إجراءات ISO/IEC 17025 أثناء التحقق اليومي من الميزان.',
          compendialEn: 'Ensures ISO/IEC 17025 compliant handling during daily balance verification.',
          compendialRef: 'USP <1251> Weighing',
        },
      ],
    };
  }

  if (instrumentId === 'generic_moisture_analyzer_balance') {
    return {
      variant: 'moisture',
      modules: [
        {
          id: 'moist_base',
          code: 'M1',
          nameAr: 'قاعدة الميزان عالي الدقة (Load Cell)',
          nameEn: 'Precision Weighing Base (EMFC)',
          explodeOffset: [0, 32],
          matchKeywords: ['load_cell', 'base', 'balance', 'chassis'],
          engineeringAr: 'خلية وزن كهرومغناطيسية تقيس الفقد المستمر في الكتلة أثناء التجفيف بدقة 0.001 غ.',
          engineeringEn: 'Electromagnetic force restoration cell tracking real-time mass loss during drying to 0.001 g.',
          compendialAr: 'يحسب نسبة الفقد بالتجفيف (LOD%) بدقة قابلة للتكرار وفق USP <731>.',
          compendialEn: 'Quantifies Loss on Drying (%LOD) reproducibly aligned with USP <731> methodology.',
          compendialRef: 'USP <731> Loss on Drying',
        },
        {
          id: 'moist_pan',
          code: 'M2',
          nameAr: 'حجرة العينة وكفة الألومنيوم',
          nameEn: 'Sample Chamber & Aluminum Pan',
          explodeOffset: [-36, -6],
          matchKeywords: ['pan', 'sample', 'chamber', 'draft'],
          engineeringAr: 'كفة ألومنيوم مسطحة تضمن توزيعاً متجانساً لطبقة العينة وحاجز حراري عازل.',
          engineeringEn: 'Flat aluminum sample pan and thermal draft shield ensuring uniform layer heating.',
          compendialAr: 'يمنع تكون قشرة سطحية تحبس الرطوبة الداخلية ويضمن دقة نقطة النهاية.',
          compendialEn: 'Prevents surface crusting and ensures accurate moisture endpoint detection.',
          compendialRef: 'USP <731>',
        },
        {
          id: 'moist_halogen',
          code: 'M3',
          nameAr: 'غطاء التسخين بالهالوجين الدائري',
          nameEn: 'Halogen Ring Heater Lid',
          explodeOffset: [0, -52],
          matchKeywords: ['halogen', 'heater', 'lamp', 'lid', 'thermal'],
          engineeringAr: 'مصباح هالوجين دائري سريع الاستجابة (50–200°C) مع حساس حرارة PT100 مضبوط.',
          engineeringEn: 'Fast-response circular halogen radiator (50–200°C) regulated by a calibrated PT100 sensor.',
          compendialAr: 'يوفر تسخيناً منتظماً ومُعايراً حرارياً يمنع تفحم المادة الفعالة.',
          compendialEn: 'Delivers uniform, calibrated radiant heat preventing thermal decomposition of APIs.',
          compendialRef: 'USP <731>',
        },
        {
          id: 'moist_screen',
          code: 'M4',
          nameAr: 'واجهة منحنى التجفيف والتحكم',
          nameEn: 'Drying Curve Terminal Console',
          explodeOffset: [42, 18],
          matchKeywords: ['display', 'terminal', 'screen', 'controller'],
          engineeringAr: 'شاشة رقمية تعرض نسبة الرطوبة ومنحنى التجفيف الزمني ومعيار التوقف التلقائي (mg/s).',
          engineeringEn: 'Digital console plotting live drying curve, moisture percentage, and auto switch-off criteria.',
          compendialAr: 'يوثق بروتوكول التجفيف ونتائج القبول النهائية لسجل التشغيلة.',
          compendialEn: 'Documents drying profile parameters and final pass/fail batch records.',
          compendialRef: 'USP <731> / GMP',
        },
      ],
    };
  }

  return {
    variant: 'analytical',
    modules: [
      {
        id: 'bal_cell',
        code: 'M1',
        nameAr: 'خلية الوزن الكهرومغناطيسية (EMFC Monobloc)',
        nameEn: 'EMFC Monobloc Load Cell & Chassis',
        explodeOffset: [0, 32],
        matchKeywords: ['load_cell', 'emfc', 'monobloc', 'base', 'chassis', 'level'],
        engineeringAr: 'كتلة ألومنيوم مشغّلة قطعة واحدة تعمل بمبدأ تعويض القوة الكهرومغناطيسية مع وزن معايرة داخلي آلي.',
        engineeringEn: 'Single-block Electromagnetic Force Compensation (EMFC) weighing cell with automated internal calibration weight.',
        compendialAr: 'يحقق متطلبات USP <41> للتكرارية (Repeatability) والدقة والوزن الأدنى (Minimum Weight).',
        compendialEn: 'Meets USP <41> strict repeatability, accuracy, and Minimum Sample Weight (m_min) criteria.',
        compendialRef: 'USP <41> Balances',
      },
      {
        id: 'bal_pan',
        code: 'M2',
        nameAr: 'كفة الوزن الشبكية وحلقة منع التيارات',
        nameEn: 'Stainless Weighing Pan & SmartGrid',
        explodeOffset: [-42, 4],
        matchKeywords: ['pan', 'grid', 'weighing_pan', 'ring'],
        engineeringAr: 'كفة فولاذ مقاوم للصدأ 316L مضادة للشحنات ومصممة لتقليل اضطرابات تيارات الهواء الدقيقة.',
        engineeringEn: 'Anti-static 316L stainless weighing pan engineered to minimize micro-air turbulence.',
        compendialAr: 'يقلل خطأ اللامركزية (Eccentricity) ويسرّع استقرار القراءة بدقة 0.01–0.1 ملغ.',
        compendialEn: 'Minimizes corner-load eccentricity error and accelerates stabilization to 0.01–0.1 mg.',
        compendialRef: 'USP <1251> Weighing on an Analytical Balance',
      },
      {
        id: 'bal_shield',
        code: 'M3',
        nameAr: 'غرفة الزجاج الواقية من التيارات الهوائية',
        nameEn: 'Anti-Static Glass Draft Shield',
        explodeOffset: [0, -52],
        matchKeywords: ['draft_shield', 'glass', 'chamber', 'door', 'shield'],
        engineeringAr: 'أبواب زجاجية منزلقة مطلية بطبقة موصلة لتبديد الشحنات الكهروستاتيكية وعزل العينة عن الهواء.',
        engineeringEn: 'Sliding conductive-coated glass draft shield eliminating air drafts and electrostatic drift.',
        compendialAr: 'شرط أساسي لتحقيق استقرار القراءة عند أوزان المليغرام والميكروغرام في المختبرات الدوائية.',
        compendialEn: 'Essential for stable milligram and microgram gravimetric assays in pharmaceutical QC.',
        compendialRef: 'USP <1251>',
      },
      {
        id: 'bal_terminal',
        code: 'M4',
        nameAr: 'الشاشة الرقمية وميزان التسوية الفقاعي',
        nameEn: 'Touchscreen Terminal & Level Indicator',
        explodeOffset: [44, 24],
        matchKeywords: ['terminal', 'display', 'screen', 'level', 'tare'],
        engineeringAr: 'وحدة عرض رقمية عالية التباين تعرض الكتلة بدقة 4–6 منازل عشرية ومؤشر الاستقرار والتسوية.',
        engineeringEn: 'High-contrast digital terminal displaying 4–6 decimal readability, stability symbol, and leveling status.',
        compendialAr: 'يوثق سجل التصفير والمعايرة اليومية وتنبيه الوزن الأدنى المسموح به.',
        compendialEn: 'Logs tare status, daily calibration check, and USP <41> minimum weight alerts.',
        compendialRef: 'USP <41> / 21 CFR Part 11',
      },
    ],
  };
}

export const IsoBalancesSvg: React.FC<IsometricBlueprintProps> = ({
  instrumentId,
  isDarkMode,
  isExploded,
  selectedModuleId,
  onSelectModule,
  onModulesReady,
}) => {
  const pal = getIsoPalette(isDarkMode);
  const { variant, modules } = useMemo(() => getBalanceModules(instrumentId), [instrumentId]);

  useEffect(() => {
    onModulesReady?.(modules);
  }, [modules, onModulesReady]);

  const strokeFor = (id: string) => (selectedModuleId === id ? '#0D9488' : pal.stroke);
  const swFor = (id: string) => (selectedModuleId === id ? 2.2 : 1.25);
  const ox = 320;
  const oy = 355;

  if (variant === 'weights') {
    const [m1, m2, m3] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Calibration Weight Set Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="wt" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />
        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(110, 62, 18, ox, oy)}>
          <IsoBox x={-108} y={-68} z={0} w={216} d={136} h={46} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>
        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-65, -20, 118, ox, oy)}>
          {[
            { cx: -64, cy: -12, r: 22, h: 52 },
            { cx: -10, cy: -12, r: 18, h: 44 },
            { cx: 36, cy: -12, r: 14, h: 36 },
            { cx: 74, cy: -12, r: 10, h: 26 },
          ].map((w, i) => (
            <g key={i}>
              <IsoCylinder cx={w.cx} cy={w.cy} z={46} r={w.r} h={w.h} bodyFill="url(#wt-metal-cyl)" topFill={pal.metalTop} stroke={strokeFor(m2.id)} strokeWidth={1.2} originX={ox} originY={oy} />
              <IsoCylinder cx={w.cx} cy={w.cy} z={46 + w.h} r={w.r * 0.45} h={10} bodyFill="url(#wt-metal-cyl)" topFill={pal.accent} stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy} />
            </g>
          ))}
        </IsoModuleGroup>
        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(94, 48, 84, ox, oy)}>
          <IsoBox x={-104} y={-66} z={118} w={208} d={132} h={16} topFill="url(#wt-glass-grad)" leftFill="url(#wt-glass-grad)" rightFill="url(#wt-glass-grad)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  if (variant === 'moisture') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Moisture Analyzer Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="moist" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />
        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-104, 42, 22, ox, oy)}>
          <IsoBox x={-96} y={-88} z={0} w={192} d={150} h={48} topFill="url(#moist-body-top)" leftFill="url(#moist-body-left)" rightFill="url(#moist-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        </IsoModuleGroup>
        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-78, -22, 82, ox, oy)}>
          <IsoCylinder cx={0} cy={-18} z={48} r={52} h={14} bodyFill={pal.metalLeft} topFill={pal.metalTop} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={0} cy={-18} z={62} r={38} h={6} bodyFill="url(#moist-metal-cyl)" topFill={pal.topLight} stroke={pal.accent} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>
        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(58, -56, 134, ox, oy)}>
          <IsoBox x={-86} y={-84} z={74} w={172} d={134} h={42} topFill="url(#moist-body-top)" leftFill="url(#moist-body-left)" rightFill="url(#moist-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
          <IsoCylinder cx={0} cy={-18} z={116} r={42} h={10} bodyFill={pal.darkLeft} topFill={pal.amber} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>
        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(92, 92, 34, ox, oy)}>
          <IsoBox x={-84} y={62} z={0} w={168} d={58} h={34} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={-66} y={120} z={8} w={132} h={20} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  // Analytical / Micro / Precision Balance
  const [m1, m2, m3, m4] = modules;
  return (
    <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Analytical Balance Isometric Blueprint">
      <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="bal" />
      <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

      {/* M1: EMFC Monobloc Load Cell Base */}
      <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-104, 24, 24, ox, oy)}>
        <IsoBox x={-94} y={-92} z={8} w={188} d={164} h={42} topFill="url(#bal-body-top)" leftFill="url(#bal-body-left)" rightFill="url(#bal-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        {/* Leveling feet */}
        <IsoCylinder cx={-74} cy={56} z={0} r={8} h={8} bodyFill={pal.darkLeft} topFill={pal.darkTop} stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy} />
        <IsoCylinder cx={74} cy={56} z={0} r={8} h={8} bodyFill={pal.darkLeft} topFill={pal.darkTop} stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy} />
      </IsoModuleGroup>

      {/* M2: Stainless Weighing Pan */}
      <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-78, -22, 86, ox, oy)}>
        <IsoCylinder cx={0} cy={-14} z={50} r={44} h={10} bodyFill={pal.metalLeft} topFill={pal.metalTop} stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
        <IsoCylinder cx={0} cy={-14} z={60} r={34} h={6} bodyFill="url(#bal-metal-cyl)" topFill={pal.topLight} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
      </IsoModuleGroup>

      {/* M3: Anti-Static Glass Draft Shield */}
      <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(78, -68, 194, ox, oy)}>
        <IsoBox x={-82} y={-82} z={52} w={164} d={136} h={148} topFill="url(#bal-glass-grad)" leftFill="url(#bal-glass-grad)" rightFill="url(#bal-glass-grad)" stroke={selectedModuleId === m3.id ? '#0D9488' : pal.glassStroke} strokeWidth={selectedModuleId === m3.id ? 2.2 : 1.3} originX={ox} originY={oy} />
        {/* Top metallic frame cap */}
        <IsoBox x={-84} y={-84} z={198} w={168} d={140} h={10} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
      </IsoModuleGroup>

      {/* M4: Detachable Digital Terminal */}
      <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(92, 108, 34, ox, oy)}>
        <IsoBox x={-82} y={76} z={6} w={164} d={54} h={34} topFill={pal.darkTop} leftFill={pal.darkLeft} rightFill={pal.darkRight} stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
        <IsoFrontPanel x={-68} y={130} z={12} w={136} h={22} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        {(() => {
          const [tx, ty] = isoProject(-4, 130, 21, ox, oy);
          return (
            <text x={tx} y={ty} textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#2DD4BF">
              0.0000 g
            </text>
          );
        })()}
      </IsoModuleGroup>
    </svg>
  );
};
