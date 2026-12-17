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

function getSpectroscopyModules(instrumentId: string): {
  variant: 'uv' | 'ftir' | 'icp';
  modules: IsoModuleSpec[];
} {
  if (
    instrumentId === 'generic_icp' ||
    instrumentId === 'generic_aas' ||
    instrumentId === 'generic_xrf_analyzer' ||
    instrumentId === 'generic_mercury_analyzer'
  ) {
    const isAas = instrumentId === 'generic_aas';
    return {
      variant: 'icp',
      modules: [
        {
          id: 'spec_intro',
          code: 'M1',
          nameAr: 'وحدة إدخال العينة والمضخة التمعجية',
          nameEn: 'Peristaltic Sample Intro & Spray Chamber',
          explodeOffset: [-48, 12],
          matchKeywords: ['nebulizer', 'spray', 'sample_intro', 'peristaltic', 'autosampler'],
          engineeringAr: 'مضخة تمعجية ورذاذ زجاجي (Nebulizer) يحول العينة السائلة إلى رذاذ دقيق متجانس قبل التذرية.',
          engineeringEn: 'Peristaltic pump and cyclonic spray chamber converting liquid analytes into a uniform fine aerosol.',
          compendialAr: 'يضمن كفاءة نقل ثابتة واستقرار الإشارة التحليلية وفق USP <233> و <730>.',
          compendialEn: 'Ensures consistent aerosol transport efficiency and signal stability per USP <233> & <730>.',
          compendialRef: 'USP <233> / USP <730>',
        },
        {
          id: 'spec_plasma',
          code: 'M2',
          nameAr: isAas ? 'المذري الحراري / اللهب (Atomizer)' : 'شعلة البلازما (RF Plasma Torch) وملف التحريض',
          nameEn: isAas ? 'Flame / Graphite Furnace Atomizer' : 'RF Argon Plasma Torch & Induction Coil',
          explodeOffset: [0, -48],
          matchKeywords: ['torch', 'plasma', 'atomizer', 'burner', 'furnace', 'lamp', 'xray'],
          engineeringAr: isAas
            ? 'رأس حارق أو فرن غرافيتي يذري العناصر المعدنية إلى ذرات حرة تمتص طول الموجة المميز.'
            : 'شعلة كوارتز محاطة بملف تردد راديوي تولد بلازما أرغون بدرجة 10,000 كلفن لتأيين العناصر.',
          engineeringEn: isAas
            ? 'Slot burner or graphite furnace atomizing elemental analytes into ground-state free atoms.'
            : 'Concentric quartz torch surrounded by an RF load coil generating 10,000 K argon plasma.',
          compendialAr: 'يحقق تأييناً وتذرية كاملة للشوائب العنصرية (ICH Q3D) بمستوى أجزاء بالمليار (ppb).',
          compendialEn: 'Achieves complete atomization/ionization for ICH Q3D elemental impurities at sub-ppb levels.',
          compendialRef: 'ICH Q3D / USP <232>',
        },
        {
          id: 'spec_optics',
          code: 'M3',
          nameAr: 'المحلل الطيفي / الكتلي والكاشف',
          nameEn: 'Spectrometer Optics / Quadrupole & Detector',
          explodeOffset: [48, -14],
          matchKeywords: ['quadrupole', 'monochromator', 'detector', 'optics', 'spectrometer'],
          engineeringAr: 'منظومة عزل بصري أو رباعي القطب مع خلية تصادم لإزالة التداخلات الطيفية والكتلية.',
          engineeringEn: 'High-resolution optical polychromator or collision-cell quadrupole filtering spectral/isobaric interferences.',
          compendialAr: 'يوفر دقة استرداد (Recovery 70–150%) وموثوقية عالية في كشف المعادن الثقيلة.',
          compendialEn: 'Delivers validated spike recovery and precision in compendial heavy-metal quantification.',
          compendialRef: 'USP <233> / EP 2.2.58',
        },
        {
          id: 'spec_exhaust',
          code: 'M4',
          nameAr: 'الهيكل الرئيسي ونظام التبريد والعادم',
          nameEn: 'Main Chassis, Cooling & Exhaust Plenum',
          explodeOffset: [0, 34],
          matchKeywords: ['chassis', 'exhaust', 'cooling', 'workstation', 'rf_generator'],
          engineeringAr: 'هيكل معدني محمي من الترددات الراديوية مزود بوحدة استخلاص حراري ومولد طاقة مستقر.',
          engineeringEn: 'RF-shielded benchtop chassis integrating thermal exhaust extraction and solid-state power supply.',
          compendialAr: 'يحقق متطلبات السلامة المخبرية واستقرار درجة حرارة المنظومة البصرية أثناء التشغيل المستمر.',
          compendialEn: 'Maintains laboratory safety interlocks and optical thermal stability during extended runs.',
          compendialRef: 'USP <730> / ISO 17294',
        },
      ],
    };
  }

  if (instrumentId === 'generic_ftir' || instrumentId === 'generic_raman') {
    const isRaman = instrumentId === 'generic_raman';
    return {
      variant: 'ftir',
      modules: [
        {
          id: 'vib_source',
          code: 'M1',
          nameAr: isRaman ? 'مصدر الليزر أحادي الطول الموجي' : 'مصدر الأشعة تحت الحمراء (Globar IR)',
          nameEn: isRaman ? 'Stabilized Excitation Laser Source' : 'Mid-IR Globar Thermal Source',
          explodeOffset: [-48, -22],
          matchKeywords: ['laser', 'source', 'ir_source', 'globar'],
          engineeringAr: isRaman
            ? 'ليزر مستقر (532 أو 785 أو 1064 nm) يثير التبعثر غير المرن للروابط الجزيئية بدقة.'
            : 'مصدر كربيد السيليكون يبعث حزمة تحت حمراء عريضة الطيف (4000–400 cm⁻¹) ثابتة الشدة.',
          engineeringEn: isRaman
            ? 'Wavelength-stabilized laser (532/785/1064 nm) exciting inelastic Raman molecular vibrations.'
            : 'Silicon carbide Globar emitting a stable broadband mid-IR beam across 4000–400 cm⁻¹.',
          compendialAr: 'يؤمّن دقة الرقم الموجي اللازمة لاختبارات المطابقة الهيكليّة في USP <854> و <858>.',
          compendialEn: 'Provides wavenumber accuracy required for structural identification under USP <854> & <858>.',
          compendialRef: isRaman ? 'USP <858> Raman' : 'USP <854> Mid-IR',
        },
        {
          id: 'vib_interferometer',
          code: 'M2',
          nameAr: isRaman ? 'منظومة المرشحات والمطياف المتحد البؤر' : 'مقياس التداخل لميكلسون (Interferometer)',
          nameEn: isRaman ? 'Confocal Optics & Notch Filter Bench' : 'Michelson Interferometer & Beam Splitter',
          explodeOffset: [0, -44],
          matchKeywords: ['interferometer', 'beamsplitter', 'optics', 'grating', 'mirror'],
          engineeringAr: isRaman
            ? 'مرشح إزالة خط رايلي (Notch/Edge Filter) ومحزز حيود عالي الدقة لفصل طيف التبعثر الضعيف.'
            : 'قاسم حزمة KBr ومرآة متحركة عالية الدقة تولد مخطط التداخل (Interferogram) لتحويل فورييه.',
          engineeringEn: isRaman
            ? 'Rayleigh rejection edge filter and high-dispersion grating isolating weak Raman Stokes lines.'
            : 'KBr beamsplitter and precision moving mirror generating high-resolution Fourier interferograms.',
          compendialAr: 'يضمن دقة طيفية (Resolution ≤ 4 cm⁻¹) وقابلية إعادة قياس بصمة المادة الفعالة.',
          compendialEn: 'Guarantees spectral resolution (≤ 4 cm⁻¹) and reproducible API fingerprint verification.',
          compendialRef: isRaman ? 'USP <858> / EP 2.2.48' : 'USP <854> / EP 2.2.24',
        },
        {
          id: 'vib_atr',
          code: 'M3',
          nameAr: isRaman ? 'منصة العينة والمجهر البؤري' : 'وحدة الانعكاس الكلي الموهّن (Diamond ATR)',
          nameEn: isRaman ? 'Precision Sample Stage & Probe' : 'Diamond ATR Crystal & Pressure Clamp',
          explodeOffset: [0, 26],
          matchKeywords: ['atr', 'sample', 'crystal', 'stage', 'probe'],
          engineeringAr: isRaman
            ? 'منصة XYZ دقيقة تسمح بفحص المساحيق والأقراص والسوائل حتى عبر العبوات الزجاجية الشفافة.'
            : 'بلورة ألماس عالية معامل الانكسار مع ذراع ضغط معاير لقياس العينات الصلبة والسائلة مباشرة دون تحضير.',
          engineeringEn: isRaman
            ? 'Precision XYZ stage enabling non-destructive analysis of solids, liquids, and sealed vials.'
            : 'High-refractive-index diamond ATR crystal with calibrated anvil for direct solid/liquid measurement.',
          compendialAr: 'يسمح بالتحقق السريع من هوية المواد الأولية الدوائية دون إتلاف العينة.',
          compendialEn: 'Enables rapid, non-destructive incoming raw material identification in QC laboratories.',
          compendialRef: isRaman ? 'USP <858>' : 'USP <854>',
        },
        {
          id: 'vib_detector',
          code: 'M4',
          nameAr: isRaman ? 'كاشف CCD المبرد والهيكل الرئيسي' : 'كاشف DTGS/MCT والهيكل المحكم ضد الرطوبة',
          nameEn: isRaman ? 'Cooled CCD Detector & Chassis' : 'DTGS/MCT Detector & Desiccated Chassis',
          explodeOffset: [46, 12],
          matchKeywords: ['detector', 'dtgs', 'ccd', 'chassis', 'workstation'],
          engineeringAr: 'كاشف عالي الحساسية داخل حجرة بصرية محكمة الإغلاق ومجففة لحماية البصريات من الرطوبة.',
          engineeringEn: 'High-sensitivity detector housed inside a sealed, desiccated optical bench protecting hygroscopic optics.',
          compendialAr: 'يحقق نسبة إشارة إلى ضجيج عالية ومطابقة طيفية معتمدة للمكتبات الدستورية.',
          compendialEn: 'Achieves high signal-to-noise ratio for validated pharmacopoeial library spectral matching.',
          compendialRef: isRaman ? 'EP 2.2.48' : 'EP 2.2.24',
        },
      ],
    };
  }

  // UV-Vis / NanoDrop / NIR / Turbidity
  return {
    variant: 'uv',
    modules: [
      {
        id: 'uv_lamps',
        code: 'M1',
        nameAr: 'حجرة المصابيح (ديوتيريوم UV + تنغستن Vis)',
        nameEn: 'Dual Lamp Housing (D2 UV & Tungsten Vis)',
        explodeOffset: [-48, -22],
        matchKeywords: ['lamp', 'source', 'deuterium', 'tungsten', 'light'],
        engineeringAr: 'مصدران ضوئيان مزدوجان يغطيان المجال الطيفي الكامل من 190 إلى 1100 نانومتر مع مرآة تبديل آلية.',
        engineeringEn: 'Dual deuterium (UV) and tungsten-halogen (Vis/NIR) lamps covering 190–1100 nm with automatic mirror switching.',
        compendialAr: 'يؤمّن ثبات الإضاءة ودقة الطول الموجي المطلوبة في USP <857> و EP 2.2.25.',
        compendialEn: 'Delivers continuous radiant stability required for USP <857> and EP 2.2.25 photometric accuracy.',
        compendialRef: 'USP <857> UV-Vis Spectroscopy',
      },
      {
        id: 'uv_mono',
        code: 'M2',
        nameAr: 'موحد اللون ومحزز الحيود (Monochromator)',
        nameEn: 'Czerny-Turner Monochromator & Grating',
        explodeOffset: [0, -44],
        matchKeywords: ['monochromator', 'grating', 'optics', 'slit', 'mirror'],
        engineeringAr: 'شق دخول ومحزز حيود دقيق يعزل طولاً موجياً محدداً بعرض حزمة طيفية (SBW ≤ 1 nm) وأدنى ضوء شارد.',
        engineeringEn: 'Precision entrance slit and diffraction grating isolating narrow spectral bandwidths (≤ 1 nm) with ultra-low stray light.',
        compendialAr: 'يضمن تطبيق قانون بير-لامبرت بدقة ويحقق اختبارات الضوء الشارد (KCl / NaI) الدستورية.',
        compendialEn: 'Preserves Beer-Lambert linearity and passes compendial stray-light qualification (KCl / NaI).',
        compendialRef: 'USP <857> Stray Light & Resolution',
      },
      {
        id: 'uv_cell',
        code: 'M3',
        nameAr: 'حجرة العينات والكيوفيت الكوارتزي (Dual-Beam)',
        nameEn: 'Dual-Beam Quartz Cuvette Compartment',
        explodeOffset: [0, 24],
        matchKeywords: ['cuvette', 'sample', 'cell', 'compartment', 'pedestal'],
        engineeringAr: 'حامل ثنائي الحزمة (عينة + مرجع) مخصص لكيوفيتات الكوارتز بمسار ضوئي 10 مم لإلغاء تقلبات المصدر لحظياً.',
        engineeringEn: 'Matched sample and reference 10 mm quartz cuvette holders compensating lamp drift in real time.',
        compendialAr: 'يضمن دقة الامتصاص الضوئي في فحوصات التركيز والانحلال الدوائي وفق الدساتير العالمية.',
        compendialEn: 'Ensures photometric accuracy for concentration assays and dissolution absorbance testing.',
        compendialRef: 'USP <857> / EP 2.2.25',
      },
      {
        id: 'uv_detector',
        code: 'M4',
        nameAr: 'كاشف الثنائي الضوئي وشاشة الطيف',
        nameEn: 'Photodiode Detector & Spectrum Console',
        explodeOffset: [46, 18],
        matchKeywords: ['detector', 'photodiode', 'pmt', 'display', 'chassis'],
        engineeringAr: 'ثنائي ضوئي سيليكوني (أو أنبوب مضاعف ضوئي PMT) مع واجهة عرض فورية لمنحنى الامتصاص الطيفي.',
        engineeringEn: 'Silicon photodiode / PMT sensor paired with an integrated spectral curve OLED console.',
        compendialAr: 'يحوّل شدة الضوء النافذ إلى قيم امتصاص خطية قابلة للتوثيق والمعايرة الدورية.',
        compendialEn: 'Converts transmitted irradiance into linear absorbance units verified with potassium dichromate.',
        compendialRef: 'USP <857> Photometric Accuracy',
      },
    ],
  };
}

export const IsoSpectroscopySvg: React.FC<IsometricBlueprintProps> = ({
  instrumentId,
  isDarkMode,
  isExploded,
  selectedModuleId,
  onSelectModule,
  onModulesReady,
}) => {
  const pal = getIsoPalette(isDarkMode);
  const { variant, modules } = useMemo(() => getSpectroscopyModules(instrumentId), [instrumentId]);

  useEffect(() => {
    onModulesReady?.(modules);
  }, [modules, onModulesReady]);

  const strokeFor = (id: string) => (selectedModuleId === id ? '#0D9488' : pal.stroke);
  const swFor = (id: string) => (selectedModuleId === id ? 2.2 : 1.25);
  const ox = 320;
  const oy = 355;

  if (variant === 'icp') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Atomic & Plasma Spectroscopy Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="icp" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        {/* M4: Main RF Chassis & Exhaust */}
        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(120, 62, 18, ox, oy)}>
          <IsoBox x={-125} y={-68} z={0} w={250} d={136} h={42} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          {/* Exhaust chimney */}
          <IsoCylinder cx={-12} cy={-36} z={172} r={22} h={44} bodyFill="url(#icp-metal-cyl)" topFill={pal.darkTop} stroke={strokeFor(m4.id)} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M1: Peristaltic Pump & Sample Intro */}
        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-126, 48, 92, ox, oy)}>
          <IsoBox x={-124} y={-56} z={44} w={68} d={116} h={108} topFill="url(#icp-body-top)" leftFill="url(#icp-body-left)" rightFill="url(#icp-body-right)" stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={-114} y={60} z={56} w={48} h={52} fill={pal.darkLeft} stroke={pal.accent} strokeWidth={1} originX={ox} originY={oy} />
          <IsoCylinder cx={-92} cy={38} z={152} r={12} h={28} bodyFill="url(#icp-glass-grad)" topFill={pal.accent} stroke={pal.glassStroke} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M2: Plasma Torch / Atomizer Compartment */}
        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-12, -46, 178, ox, oy)}>
          <IsoBox x={-52} y={-62} z={44} w={86} d={124} h={128} topFill="url(#icp-body-top)" leftFill="url(#icp-body-left)" rightFill="url(#icp-body-right)" stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          {/* Tinted safety viewing window */}
          <IsoFrontPanel x={-42} y={62} z={64} w={66} h={84} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.3} originX={ox} originY={oy} />
          {/* Plasma torch core vector */}
          {(() => {
            const [px1, py1] = isoProject(-28, 62, 106, ox, oy);
            const [px2, py2] = isoProject(16, 62, 106, ox, oy);
            return (
              <g>
                <line x1={px1} y1={py1} x2={px2} y2={py2} stroke="#14B8A6" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
                <line x1={px1 + 8} y1={py1} x2={px2 - 6} y2={py2} stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
              </g>
            );
          })()}
        </IsoModuleGroup>

        {/* M3: Spectrometer / Mass Analyzer Wing */}
        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(126, 30, 126, ox, oy)}>
          <IsoBox x={38} y={-62} z={44} w={86} d={124} h={118} topFill="url(#icp-body-top)" leftFill="url(#icp-body-left)" rightFill="url(#icp-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={48} y={62} z={92} w={66} h={52} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
          <polyline
            points={[
              isoProject(54, 62, 102, ox, oy),
              isoProject(68, 62, 132, ox, oy),
              isoProject(78, 62, 102, ox, oy),
              isoProject(92, 62, 124, ox, oy),
              isoProject(108, 62, 102, ox, oy),
            ].map((p) => p.join(',')).join(' ')}
            fill="none" stroke="#14B8A6" strokeWidth="1.5"
          />
        </IsoModuleGroup>
      </svg>
    );
  }

  if (variant === 'ftir') {
    const [m1, m2, m3, m4] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Vibrational Spectroscopy Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="vib" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

        {/* M4: Main Desiccated Optical Bench & Detector */}
        <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(115, 58, 42, ox, oy)}>
          <IsoBox x={-118} y={-74} z={0} w={236} d={148} h={56} topFill="url(#vib-body-top)" leftFill="url(#vib-body-left)" rightFill="url(#vib-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={24} y={74} z={12} w={76} h={32} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M1: IR / Laser Source Housing */}
        <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-114, -30, 102, ox, oy)}>
          <IsoBox x={-114} y={-68} z={58} w={72} d={116} h={58} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
          <IsoFrontPanel x={-102} y={48} z={74} w={48} h={24} fill={pal.darkLeft} stroke={pal.amber} strokeWidth={1.1} originX={ox} originY={oy} />
        </IsoModuleGroup>

        {/* M2: Interferometer / Confocal Optics Cover */}
        <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(16, -68, 128, ox, oy)}>
          <IsoBox x={-38} y={-70} z={58} w={150} d={78} h={64} topFill="url(#vib-body-top)" leftFill="url(#vib-body-left)" rightFill="url(#vib-body-right)" stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
          {/* Optical beam path diagram on top cover */}
          {(() => {
            const p1 = isoProject(-22, -32, 123, ox, oy);
            const p2 = isoProject(36, -32, 123, ox, oy);
            const p3 = isoProject(36, -60, 123, ox, oy);
            const p4 = isoProject(94, -32, 123, ox, oy);
            return (
              <g>
                <polyline points={`${p1.join(',')} ${p2.join(',')} ${p4.join(',')}`} fill="none" stroke="#0D9488" strokeWidth="1.6" strokeDasharray="3 2" />
                <line x1={p2[0]} y1={p2[1]} x2={p3[0]} y2={p3[1]} stroke="#F59E0B" strokeWidth="1.4" />
              </g>
            );
          })()}
        </IsoModuleGroup>

        {/* M3: ATR Diamond Crystal & Pressure Arm */}
        <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(12, 74, 138, ox, oy)}>
          <IsoBox x={-34} y={12} z={58} w={106} d={58} h={18} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
          {/* Diamond crystal window */}
          <IsoCylinder cx={18} cy={40} z={76} r={10} h={4} bodyFill={pal.accent} topFill="#2DD4BF" stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy} />
          {/* Pressure tower */}
          <IsoCylinder cx={52} cy={38} z={76} r={8} h={64} bodyFill="url(#vib-metal-cyl)" topFill={pal.metalTop} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
          <IsoBox x={10} y={30} z={126} w={48} d={16} h={12} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={ox} originY={oy} />
          <IsoCylinder cx={18} cy={38} z={98} r={5} h={28} bodyFill="url(#vib-metal-cyl)" topFill={pal.accent} stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy} />
        </IsoModuleGroup>
      </svg>
    );
  }

  // UV-Vis / NanoDrop / NIR / Turbidity Benchtop Spectrophotometer
  const [m1, m2, m3, m4] = modules;
  return (
    <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="UV-Vis Spectrophotometer Isometric Blueprint">
      <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="uv" />
      <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

      {/* M1: Dual Lamp Source Module */}
      <IsoModuleGroup module={m1} isExploded={isExploded} isSelected={selectedModuleId === m1.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-118, -32, 98, ox, oy)}>
        <IsoBox x={-122} y={-68} z={0} w={74} d={136} h={94} topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight} stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy} />
        <IsoCylinder cx={-85} cy={-26} z={94} r={14} h={16} bodyFill="url(#uv-glass-grad)" topFill="#14B8A6" stroke={pal.glassStroke} strokeWidth={1} originX={ox} originY={oy} />
        <IsoCylinder cx={-85} cy={22} z={94} r={14} h={16} bodyFill="url(#uv-glass-grad)" topFill="#F59E0B" stroke={pal.amber} strokeWidth={1} originX={ox} originY={oy} />
      </IsoModuleGroup>

      {/* M2: Monochromator Optical Bench */}
      <IsoModuleGroup module={m2} isExploded={isExploded} isSelected={selectedModuleId === m2.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(-4, -72, 118, ox, oy)}>
        <IsoBox x={-44} y={-72} z={0} w={110} d={78} h={108} topFill="url(#uv-body-top)" leftFill="url(#uv-body-left)" rightFill="url(#uv-body-right)" stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy} />
        {(() => {
          const a = isoProject(-32, -32, 110, ox, oy);
          const b = isoProject(12, -56, 110, ox, oy);
          const c = isoProject(52, -32, 110, ox, oy);
          return <polyline points={`${a.join(',')} ${b.join(',')} ${c.join(',')}`} fill="none" stroke="#0D9488" strokeWidth="1.8" />;
        })()}
      </IsoModuleGroup>

      {/* M3: Dual-Beam Sample Compartment */}
      <IsoModuleGroup module={m3} isExploded={isExploded} isSelected={selectedModuleId === m3.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(12, 74, 98, ox, oy)}>
        <IsoBox x={-44} y={10} z={0} w={110} d={64} h={74} topFill="url(#uv-body-top)" leftFill="url(#uv-body-left)" rightFill="url(#uv-body-right)" stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy} />
        {/* Dual Quartz Cuvettes */}
        <IsoBox x={-20} y={32} z={74} w={16} d={16} h={28} topFill="url(#uv-glass-grad)" leftFill="url(#uv-glass-grad)" rightFill="url(#uv-glass-grad)" stroke={pal.glassStroke} strokeWidth={1.1} originX={ox} originY={oy} />
        <IsoBox x={20} y={32} z={74} w={16} d={16} h={28} topFill="url(#uv-glass-grad)" leftFill="url(#uv-glass-grad)" rightFill="url(#uv-glass-grad)" stroke={pal.glassStroke} strokeWidth={1.1} originX={ox} originY={oy} />
      </IsoModuleGroup>

      {/* M4: Detector & Spectrum Console */}
      <IsoModuleGroup module={m4} isExploded={isExploded} isSelected={selectedModuleId === m4.id} isDarkMode={isDarkMode} onSelect={onSelectModule} labelAnchor={isoProject(124, 34, 96, ox, oy)}>
        <IsoBox x={70} y={-68} z={0} w={68} d={138} h={98} topFill="url(#uv-body-top)" leftFill="url(#uv-body-left)" rightFill="url(#uv-body-right)" stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy} />
        <IsoFrontPanel x={78} y={70} z={34} w={52} h={46} fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy} />
        <polyline
          points={[
            isoProject(82, 70, 44, ox, oy),
            isoProject(94, 70, 46, ox, oy),
            isoProject(104, 70, 72, ox, oy),
            isoProject(114, 70, 48, ox, oy),
            isoProject(126, 70, 44, ox, oy),
          ].map((p) => p.join(',')).join(' ')}
          fill="none" stroke="#14B8A6" strokeWidth="1.6"
        />
      </IsoModuleGroup>
    </svg>
  );
};
