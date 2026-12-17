import React, { useEffect, useMemo } from 'react';
import {
  IsoBlueprintDefs,
  IsoBox,
  IsoCylinder,
  IsoFloorPlate,
  IsoFrontPanel,
  IsoModuleGroup,
  IsoRightPanel,
  getIsoPalette,
  isoProject,
} from './isoPrimitives';
import type { IsoModuleSpec, IsometricBlueprintProps } from './types';

function getChromatographyModules(instrumentId: string): {
  variant: 'hplc' | 'gc' | 'ic';
  modules: IsoModuleSpec[];
} {
  if (
    instrumentId === 'generic_gc' ||
    instrumentId === 'generic_gc_ms' ||
    instrumentId === 'generic_headspace_gas_analyzer'
  ) {
    const isMs = instrumentId === 'generic_gc_ms';
    return {
      variant: 'gc',
      modules: [
        {
          id: 'gc_chassis',
          code: 'M1',
          nameAr: 'الهيكل الرئيسي ووحدة التحكم الرقمية',
          nameEn: 'Main Chassis & Digital Controller',
          explodeOffset: [0, 34],
          matchKeywords: ['workstation', 'electrometer_data', 'chassis', 'controller', 'data'],
          engineeringAr: 'هيكل فولاذي معزول حرارياً يحوي لوحات التحكم الإلكتروني بضغط الغاز (EPC) ومعالج الإشارة.',
          engineeringEn: 'Thermally insulated steel chassis housing Electronic Pneumatic Control (EPC) boards and signal electronics.',
          compendialAr: 'يضمن استقرار المعايرة الزمنية والتوثيق الرقمي المتوافق مع 21 CFR Part 11 و USP <621>.',
          compendialEn: 'Ensures retention time reproducibility and 21 CFR Part 11 / USP <621> compliant data acquisition.',
          compendialRef: 'USP <621> Chromatography',
        },
        {
          id: 'gc_oven',
          code: 'M2',
          nameAr: 'فرن العمود الشعري المبرمج حرارياً',
          nameEn: 'Programmable Capillary Column Oven',
          explodeOffset: [-34, 10],
          matchKeywords: ['capillary_column', 'column', 'oven', 'thermal'],
          engineeringAr: 'غرفة تسخين سريعة الاستجابة مع مروحة تدوير هواء وعمود شعري من السيليكا المنصهرة للفصل الحراري.',
          engineeringEn: 'Low-thermal-mass convection oven housing a coiled fused-silica capillary column for temperature-programmed separation.',
          compendialAr: 'يتحكم بدقة ±0.1°C في تدرج الحرارة لفصل المذيبات المتبقية (USP <467>) والمركبات المتطايرة.',
          compendialEn: 'Maintains ±0.1°C ramp accuracy critical for residual solvents (USP <467>) and volatile assay resolution.',
          compendialRef: 'USP <467> / EP 2.2.28',
        },
        {
          id: 'gc_epc',
          code: 'M3',
          nameAr: 'منظم الغاز الحامل (EPC) والمرشحات',
          nameEn: 'Carrier Gas EPC & Purification',
          explodeOffset: [-48, -28],
          matchKeywords: ['carrier_gas', 'epc_controller', 'gas', 'pneumatic'],
          engineeringAr: 'وحدة تنظيم إلكتروني لتدفق الهيليوم أو الهيدروجين أو النيتروجين بضغط ثابت وسرعة خطية مستقرة.',
          engineeringEn: 'Electronic pneumatic manifold regulating high-purity He, H2, or N2 carrier gas flow and linear velocity.',
          compendialAr: 'يمنع أكسدة الطور الثابت ويحافظ على كفاءة الفصل وعدد الصفائح النظرية (N).',
          compendialEn: 'Prevents stationary phase oxidation and preserves theoretical plate count (N) and retention stability.',
          compendialRef: 'USP <621>',
        },
        {
          id: 'gc_injector',
          code: 'M4',
          nameAr: 'الحاقن الحراري وبرج الحقن الآلي',
          nameEn: 'Split/Splitless Injector & Autosampler Tower',
          explodeOffset: [0, -48],
          matchKeywords: ['gc_injector', 'gc_autosampler', 'injector', 'autosampler', 'headspace'],
          engineeringAr: 'حاقن مسخّن مزود ببطانة زجاجية (Liner) وحاجز سيليكوني لتبخير العينة فوراً وحقنها بدقة ميكروليترية.',
          engineeringEn: 'Heated split/splitless inlet with deactivated glass liner and precision micro-syringe tower for instant vaporization.',
          compendialAr: 'يضمن دقة التكرار (RSD < 1%) ويمنع التمييز الحراري أو تلوث العينات المتبادلة.',
          compendialEn: 'Delivers high injection precision (RSD < 1%) while preventing thermal discrimination and carryover.',
          compendialRef: 'USP <621> System Suitability',
        },
        {
          id: 'gc_detector',
          code: 'M5',
          nameAr: isMs ? 'مطياف الكتلة الرباعي (Quadrupole MS)' : 'كاشف التأين باللهب (FID / TCD)',
          nameEn: isMs ? 'Quadrupole Mass Spectrometer (MS)' : 'Flame Ionization Detector (FID / TCD)',
          explodeOffset: [46, -16],
          matchKeywords: ['fid_detector', 'tcd_ms_detector', 'detector', 'ms', 'quadrupole'],
          engineeringAr: isMs
            ? 'مصدر تأين إلكتروني (EI) ومحلل كتلة رباعي تحت تفريغ عالٍ لتحديد الكتل الجزيئية بدقة.'
            : 'كاشف لهب هيدروجيني يؤيّن المركبات العضوية ويحولها إلى تيار إلكتروميتري خطي واسع المدى.',
          engineeringEn: isMs
            ? 'High-vacuum Electron Ionization (EI) source and quadrupole mass filter for definitive compound identification.'
            : 'Hydrogen-air flame ionization cell converting eluting organic vapors into a wide linear electrometer signal.',
          compendialAr: 'يوفر حساسية فائقة (LOD/LOQ) لتحليل الشوائب النزرة والمذيبات العضوية الدوائية.',
          compendialEn: 'Provides ultra-low LOD/LOQ sensitivity for trace impurity profiling and pharmacopoeial assays.',
          compendialRef: 'ICH Q2(R2) / USP <621>',
        },
      ],
    };
  }

  if (instrumentId === 'generic_ic') {
    return {
      variant: 'ic',
      modules: [
        {
          id: 'ic_reservoir',
          code: 'M1',
          nameAr: 'خزان الطور المتحرك ومولد الإليونت',
          nameEn: 'Eluent Reservoir & Electrolytic Generator',
          explodeOffset: [0, -52],
          matchKeywords: ['ic_eluent_reservoir', 'eluent_generator', 'reservoir', 'mobile_phase'],
          engineeringAr: 'عبوة ماء فائق النقاء مع خرطوشة توليد إلكتروليتي لإنتاج تدرج KOH/MSA بدقة دون تحضير يدوي.',
          engineeringEn: 'Ultrapure water bottle paired with an electrolytic cartridge generating precise KOH/MSA gradients automatically.',
          compendialAr: 'يزيل أخطاء تحضير المحاليل وتلوث الكربونات لضمان استقرار خط الأساس في تحليل الأيونات.',
          compendialEn: 'Eliminates manual eluent preparation error and carbonate drift for ultra-stable ion baselines.',
          compendialRef: 'USP <1065> Ion Chromatography',
        },
        {
          id: 'ic_pump',
          code: 'M2',
          nameAr: 'مضخة PEEK الخالية من المعادن',
          nameEn: 'Metal-Free PEEK Analytical Pump',
          explodeOffset: [-42, -12],
          matchKeywords: ['peek_pump', 'peek_pump_head', 'pump'],
          engineeringAr: 'مسار سوائل بالكامل من بوليمر PEEK الخامل كيميائياً لمقاومة الأحماض والقلويات القوية دون تسرب أيونات معدنية.',
          engineeringEn: 'Inert PEEK dual-piston pump path resistant to strong acids/bases with zero metal ion leaching.',
          compendialAr: 'يحافظ على ثبات معدل التدفق ومنع تداخل الأيونات المعدنية في التحاليل الدوائية والبيئية.',
          compendialEn: 'Maintains pulsation-free flow and prevents transition-metal contamination in compendial ion assays.',
          compendialRef: 'USP <1065> / EPA 300.1',
        },
        {
          id: 'ic_autosampler',
          code: 'M3',
          nameAr: 'وحدة الحقن الآلي وحلقة العينة',
          nameEn: 'IC Autosampler & Sample Loop',
          explodeOffset: [42, -8],
          matchKeywords: ['ic_autosampler', 'autosampler', 'injector'],
          engineeringAr: 'صمام حقن سداسي المنافذ من PEEK مع صينية قوارير بولي بروبيلين لحقن العينات المائية.',
          engineeringEn: 'Metal-free 6-port PEEK injection valve and polypropylene vial tray for automated aqueous sampling.',
          compendialAr: 'يضمن دقة الحجم المحقون وتقليل التلوث التبادلي في فحوصات الأنيونات والكاتيونات.',
          compendialEn: 'Ensures volumetric accuracy and minimal carryover in anion/cation pharmacopoeial screening.',
          compendialRef: 'USP <1065>',
        },
        {
          id: 'ic_suppressor',
          code: 'M4',
          nameAr: 'عمود التبادل الأيوني والمثبط الإلكتروني',
          nameEn: 'Ion-Exchange Column & Suppressor',
          explodeOffset: [-34, 24],
          matchKeywords: ['ic_column', 'ic_suppressor', 'guard_column', 'column'],
          engineeringAr: 'عمود فصل أيوني متبوع بمثبط غشائي يخفض ناقلية الطور المتحرك ويرفع حساسية الأيونات المحللة.',
          engineeringEn: 'Ion-exchange separator column coupled to an electrolytic membrane suppressor reducing background conductivity.',
          compendialAr: 'يرفع نسبة الإشارة إلى الضجيج (S/N) لاكتشاف الأيونات النزرة بمستوى ppb.',
          compendialEn: 'Boosts signal-to-noise ratio (S/N) to enable sub-ppb trace ion quantification.',
          compendialRef: 'USP <1065> / EP 2.2.29',
        },
        {
          id: 'ic_detector',
          code: 'M5',
          nameAr: 'كاشف الناقلية الكهربائية الحراري',
          nameEn: 'Thermostatted Conductivity Detector',
          explodeOffset: [34, 28],
          matchKeywords: ['conductivity_detector', 'detector', 'ic_workstation'],
          engineeringAr: 'خلية قياس ناقلية مثبتة حرارياً لقياس استجابة الأنيونات والكاتيونات المذابة بمدى ديناميكي واسع.',
          engineeringEn: 'Temperature-stabilized conductivity flow cell measuring ionic response across a wide dynamic range.',
          compendialAr: 'يوفر دقة كمية معتمدة لفحص الكلوريد والكبريتات والأيونات المضادة في المستحضرات.',
          compendialEn: 'Provides validated quantitative accuracy for chloride, sulfate, and counter-ion assays.',
          compendialRef: 'USP <1065>',
        },
      ],
    };
  }

  // Default: HPLC / UHPLC / LC-MS-MS modular vertical stack
  const isUhplc = instrumentId === 'generic_uhplc';
  const isLcMs = instrumentId === 'generic_lc_ms_ms';
  return {
    variant: 'hplc',
    modules: [
      {
        id: 'lc_reservoirs',
        code: 'M1',
        nameAr: 'خزانات الطور المتحرك (المذيبات)',
        nameEn: 'Mobile Phase Solvent Tray & Reservoirs',
        explodeOffset: [0, -56],
        matchKeywords: ['mobile_phase', 'solvent', 'reservoir', 'degasser'],
        engineeringAr: 'صينية علوية تضم زجاجات المذيبات (ماء HPLC، أسيتونتريل، ميثانول، محاليل منظمة) مع مرشحات سحب 2–10 µm.',
        engineeringEn: 'Top solvent organizer holding borosilicate mobile phase bottles with 2–10 µm inlet suction filters.',
        compendialAr: 'تؤمّن تغذية نقية خالية من الجسيمات والفقاعات لمنع انسداد الصمامات والعمود وفق USP <621>.',
        compendialEn: 'Supplies particle-free, degassed mobile phase to prevent check-valve fouling per USP <621>.',
        compendialRef: 'USP <621> Liquid Chromatography',
      },
      {
        id: 'lc_pump',
        code: 'M2',
        nameAr: isUhplc ? 'مضخة الضغط الفائق (UHPLC حتى 1500 bar)' : 'وحدة الضخ عالي الضغط ونازع الغازات',
        nameEn: isUhplc ? 'Ultra-High Pressure Pump (1500 bar)' : 'High-Pressure Pump & Vacuum Degasser',
        explodeOffset: [-44, -22],
        matchKeywords: ['pump_module', 'pump_head', 'pump', 'degasser', 'mixer'],
        engineeringAr: 'مضخة مزدوجة المكابس من الياقوت (Sapphire) مع صمامات كروية ياقوتية ونازع غازات فراغي لتدفق خالٍ من النبض.',
        engineeringEn: 'Dual-piston sapphire reciprocating pump with ruby check valves and vacuum degasser for pulse-free flow.',
        compendialAr: 'تتحكم بدقة تدفق وتدرج المزج لضمان ثبات زمن الاحتجاز (RT) ودقة التكميم الدوائي.',
        compendialEn: 'Delivers exact flow and gradient proportioning required for retention time and assay repeatability.',
        compendialRef: 'USP <621> / ICH Q2(R2)',
      },
      {
        id: 'lc_autosampler',
        code: 'M3',
        nameAr: 'وحدة الحقن الآلي (Autosampler)',
        nameEn: 'Precision Autosampler & Vial Bay',
        explodeOffset: [46, -6],
        matchKeywords: ['autosampler', 'injector', 'vial', 'needle'],
        engineeringAr: 'ذراع حقن روبوتية وإبرة فولاذية وصمام سداسي المنافذ لحقن أحجام دقيقة (0.1–100 µL) من قوارير العينات.',
        engineeringEn: 'Robotic XYZ needle assembly and high-pressure 6-port injection valve delivering 0.1–100 µL aliquots.',
        compendialAr: 'تحقق تكرارية حقن عالية (RSD ≤ 0.5%) وتمنع التلوث المتبادل (Carryover) في فحوصات الثباتية.',
        compendialEn: 'Ensures injection repeatability (RSD ≤ 0.5%) and minimizes carryover during stability testing.',
        compendialRef: 'USP <621> Injection Precision',
      },
      {
        id: 'lc_column_oven',
        code: 'M4',
        nameAr: 'فرن العمود الكروماتوغرافي (Column Oven)',
        nameEn: 'Thermostatted Column Compartment',
        explodeOffset: [-44, 18],
        matchKeywords: ['column', 'column_oven', 'stationary'],
        engineeringAr: 'حجرة حرارية دقيقة تحوي عمود الفصل (مثل C18) مملوء بجسيمات السيليكا لإحداث الفصل الكيميائي بين المركبات.',
        engineeringEn: 'Thermostatted enclosure housing the silica-packed separation column (e.g., C18) for controlled partitioning.',
        compendialAr: 'يثبّت اللزوجة والانتقائية والدقة الفصلية (Resolution Rs ≥ 2.0) ومعامل التماثل (Tailing Factor).',
        compendialEn: 'Stabilizes viscosity, selectivity, chromatographic resolution (Rs ≥ 2.0), and tailing factor.',
        compendialRef: 'USP <621> / EP 2.2.29',
      },
      {
        id: 'lc_detector',
        code: 'M5',
        nameAr: isLcMs ? 'مطياف الكتلة الثلاثي (Triple Quad MS/MS)' : 'الكاشف الضوئي (UV-Vis / PDA Detector)',
        nameEn: isLcMs ? 'Triple Quadrupole Mass Detector (MS/MS)' : 'UV-Vis / Photodiode Array Detector',
        explodeOffset: [42, 30],
        matchKeywords: ['detector', 'flow_cell', 'uv', 'pda', 'ms'],
        engineeringAr: isLcMs
          ? 'مصدر تأين بالرش الكهربائي (ESI) وثلاثة مرشحات رباعية لانتقائية جزيئية فائقة (MRM).'
          : 'مصباح ديوتيريوم وخلية تدفق من الكوارتز ومصفوفة ثنائيات ضوئية لقياس الامتصاص الطيفي المستمر.',
        engineeringEn: isLcMs
          ? 'Electrospray Ionization (ESI) interface and triple-quadrupole mass analyzer for MRM selectivity.'
          : 'Deuterium lamp, quartz flow cell, and photodiode array quantifying absorbance spectra continuously.',
        compendialAr: 'يقيس نقاوة القمة الطيفية (Peak Purity) والخطية والحدود الدنيا للكشف حسب دساتير الأدوية.',
        compendialEn: 'Verifies spectral peak purity, linearity, and quantitation limits per pharmacopoeial standards.',
        compendialRef: 'USP <621> / ICH Q2(R2)',
      },
    ],
  };
}

export const IsoChromatographySvg: React.FC<IsometricBlueprintProps> = ({
  instrumentId,
  isDarkMode,
  isExploded,
  selectedModuleId,
  onSelectModule,
  onModulesReady,
}) => {
  const pal = getIsoPalette(isDarkMode);
  const { variant, modules } = useMemo(() => getChromatographyModules(instrumentId), [instrumentId]);

  useEffect(() => {
    onModulesReady?.(modules);
  }, [modules, onModulesReady]);

  const strokeFor = (id: string) => (selectedModuleId === id ? '#0D9488' : pal.stroke);
  const swFor = (id: string) => (selectedModuleId === id ? 2.2 : 1.25);

  if (variant === 'gc') {
    const [m1, m2, m3, m4, m5] = modules;
    return (
      <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Gas Chromatograph Isometric Blueprint">
        <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="gc" />
        <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={320} originY={355} />

        {/* M1: Base Chassis & Control Console */}
        <IsoModuleGroup
          module={m1}
          isExploded={isExploded}
          isSelected={selectedModuleId === m1.id}
          isDarkMode={isDarkMode}
          onSelect={onSelectModule}
          labelAnchor={isoProject(115, 78, 12, 320, 355)}
        >
          <IsoBox
            x={-110} y={-70} z={0} w={220} d={140} h={28}
            topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight}
            stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={320} originY={355}
          />
          {/* Right Digital Display Wing */}
          <IsoBox
            x={42} y={-68} z={28} w={68} d={136} h={132}
            topFill="url(#gc-body-top)" leftFill="url(#gc-body-left)" rightFill="url(#gc-body-right)"
            stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={320} originY={355}
          />
          <IsoFrontPanel
            x={50} y={68} z={96} w={52} h={46}
            fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={320} originY={355}
          />
          {/* Mini chromatogram curve inside screen */}
          <polyline
            points={[
              isoProject(54, 68, 108, 320, 355),
              isoProject(64, 68, 108, 320, 355),
              isoProject(70, 68, 134, 320, 355),
              isoProject(76, 68, 108, 320, 355),
              isoProject(86, 68, 124, 320, 355),
              isoProject(94, 68, 108, 320, 355),
            ].map((p) => p.join(',')).join(' ')}
            fill="none" stroke="#14B8A6" strokeWidth="1.5"
          />
        </IsoModuleGroup>

        {/* M3: Carrier Gas EPC Block (Rear-left) */}
        <IsoModuleGroup
          module={m3}
          isExploded={isExploded}
          isSelected={selectedModuleId === m3.id}
          isDarkMode={isDarkMode}
          onSelect={onSelectModule}
          labelAnchor={isoProject(-95, -55, 165, 320, 355)}
        >
          <IsoBox
            x={-110} y={-70} z={118} w={74} d={60} h={46}
            topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight}
            stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={320} originY={355}
          />
          <IsoCylinder
            cx={-92} cy={-45} z={164} r={10} h={22}
            bodyFill="url(#gc-metal-cyl)" topFill={pal.accent}
            stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={320} originY={355}
          />
          <IsoCylinder
            cx={-62} cy={-45} z={164} r={10} h={22}
            bodyFill="url(#gc-metal-cyl)" topFill={pal.amber}
            stroke={strokeFor(m3.id)} strokeWidth={1.1} originX={320} originY={355}
          />
        </IsoModuleGroup>

        {/* M2: Programmable Column Oven + Capillary Coil Cutaway */}
        <IsoModuleGroup
          module={m2}
          isExploded={isExploded}
          isSelected={selectedModuleId === m2.id}
          isDarkMode={isDarkMode}
          onSelect={onSelectModule}
          labelAnchor={isoProject(-108, 52, 85, 320, 355)}
        >
          <IsoBox
            x={-110} y={-68} z={28} w={148} d={136} h={132}
            topFill="url(#gc-body-top)" leftFill="url(#gc-body-left)" rightFill="url(#gc-body-right)"
            stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={320} originY={355}
          />
          {/* Cutaway oven door frame */}
          <IsoFrontPanel
            x={-98} y={68} z={40} w={124} h={108}
            fill={pal.darkLeft} stroke={strokeFor(m2.id)} strokeWidth={1.2} originX={320} originY={355}
          />
          {/* Capillary column concentric ellipse cutaway */}
          {(() => {
            const [cx, cy] = isoProject(-36, 68, 94, 320, 355);
            return (
              <g>
                <ellipse cx={cx} cy={cy} rx="34" ry="24" fill="none" stroke={pal.amber} strokeWidth="2.2" transform={`rotate(22 ${cx} ${cy})`} />
                <ellipse cx={cx} cy={cy} rx="25" ry="18" fill="none" stroke={pal.accent} strokeWidth="1.6" transform={`rotate(22 ${cx} ${cy})`} />
                <circle cx={cx} cy={cy} r="9" fill={pal.metalRight} stroke={pal.stroke} strokeWidth="1" />
              </g>
            );
          })()}
        </IsoModuleGroup>

        {/* M4: Injector & Autosampler Tower */}
        <IsoModuleGroup
          module={m4}
          isExploded={isExploded}
          isSelected={selectedModuleId === m4.id}
          isDarkMode={isDarkMode}
          onSelect={onSelectModule}
          labelAnchor={isoProject(-24, -10, 252, 320, 355)}
        >
          <IsoBox
            x={-48} y={-32} z={160} w={56} d={56} h={92}
            topFill="url(#gc-body-top)" leftFill="url(#gc-body-left)" rightFill="url(#gc-body-right)"
            stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={320} originY={355}
          />
          {/* Syringe Plunger Column */}
          <IsoCylinder
            cx={-20} cy={-4} z={252} r={8} h={24}
            bodyFill="url(#gc-metal-cyl)" topFill={pal.accent}
            stroke={strokeFor(m4.id)} strokeWidth={1.1} originX={320} originY={355}
          />
          {/* Sample Vial Carousel */}
          <IsoBox
            x={-44} y={24} z={160} w={48} d={34} h={20}
            topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight}
            stroke={strokeFor(m4.id)} strokeWidth={1.1} originX={320} originY={355}
          />
          <IsoCylinder cx={-30} cy={40} z={180} r={5} h={14} bodyFill="url(#gc-glass-grad)" topFill={pal.accent} stroke={pal.glassStroke} strokeWidth={0.9} originX={320} originY={355} />
          <IsoCylinder cx={-12} cy={40} z={180} r={5} h={14} bodyFill="url(#gc-glass-grad)" topFill={pal.accent} stroke={pal.glassStroke} strokeWidth={0.9} originX={320} originY={355} />
        </IsoModuleGroup>

        {/* M5: FID / MS Detector */}
        <IsoModuleGroup
          module={m5}
          isExploded={isExploded}
          isSelected={selectedModuleId === m5.id}
          isDarkMode={isDarkMode}
          onSelect={onSelectModule}
          labelAnchor={isoProject(125, -20, 175, 320, 355)}
        >
          {instrumentId === 'generic_gc_ms' ? (
            <>
              {/* Quadrupole Vacuum Chamber Side Unit */}
              <IsoBox
                x={116} y={-58} z={18} w={74} d={116} h={114}
                topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight}
                stroke={strokeFor(m5.id)} strokeWidth={swFor(m5.id)} originX={320} originY={355}
              />
              <IsoRightPanel
                x={190} y={-40} z={38} d={80} h={74}
                fill={pal.darkRight} stroke={pal.accent} strokeWidth={1.2} originX={320} originY={355}
              />
            </>
          ) : (
            <>
              <IsoBox
                x={20} y={-44} z={160} w={68} d={58} h={34}
                topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight}
                stroke={strokeFor(m5.id)} strokeWidth={swFor(m5.id)} originX={320} originY={355}
              />
              <IsoCylinder
                cx={54} cy={-15} z={194} r={16} h={36}
                bodyFill="url(#gc-metal-cyl)" topFill={pal.darkTop}
                stroke={strokeFor(m5.id)} strokeWidth={1.2} originX={320} originY={355}
              />
            </>
          )}
        </IsoModuleGroup>
      </svg>
    );
  }

  // HPLC / UHPLC / LC-MS-MS / IC Modular Stack Blueprint
  const [m1, m2, m3, m4, m5] = modules;
  const isLcMs = instrumentId === 'generic_lc_ms_ms';
  const ox = isLcMs ? 285 : 320;
  const oy = 365;

  return (
    <svg viewBox="0 0 640 440" className="w-full h-full select-none" role="img" aria-label="Liquid Chromatography Isometric Blueprint">
      <IsoBlueprintDefs isDarkMode={isDarkMode} prefix="lc" />
      <IsoFloorPlate isDarkMode={isDarkMode} isExploded={isExploded} originX={ox} originY={oy} />

      {/* M5: Detector Module (Bottom base tier — or side MS module for LC-MS/MS) */}
      <IsoModuleGroup
        module={m5}
        isExploded={isExploded}
        isSelected={selectedModuleId === m5.id}
        isDarkMode={isDarkMode}
        onSelect={onSelectModule}
        labelAnchor={isoProject(isLcMs ? 168 : 96, 65, 24, ox, oy)}
      >
        <IsoBox
          x={-88} y={-64} z={0} w={176} d={128} h={42}
          topFill="url(#lc-body-top)" leftFill="url(#lc-body-left)" rightFill="url(#lc-body-right)"
          stroke={strokeFor(m5.id)} strokeWidth={swFor(m5.id)} originX={ox} originY={oy}
        />
        <IsoFrontPanel
          x={-72} y={64} z={10} w={56} h={22}
          fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.1} originX={ox} originY={oy}
        />
        <IsoFrontPanel
          x={-4} y={64} z={12} w={74} h={18}
          fill={pal.darkLeft} stroke={pal.strokeSoft} strokeWidth={0.9} originX={ox} originY={oy}
        />
        {isLcMs && (
          <>
            <IsoBox
              x={102} y={-58} z={0} w={92} d={116} h={132}
              topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight}
              stroke={strokeFor(m5.id)} strokeWidth={swFor(m5.id)} originX={ox} originY={oy}
            />
            <IsoFrontPanel
              x={114} y={58} z={68} w={68} h={46}
              fill={pal.screenBg} stroke={pal.accent} strokeWidth={1.2} originX={ox} originY={oy}
            />
          </>
        )}
      </IsoModuleGroup>

      {/* M4: Column Oven / Suppressor Chamber */}
      <IsoModuleGroup
        module={m4}
        isExploded={isExploded}
        isSelected={selectedModuleId === m4.id}
        isDarkMode={isDarkMode}
        onSelect={onSelectModule}
        labelAnchor={isoProject(-96, 48, 66, ox, oy)}
      >
        <IsoBox
          x={-88} y={-64} z={46} w={176} d={128} h={42}
          topFill="url(#lc-body-top)" leftFill="url(#lc-body-left)" rightFill="url(#lc-body-right)"
          stroke={strokeFor(m4.id)} strokeWidth={swFor(m4.id)} originX={ox} originY={oy}
        />
        {/* Recessed column bay + C18 column cartridge */}
        <IsoFrontPanel
          x={-76} y={64} z={54} w={152} h={26}
          fill={pal.darkLeft} stroke={pal.strokeSoft} strokeWidth={1} originX={ox} originY={oy}
        />
        <IsoFrontPanel
          x={-54} y={64} z={63} w={108} h={9}
          fill="url(#lc-accent-grad)" stroke={pal.stroke} strokeWidth={0.9} originX={ox} originY={oy}
        />
      </IsoModuleGroup>

      {/* M3: Autosampler Module */}
      <IsoModuleGroup
        module={m3}
        isExploded={isExploded}
        isSelected={selectedModuleId === m3.id}
        isDarkMode={isDarkMode}
        onSelect={onSelectModule}
        labelAnchor={isoProject(98, 48, 118, ox, oy)}
      >
        <IsoBox
          x={-88} y={-64} z={92} w={176} d={128} h={56}
          topFill="url(#lc-body-top)" leftFill="url(#lc-body-left)" rightFill="url(#lc-body-right)"
          stroke={strokeFor(m3.id)} strokeWidth={swFor(m3.id)} originX={ox} originY={oy}
        />
        {/* Tinted glass vial bay door */}
        <IsoFrontPanel
          x={-74} y={64} z={100} w={106} h={40}
          fill="url(#lc-glass-grad)" stroke={pal.glassStroke} strokeWidth={1.1} originX={ox} originY={oy}
        />
        {/* Sample vials silhouette */}
        {[-60, -40, -20, 0, 16].map((vx) => (
          <IsoFrontPanel
            key={vx}
            x={vx} y={64} z={104} w={10} h={20}
            fill={pal.metalTop} stroke={pal.accent} strokeWidth={0.8} originX={ox} originY={oy}
          />
        ))}
        {/* Status LED bar */}
        <IsoFrontPanel
          x={44} y={64} z={112} w={30} h={16}
          fill={pal.screenBg} stroke={pal.accent} strokeWidth={1} originX={ox} originY={oy}
        />
      </IsoModuleGroup>

      {/* M2: High-Pressure Pump & Degasser */}
      <IsoModuleGroup
        module={m2}
        isExploded={isExploded}
        isSelected={selectedModuleId === m2.id}
        isDarkMode={isDarkMode}
        onSelect={onSelectModule}
        labelAnchor={isoProject(-96, 42, 174, ox, oy)}
      >
        <IsoBox
          x={-88} y={-64} z={152} w={176} d={128} h={46}
          topFill="url(#lc-body-top)" leftFill="url(#lc-body-left)" rightFill="url(#lc-body-right)"
          stroke={strokeFor(m2.id)} strokeWidth={swFor(m2.id)} originX={ox} originY={oy}
        />
        {/* Dual Pump Head Assembly */}
        <IsoFrontPanel
          x={-74} y={64} z={160} w={68} h={30}
          fill={pal.metalLeft} stroke={pal.stroke} strokeWidth={1} originX={ox} originY={oy}
        />
        <IsoFrontPanel
          x={-62} y={64} z={166} w={18} h={18}
          fill={pal.darkTop} stroke={pal.accent} strokeWidth={1} originX={ox} originY={oy}
        />
        <IsoFrontPanel
          x={-36} y={64} z={166} w={18} h={18}
          fill={pal.darkTop} stroke={pal.accent} strokeWidth={1} originX={ox} originY={oy}
        />
        {/* Pressure Bar Readout */}
        <IsoFrontPanel
          x={10} y={64} z={164} w={64} h={22}
          fill={pal.screenBg} stroke={pal.accent} strokeWidth={1} originX={ox} originY={oy}
        />
      </IsoModuleGroup>

      {/* M1: Mobile Phase Solvent Tray & 4 Bottles */}
      <IsoModuleGroup
        module={m1}
        isExploded={isExploded}
        isSelected={selectedModuleId === m1.id}
        isDarkMode={isDarkMode}
        onSelect={onSelectModule}
        labelAnchor={isoProject(82, -45, 250, ox, oy)}
      >
        <IsoBox
          x={-84} y={-60} z={200} w={168} d={120} h={14}
          topFill={pal.metalTop} leftFill={pal.metalLeft} rightFill={pal.metalRight}
          stroke={strokeFor(m1.id)} strokeWidth={swFor(m1.id)} originX={ox} originY={oy}
        />
        {/* 4 Isometric Solvent Reservoirs */}
        {[
          { cx: -52, cy: -16, cap: '#0D9488' },
          { cx: -14, cy: -16, cap: '#0284C7' },
          { cx: 24, cy: -16, cap: '#D97706' },
          { cx: 60, cy: -16, cap: '#475569' },
        ].map((b, idx) => (
          <g key={idx}>
            <IsoCylinder
              cx={b.cx} cy={b.cy} z={214} r={14} h={42}
              bodyFill="url(#lc-glass-grad)" topFill={pal.topLight}
              stroke={strokeFor(m1.id)} strokeWidth={1.1} originX={ox} originY={oy}
            />
            <IsoCylinder
              cx={b.cx} cy={b.cy} z={256} r={7} h={10}
              bodyFill={b.cap} topFill={b.cap}
              stroke={pal.stroke} strokeWidth={0.9} originX={ox} originY={oy}
            />
          </g>
        ))}
      </IsoModuleGroup>
    </svg>
  );
};
