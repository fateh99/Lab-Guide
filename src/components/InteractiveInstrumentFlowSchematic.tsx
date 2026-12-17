import React, { useRef, useState } from 'react';
import {
  Droplets,
  Zap,
  Gauge,
  Sparkles,
  Layers,
  Activity,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  Cpu,
  Eye,
  RotateCcw,
  ShieldCheck,
  Radio,
} from 'lucide-react';
import { Instrument } from '../types/models';
import { ComponentAnatomy, InstrumentRecord } from '../types/labDatabaseSchema';
import { useHorizontalSmoothScroll } from '../hooks/useMotionPrimitives';
import { SvgFlowParticles } from './MotionPrimitives';

interface FlowNode {
  id: string;
  stepNumber: number;
  nameAr: string;
  nameEn: string;
  subLabelAr: string;
  subLabelEn: string;
  physicalRoleAr: string;
  physicalRoleEn: string;
  keyMetric: string;
  materialHighlightAr: string;
  materialHighlightEn: string;
  mediumType: 'liquid' | 'light' | 'sample' | 'gas' | 'ions';
  iconType: 'reservoir' | 'pump' | 'valve' | 'column' | 'detector' | 'lamp' | 'grating' | 'chopper' | 'cuvette';
}

interface Props {
  instrument: Instrument;
  centralInstrument?: InstrumentRecord;
  selectedCompId: string;
  onSelectComponent: (componentId: string) => void;
  language: 'ar' | 'en';
  isDarkMode: boolean;
}

export const InteractiveInstrumentFlowSchematic: React.FC<Props> = ({
  instrument,
  centralInstrument,
  selectedCompId,
  onSelectComponent,
  language,
  isDarkMode,
}) => {
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const [isPlayingFlow, setIsPlayingFlow] = useState<boolean>(true);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const flowStripRef = useRef<HTMLDivElement>(null);
  useHorizontalSmoothScroll(flowStripRef);

  // Define tailored engineering flow nodes for HPLC and UV-Vis, or dynamic fallback for others
  const isHplc = instrument.id.includes('hplc');
  const isUvVis = instrument.id.includes('uv') || instrument.id.includes('spectro');

  let flowNodes: FlowNode[] = [];

  if (isHplc) {
    flowNodes = [
      {
        id: 'degasser',
        stepNumber: 1,
        nameAr: 'مزيل الغازات الفراغي',
        nameEn: 'Vacuum Degasser',
        subLabelAr: 'طرد فقاعات O₂/N₂ الذائبة',
        subLabelEn: 'Dissolved gas removal',
        physicalRoleAr: 'سحب الغازات الذائبة عبر أنابيب بوليمر Teflon AF النفاذة لمنع تشكل التكهف في المضخة.',
        physicalRoleEn: 'Extracts dissolved gases through Teflon AF membranes to prevent pump cavitation.',
        keyMetric: '< 0.5 ppm O₂',
        materialHighlightAr: 'فلوروبوليمر غير متبلور Teflon AF',
        materialHighlightEn: 'Amorphous Fluoropolymer (Teflon AF)',
        mediumType: 'liquid',
        iconType: 'reservoir',
      },
      {
        id: 'pump',
        stepNumber: 2,
        nameAr: 'مضخة الضغط العالي الترددية',
        nameEn: 'Dual-Piston Reciprocating Pump',
        subLabelAr: 'توليد تدفق هيدروليكي 400 bar',
        subLabelEn: '400 bar hydraulic delivery',
        physicalRoleAr: 'دفع الطور المتحرك بمعدل حجمي ثابت بدقة 0.001 mL/min بواسطة مكابس الياقوت الأزرق الصلب.',
        physicalRoleEn: 'Delivers continuous flow via sapphire plungers and synthetic ruby check valves.',
        keyMetric: '0.05 - 5.0 mL/min • 400 bar',
        materialHighlightAr: 'ياقوت أحادي البلورة (Mohs 9) وفولاذ 316L',
        materialHighlightEn: 'Single-Crystal Sapphire & SUS316L',
        mediumType: 'liquid',
        iconType: 'pump',
      },
      {
        id: 'autosampler',
        stepNumber: 3,
        nameAr: 'المحقن وصمام الحقن 6-Port',
        nameEn: 'Autosampler 6-Port Valve',
        subLabelAr: 'حقن العينة في تيار الضغط العالي',
        subLabelEn: 'Micro-aliquot sample introduction',
        physicalRoleAr: 'إدخال حجم العينة بدقة متناهية (RSD < 0.5%) عبر دوران قرص PEEK rotor seal تحت الضغط الأقصى.',
        physicalRoleEn: 'Precision volume injection into stream via high-pressure PEEK rotor seal rotation.',
        keyMetric: '0.1 - 100 µL • RSD < 0.5%',
        materialHighlightAr: 'بوليمر PEEK عالي النقاوة مع Vespel',
        materialHighlightEn: 'High-Purity PEEK & Vespel Polymer',
        mediumType: 'sample',
        iconType: 'valve',
      },
      {
        id: 'column_compartment',
        stepNumber: 4,
        nameAr: 'فرن عمود الفصل C18',
        nameEn: 'Thermostatted Column C18',
        subLabelAr: 'الفصل الكروماتوغرافي بالطور العاكس',
        subLabelEn: 'Hydrophobic partition separation',
        physicalRoleAr: 'تثبيت حرارة العمود بنظام بلتير لضمان ثبات أزمنة الاحتفاظ وفصل المركبات على حبيبات السيليكا.',
        physicalRoleEn: 'Peltier-controlled temperature holding constant retention times across C18 stationary bed.',
        keyMetric: '10 - 80 °C (±0.05 °C) • 250x4.6 mm',
        materialHighlightAr: 'سيليكا كروية مسامية معدلة بـ C18 وفولاذ 316L',
        materialHighlightEn: 'Octadecylsilane Silica (C18) & 316L',
        mediumType: 'sample',
        iconType: 'column',
      },
      {
        id: 'dad_detector',
        stepNumber: 5,
        nameAr: 'كاشف الامتصاص DAD',
        nameEn: 'Diode Array Detector (DAD)',
        subLabelAr: 'الرصد الطيفي الكمي الفوري',
        subLabelEn: 'Full UV-Vis spectral acquisition',
        physicalRoleAr: 'قياس امتصاص الضوء عند مرور المركبات عبر خلية الجريان الكوارتزية 10 mm ورصدها بـ 1024 دايود.',
        physicalRoleEn: 'Simultaneous multi-wavelength monitoring via 10 mm quartz flow cell and silicon diode array.',
        keyMetric: '190 - 950 nm • 10 mm Flow Cell',
        materialHighlightAr: 'كوارتز مصهور Suprasil فائق النقاوة',
        materialHighlightEn: 'Suprasil Fused Quartz (190 nm cutoff)',
        mediumType: 'light',
        iconType: 'detector',
      },
    ];
  } else if (isUvVis) {
    flowNodes = [
      {
        id: 'uvvis_light_sources',
        stepNumber: 1,
        nameAr: 'المصادر الضوئية (D2 + تنجستن)',
        nameEn: 'Dual D2 & Tungsten Light Sources',
        subLabelAr: 'انبعاث طيف متصل 190-1100 nm',
        subLabelEn: '190-1100 nm continuum radiation',
        physicalRoleAr: 'إصدار أشعة فوق بنفسجية من لمبة الديوتيريوم وأشعة مرئية من لمبة التنجستن-هالوجين.',
        physicalRoleEn: 'Emits continuous UV arc (190–380 nm) and visible halogen continuum (340–1100 nm).',
        keyMetric: '190 - 1100 nm • 2000 hrs D2',
        materialHighlightAr: 'غلاف كوارتزي مصهور مع فتيلة تنجستن',
        materialHighlightEn: 'Quartz Envelope & Pure Tungsten Filament',
        mediumType: 'light',
        iconType: 'lamp',
      },
      {
        id: 'uvvis_monochromator',
        stepNumber: 2,
        nameAr: 'موحد اللون Czerny-Turner',
        nameEn: 'Diffraction Monochromator',
        subLabelAr: 'عزل طول موجي أحادي بدقة 0.1 nm',
        subLabelEn: 'Monochromatic beam isolation',
        physicalRoleAr: 'تشتيت الضوء الأبيض المتصل عبر شبكة حيود هولوغرافية (1200 حز/ملم) لعزل حزمة أحادية اللون.',
        physicalRoleEn: 'Holographic grating dispersion with variable calibrated optical entrance/exit slits.',
        keyMetric: '1200 grooves/mm • Bandwidth 1 nm',
        materialHighlightAr: 'زجاج زيرو-دور (Zerodur) عديم التمدد',
        materialHighlightEn: 'Zerodur Glass-Ceramic Substrate',
        mediumType: 'light',
        iconType: 'grating',
      },
      {
        id: 'uvvis_optical_chopper',
        stepNumber: 3,
        nameAr: 'مقسم الحزمة الدوار (Chopper)',
        nameEn: 'Rotating Optical Beam Chopper',
        subLabelAr: 'تقسيم الضوء لشعاعي عينة ومرجع',
        subLabelEn: 'Dual-beam split (Sample vs Reference)',
        physicalRoleAr: 'يدور بسرعة 50-250 Hz ليعكس نصف الضوء كحزمة مرجعية ويمرر النصف كحزمة عينة لإلغاء أي انجراف.',
        physicalRoleEn: 'Rotates at 100 Hz alternating photons between sample and blank reference path.',
        keyMetric: '50 - 250 Hz Synchronous Chopping',
        materialHighlightAr: 'مرايا ألمنيوم مصقولة بطلاء واقٍ من MgF2',
        materialHighlightEn: 'First-Surface Aluminum & MgF2 Coating',
        mediumType: 'light',
        iconType: 'chopper',
      },
      {
        id: 'uvvis_sample_compartment',
        stepNumber: 4,
        nameAr: 'كوفيتات الكوارتز المتطابقة',
        nameEn: 'Matched Quartz Cuvettes',
        subLabelAr: 'امتصاص العينة وفق قانون بير-لامبرت',
        subLabelEn: 'Beer-Lambert attenuation cell',
        physicalRoleAr: 'تسمح بنفاذ الضوء عبر مسار بصري 10 mm مع امتصاص الجزيئات للفوتونات دون أي امتصاص من الكوارتز.',
        physicalRoleEn: 'Matched 10 mm path length cells ensuring accurate Beer-Lambert molecular absorption.',
        keyMetric: 'b = 10.00 mm ± 0.01 mm • A = ε·b·c',
        materialHighlightAr: 'كوارتز نقي مصهور Far-UV Suprasil',
        materialHighlightEn: 'Synthetic Suprasil Quartz (Q/QS Mark)',
        mediumType: 'sample',
        iconType: 'cuvette',
      },
      {
        id: 'uvvis_detector_pmt',
        stepNumber: 5,
        nameAr: 'مضاعف الفوتونات (PMT)',
        nameEn: 'Photomultiplier Tube (PMT)',
        subLabelAr: 'تضخيم الإشارة الكهروضوئية 10⁶ ضعف',
        subLabelEn: '10⁶ Electron multiplication',
        physicalRoleAr: 'تحويل الفوتونات النافذة إلى إلكترونات عبر مهبط ضوئي وتضخيمها بسلسلة داينودات عالية الحساسية.',
        physicalRoleEn: 'Converts attenuated photons into secondary cascade electrons with extreme gain.',
        keyMetric: '10⁶ Gain • Photometric Range -4 to +4 Abs',
        materialHighlightAr: 'مهبط متعدد القلويات (Multialkali Photocathode)',
        materialHighlightEn: 'Bialkali/Multialkali Photocathode',
        mediumType: 'light',
        iconType: 'detector',
      },
    ];
  } else {
    // Generic dynamic flow constructed from instrument components
    flowNodes = instrument.components.slice(0, 5).map((comp, idx) => ({
      id: comp.id,
      stepNumber: idx + 1,
      nameAr: comp.nameAr,
      nameEn: comp.nameEn,
      subLabelAr: comp.subtitleAr || 'وحدة وظيفية معتمدة',
      subLabelEn: comp.subtitleEn || 'Validated Functional Unit',
      physicalRoleAr: comp.descriptionAr || 'معالجة ونقل العينة أو الإشارة ضمن السلسلة التحليلية.',
      physicalRoleEn: comp.descriptionEn || 'Transfers analytical signal along the processing chain.',
      keyMetric: `Module ${idx + 1} System Stage`,
      materialHighlightAr: 'سبائك ستانلس ستيل ومواد عازلة مخبرية',
      materialHighlightEn: 'Passivated Stainless Steel & Shielding',
      mediumType: idx % 2 === 0 ? 'liquid' : 'sample',
      iconType: 'valve',
    }));
  }

  const selectedNode = flowNodes.find((n) => n.id === selectedCompId) || flowNodes[0];

  return (
    <div className="w-full rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200/80 dark:border-white/10 shadow-xl p-5 sm:p-7 space-y-6 overflow-hidden relative">
      
      {/* 1. SECTION HEADER WITH LIVE FLOW STATUS */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 dark:border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            <span className="text-xs font-mono font-bold tracking-wider text-sky-600 dark:text-sky-400 uppercase">
              {isAr ? 'المخطط الهندسي التدفقي التفاعلي' : 'INTERACTIVE SYSTEM SCHEMATIC'}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-slate-500 font-semibold">
              {isHplc ? 'FLUIDIC & SAMPLE PATH' : isUvVis ? 'DUAL-BEAM OPTICAL PATH' : 'SYSTEM FLOW'}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
            {isHplc
              ? (isAr ? 'مسار الطور المتحرك والعينة داخل منظومة الـ HPLC' : 'HPLC Mobile Phase & Sample Flow Circuit')
              : isUvVis
              ? (isAr ? 'المسار الضوئي الطيفي المزدوج داخل مطياف UV-Vis' : 'UV-Vis Dual-Beam Optical Path Circuit')
              : (isAr ? `المسار التشغيلي لجهاز ${instrument.nameAr}` : `${instrument.nameEn} Operational Flow Circuit`)}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isAr
              ? 'انقر على أي محطة في المخطط لتشريحها فوريّاً، فحص المواد المصنوعة منها، ومطالعة أعطالها الشائعة'
              : 'Click any node to zoom into its engineering anatomy, materials science, and troubleshooting'}
          </p>
        </div>

        {/* Play/Pause Flow Stream Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsPlayingFlow((prev) => !prev)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              isPlayingFlow
                ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20'
                : 'bg-slate-100 dark:bg-white/5 text-slate-500'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{isPlayingFlow ? (isAr ? 'تدفق متحرك نشط' : 'Flow Active') : (isAr ? 'إيقاف الحركة' : 'Flow Paused')}</span>
          </button>
        </div>
      </div>

      {/* 2. THE INTERACTIVE SCHEMATIC DIAGRAM (HORIZONTAL TIMELINE/CIRCUIT) */}
      <div
        ref={flowStripRef}
        className="relative py-4 px-2 overflow-x-auto no-scrollbar"
      >
        
        {/* Animated Connecting Flow Lines (SVG Canvas Background) */}
        <div className="min-w-[760px] relative">
          
          {/* Static Guide Rail Line */}
          <div className="absolute top-[48px] left-[60px] right-[60px] h-[3px] bg-slate-200 dark:bg-slate-800 rounded-full z-0" />

          {/* Animated SVG Flow Circuit + Luminous Flowing Photons / Solvent Pulses */}
          <svg
            viewBox="0 0 800 32"
            preserveAspectRatio="none"
            className="absolute top-[33px] left-[60px] right-[60px] w-[calc(100%-120px)] h-[32px] pointer-events-none z-0 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="schematicFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={isHplc ? '#0ea5e9' : '#a855f7'} />
                <stop offset="50%" stopColor={isHplc ? '#14b8a6' : '#38bdf8'} />
                <stop offset="100%" stopColor={isHplc ? '#f59e0b' : '#10b981'} />
              </linearGradient>
            </defs>
            <path
              d={isAr ? 'M 800 16 L 0 16' : 'M 0 16 L 800 16'}
              fill="none"
              stroke="url(#schematicFlowGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="10 6"
              className={isPlayingFlow ? 'svg-flow-animate opacity-85' : 'opacity-30'}
            />
            <SvgFlowParticles
              active={isPlayingFlow}
              paths={[
                {
                  d: isAr ? 'M 800 16 L 0 16' : 'M 0 16 L 800 16',
                  color: isHplc ? '#2dd4bf' : '#a855f7',
                  duration: '2.8',
                  radius: 3.6,
                  particles: 4,
                },
                {
                  d: isAr ? 'M 800 16 L 0 16' : 'M 0 16 L 800 16',
                  color: isHplc ? '#38bdf8' : '#38bdf8',
                  duration: '3.6',
                  radius: 2.8,
                  particles: 3,
                },
              ]}
            />
          </svg>

          {/* Nodes Row */}
          <div className="grid grid-cols-5 gap-4 relative z-10">
            {flowNodes.map((node, index) => {
              const isSelected = node.id === selectedCompId;
              const isHovered = node.id === hoveredNodeId;

              return (
                <div
                  key={node.id}
                  onClick={() => onSelectComponent(node.id)}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  className="flex flex-col items-center text-center cursor-pointer group transition-transform duration-200 hover:-translate-y-1"
                >
                  {/* Step Pill */}
                  <span
                    className={`font-mono text-[10px] font-black px-2 py-0.5 rounded-full mb-2.5 transition-all ${
                      isSelected
                        ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30 ring-2 ring-sky-400/50'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white'
                    }`}
                  >
                    STEP 0{node.stepNumber}
                  </span>

                  {/* Node Circle / Terminal Badge */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200 relative ${
                      isSelected
                        ? 'bg-sky-600 text-white shadow-xl shadow-sky-600/35 ring-4 ring-sky-500/30 scale-110'
                        : isHovered
                        ? 'bg-sky-500/20 text-sky-600 dark:text-sky-400 ring-2 ring-sky-500/40'
                        : 'bg-white dark:bg-[#0B1320] text-slate-700 dark:text-slate-300 border-2 border-slate-200 dark:border-white/10 shadow-md group-hover:border-sky-500/50'
                    }`}
                  >
                    {/* Icon based on function */}
                    {node.iconType === 'reservoir' && <Droplets className="w-6 h-6" />}
                    {node.iconType === 'pump' && <Gauge className="w-6 h-6" />}
                    {node.iconType === 'valve' && <Zap className="w-6 h-6" />}
                    {node.iconType === 'column' && <Layers className="w-6 h-6" />}
                    {node.iconType === 'detector' && <Eye className="w-6 h-6" />}
                    {node.iconType === 'lamp' && <Sparkles className="w-6 h-6" />}
                    {node.iconType === 'grating' && <Radio className="w-6 h-6" />}
                    {node.iconType === 'chopper' && <RotateCcw className="w-6 h-6" />}
                    {node.iconType === 'cuvette' && <CheckCircle2 className="w-6 h-6" />}

                    {/* Crisp Highlight Ring for Selected Node */}
                    {isSelected && (
                      <span className="absolute -inset-1 rounded-2xl border-2 border-sky-400/75 pointer-events-none" />
                    )}
                  </div>

                  {/* Node Titles */}
                  <div className="mt-3 space-y-0.5">
                    <h4
                      className={`text-xs font-bold leading-snug break-words transition-colors ${
                        isSelected
                          ? 'text-sky-600 dark:text-sky-400 font-black'
                          : 'text-slate-900 dark:text-white group-hover:text-sky-500'
                      }`}
                    >
                      {isAr ? node.nameAr : node.nameEn}
                    </h4>
                    <span className="block text-[10px] font-mono text-slate-400 break-words leading-tight">
                      {isAr ? node.subLabelAr : node.subLabelEn}
                    </span>
                  </div>

                  {/* Metric Chip */}
                  <span className="mt-2 text-[9.5px] font-mono px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 text-slate-600 dark:text-slate-300 break-words block leading-tight">
                    {node.keyMetric}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. ACTIVE NODE FOCUS SPOTLIGHT (DETAILS PREVIEW & QUICK JUMP) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Left: Component Function & Material Spotlight */}
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 font-mono text-[11px] font-bold">
              {selectedNode.id.toUpperCase()}
            </span>
            <span className="text-xs font-black text-slate-900 dark:text-white">
              {isAr ? selectedNode.nameAr : selectedNode.nameEn}
            </span>
            <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
              ({selectedNode.keyMetric})
            </span>
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {isAr ? selectedNode.physicalRoleAr : selectedNode.physicalRoleEn}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-600 dark:text-teal-400">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'المادة الهندسية المختارة:' : 'Engineered Material:'}</span>
              <span className="text-slate-800 dark:text-slate-200 font-medium">
                {isAr ? selectedNode.materialHighlightAr : selectedNode.materialHighlightEn}
              </span>
            </span>
          </div>
        </div>

        {/* Right: Quick Action to Scroll Down to Deep Breakdown */}
        <div className="shrink-0 flex items-center gap-2 self-start md:self-center">
          <button
            onClick={() => {
              const el = document.getElementById('module-deep-anatomy-card');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md shadow-sky-600/20 flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
          >
            <span>{isAr ? 'استعراض التشريح والمواد بالأسفل' : 'Inspect Anatomy Below'}</span>
            <Arrow className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};
