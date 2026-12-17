import React, { useState } from 'react';
import {
  Play,
  Pause,
  Gauge,
  Activity,
  RotateCcw,
  Zap,
  Sliders,
  CheckCircle2,
  AlertCircle,
  Eye,
  Layers,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

export interface MechanicalPrincipleProfile {
  hasMovingParts: boolean;
  mechanismType:
    | 'reciprocating_piston'
    | 'pump_head_plunger'
    | 'sapphire_plunger'
    | 'rotary_valve'
    | 'oscillating_diaphragm'
    | 'convection_fan'
    | 'vortex_mixer'
    | 'none';
  titleEn: string;
  titleAr: string;
  subTitleEn: string;
  subTitleAr: string;
  motionDescriptionEn: string;
  motionDescriptionAr: string;
  cycleDurationSec: number;
  parts: {
    nameEn: string;
    nameAr: string;
    motionEn: string;
    motionAr: string;
    materialEn: string;
    materialAr: string;
  }[];
  specifications: {
    labelEn: string;
    labelAr: string;
    value: string;
  }[];
}

interface Mechanical2D5LayerProps {
  profile: MechanicalPrincipleProfile;
  theme: CategoryTheme;
  isArabic?: boolean;
}

export const Mechanical2D5Layer: React.FC<Mechanical2D5LayerProps> = ({
  profile,
  theme,
  isArabic = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);
  const [showWireframe, setShowWireframe] = useState<boolean>(false);

  // Compute animation duration adjusted by speed
  const effectiveDuration = profile.cycleDurationSec / speedMultiplier;

  // Render static notice if component has no moving parts
  if (!profile.hasMovingParts) {
    return (
      <div className="relative w-full h-full bg-linear-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] p-6 flex flex-col items-center justify-center text-center text-slate-200 select-none overflow-hidden">
        <div className="w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center mb-4 text-cyan-400 shadow-lg">
          <Layers className="w-8 h-8" />
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-800 text-cyan-300 border border-slate-700 mb-2">
          {isArabic ? 'بنية ساكنة غير ميكانيكية' : 'SOLID-STATE ARCHITECTURE'}
        </span>
        <h3 className="text-lg font-bold text-white mb-2">
          {isArabic ? profile.titleAr : profile.titleEn}
        </h3>
        <p className="text-xs text-slate-300 max-w-md mb-4 leading-relaxed">
          {isArabic ? profile.motionDescriptionAr : profile.motionDescriptionEn}
        </p>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-xs font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {isArabic
              ? 'يعمل المكون عبر مبادئ كيميائية أو بصرية أو حاسوبية خالية من الإجهاد الميكانيكي'
              : 'Operates via chemical, optical, or software principles without mechanical wear'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full bg-[#080D1A] overflow-hidden flex flex-col justify-between p-3 select-none text-slate-100"
      dir="ltr"
    >
      {/* SCOPED CSS FOR 2.5D ISOMETRIC ENGINE & MECHANICAL ANIMATIONS */}
      <style>{`
        @keyframes pistonOscillate1 {
          0%, 100% {
            transform: translateZ(0px) translateX(-42px);
          }
          50% {
            transform: translateZ(24px) translateX(18px);
          }
        }
        @keyframes pistonOscillate2 {
          0%, 100% {
            transform: translateZ(24px) translateX(18px);
          }
          50% {
            transform: translateZ(0px) translateX(-42px);
          }
        }
        @keyframes checkBallInlet1 {
          0%, 45% {
            transform: translateY(0px);
          }
          50%, 95% {
            transform: translateY(-8px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        @keyframes checkBallOutlet1 {
          0%, 45% {
            transform: translateY(-9px);
          }
          50%, 95% {
            transform: translateY(0px);
          }
          100% {
            transform: translateY(-9px);
          }
        }
        @keyframes rotaryValveSwitch {
          0%, 40% {
            transform: rotate(0deg);
          }
          50%, 90% {
            transform: rotate(60deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
        @keyframes needlePlunge {
          0%, 20% {
            transform: translateY(0px);
          }
          40%, 65% {
            transform: translateY(42px);
          }
          85%, 100% {
            transform: translateY(0px);
          }
        }
        @keyframes diaphragmFlex {
          0%, 100% {
            transform: scaleY(0.7) skewX(-2deg);
          }
          50% {
            transform: scaleY(1.3) skewX(2deg);
          }
        }
        @keyframes fanSpin25D {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes fluidPulseLeft {
          0% {
            opacity: 0.3;
            transform: scaleX(0.85);
          }
          50% {
            opacity: 0.95;
            transform: scaleX(1.1);
          }
          100% {
            opacity: 0.3;
            transform: scaleX(0.85);
          }
        }
        @keyframes fluidPulseRight {
          0% {
            opacity: 0.95;
            transform: scaleX(1.1);
          }
          50% {
            opacity: 0.3;
            transform: scaleX(0.85);
          }
          100% {
            opacity: 0.95;
            transform: scaleX(1.1);
          }
        }
        .anim-piston-1 {
          animation: pistonOscillate1 ${effectiveDuration}s ease-in-out infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-piston-2 {
          animation: pistonOscillate2 ${effectiveDuration}s ease-in-out infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-ball-inlet {
          animation: checkBallInlet1 ${effectiveDuration}s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-ball-outlet {
          animation: checkBallOutlet1 ${effectiveDuration}s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-rotary-valve {
          animation: rotaryValveSwitch ${effectiveDuration * 1.5}s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-needle {
          animation: needlePlunge ${effectiveDuration * 1.6}s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-diaphragm {
          animation: diaphragmFlex ${effectiveDuration * 0.8}s ease-in-out infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-fan-spin {
          animation: fanSpin25D ${effectiveDuration * 0.4}s linear infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-fluid-left {
          animation: fluidPulseLeft ${effectiveDuration}s ease-in-out infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
        .anim-fluid-right {
          animation: fluidPulseRight ${effectiveDuration}s ease-in-out infinite;
          animation-play-state: ${isPlaying ? 'running' : 'paused'};
        }
      `}</style>

      {/* TOP HUD BAR: TITLE, KINETIC INDICATOR, & SPEED CONTROLS */}
      <div className="w-full flex items-center justify-between gap-2 z-10 shrink-0 bg-slate-900/95 px-3 py-1.5 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2" dir={isArabic ? 'rtl' : 'ltr'}>
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black tracking-wide text-cyan-300">
                {isArabic ? profile.titleAr : profile.titleEn}
              </span>
              <span className="text-[9px] px-1.5 py-0.2 rounded font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
                2.5D KINETIC
              </span>
            </div>
            <span className="text-[10px] text-slate-400 hidden sm:inline">
              {isArabic ? profile.subTitleAr : profile.subTitleEn}
            </span>
          </div>
        </div>

        {/* CONTROLS: PLAY/PAUSE & SPEED MULTIPLIER */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 transition cursor-pointer"
            title={isPlaying ? 'Pause Motion' : 'Resume Motion'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>

          <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[10px] font-mono">
            {[0.5, 1, 2].map((sp) => (
              <button
                key={sp}
                onClick={() => setSpeedMultiplier(sp)}
                className={`px-1.5 py-0.5 rounded transition cursor-pointer ${
                  speedMultiplier === sp
                    ? 'bg-cyan-600 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowWireframe(!showWireframe)}
            className={`p-1.5 rounded-lg text-[10px] border transition cursor-pointer flex items-center gap-1 ${
              showWireframe
                ? 'bg-cyan-950 border-cyan-500 text-cyan-300'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Cutaway Transparency"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* CENTRAL 2.5D KINETIC ISOMETRIC CANVAS */}
      <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden my-1">
        {/* Subtle Ambient Isometric Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid25d" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 15 L 30 30" fill="none" stroke="#38BDF8" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid25d)" />
          </svg>
        </div>

        {/* 1. RECIPROCATING PISTONS ARCHITECTURE (PUMP MODULE) */}
        {profile.mechanismType === 'reciprocating_piston' && (
          <div
            className="relative w-[440px] sm:w-[480px] h-[250px] flex items-center justify-center"
            style={{
              perspective: '1000px',
              perspectiveOrigin: '50% 40%',
            }}
          >
            {/* ISOMETRIC BASE MOUNT */}
            <div
              className="absolute w-[420px] h-[200px] rounded-2xl bg-linear-to-b from-[#1E293B] to-[#0F172A] border-2 border-slate-700 shadow-2xl flex items-center justify-between p-4"
              style={{
                transform: 'rotateX(18deg) rotateY(-10deg) translateZ(-20px)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 2px 4px rgba(255, 255, 255, 0.1)',
              }}
            >
              {/* PRIMARY HEAD 1 (DISCHARGE STROKE) */}
              <div className="relative w-[180px] h-[155px] bg-slate-900/90 rounded-xl border border-cyan-500/40 p-2 flex flex-col justify-between overflow-hidden shadow-inner">
                {/* Top Label */}
                <div className="flex items-center justify-between text-[9px] font-mono text-cyan-400 border-b border-slate-800 pb-1">
                  <span>HEAD A (40 MPa)</span>
                  <span className="text-emerald-400 font-bold">COMPRESSION</span>
                </div>

                {/* Cylinder Cavity with Sliding Piston */}
                <div className="relative w-full h-[85px] bg-[#030712] rounded-lg border border-slate-800 overflow-hidden flex items-center">
                  {/* High-Pressure Fluid Glow */}
                  <div className="absolute inset-y-0 right-0 w-[80px] bg-linear-to-l from-cyan-500/40 to-transparent anim-fluid-left" />

                  {/* High-pressure Seal Ring */}
                  <div className="absolute right-[90px] inset-y-1 w-[12px] bg-amber-500/80 rounded border border-amber-300 z-10 shadow-xs" />

                  {/* Reciprocating Sapphire Plunger 1 */}
                  <div
                    className="relative w-[130px] h-[26px] bg-linear-to-r from-sky-300 via-sky-100 to-sky-400 rounded-r-md border border-sky-100 shadow-lg anim-piston-1 flex items-center justify-end px-2"
                    style={{
                      boxShadow: '0 0 15px rgba(56, 189, 248, 0.6)',
                    }}
                  >
                    <span className="text-[8px] font-black tracking-widest text-sky-900 uppercase">
                      SAPPHIRE
                    </span>
                  </div>
                </div>

                {/* Vertical Check Valves Status */}
                <div className="flex items-center justify-between text-[8px] font-mono px-1">
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500 anim-ball-inlet border border-rose-200" />
                    <span className="text-slate-400">INLET: SEALED</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 anim-ball-outlet border border-emerald-100 shadow-sm" />
                    <span className="text-emerald-400 font-bold">OUTLET: OPEN</span>
                  </div>
                </div>
              </div>

              {/* DUAL-CAM DRIVE GEAR COUPLER IN CENTER */}
              <div className="relative flex flex-col items-center justify-center gap-1 z-10">
                <div className="w-12 h-12 rounded-full bg-linear-to-tr from-slate-800 via-slate-600 to-slate-900 border-2 border-cyan-400 shadow-md flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-cyan-400 animate-spin" />
                </div>
                <span className="text-[8px] font-mono font-bold text-slate-400">180° PHASE</span>
              </div>

              {/* SECONDARY HEAD 2 (SUCTION STROKE) */}
              <div className="relative w-[180px] h-[155px] bg-slate-900/90 rounded-xl border border-cyan-500/40 p-2 flex flex-col justify-between overflow-hidden shadow-inner">
                {/* Top Label */}
                <div className="flex items-center justify-between text-[9px] font-mono text-cyan-400 border-b border-slate-800 pb-1">
                  <span>HEAD B (SUCTION)</span>
                  <span className="text-sky-400 font-bold">ASPIRATING</span>
                </div>

                {/* Cylinder Cavity with Sliding Piston */}
                <div className="relative w-full h-[85px] bg-[#030712] rounded-lg border border-slate-800 overflow-hidden flex items-center">
                  {/* Fluid Intake Stream */}
                  <div className="absolute inset-y-0 right-0 w-[60px] bg-linear-to-l from-sky-400/20 to-transparent anim-fluid-right" />

                  {/* High-pressure Seal Ring */}
                  <div className="absolute right-[90px] inset-y-1 w-[12px] bg-amber-500/80 rounded border border-amber-300 z-10 shadow-xs" />

                  {/* Reciprocating Sapphire Plunger 2 (180° Antiphase) */}
                  <div
                    className="relative w-[130px] h-[26px] bg-linear-to-r from-sky-300 via-sky-100 to-sky-400 rounded-r-md border border-sky-100 shadow-lg anim-piston-2 flex items-center justify-end px-2"
                    style={{
                      boxShadow: '0 0 15px rgba(56, 189, 248, 0.6)',
                    }}
                  >
                    <span className="text-[8px] font-black tracking-widest text-sky-900 uppercase">
                      SAPPHIRE
                    </span>
                  </div>
                </div>

                {/* Vertical Check Valves Status */}
                <div className="flex items-center justify-between text-[8px] font-mono px-1">
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 anim-ball-outlet border border-emerald-100 shadow-sm" />
                    <span className="text-emerald-400 font-bold">INLET: OPEN</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500 anim-ball-inlet border border-rose-200" />
                    <span className="text-slate-400">OUTLET: SEALED</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. SINGLE PUMP HEAD OR PLUNGER CROSS-SECTION */}
        {(profile.mechanismType === 'pump_head_plunger' || profile.mechanismType === 'sapphire_plunger') && (
          <div
            className="relative w-[420px] h-[240px] flex items-center justify-center"
            style={{
              perspective: '900px',
              perspectiveOrigin: '50% 45%',
            }}
          >
            <div
              className="relative w-[390px] h-[190px] bg-linear-to-br from-slate-800 to-slate-950 rounded-2xl border-2 border-slate-700 shadow-2xl p-4 flex flex-col justify-between"
              style={{
                transform: 'rotateX(15deg) rotateY(-6deg)',
              }}
            >
              {/* Technical Cutaway Header */}
              <div className="flex items-center justify-between border-b border-slate-700 pb-1.5 text-[10px] font-mono">
                <span className="text-cyan-300 font-bold">
                  {profile.mechanismType === 'sapphire_plunger'
                    ? 'SINGLE-CRYSTAL SAPPHIRE PLUNGER (Al2O3)'
                    : 'PUMP HEAD CYLINDER CUTAWAY'}
                </span>
                <span className="text-emerald-400">RECIPROCATING STROKE: 12.0 mm</span>
              </div>

              {/* Main Cutaway Body */}
              <div className="relative w-full h-[110px] bg-[#030712] rounded-xl border border-slate-800 p-2 overflow-hidden flex items-center">
                {/* Check Valves Ports on Top and Bottom */}
                <div className="absolute top-1 right-[70px] flex flex-col items-center">
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-400 anim-ball-outlet border border-white shadow-xs" />
                  <span className="text-[7px] text-slate-400 font-mono">DISCHARGE</span>
                </div>
                <div className="absolute bottom-1 right-[70px] flex flex-col items-center">
                  <span className="text-[7px] text-slate-400 font-mono">SUCTION</span>
                  <div className="w-3.5 h-3.5 rounded-full bg-rose-400 anim-ball-inlet border border-white shadow-xs" />
                </div>

                {/* Pressure Chamber Fluid */}
                <div className="absolute right-0 inset-y-0 w-[110px] bg-cyan-500/30 anim-fluid-left" />

                {/* Polymer Seal Ring with Spring */}
                <div className="absolute right-[115px] inset-y-2 w-[16px] bg-linear-to-b from-amber-600 via-amber-400 to-amber-600 rounded-md border border-amber-300 flex items-center justify-center z-10">
                  <span className="text-[7px] font-bold text-amber-950 transform rotate-90">SEAL</span>
                </div>

                {/* Oscillating Sapphire Rod */}
                <div
                  className="relative w-[210px] h-[34px] bg-linear-to-r from-sky-400 via-sky-100 to-sky-300 rounded-r-lg border border-sky-100 anim-piston-1 flex items-center px-3 shadow-xl"
                  style={{
                    boxShadow: '0 0 20px rgba(56, 189, 248, 0.7)',
                  }}
                >
                  <div className="w-full flex items-center justify-between text-[9px] font-mono font-black text-sky-950">
                    <span>MOHS 9 HARDNESS</span>
                    <span>1.5 mm ⌀</span>
                  </div>
                </div>
              </div>

              {/* Material & Clearance Metric */}
              <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                <span>Rz &lt; 0.05 µm (Mirror Polish)</span>
                <span className="text-cyan-400">Zero-Pulsation Electronic Damping</span>
              </div>
            </div>
          </div>
        )}

        {/* 3. ROTARY INJECTION VALVE & SAMPLING NEEDLE (AUTOSAMPLER) */}
        {profile.mechanismType === 'rotary_valve' && (
          <div
            className="relative w-[430px] h-[240px] flex items-center justify-around"
            style={{
              perspective: '900px',
              perspectiveOrigin: '50% 50%',
            }}
          >
            {/* 6-PORT ROTARY INJECTION STATOR & ROTOR */}
            <div
              className="relative w-[180px] h-[180px] bg-linear-to-tr from-slate-900 to-slate-800 rounded-full border-4 border-slate-700 shadow-2xl flex items-center justify-center"
              style={{
                transform: 'rotateX(14deg) rotateY(-8deg)',
              }}
            >
              {/* Outer 6 Fluidic Ports */}
              {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                const px = 90 + Math.cos(rad) * 62;
                const py = 90 + Math.sin(rad) * 62;
                return (
                  <div
                    key={i}
                    className="absolute w-6 h-6 rounded-full bg-slate-950 border-2 border-cyan-400 flex items-center justify-center text-[9px] font-bold text-cyan-300 shadow-md"
                    style={{
                      left: `${px - 12}px`,
                      top: `${py - 12}px`,
                    }}
                  >
                    {i + 1}
                  </div>
                );
              })}

              {/* Rotating Internal Ceramic Rotor with Grooves */}
              <div className="relative w-[84px] h-[84px] rounded-full bg-linear-to-br from-cyan-600 via-cyan-800 to-slate-900 border-2 border-cyan-300 shadow-inner anim-rotary-valve flex items-center justify-center">
                {/* Internal connecting microfluidic grooves */}
                <div className="w-[66px] h-[8px] bg-rose-400 rounded-full shadow-xs" />
                <div className="w-[8px] h-[66px] bg-rose-400 rounded-full shadow-xs absolute" />
                <div className="w-5 h-5 rounded-full bg-white shadow-md z-10" />
              </div>
            </div>

            {/* TRANSLATING ROBOTIC SAMPLE NEEDLE & VIAL */}
            <div
              className="relative w-[170px] h-[190px] bg-slate-900/90 rounded-2xl border border-slate-700 p-2 flex flex-col justify-between items-center"
              style={{
                transform: 'rotateX(14deg) rotateY(-8deg)',
              }}
            >
              <div className="text-[9px] font-mono text-cyan-400 border-b border-slate-800 pb-1 w-full text-center">
                ROBOTIC NEEDLE ACTUATOR
              </div>

              {/* Actuator Track and Plunging Needle */}
              <div className="relative w-full h-[120px] flex justify-center items-start overflow-hidden">
                {/* Needle Shaft moving down into vial */}
                <div className="relative flex flex-col items-center anim-needle z-10">
                  <div className="w-10 h-6 bg-slate-700 rounded border border-slate-500 flex items-center justify-center text-[7px] font-mono text-white">
                    CARRIER
                  </div>
                  <div className="w-1.5 h-16 bg-linear-to-b from-slate-300 to-slate-100 shadow-sm" />
                  <div className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[8px] border-t-cyan-400" />
                </div>

                {/* Septum Sample Vial at bottom */}
                <div className="absolute bottom-1 w-14 h-18 bg-white/10 rounded-lg border-2 border-slate-500 flex flex-col justify-end p-1">
                  <div className="w-full h-3 bg-rose-600 rounded-t-sm" />
                  <div className="w-full h-8 bg-cyan-500/40 rounded-b-sm border-t border-cyan-300" />
                </div>
              </div>

              <div className="text-[8px] font-mono text-emerald-400">
                SEPTUM PUNCTURE & METERING
              </div>
            </div>
          </div>
        )}

        {/* 4. VACUUM DIAPHRAGM PUMP (DEGASSER) */}
        {profile.mechanismType === 'oscillating_diaphragm' && (
          <div
            className="relative w-[420px] h-[230px] flex items-center justify-center"
            style={{
              perspective: '900px',
              perspectiveOrigin: '50% 50%',
            }}
          >
            <div
              className="relative w-[380px] h-[190px] bg-slate-900 rounded-2xl border-2 border-slate-700 p-4 flex flex-col justify-between"
              style={{
                transform: 'rotateX(15deg)',
              }}
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 text-[10px] font-mono">
                <span className="text-cyan-300 font-bold">VACUUM DIAPHRAGM PULSE ENGINE</span>
                <span className="text-amber-400">VACUUM: 10 kPa (90% AIR REMOVED)</span>
              </div>

              {/* Diaphragm Chamber Visual */}
              <div className="relative w-full h-[110px] bg-[#030712] rounded-xl border border-slate-800 flex items-center justify-around p-3 overflow-hidden">
                {/* Oscillating Elastomer Membrane */}
                <div className="relative w-28 h-20 bg-linear-to-r from-cyan-600 to-indigo-600 rounded-full border-2 border-cyan-300 anim-diaphragm shadow-lg flex items-center justify-center">
                  <span className="text-[8px] font-mono font-bold text-white uppercase">
                    MEMBRANE
                  </span>
                </div>

                {/* Teflon AF Gas-Permeable Coil with escaping air bubbles */}
                <div className="relative flex flex-col items-center gap-1">
                  <div className="w-32 h-16 rounded-xl border-2 border-cyan-400/80 bg-cyan-950/40 p-2 flex items-center justify-around">
                    <div className="w-3 h-3 rounded-full bg-white/75" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/75" />
                    <div className="w-3 h-3 rounded-full bg-white/75" />
                  </div>
                  <span className="text-[8px] font-mono text-cyan-300">
                    O2 & N2 VACUUM EXTRACTION
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                <span>Diaphragm Stroke: 3.5 mm</span>
                <span className="text-emerald-400">Noise-Damped Micro-Pulsation</span>
              </div>
            </div>
          </div>
        )}

        {/* 5. CONVECTION FAN (COLUMN OVEN) */}
        {profile.mechanismType === 'convection_fan' && (
          <div
            className="relative w-[420px] h-[230px] flex items-center justify-center"
            style={{
              perspective: '900px',
              perspectiveOrigin: '50% 50%',
            }}
          >
            <div
              className="relative w-[380px] h-[190px] bg-slate-900 rounded-2xl border-2 border-amber-700/50 p-4 flex flex-col justify-between"
              style={{
                transform: 'rotateX(16deg) rotateY(-5deg)',
              }}
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 text-[10px] font-mono">
                <span className="text-amber-300 font-bold">FORCED-AIR CONVECTION ROTOR</span>
                <span className="text-emerald-400">ISOTHERMAL STABILITY: ±0.05°C</span>
              </div>

              <div className="relative w-full h-[110px] bg-[#030712] rounded-xl border border-slate-800 flex items-center justify-around p-3 overflow-hidden">
                {/* 2.5D Spinning Impeller */}
                <div className="relative w-22 h-22 rounded-full border-2 border-amber-400/60 flex items-center justify-center">
                  <div className="relative w-18 h-18 rounded-full border border-amber-300 anim-fan-spin flex items-center justify-center">
                    <div className="absolute w-16 h-2 bg-amber-400 rounded" />
                    <div className="absolute w-2 h-16 bg-amber-400 rounded" />
                    <div className="absolute w-12 h-2 bg-amber-400 rounded rotate-45" />
                    <div className="absolute w-12 h-2 bg-amber-400 rounded -rotate-45" />
                    <div className="w-5 h-5 rounded-full bg-slate-900 border-2 border-white z-10" />
                  </div>
                </div>

                {/* Heated airflow circulating across column */}
                <div className="relative flex flex-col items-center gap-1">
                  <div className="w-36 h-8 bg-linear-to-r from-rose-500/30 via-amber-500/40 to-rose-500/30 rounded-lg border border-amber-500 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-amber-200">
                      HPLC COLUMN (65.0°C)
                    </span>
                  </div>
                  <span className="text-[8px] font-mono text-slate-400">
                    High-Velocity Turbulent Thermal Envelope
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                <span>Brushless DC Blower</span>
                <span className="text-amber-400">2,800 RPM Continuous Circulation</span>
              </div>
            </div>
          </div>
        )}

        {/* 6. VORTEX / STATIC MIXER */}
        {profile.mechanismType === 'vortex_mixer' && (
          <div
            className="relative w-[420px] h-[230px] flex items-center justify-center"
            style={{
              perspective: '900px',
              perspectiveOrigin: '50% 50%',
            }}
          >
            <div
              className="relative w-[380px] h-[190px] bg-slate-900 rounded-2xl border-2 border-cyan-800 p-4 flex flex-col justify-between"
              style={{
                transform: 'rotateX(15deg)',
              }}
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 text-[10px] font-mono">
                <span className="text-cyan-300 font-bold">KINETIC FLUIDIC MIXING CHAMBER</span>
                <span className="text-emerald-400">HOMOGENEITY &gt; 99.8%</span>
              </div>

              <div className="relative w-full h-[110px] bg-[#030712] rounded-xl border border-slate-800 flex items-center justify-center p-3 overflow-hidden">
                <div className="relative w-24 h-24 rounded-full border-2 border-cyan-400/80 anim-fan-spin flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-dashed border-cyan-300 animate-spin" />
                  <div className="absolute w-12 h-1 bg-cyan-400" />
                  <div className="absolute w-1 h-12 bg-cyan-400" />
                </div>
                <div className="ml-4 flex flex-col gap-1 text-[9px] font-mono text-slate-300">
                  <span className="text-cyan-400">• Solvent A (Aqueous buffer)</span>
                  <span className="text-sky-300">• Solvent B (Organic Acetonitrile)</span>
                  <span className="text-emerald-400">• Low Hold-up Volume (35 µL)</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                <span>Helical Shear Gradient Baffles</span>
                <span className="text-cyan-400">Zero Baseline Ripple</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM TELEMETRY SPECIFICATIONS BAR */}
      <div className="w-full bg-slate-900/95 backdrop-blur-md rounded-xl border border-slate-800 p-2 flex flex-wrap items-center justify-between gap-2 text-[10px] z-10 shrink-0">
        <div className="flex items-center gap-1.5 font-bold text-slate-300" dir={isArabic ? 'rtl' : 'ltr'}>
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span>{isArabic ? 'مؤشرات الحركة الميكانيكية:' : 'Live Mechanical Telemetry:'}</span>
        </div>

        <div className="flex items-center flex-wrap gap-2 sm:gap-4 font-mono">
          {profile.specifications.map((spec, i) => (
            <div key={i} className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              <span className="text-slate-400">{isArabic ? spec.labelAr : spec.labelEn}:</span>
              <span className="text-cyan-300 font-bold">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
