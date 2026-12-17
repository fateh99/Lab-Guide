import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Crosshair,
  RotateCcw,
} from 'lucide-react';
import { NumberTicker } from './MotionPrimitives';
import { prefersReducedMotion } from '../hooks/useMotionPrimitives';
import { instrumentSupportsFaultCurve } from '../utils/faultCurveSupport';

export { instrumentSupportsFaultCurve };

export interface FaultCurveSimulatorProps {
  faultId: string;
  faultTitleAr: string;
  faultTitleEn: string;
  instrumentId?: string;
  instrumentNameAr: string;
  instrumentNameEn: string;
  language: 'ar' | 'en';
}

type FaultMorphMode =
  | 'pressure_ripple'
  | 'baseline_noise'
  | 'peak_tailing'
  | 'retention_drift'
  | 'ghost_peaks'
  | 'thermal_excursion';

type SignalDomain =
  | 'chromatography'
  | 'ic_chrom'
  | 'uv_vis'
  | 'ftir'
  | 'raman'
  | 'icp'
  | 'aas_transient'
  | 'dissolution'
  | 'particle_size'
  | 'rheology'
  | 'melting_curve'
  | 'lod_drying'
  | 'potentiometric'
  | 'conductometric'
  | 'photometric'
  | 'karl_fischer'
  | 'toc_oxidation'
  | 'dumas_tcd'
  | 'qpcr_amplification'
  | 'electrophoresis_bands'
  | 'clinical_kinetics'
  | 'cbc_impedance'
  | 'coag_clot';

// instrumentSupportsFaultCurve is imported & re-exported from ../utils/faultCurveSupport

interface DomainConfig {
  domain: SignalDomain;
  xLabelAr: string;
  xLabelEn: string;
  xMin: number;
  xMax: number;
  xLog?: boolean;
  xUnit: string;
  xDecimals: number;
  yUnit: string;
  yScale: number;
  yOffset?: number;
  yDecimals: number;
  metric3LabelAr: string;
  metric3LabelEn: string;
  metric4LabelAr: string;
  metric4LabelEn: string;
}

const SAMPLE_POINTS = 52;
const SVG_W = 680;
const SVG_H = 216;
const PAD_X = 24;
const BASELINE_Y = 176;

function detectSignalDomain(instrumentId: string = ''): DomainConfig {
  switch (instrumentId) {
    case 'generic_uhplc':
      return {
        domain: 'chromatography',
        xLabelAr: 'زمن الاحتباس السريع (UHPLC Time)',
        xLabelEn: 'UHPLC Retention Time (min)',
        xMin: 0,
        xMax: 5.0,
        xUnit: 'min',
        xDecimals: 2,
        yUnit: 'mAU',
        yScale: 4.5,
        yDecimals: 1,
        metric3LabelAr: 'مساحة القمة',
        metric3LabelEn: 'Peak Area',
        metric4LabelAr: 'التناظر Tf',
        metric4LabelEn: 'USP Tf',
      };
    case 'generic_gc':
      return {
        domain: 'chromatography',
        xLabelAr: 'زمن الاحتباس الغازي (GC Time)',
        xLabelEn: 'GC Retention Time (min)',
        xMin: 0,
        xMax: 18.0,
        xUnit: 'min',
        xDecimals: 2,
        yUnit: 'pA',
        yScale: 2.4,
        yDecimals: 1,
        metric3LabelAr: 'مساحة القمة',
        metric3LabelEn: 'Peak Area',
        metric4LabelAr: 'التناظر Tf',
        metric4LabelEn: 'USP Tf',
      };
    case 'generic_ic':
      return {
        domain: 'ic_chrom',
        xLabelAr: 'زمن الفصل الأيوني (IC Time)',
        xLabelEn: 'Ion Retention Time (min)',
        xMin: 0,
        xMax: 15.0,
        xUnit: 'min',
        xDecimals: 2,
        yUnit: 'µS/cm',
        yScale: 0.25,
        yOffset: 0.6,
        yDecimals: 2,
        metric3LabelAr: 'مساحة الأيون',
        metric3LabelEn: 'Peak Area',
        metric4LabelAr: 'التناظر Tf',
        metric4LabelEn: 'USP Tf',
      };
    case 'generic_uv_vis':
      return {
        domain: 'uv_vis',
        xLabelAr: 'الطول الموجي (Wavelength λ)',
        xLabelEn: 'Wavelength λ (nm)',
        xMin: 190,
        xMax: 450,
        xUnit: 'nm',
        xDecimals: 1,
        yUnit: 'Abs',
        yScale: 0.011,
        yDecimals: 3,
        metric3LabelAr: 'النفاذية %T',
        metric3LabelEn: 'Transmittance',
        metric4LabelAr: 'الخطية',
        metric4LabelEn: 'Linearity',
      };
    case 'generic_ftir':
      return {
        domain: 'ftir',
        xLabelAr: 'العدد الموجي (Wavenumber cm⁻¹)',
        xLabelEn: 'Wavenumber (cm⁻¹)',
        xMin: 4000,
        xMax: 400,
        xUnit: 'cm⁻¹',
        xDecimals: 0,
        yUnit: 'Abs',
        yScale: 0.0085,
        yDecimals: 3,
        metric3LabelAr: 'النفاذية %T',
        metric3LabelEn: 'Transmittance',
        metric4LabelAr: 'عرض الحزمة',
        metric4LabelEn: 'FWHM',
      };
    case 'generic_raman':
      return {
        domain: 'raman',
        xLabelAr: 'إزاحة رامان (Raman Shift cm⁻¹)',
        xLabelEn: 'Raman Shift (cm⁻¹)',
        xMin: 200,
        xMax: 3200,
        xUnit: 'cm⁻¹',
        xDecimals: 0,
        yUnit: 'counts',
        yScale: 42,
        yDecimals: 0,
        metric3LabelAr: 'S/N الموضعي',
        metric3LabelEn: 'Local S/N',
        metric4LabelAr: 'عرض الحزمة',
        metric4LabelEn: 'FWHM',
      };
    case 'generic_icp':
      return {
        domain: 'icp',
        xLabelAr: 'الطول الموجي الذري (nm)',
        xLabelEn: 'Atomic Wavelength (nm)',
        xMin: 210,
        xMax: 330,
        xUnit: 'nm',
        xDecimals: 2,
        yUnit: 'kcps',
        yScale: 1.8,
        yDecimals: 1,
        metric3LabelAr: 'الضجيج S/N',
        metric3LabelEn: 'S/N Ratio',
        metric4LabelAr: 'الاستقرار',
        metric4LabelEn: 'RSD',
      };
    case 'generic_aas':
      return {
        domain: 'aas_transient',
        xLabelAr: 'زمن التذرية اللحظية (Atomization Time)',
        xLabelEn: 'Atomization Transient Time (s)',
        xMin: 0,
        xMax: 5.0,
        xUnit: 's',
        xDecimals: 2,
        yUnit: 'Abs',
        yScale: 0.0075,
        yDecimals: 3,
        metric3LabelAr: 'المساحة المتكاملة',
        metric3LabelEn: 'Peak Area (A·s)',
        metric4LabelAr: 'الخلفية Zeeman',
        metric4LabelEn: 'BG Correct',
      };
    case 'generic_dissolution':
      return {
        domain: 'dissolution',
        xLabelAr: 'زمن التحرر الدوائي (Time)',
        xLabelEn: 'Dissolution Time (min)',
        xMin: 0,
        xMax: 60,
        xUnit: 'min',
        xDecimals: 1,
        yUnit: '%Q',
        yScale: 0.72,
        yDecimals: 1,
        metric3LabelAr: 'الهدف Q',
        metric3LabelEn: 'Target Q',
        metric4LabelAr: 'التوافق',
        metric4LabelEn: 'Stage Status',
      };
    case 'generic_particle_size':
      return {
        domain: 'particle_size',
        xLabelAr: 'قطر الجسيمات (Particle Diameter µm - لوغاريتمي)',
        xLabelEn: 'Particle Diameter (µm - Log Scale)',
        xMin: 0.1,
        xMax: 1000,
        xLog: true,
        xUnit: 'µm',
        xDecimals: 2,
        yUnit: 'Vol %',
        yScale: 0.11,
        yDecimals: 2,
        metric3LabelAr: 'الوسيط Dv50',
        metric3LabelEn: 'Dv50 Est.',
        metric4LabelAr: 'التوزيع',
        metric4LabelEn: 'Modality',
      };
    case 'generic_viscometer':
      return {
        domain: 'rheology',
        xLabelAr: 'سرعة دوران المغزل (Spindle RPM)',
        xLabelEn: 'Spindle Rotational Speed (RPM)',
        xMin: 5,
        xMax: 100,
        xUnit: 'RPM',
        xDecimals: 0,
        yUnit: 'mPa·s',
        yScale: 12.5,
        yDecimals: 0,
        metric3LabelAr: 'عزم الدوران %',
        metric3LabelEn: 'Torque %',
        metric4LabelAr: 'السلوك',
        metric4LabelEn: 'Flow Mode',
      };
    case 'generic_melting_point':
      return {
        domain: 'melting_curve',
        xLabelAr: 'درجة حرارة الفرن (°C)',
        xLabelEn: 'Furnace Temperature (°C)',
        xMin: 140,
        xMax: 170,
        xUnit: '°C',
        xDecimals: 1,
        yUnit: '%T',
        yScale: 0.78,
        yDecimals: 1,
        metric3LabelAr: 'طور العينة',
        metric3LabelEn: 'Phase State',
        metric4LabelAr: 'المدى ΔT',
        metric4LabelEn: 'Melt Range',
      };
    case 'generic_moisture_analyzer_balance':
      return {
        domain: 'lod_drying',
        xLabelAr: 'زمن التجفيف الحراري (Drying Time)',
        xLabelEn: 'Halogen Drying Time (min)',
        xMin: 0,
        xMax: 15,
        xUnit: 'min',
        xDecimals: 1,
        yUnit: '%LOD',
        yScale: 0.048,
        yDecimals: 2,
        metric3LabelAr: 'المعدل Δm/dt',
        metric3LabelEn: 'Rate Δm/dt',
        metric4LabelAr: 'نقطة النهاية',
        metric4LabelEn: 'Endpoint',
      };
    case 'generic_conductometric_titrator':
      return {
        domain: 'conductometric',
        xLabelAr: 'حجم المعاير المضاف (Titrant Volume)',
        xLabelEn: 'Titrant Volume Added (mL)',
        xMin: 0,
        xMax: 20,
        xUnit: 'mL',
        xDecimals: 2,
        yUnit: 'µS/cm',
        yScale: 6.2,
        yOffset: 120,
        yDecimals: 1,
        metric3LabelAr: 'الميل dκ/dV',
        metric3LabelEn: 'dκ/dV Slope',
        metric4LabelAr: 'التكافؤ',
        metric4LabelEn: 'Vertex Veq',
      };
    case 'generic_photometric_titrator':
      return {
        domain: 'photometric',
        xLabelAr: 'حجم المعاير اللوني (Titrant Volume)',
        xLabelEn: 'Titrant Volume Added (mL)',
        xMin: 0,
        xMax: 20,
        xUnit: 'mL',
        xDecimals: 2,
        yUnit: 'Abs',
        yScale: 0.0085,
        yDecimals: 3,
        metric3LabelAr: 'النفاذية %T',
        metric3LabelEn: 'Optical %T',
        metric4LabelAr: 'التغير dA/dV',
        metric4LabelEn: 'dA/dV Slope',
      };
    case 'generic_karl_fischer_titrator':
      return {
        domain: 'karl_fischer',
        xLabelAr: 'زمن المعايرة والانجراف (KF Time)',
        xLabelEn: 'KF Titration & Drift Time (min)',
        xMin: 0,
        xMax: 5.0,
        xUnit: 'min',
        xDecimals: 2,
        yUnit: 'µg/min',
        yScale: 2.2,
        yDecimals: 1,
        metric3LabelAr: 'جفاف الخلية',
        metric3LabelEn: 'Drift State',
        metric4LabelAr: 'الاستقطاب',
        metric4LabelEn: 'Polarization',
      };
    case 'generic_toc_analyzer':
      return {
        domain: 'toc_oxidation',
        xLabelAr: 'زمن دورة الأكسدة NDIR (TOC Time)',
        xLabelEn: 'Oxidation Analysis Time (min)',
        xMin: 0,
        xMax: 6.0,
        xUnit: 'min',
        xDecimals: 2,
        yUnit: 'ppb C',
        yScale: 4.0,
        yDecimals: 1,
        metric3LabelAr: 'كمية الكربون',
        metric3LabelEn: 'Integrated C',
        metric4LabelAr: 'كفاءة UV',
        metric4LabelEn: 'Oxidation',
      };
    case 'generic_dumas_analyzer':
      return {
        domain: 'dumas_tcd',
        xLabelAr: 'زمن الكشف بالناقلية الحرارية (Dumas TCD Time)',
        xLabelEn: 'Dumas N₂ TCD Elution Time (s)',
        xMin: 0,
        xMax: 180,
        xUnit: 's',
        xDecimals: 1,
        yUnit: 'mV',
        yScale: 4.8,
        yDecimals: 1,
        metric3LabelAr: 'مساحة قمة N₂',
        metric3LabelEn: 'Peak Area',
        metric4LabelAr: 'التناظر Tf',
        metric4LabelEn: 'USP Tf',
      };
    case 'generic_pcr_thermal_cycler':
    case 'generic_qpcr_cycler':
      return {
        domain: 'qpcr_amplification',
        xLabelAr: 'رقم الدورة الحرارية (PCR / qPCR Cycle)',
        xLabelEn: 'Thermal Amplification Cycle (#)',
        xMin: 1,
        xMax: 45,
        xUnit: 'cyc',
        xDecimals: 0,
        yUnit: 'kRFU',
        yScale: 0.35,
        yDecimals: 1,
        metric3LabelAr: 'قيمة العتبة / العائد',
        metric3LabelEn: 'Threshold Ct',
        metric4LabelAr: 'الكفاءة E',
        metric4LabelEn: 'Eff. Phase',
      };
    case 'generic_electrophoresis_system':
      return {
        domain: 'electrophoresis_bands',
        xLabelAr: 'مسافة الهجرة في الهلام (Gel Migration)',
        xLabelEn: 'Gel Lane Migration Distance (mm)',
        xMin: 5,
        xMax: 95,
        xUnit: 'mm',
        xDecimals: 0,
        yUnit: 'RFU',
        yScale: 12.5,
        yDecimals: 0,
        metric3LabelAr: 'طول الشدفة bp',
        metric3LabelEn: 'Fragment bp',
        metric4LabelAr: 'حدة الحزمة',
        metric4LabelEn: 'Band Sharpness',
      };
    case 'generic_clinical_chemistry':
      return {
        domain: 'clinical_kinetics',
        xLabelAr: 'زمن التفاعل الأنزيمي عند 37 °C',
        xLabelEn: '37 °C Reaction Assay Time (s)',
        xMin: 0,
        xMax: 300,
        xUnit: 's',
        xDecimals: 0,
        yUnit: 'mAbs',
        yScale: 6.2,
        yDecimals: 0,
        metric3LabelAr: 'الميل ΔA/min',
        metric3LabelEn: 'Slope ΔA/min',
        metric4LabelAr: 'حالة الركيزة',
        metric4LabelEn: 'Substrate',
      };
    case 'generic_cbc_hematology':
      return {
        domain: 'cbc_impedance',
        xLabelAr: 'توزيع حجم الكريات (Cell Volume fL)',
        xLabelEn: 'Coulter Cell Volume Distribution (fL)',
        xMin: 20,
        xMax: 250,
        xUnit: 'fL',
        xDecimals: 0,
        yUnit: 'counts',
        yScale: 85,
        yDecimals: 0,
        metric3LabelAr: 'الحجم MCV',
        metric3LabelEn: 'Peak MCV',
        metric4LabelAr: 'التشتت RDW',
        metric4LabelEn: 'Histogram',
      };
    case 'generic_coagulation_analyzer':
      return {
        domain: 'coag_clot',
        xLabelAr: 'زمن تشكل جلطة الفبرين (Clot Time)',
        xLabelEn: 'Fibrin Clot Reaction Time (s)',
        xMin: 0,
        xMax: 60,
        xUnit: 's',
        xDecimals: 1,
        yUnit: 'mAbs₆₇₁',
        yScale: 4.5,
        yDecimals: 0,
        metric3LabelAr: 'نقطة التخثر',
        metric3LabelEn: 'Clot State',
        metric4LabelAr: 'قراءة INR',
        metric4LabelEn: 'Optics 671nm',
      };
    default:
      // Potentiometric Titrator or Chromatography fallback
      if (instrumentId === 'generic_potentiometric_titrator') {
        return {
          domain: 'potentiometric',
          xLabelAr: 'حجم المعاير المضاف (Titrant Volume)',
          xLabelEn: 'Titrant Volume Added (mL)',
          xMin: 0,
          xMax: 20,
          xUnit: 'mL',
          xDecimals: 2,
          yUnit: 'mV',
          yScale: 3.1,
          yDecimals: 1,
          metric3LabelAr: 'المشتقة dE/dV',
          metric3LabelEn: 'dE/dV',
          metric4LabelAr: 'الميل',
          metric4LabelEn: 'Nernst %',
        };
      }
      return {
        domain: 'chromatography',
        xLabelAr: 'زمن الاحتباس (Retention Time)',
        xLabelEn: 'Retention Time (min)',
        xMin: 0,
        xMax: 12.0,
        xUnit: 'min',
        xDecimals: 2,
        yUnit: 'mAU',
        yScale: 4.2,
        yDecimals: 1,
        metric3LabelAr: 'مساحة القمة',
        metric3LabelEn: 'Peak Area',
        metric4LabelAr: 'التناظر Tf',
        metric4LabelEn: 'USP Tf',
      };
  }
}

function detectFaultMorphMode(faultId: string, titleAr: string, titleEn: string): FaultMorphMode {
  const combined = `${faultId} ${titleAr} ${titleEn}`.toLowerCase();
  if (
    combined.includes('tail') ||
    combined.includes('split') ||
    combined.includes('clog') ||
    combined.includes('frit') ||
    combined.includes('coning') ||
    combined.includes('broad') ||
    combined.includes('adsorp') ||
    combined.includes('carbon') ||
    combined.includes('agglom') ||
    combined.includes('ذيل') ||
    combined.includes('انقسام') ||
    combined.includes('انسداد') ||
    combined.includes('تكويم') ||
    combined.includes('امتزاز') ||
    combined.includes('تكلس') ||
    combined.includes('تكتل')
  ) {
    return 'peak_tailing';
  }
  if (
    combined.includes('bubble') ||
    combined.includes('cavitat') ||
    combined.includes('degas') ||
    combined.includes('ripple') ||
    combined.includes('wobble') ||
    combined.includes('torque') ||
    combined.includes('فقاع') ||
    combined.includes('تكهف') ||
    combined.includes('ضغط') ||
    combined.includes('اهتزاز') ||
    combined.includes('ذبذب') ||
    combined.includes('عزم')
  ) {
    return 'pressure_ripple';
  }
  if (
    combined.includes('drift') ||
    combined.includes('retention') ||
    combined.includes('leak') ||
    combined.includes('flow') ||
    combined.includes('slope') ||
    combined.includes('shift') ||
    combined.includes('wavenum') ||
    combined.includes('waveleng') ||
    combined.includes('lag') ||
    combined.includes('calib') ||
    combined.includes('انزياح') ||
    combined.includes('تسرب') ||
    combined.includes('زمن الاحتفاظ') ||
    combined.includes('معاير') ||
    combined.includes('ميل') ||
    combined.includes('طول موجي') ||
    combined.includes('عدد موجي') ||
    combined.includes('تأخر')
  ) {
    return 'retention_drift';
  }
  if (
    combined.includes('ghost') ||
    combined.includes('bleed') ||
    combined.includes('carryover') ||
    combined.includes('contam') ||
    combined.includes('fluoresc') ||
    combined.includes('rayleigh') ||
    combined.includes('co2') ||
    combined.includes('background') ||
    combined.includes('leach') ||
    combined.includes('suppressor') ||
    combined.includes('شبح') ||
    combined.includes('تلوث') ||
    combined.includes('تداخل') ||
    combined.includes('فلور') ||
    combined.includes('خلفية') ||
    combined.includes('نزيف') ||
    combined.includes('كابت')
  ) {
    return 'ghost_peaks';
  }
  if (
    combined.includes('temp') ||
    combined.includes('oven') ||
    combined.includes('humid') ||
    combined.includes('stabil') ||
    combined.includes('thermo') ||
    combined.includes('burn') ||
    combined.includes('heat') ||
    combined.includes('flame') ||
    combined.includes('torch') ||
    combined.includes('حرار') ||
    combined.includes('رطوب') ||
    combined.includes('ثبات') ||
    combined.includes('لهب') ||
    combined.includes('شعلة') ||
    combined.includes('احتراق')
  ) {
    return 'thermal_excursion';
  }
  return 'baseline_noise';
}

function gaussian(x: number, center: number, sigma: number, amp: number): number {
  const z = (x - center) / sigma;
  return amp * Math.exp(-0.5 * z * z);
}

/**
 * Generates an identical-topology array of N (x, y) points strictly following
 * the genuine physical waveform/spectrum/titration behavior of the selected domain.
 */
function buildCurvePoints(
  mode: 'nominal' | FaultMorphMode,
  domain: SignalDomain
): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [];

  for (let i = 0; i < SAMPLE_POINTS; i++) {
    const t = i / (SAMPLE_POINTS - 1);
    const x = PAD_X + t * (SVG_W - PAD_X * 2);
    let signal = 0;

    if (domain === 'dissolution') {
      const nomRelease = 128 * (1 - Math.exp(-Math.pow(t / 0.34, 1.35)));
      if (mode === 'nominal') {
        signal = nomRelease;
      } else if (mode === 'retention_drift' || mode === 'peak_tailing') {
        // Vessel coning / delayed release failing USP Q threshold
        signal = 84 * (1 - Math.exp(-Math.pow(t / 0.48, 1.2)));
      } else if (mode === 'pressure_ripple') {
        signal = nomRelease * 0.86 + Math.sin(t * Math.PI * 22) * 5.5;
      } else {
        signal = nomRelease * 0.89 + Math.sin(t * Math.PI * 14) * 4.5;
      }
    } else if (domain === 'potentiometric') {
      const nomS = 125 / (1 + Math.exp(-(t - 0.52) * 24));
      if (mode === 'nominal') {
        signal = nomS;
      } else if (mode === 'retention_drift') {
        signal = 110 / (1 + Math.exp(-(t - 0.62) * 10));
      } else if (mode === 'pressure_ripple' || mode === 'baseline_noise') {
        signal = 116 / (1 + Math.exp(-(t - 0.54) * 14)) + Math.sin(t * Math.PI * 26) * 6.0;
      } else {
        signal = 114 / (1 + Math.exp(-(t - 0.48) * 12)) + gaussian(t, 0.35, 0.04, 16);
      }
    } else if (domain === 'conductometric') {
      // Classic V-shaped conductometric curve: descending fast H+ ions, minimum at equivalence t=0.52, ascending excess titrant
      const nomV = 22 + Math.abs(t - 0.52) * 195;
      if (mode === 'nominal') {
        signal = nomV;
      } else if (mode === 'retention_drift') {
        signal = 28 + Math.abs(t - 0.63) * 165;
      } else if (mode === 'peak_tailing') {
        // Blunted/polarized vertex making endpoint ambiguous
        signal = 24 + Math.sqrt(Math.pow((t - 0.52) * 195, 2) + 900);
      } else {
        signal = nomV + Math.sin(t * Math.PI * 24) * 6.5;
      }
    } else if (domain === 'photometric') {
      // Colorimetric indicator jump around equivalence t=0.55
      const nomP = 18 + 110 / (1 + Math.exp(-(t - 0.55) * 26));
      if (mode === 'nominal') {
        signal = nomP;
      } else if (mode === 'retention_drift') {
        signal = 22 + 95 / (1 + Math.exp(-(t - 0.66) * 11));
      } else {
        signal = 26 + 88 / (1 + Math.exp(-(t - 0.52) * 13)) + Math.sin(t * Math.PI * 20) * 5;
      }
    } else if (domain === 'karl_fischer') {
      // High initial titration demand dropping smoothly down to steady near-zero background drift
      const nomKF = gaussian(t, 0.22, 0.075, 118) + 5;
      if (mode === 'nominal') {
        signal = nomKF;
      } else if (mode === 'retention_drift' || mode === 'ghost_peaks' || mode === 'baseline_noise') {
        // Atmospheric moisture leak keeps drift permanently elevated (35–60 µg/min)
        signal = gaussian(t, 0.24, 0.095, 102) + 38 + t * 14 + Math.sin(t * Math.PI * 18) * 3.5;
      } else {
        signal = gaussian(t, 0.28, 0.12, 85) + 26 + Math.sin(t * Math.PI * 14) * 5;
      }
    } else if (domain === 'uv_vis') {
      const nomBand =
        gaussian(t, 0.28, 0.075, 82) +
        gaussian(t, 0.58, 0.085, 118) +
        gaussian(t, 0.80, 0.055, 58);
      if (mode === 'nominal') {
        signal = nomBand;
      } else if (mode === 'baseline_noise') {
        signal =
          gaussian(t, 0.28, 0.08, 60) +
          gaussian(t, 0.58, 0.09, 86) +
          16 * t +
          Math.sin(t * Math.PI * 24) * 6.5;
      } else if (mode === 'retention_drift') {
        signal =
          gaussian(t, 0.33, 0.08, 76) +
          gaussian(t, 0.63, 0.09, 108) +
          gaussian(t, 0.84, 0.06, 52);
      } else if (mode === 'ghost_peaks') {
        signal = nomBand * 0.92 + gaussian(t, 0.43, 0.035, 62) + t * 14;
      } else {
        signal = Math.min(92, nomBand * 0.88) + Math.sin(t * Math.PI * 18) * 4;
      }
    } else if (domain === 'ftir') {
      // Mid-IR characteristic functional bands across 4000 -> 400 cm^-1
      const nomIR =
        gaussian(t, 0.18, 0.045, 56) + // O-H / N-H ~3350
        gaussian(t, 0.30, 0.025, 78) + // C-H ~2920
        gaussian(t, 0.63, 0.018, 122) + // C=O ~1720
        gaussian(t, 0.72, 0.022, 68) + // Aromatic/CH2 ~1450
        gaussian(t, 0.83, 0.024, 94); // Fingerprint C-O ~1050
      if (mode === 'nominal') {
        signal = nomIR;
      } else if (mode === 'ghost_peaks') {
        // Atmospheric CO2 doublet near 2349 cm-1 (t ~ 0.46) + water vapor spikes
        const co2Doublet = gaussian(t, 0.455, 0.008, 86) + gaussian(t, 0.472, 0.008, 80);
        const waterNoise = Math.abs(Math.sin(t * Math.PI * 44)) * (t > 0.6 && t < 0.78 ? 22 : 6);
        signal = nomIR * 0.88 + co2Doublet + waterNoise;
      } else if (mode === 'retention_drift') {
        signal =
          gaussian(t, 0.21, 0.048, 52) +
          gaussian(t, 0.33, 0.028, 74) +
          gaussian(t, 0.66, 0.021, 114) +
          gaussian(t, 0.75, 0.025, 62) +
          gaussian(t, 0.86, 0.027, 86);
      } else {
        signal = nomIR * 0.68 + t * 22 + Math.sin(t * Math.PI * 28) * 5;
      }
    } else if (domain === 'raman') {
      // Narrow Raman vibrational lines across 200..3200 cm^-1
      const nomRam =
        gaussian(t, 0.14, 0.014, 68) +
        gaussian(t, 0.34, 0.015, 118) +
        gaussian(t, 0.56, 0.016, 94) +
        gaussian(t, 0.86, 0.018, 72);
      if (mode === 'nominal') {
        signal = nomRam;
      } else if (mode === 'ghost_peaks' || mode === 'baseline_noise') {
        // Severe broadband auto-fluorescence swamping + Rayleigh edge leak near t=0
        const rayleighLeak = t < 0.08 ? 110 * Math.exp(-t * 36) : 0;
        const fluorescenceHump = 108 * Math.sin(Math.pow(t, 0.85) * Math.PI * 0.85);
        signal = rayleighLeak + fluorescenceHump + nomRam * 0.32;
      } else if (mode === 'thermal_excursion') {
        // Laser-induced carbonization broad D (1350) & G (1580) bands
        signal = gaussian(t, 0.38, 0.055, 96) + gaussian(t, 0.46, 0.05, 108) + 18;
      } else {
        // Raman shift calibration offset
        signal =
          gaussian(t, 0.17, 0.016, 62) +
          gaussian(t, 0.37, 0.017, 108) +
          gaussian(t, 0.59, 0.018, 86) +
          gaussian(t, 0.89, 0.02, 65);
      }
    } else if (domain === 'aas_transient') {
      // Single sharp ETAAS transient absorbance peak (0..5s, centered at t=0.45)
      const nomPeak = gaussian(t, 0.45, 0.048, 124);
      if (mode === 'nominal') {
        signal = nomPeak;
      } else if (mode === 'peak_tailing') {
        // Cracked pyrolytic tube double-atomization & prolonged tailing
        signal = gaussian(t, 0.41, 0.045, 72) + gaussian(t, 0.52, 0.06, 56) + (t > 0.52 ? 26 * Math.exp(-(t - 0.52) * 8) : 0);
      } else if (mode === 'ghost_peaks' || mode === 'baseline_noise') {
        // Non-specific matrix smoke peak ahead of atomic peak + Zeeman overcorrection dip
        signal = gaussian(t, 0.22, 0.042, 68) + nomPeak * 0.78 + Math.sin(t * Math.PI * 22) * 5;
      } else {
        signal = gaussian(t, 0.56, 0.058, 92) + t * 14;
      }
    } else if (domain === 'particle_size') {
      // Log-diameter distribution peak around 45 um (t=0.66)
      const nomPSD = gaussian(t, 0.66, 0.072, 122);
      if (mode === 'nominal') {
        signal = nomPSD;
      } else if (mode === 'peak_tailing' || mode === 'ghost_peaks') {
        // Incomplete dispersion leaving coarse agglomerate mode around 350 um (t=0.88)
        signal = gaussian(t, 0.62, 0.065, 74) + gaussian(t, 0.85, 0.055, 86);
      } else if (mode === 'baseline_noise') {
        // Window fouling ghost sub-micron peak near 0.4 um (t=0.18)
        signal = gaussian(t, 0.18, 0.055, 62) + nomPSD * 0.82;
      } else {
        // Ultrasonic crystal fracture shifting Dv50 down to fine sizes
        signal = gaussian(t, 0.44, 0.085, 108);
      }
    } else if (domain === 'rheology') {
      // Non-Newtonian pseudoplastic viscosity curve decreasing smoothly vs shear RPM
      const nomVisco = 24 + 106 * Math.exp(-t * 1.9);
      if (mode === 'nominal') {
        signal = nomVisco;
      } else if (mode === 'pressure_ripple' || mode === 'baseline_noise') {
        // Trapped air bubbles / bent spindle torque wobble
        signal = nomVisco * 0.78 + Math.sin(t * Math.PI * 18) * 11;
      } else {
        // Thermal shift / geometry wall shear offset
        signal = nomVisco * 0.68 + 8;
      }
    } else if (domain === 'melting_curve') {
      // % Transmittance sigmoid: opaque solid (0% T) -> sharp melt inflection at t=0.54 (156.2°C) -> clear melt (100% T)
      const nomMelt = 4 + 124 / (1 + Math.exp(-(t - 0.54) * 32));
      if (mode === 'nominal') {
        signal = nomMelt;
      } else if (mode === 'retention_drift' || mode === 'thermal_excursion') {
        // Fast heating ramp thermal lag shifting apparent melting point +3.2°C higher
        signal = 4 + 122 / (1 + Math.exp(-(t - 0.67) * 20));
      } else if (mode === 'peak_tailing') {
        // Poor capillary packing / wet powder causing broad early softening melting range
        signal = 6 + 114 / (1 + Math.exp(-(t - 0.46) * 8.5));
      } else {
        // Decomposition bubbling obstructing final optical clarity
        signal = 4 + 92 / (1 + Math.exp(-(t - 0.52) * 16)) + Math.sin(t * Math.PI * 24) * 6;
      }
    } else if (domain === 'lod_drying') {
      // Moisture loss % exponential rise reaching equilibrium moisture plateau
      const nomLOD = 112 * (1 - Math.exp(-t * 4.4));
      if (mode === 'nominal') {
        signal = nomLOD;
      } else if (mode === 'thermal_excursion') {
        // Halogen overheating causing sample charring continuous upward drift
        signal = 98 * (1 - Math.exp(-t * 5.2)) + t * 34;
      } else {
        // Case hardening / crusting trapping moisture or air draft ripple
        signal = 76 * (1 - Math.exp(-t * 3.8)) + Math.sin(t * Math.PI * 16) * 4.5;
      }
    } else if (domain === 'toc_oxidation') {
      // Sharp CO2 NDIR / conductivity oxidation peak centered at t=0.44
      const nomTOC = gaussian(t, 0.44, 0.055, 118) + 8;
      if (mode === 'nominal') {
        signal = nomTOC;
      } else if (mode === 'peak_tailing' || mode === 'retention_drift') {
        // Expired UV lamp / persulfate causing incomplete sluggish tail
        signal = gaussian(t, 0.50, 0.095, 76) + (t > 0.5 ? 28 * Math.exp(-(t - 0.5) * 4.5) : 0) + 12;
      } else {
        signal = nomTOC * 0.85 + 24 + Math.sin(t * Math.PI * 20) * 6.5;
      }
    } else if (domain === 'dumas_tcd') {
      // Dumas Combustion TCD Chromatogram: sharp N2 elution peak near t=0.42 on zero-blank He carrier
      const nomDumas = gaussian(t, 0.42, 0.042, 122) + 4;
      if (mode === 'nominal') {
        signal = nomDumas;
      } else if (mode === 'peak_tailing' || mode === 'thermal_excursion') {
        // Exhausted Cu reduction column or cold reactor zone causing N2/NOx broadening & tailing (Tf > 1.8)
        signal =
          gaussian(t, 0.44, 0.056, 86) +
          (t > 0.44 ? 38 * Math.exp(-(t - 0.44) * 7.5) : 0) +
          6;
      } else if (mode === 'ghost_peaks' || mode === 'baseline_noise') {
        // Exhausted CO2/H2O absorption traps producing CO2/moisture breakthrough ghost peaks & rising baseline
        signal =
          12 +
          t * 28 +
          gaussian(t, 0.42, 0.045, 108) +
          gaussian(t, 0.65, 0.048, 52) +
          gaussian(t, 0.82, 0.036, 30) +
          Math.sin(t * Math.PI * 18) * 3.5;
      } else {
        // Air ingress / carrier leak elevating N2 blank offset and shifting retention
        signal = 24 + gaussian(t, 0.50, 0.050, 102) + t * 10;
      }
    } else if (domain === 'qpcr_amplification') {
      // Classic S-shaped sigmoid qPCR fluorescence growth crossing threshold cleanly near cycle ~21 (t=0.45)
      const nomQpcr = 4 + 122 / (1 + Math.exp(-(t - 0.46) * 20));
      if (mode === 'nominal') {
        signal = nomQpcr;
      } else if (mode === 'retention_drift' || mode === 'peak_tailing') {
        // PCR inhibition / degraded primer efficiency shifting Ct rightward (+8 cycles) with depressed plateau
        signal = 5 + 88 / (1 + Math.exp(-(t - 0.68) * 11));
      } else if (mode === 'ghost_peaks' || mode === 'baseline_noise') {
        // NTC amplicon carryover early baseline rise + ROX normalization noise
        signal = 22 + 98 / (1 + Math.exp(-(t - 0.25) * 14)) + Math.sin(t * Math.PI * 22) * 4.5;
      } else {
        signal = 14 + 92 / (1 + Math.exp(-(t - 0.52) * 12)) + Math.sin(t * Math.PI * 18) * 5;
      }
    } else if (domain === 'electrophoresis_bands') {
      // Sharp Gaussian agarose gel densitometry peaks (1000 bp, 500 bp, 250 bp amplicons)
      const nomElec =
        6 +
        gaussian(t, 0.24, 0.022, 82) +
        gaussian(t, 0.48, 0.020, 118) +
        gaussian(t, 0.72, 0.024, 90);
      if (mode === 'nominal') {
        signal = nomElec;
      } else if (mode === 'ghost_peaks' || mode === 'peak_tailing') {
        // Joule overheating smiling smear & broadened unresolved bands
        signal =
          18 +
          t * 22 +
          gaussian(t, 0.29, 0.055, 62) +
          gaussian(t, 0.54, 0.058, 76) +
          gaussian(t, 0.78, 0.048, 52);
      } else {
        // Depleted buffer / weak stain low signal + background noise
        signal =
          14 +
          gaussian(t, 0.50, 0.045, 42) +
          Math.sin(t * Math.PI * 20) * 4.2;
      }
    } else if (domain === 'clinical_kinetics') {
      // Zero-order linear enzymatic kinetics ΔA/min at 37 °C (NADH oxidation / substrate conversion)
      const nomKin = 12 + t * 114;
      if (mode === 'nominal') {
        signal = nomKin;
      } else if (mode === 'peak_tailing' || mode === 'ghost_peaks') {
        // Extreme hyper-enzymatic Substrate Depletion: flattens early at plateau before read window ends!
        signal = 14 + 108 * (1 - Math.exp(-t * 6.5));
      } else if (mode === 'pressure_ripple' || mode === 'baseline_noise') {
        // Air micro-bubbles inside quartz cuvette or aged halogen lamp arc spikes
        signal = 16 + t * 88 + Math.sin(t * Math.PI * 24) * 9.5 + gaussian(t, 0.42, 0.02, 24);
      } else {
        // Thermal block lag slowing kinetic slope
        signal = 12 + t * 72 + Math.sin(t * Math.PI * 12) * 3;
      }
    } else if (domain === 'cbc_impedance') {
      // Clinical Coulter Histogram: sharp PLT micro-peak near t=0.14 (~8 fL), narrow symmetrical RBC MCV ~88 fL (t=0.45)
      const nomCbc = gaussian(t, 0.14, 0.032, 42) + gaussian(t, 0.46, 0.062, 124);
      if (mode === 'nominal') {
        signal = nomCbc;
      } else if (mode === 'peak_tailing' || mode === 'ghost_peaks') {
        // Micro-clot / partial aperture clog widening RBC histogram tail + false platelet interference hump
        signal =
          gaussian(t, 0.18, 0.055, 66) +
          gaussian(t, 0.50, 0.088, 86) +
          (t > 0.5 ? 28 * Math.exp(-(t - 0.5) * 6) : 0);
      } else {
        // Electrical RF noise / sheath fluid bubble disturbance
        signal = nomCbc * 0.78 + 14 + Math.abs(Math.sin(t * Math.PI * 26)) * 14;
      }
    } else if (domain === 'coag_clot') {
      // Turbidimetric 671 nm Fibrin Polymerization Sigmoid (nominal PT ~12.2 s -> t=0.26)
      const nomCoag = 6 + 118 / (1 + Math.exp(-(t - 0.28) * 28));
      if (mode === 'nominal') {
        signal = nomCoag;
      } else if (mode === 'retention_drift' || mode === 'peak_tailing') {
        // Weak fibrin clot / under-filled citrate tube shifting inflection heavily right (t=0.64) & flattening amplitude
        signal = 8 + 78 / (1 + Math.exp(-(t - 0.64) * 11));
      } else {
        // Severe lipemia / hemolysis interference elevating initial baseline turbidity & adding scatter noise
        signal = 44 + 62 / (1 + Math.exp(-(t - 0.36) * 14)) + Math.sin(t * Math.PI * 22) * 5.5;
      }
    } else if (domain === 'ic_chrom') {
      // Ion chromatography peaks on ultra-low suppressed background
      const p1 = gaussian(t, 0.22, 0.02, 68);
      const p2 = gaussian(t, 0.46, 0.024, 116);
      const p3 = gaussian(t, 0.72, 0.026, 84);
      if (mode === 'nominal') {
        signal = p1 + p2 + p3;
      } else if (mode === 'ghost_peaks' || mode === 'baseline_noise') {
        // Suppressor dry-out or carbonate CO2 rising high background conductivity
        signal = 42 + t * 48 + p1 * 0.55 + p2 * 0.55 + p3 * 0.55 + gaussian(t, 0.34, 0.045, 36);
      } else {
        signal = 14 + t * 18 + gaussian(t, 0.25, 0.03, 52) + gaussian(t, 0.53, 0.035, 86) + gaussian(t, 0.79, 0.036, 60);
      }
    } else {
      // Chromatography (HPLC/UHPLC/GC) & ICP-OES Emission sharp peaks
      if (mode === 'nominal') {
        const p1 = gaussian(t, 0.24, 0.022, 72);
        const p2 = gaussian(t, 0.48, 0.024, 118);
        const p3 = gaussian(t, 0.74, 0.026, 86);
        signal = p1 + p2 + p3;
      } else if (mode === 'peak_tailing') {
        const p1 = gaussian(t, 0.24, 0.028, 56) + (t > 0.24 ? 18 * Math.exp(-(t - 0.24) * 14) : 0);
        const p2a = gaussian(t, 0.46, 0.021, 76);
        const p2b = gaussian(t, 0.505, 0.023, 62);
        const tail2 = t > 0.49 ? 34 * Math.exp(-(t - 0.49) * 11) : 0;
        const p3 = gaussian(t, 0.75, 0.036, 54) + (t > 0.75 ? 24 * Math.exp(-(t - 0.75) * 12) : 0);
        signal = p1 + p2a + p2b + tail2 + p3;
      } else if (mode === 'pressure_ripple') {
        const ripple = Math.sin(t * Math.PI * 26) * 9 + Math.cos(t * Math.PI * 13) * 5;
        const spike = gaussian(t, 0.14, 0.009, 34) + gaussian(t, 0.62, 0.008, 42);
        const p1 = gaussian(t, 0.25, 0.028, 52);
        const p2 = gaussian(t, 0.50, 0.030, 82);
        const p3 = gaussian(t, 0.77, 0.031, 60);
        signal = Math.max(0, ripple + 10) + spike + p1 + p2 + p3;
      } else if (mode === 'retention_drift') {
        const driftBaseline = t * 14;
        const p1 = gaussian(t, 0.31, 0.031, 48);
        const p2 = gaussian(t, 0.59, 0.034, 78);
        const p3 = gaussian(t, 0.86, 0.036, 56);
        signal = driftBaseline + p1 + p2 + p3;
      } else if (mode === 'ghost_peaks') {
        const ramp = Math.pow(t, 1.5) * 26;
        const p1 = gaussian(t, 0.24, 0.022, 70);
        const ghost1 = gaussian(t, 0.37, 0.018, 46);
        const p2 = gaussian(t, 0.48, 0.024, 114);
        const ghost2 = gaussian(t, 0.62, 0.020, 58);
        const p3 = gaussian(t, 0.74, 0.026, 84);
        const ghost3 = gaussian(t, 0.88, 0.019, 38);
        signal = ramp + p1 + ghost1 + p2 + ghost2 + p3 + ghost3;
      } else if (mode === 'thermal_excursion') {
        const baseWave = 20 + Math.sin(t * Math.PI * 4.5) * 14 + t * 24;
        const p1 = gaussian(t, 0.26, 0.028, 48);
        const p2 = gaussian(t, 0.52, 0.032, 72);
        const p3 = gaussian(t, 0.78, 0.034, 52);
        signal = baseWave + p1 + p2 + p3;
      } else {
        const drift = t * 28 + Math.sin(t * Math.PI * 19) * 8 + Math.sin(t * Math.PI * 33) * 4;
        const p1 = gaussian(t, 0.24, 0.025, 42);
        const p2 = gaussian(t, 0.48, 0.027, 68);
        const p3 = gaussian(t, 0.74, 0.029, 49);
        signal = Math.max(0, drift + 10) + p1 + p2 + p3;
      }
    }

    const y = Math.max(18, Math.min(BASELINE_Y, BASELINE_Y - signal));
    pts.push({ x, y });
  }

  return pts;
}

function pointsToSmoothPath(pts: Array<{ x: number; y: number }>): string {
  if (pts.length === 0) return '';
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const midX = (pts[i].x + pts[i + 1].x) / 2;
    const midY = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x.toFixed(2)} ${pts[i].y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
  return d;
}

export const FaultCurveSimulator: React.FC<FaultCurveSimulatorProps> = React.memo(({
  faultId,
  faultTitleAr,
  faultTitleEn,
  instrumentId,
  language,
}) => {
  if (!instrumentSupportsFaultCurve(instrumentId)) {
    return null;
  }

  const isAr = language === 'ar';
  const [isFaultActive, setIsFaultActive] = useState<boolean>(true);
  const [morphProgress, setMorphProgress] = useState<number>(1);
  const morphProgressRef = useRef<number>(1);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [activePointIdx, setActivePointIdx] = useState<number | null>(null);
  const [isPointerDragging, setIsPointerDragging] = useState<boolean>(false);

  const domainCfg = useMemo(() => detectSignalDomain(instrumentId), [instrumentId]);

  const faultMode = useMemo(
    () => detectFaultMorphMode(faultId, faultTitleAr, faultTitleEn),
    [faultId, faultTitleAr, faultTitleEn]
  );

  const nominalPts = useMemo(
    () => buildCurvePoints('nominal', domainCfg.domain),
    [domainCfg.domain]
  );
  const faultPts = useMemo(
    () => buildCurvePoints(faultMode, domainCfg.domain),
    [faultMode, domainCfg.domain]
  );

  useEffect(() => {
    const target = isFaultActive ? 1 : 0;
    if (prefersReducedMotion()) {
      morphProgressRef.current = target;
      setMorphProgress(target);
      return;
    }

    const startVal = morphProgressRef.current;
    const effectiveStart = target === 1 && Math.abs(startVal - 1) < 0.01 ? 0.28 : startVal;
    const duration = 340;
    const startTime = performance.now();
    let rafId = 0;

    const easeOutExpoSpring = (t: number) => 1 - Math.pow(1 - t, 3.4);

    const animate = (now: number) => {
      if (document.hidden) {
        morphProgressRef.current = target;
        setMorphProgress(target);
        return;
      }
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const next = effectiveStart + (target - effectiveStart) * easeOutExpoSpring(t);
      morphProgressRef.current = next;
      setMorphProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        morphProgressRef.current = target;
        setMorphProgress(target);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        morphProgressRef.current = target;
        setMorphProgress(target);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [isFaultActive, faultId]);

  const morphedPoints = useMemo(() => {
    return nominalPts.map((np, i) => {
      const fp = faultPts[i] || np;
      return {
        x: np.x + (fp.x - np.x) * morphProgress,
        y: np.y + (fp.y - np.y) * morphProgress,
      };
    });
  }, [nominalPts, faultPts, morphProgress]);

  const morphedPath = useMemo(() => pointsToSmoothPath(morphedPoints), [morphedPoints]);
  const nominalPath = useMemo(() => pointsToSmoothPath(nominalPts), [nominalPts]);
  const fillPath = useMemo(
    () => `${morphedPath} L ${SVG_W - PAD_X} ${BASELINE_Y} L ${PAD_X} ${BASELINE_Y} Z`,
    [morphedPath]
  );

  const kpis = useMemo(() => {
    const modeStatusMap: Record<FaultMorphMode, { ar: string; en: string; tailing: number; rsd: number; sn: number; plates: number }> = {
      peak_tailing: {
        rsd: 2.85,
        tailing: 2.68,
        sn: 195,
        plates: 4150,
        ar: 'تشوه المنحني وتدني الكفاءة (Fail)',
        en: 'Waveform Distortion & Efficiency Fail',
      },
      pressure_ripple: {
        rsd: 4.92,
        tailing: 1.48,
        sn: 64,
        plates: 8200,
        ar: 'تذبذب ديناميكي وعدم استقرار التدفق',
        en: 'Dynamic Ripple & Flow Instability',
      },
      retention_drift: {
        rsd: 3.65,
        tailing: 1.38,
        sn: 145,
        plates: 7900,
        ar: 'انزياح المحور وفشل المعايرة (Drift)',
        en: 'Axis / Calibration Drift Alert',
      },
      ghost_peaks: {
        rsd: 3.15,
        tailing: 1.32,
        sn: 112,
        plates: 10200,
        ar: 'تداخل الخلفية أو قمم شبحية',
        en: 'Background Interference / Artifacts',
      },
      thermal_excursion: {
        rsd: 2.9,
        tailing: 1.55,
        sn: 98,
        plates: 6400,
        ar: 'انحراف حراري عن الحد الدستوري',
        en: 'Thermal Excursion Out-of-Spec',
      },
      baseline_noise: {
        rsd: 3.45,
        tailing: 1.29,
        sn: 48,
        plates: 9100,
        ar: 'ضجيج خط الأساس وانخفاض الحساسية',
        en: 'Elevated Noise Floor (Low S/N)',
      },
    };

    const m = modeStatusMap[faultMode];
    const nominal = !isFaultActive;
    const rsd = nominal ? 0.32 : m.rsd;
    const tailing = nominal ? 1.04 : m.tailing;
    const snRatio = nominal ? 420 : m.sn;
    const plateCount = nominal ? 14800 : m.plates;
    const statusAr = nominal ? 'مطابق لدستور الأدوية (USP Pass)' : m.ar;
    const statusEn = nominal ? 'USP / ISO System Suitability Pass' : m.en;

    type CardMetric = {
      labelAr: string;
      labelEn: string;
      value: number;
      decimals: number;
      suffix?: string;
      ok: boolean;
    };

    let cards: CardMetric[];

    switch (domainCfg.domain) {
      case 'chromatography':
      case 'ic_chrom':
        cards = [
          { labelAr: 'التكرارية %RSD', labelEn: 'Precision %RSD', value: rsd, decimals: 2, suffix: '%', ok: rsd <= 1.0 },
          { labelAr: 'معامل التماثل (Tf)', labelEn: 'USP Tailing (Tf)', value: tailing, decimals: 2, ok: tailing <= 1.5 },
          { labelAr: 'الإشارة/الضجيج S/N', labelEn: 'Signal-to-Noise', value: snRatio, decimals: 0, suffix: ':1', ok: snRatio >= 150 },
          {
            labelAr: domainCfg.domain === 'ic_chrom' ? 'خلفية التوصيل µS' : 'الأطباق النظرية (N)',
            labelEn: domainCfg.domain === 'ic_chrom' ? 'Background µS/cm' : 'Theoretical Plates',
            value: domainCfg.domain === 'ic_chrom' ? (nominal ? 0.7 : 48.5) : plateCount,
            decimals: domainCfg.domain === 'ic_chrom' ? 1 : 0,
            ok: domainCfg.domain === 'ic_chrom' ? nominal : plateCount >= 10000,
          },
        ];
        break;
      case 'uv_vis':
        cards = [
          { labelAr: 'التكرارية الضوئية %RSD', labelEn: 'Photometric %RSD', value: nominal ? 0.18 : 2.45, decimals: 2, suffix: '%', ok: nominal },
          { labelAr: 'انزياح λ (nm)', labelEn: 'λ Accuracy Drift', value: nominal ? 0.10 : faultMode === 'retention_drift' ? 1.85 : 0.80, decimals: 2, suffix: ' nm', ok: nominal },
          { labelAr: 'معامل الخطية R²', labelEn: 'Linearity R²', value: nominal ? 0.9999 : 0.9840, decimals: 4, ok: nominal },
          { labelAr: 'الضوء المشتت %T', labelEn: 'Stray Light %T', value: nominal ? 0.02 : 1.45, decimals: 2, suffix: '%', ok: nominal },
        ];
        break;
      case 'ftir':
      case 'raman':
        cards = [
          { labelAr: 'إزاحة العدد الموجي Δ', labelEn: 'Shift Error Δcm⁻¹', value: nominal ? 0.20 : 2.80, decimals: 2, suffix: ' cm⁻¹', ok: nominal },
          { labelAr: 'نسبة التطابق HQI', labelEn: 'Library Match HQI', value: nominal ? 99.4 : 71.2, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'الإشارة/الضجيج S/N', labelEn: 'Spectral S/N', value: nominal ? 1850 : 140, decimals: 0, suffix: ':1', ok: nominal },
          { labelAr: 'الفصل الطيفي', labelEn: 'Spectral FWHM', value: nominal ? 0.50 : 2.40, decimals: 2, suffix: ' cm⁻¹', ok: nominal },
        ];
        break;
      case 'icp':
      case 'aas_transient':
        cards = [
          { labelAr: 'تكرارية الإشارة %RSD', labelEn: 'Signal %RSD', value: nominal ? 0.65 : 4.85, decimals: 2, suffix: '%', ok: nominal },
          { labelAr: 'إزاحة الخلفية (BG)', labelEn: 'Background Shift', value: nominal ? 0.002 : 0.185, decimals: 3, suffix: ' Abs', ok: nominal },
          { labelAr: 'الإشارة/الضجيج S/N', labelEn: 'Atomic S/N', value: nominal ? 380 : 42, decimals: 0, suffix: ':1', ok: nominal },
          { labelAr: 'استرداد المعيار الداخلي', labelEn: 'ISTD / Spike Recovery', value: nominal ? 99.2 : 68.5, decimals: 1, suffix: '%', ok: nominal },
        ];
        break;
      case 'dissolution':
        cards = [
          { labelAr: 'نسبة التحرر عند Q', labelEn: 'Drug Release (Q)', value: nominal ? 94.2 : 66.8, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'معامل التشابه f2', labelEn: 'Similarity f2', value: nominal ? 92.0 : 41.5, decimals: 1, ok: nominal },
          { labelAr: 'حرارة الوعاء (°C)', labelEn: 'Vessel Temp (°C)', value: nominal ? 37.0 : faultMode === 'thermal_excursion' ? 35.4 : 36.7, decimals: 1, suffix: '°C', ok: nominal },
          { labelAr: 'التشتت بين الأوعية', labelEn: 'Vessel %RSD', value: nominal ? 2.1 : 12.4, decimals: 1, suffix: '%', ok: nominal },
        ];
        break;
      case 'particle_size':
        cards = [
          { labelAr: 'الوسيط الحجمي Dv50', labelEn: 'Median Dv50 (µm)', value: nominal ? 45.2 : faultMode === 'ghost_peaks' || faultMode === 'peak_tailing' ? 148.0 : 12.4, decimals: 1, suffix: ' µm', ok: nominal },
          { labelAr: 'نطاق التوزيع Span', labelEn: 'Size Span', value: nominal ? 1.15 : 2.95, decimals: 2, ok: nominal },
          { labelAr: 'حجب الليزر %Obsc.', labelEn: 'Laser Obscuration', value: nominal ? 12.5 : 28.4, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'خطأ نموذج مِي', labelEn: 'Mie Fit Residual', value: nominal ? 0.42 : 4.85, decimals: 2, suffix: '%', ok: nominal },
        ];
        break;
      case 'rheology':
        cards = [
          { labelAr: 'نسبة العزم %Torque', labelEn: 'Spindle Torque %', value: nominal ? 54.0 : 8.2, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'تكرارية اللزوجة %RSD', labelEn: 'Viscosity %RSD', value: nominal ? 0.60 : 6.40, decimals: 2, suffix: '%', ok: nominal },
          { labelAr: 'انحراف الحرارة (°C)', labelEn: 'Temp Offset (±°C)', value: nominal ? 0.05 : 1.65, decimals: 2, suffix: '°C', ok: nominal },
          { labelAr: 'معامل التطابق R²', labelEn: 'Flow Model R²', value: nominal ? 0.999 : 0.912, decimals: 3, ok: nominal },
        ];
        break;
      case 'melting_curve':
        cards = [
          { labelAr: 'مدى الانصهار ΔT', labelEn: 'Melting Range ΔT', value: nominal ? 0.6 : 4.2, decimals: 1, suffix: '°C', ok: nominal },
          { labelAr: 'انزياح البداية', labelEn: 'Onset Lag Offset', value: nominal ? 0.1 : 3.2, decimals: 1, suffix: '°C', ok: nominal },
          { labelAr: 'نفاذية الذوبان %T', labelEn: 'Clear Point %T', value: nominal ? 98.5 : 74.0, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'التكرارية (°C)', labelEn: 'Repeatability (±)', value: nominal ? 0.15 : 1.85, decimals: 2, suffix: '°C', ok: nominal },
        ];
        break;
      case 'lod_drying':
        cards = [
          { labelAr: 'نسبة الرطوبة %LOD', labelEn: 'Moisture %LOD', value: nominal ? 4.85 : faultMode === 'thermal_excursion' ? 6.95 : 3.25, decimals: 2, suffix: '%', ok: nominal },
          { labelAr: 'انجراف الوزن (mg/min)', labelEn: 'End Drift (mg/m)', value: nominal ? 0.40 : 4.20, decimals: 2, ok: nominal },
          { labelAr: 'دقة حرارة الهالوجين', labelEn: 'Heater Accuracy', value: nominal ? 0.3 : 4.8, decimals: 1, suffix: '°C', ok: nominal },
          { labelAr: 'التكرارية %RSD', labelEn: 'Dry Mass %RSD', value: nominal ? 0.35 : 3.90, decimals: 2, suffix: '%', ok: nominal },
        ];
        break;
      case 'karl_fischer':
        cards = [
          { labelAr: 'انجراف الخلية (µg/m)', labelEn: 'Background Drift', value: nominal ? 3.2 : 46.5, decimals: 1, suffix: ' µg/m', ok: nominal },
          { labelAr: 'استرداد الماء القياسي', labelEn: 'Water Recovery', value: nominal ? 99.6 : 86.4, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'جهد الاستقطاب (mV)', labelEn: 'Polarization (mV)', value: nominal ? 42.0 : 185.0, decimals: 1, ok: nominal },
          { labelAr: 'التكرارية %RSD', labelEn: 'Titration %RSD', value: nominal ? 0.35 : 4.25, decimals: 2, suffix: '%', ok: nominal },
        ];
        break;
      case 'toc_oxidation':
        cards = [
          { labelAr: 'كفاءة الأكسدة', labelEn: 'Oxidation Eff.', value: nominal ? 99.4 : 78.2, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'انزياح الشاهد Blank', labelEn: 'Blank Offset (ppb)', value: nominal ? 4.5 : 42.0, decimals: 1, suffix: ' ppb', ok: nominal },
          { labelAr: 'الإشارة/الضجيج S/N', labelEn: 'NDIR S/N', value: nominal ? 310 : 54, decimals: 0, suffix: ':1', ok: nominal },
          { labelAr: 'التكرارية %RSD', labelEn: 'System %RSD', value: nominal ? 0.85 : 5.60, decimals: 2, suffix: '%', ok: nominal },
        ];
        break;
      case 'dumas_tcd':
        cards = [
          { labelAr: 'تكرارية %N (%RSD)', labelEn: 'Precision %RSD', value: nominal ? 0.25 : 2.95, decimals: 2, suffix: '%', ok: nominal },
          { labelAr: 'تناظر قمة N₂ (Tf)', labelEn: 'N₂ Peak Tailing Tf', value: nominal ? 1.06 : faultMode === 'peak_tailing' ? 2.45 : 1.72, decimals: 2, ok: nominal },
          { labelAr: 'انجراف الشاهد Blank', labelEn: 'Blank N₂ (ppm)', value: nominal ? 12 : 185, decimals: 0, suffix: ' ppm', ok: nominal },
          { labelAr: 'استرداد معيار EDTA', labelEn: 'EDTA N Recovery', value: nominal ? 99.7 : 88.4, decimals: 1, suffix: '%', ok: nominal },
        ];
        break;
      case 'qpcr_amplification':
        cards = [
          { labelAr: 'دورة العتبة (Ct)', labelEn: 'Threshold Cycle Ct', value: nominal ? 21.4 : faultMode === 'ghost_peaks' ? 12.1 : 29.8, decimals: 1, ok: nominal },
          { labelAr: 'كفاءة التضاعف %E', labelEn: 'PCR Efficiency %', value: nominal ? 98.6 : 74.2, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'خطية المنحنى R²', labelEn: 'Standard Curve R²', value: nominal ? 0.998 : 0.954, decimals: 3, ok: nominal },
          { labelAr: 'ضابط NTC (دورات)', labelEn: 'NTC Blank Check', value: nominal ? 0.0 : 14.5, decimals: 1, suffix: ' kRFU', ok: nominal },
        ];
        break;
      case 'electrophoresis_bands':
        cards = [
          { labelAr: 'حرارة المحلول (°C)', labelEn: 'Buffer Temp (°C)', value: nominal ? 26.5 : 46.8, decimals: 1, suffix: '°C', ok: nominal },
          { labelAr: 'دقة الفصل FWHM', labelEn: 'Band Width FWHM', value: nominal ? 1.8 : 5.9, decimals: 1, suffix: ' mm', ok: nominal },
          { labelAr: 'ثبات الجهد (V)', labelEn: 'Voltage Stability', value: nominal ? 110 : 84, decimals: 0, suffix: ' V', ok: nominal },
          { labelAr: 'نسبة الإشارة للخلفية', labelEn: 'Band / Background', value: nominal ? 18.4 : 3.1, decimals: 1, suffix: ':1', ok: nominal },
        ];
        break;
      case 'clinical_kinetics':
        cards = [
          { labelAr: 'خطية التفاعل ΔA/m', labelEn: 'Slope Linearity R²', value: nominal ? 0.999 : 0.918, decimals: 3, ok: nominal },
          { labelAr: 'حرارة الكوفيت (°C)', labelEn: 'Cuvette Temp (°C)', value: nominal ? 37.0 : 35.6, decimals: 1, suffix: '°C', ok: nominal },
          { labelAr: 'التكرارية %CV', labelEn: 'Within-Run %CV', value: nominal ? 0.95 : 5.80, decimals: 2, suffix: '%', ok: nominal },
          { labelAr: 'استنزاف الركيزة %', labelEn: 'Substrate Remaining', value: nominal ? 82.0 : 11.5, decimals: 1, suffix: '%', ok: nominal },
        ];
        break;
      case 'cbc_impedance':
        cards = [
          { labelAr: 'تكرارية HGB %CV', labelEn: 'HGB / RBC %CV', value: nominal ? 0.85 : 5.40, decimals: 2, suffix: '%', ok: nominal },
          { labelAr: 'ثبات الحجم MCV', labelEn: 'MCV Index (fL)', value: nominal ? 88.4 : 102.6, decimals: 1, suffix: ' fL', ok: nominal },
          { labelAr: 'عرض التوزيع RDW', labelEn: 'RDW-CV Width', value: nominal ? 12.6 : 19.8, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'استقرار العدّة µs', labelEn: 'Aperture Stability', value: nominal ? 99.6 : 64.0, decimals: 1, suffix: '%', ok: nominal },
        ];
        break;
      case 'coag_clot':
        cards = [
          { labelAr: 'زمن البروثرومبين PT', labelEn: 'PT Clot Time (s)', value: nominal ? 12.2 : 24.8, decimals: 1, suffix: ' s', ok: nominal },
          { labelAr: 'المؤشر الدولي INR', labelEn: 'Computed INR', value: nominal ? 1.04 : 2.38, decimals: 2, ok: nominal },
          { labelAr: 'سعة التغير 671nm', labelEn: 'Fibrin ΔmAbs', value: nominal ? 520 : 215, decimals: 0, ok: nominal },
          { labelAr: 'تداخل HIL الضوئي', labelEn: 'HIL Interference', value: nominal ? 2.0 : 48.0, decimals: 1, suffix: '%', ok: nominal },
        ];
        break;
      default:
        // Potentiometric / Conductometric / Photometric Titration
        cards = [
          { labelAr: 'كفاءة استجابة القطب', labelEn: 'Sensor / Slope %', value: nominal ? 99.1 : 84.6, decimals: 1, suffix: '%', ok: nominal },
          { labelAr: 'انحراف نقطة التكافؤ', labelEn: 'Endpoint Shift', value: nominal ? 0.02 : 0.85, decimals: 2, suffix: ' mL', ok: nominal },
          { labelAr: 'انجراف الخلية', labelEn: 'Cell Drift', value: nominal ? 0.15 : 4.80, decimals: 2, suffix: ' /min', ok: nominal },
          { labelAr: 'تكرارية المعايرة %RSD', labelEn: 'Titration %RSD', value: nominal ? 0.28 : 3.40, decimals: 2, suffix: '%', ok: nominal },
        ];
        break;
    }

    return { tailing, rsd, snRatio, plateCount, statusAr, statusEn, cards };
  }, [isFaultActive, faultMode, domainCfg.domain]);

  const updateCrosshairFromClientX = (clientX: number) => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    if (rect.width <= 0) return;

    const svgX = ((clientX - rect.left) / rect.width) * SVG_W;
    const clampedNorm = Math.max(0, Math.min(1, (svgX - PAD_X) / (SVG_W - PAD_X * 2)));
    const idx = Math.round(clampedNorm * (SAMPLE_POINTS - 1));
    setActivePointIdx(idx);
  };

  const crosshairReadout = useMemo(() => {
    if (activePointIdx === null) return null;
    const pt = morphedPoints[activePointIdx];
    const nomPt = nominalPts[activePointIdx];
    if (!pt || !nomPt) return null;

    const t = activePointIdx / (SAMPLE_POINTS - 1);
    const xVal = domainCfg.xLog
      ? domainCfg.xMin * Math.pow(domainCfg.xMax / domainCfg.xMin, t)
      : domainCfg.xMin + t * (domainCfg.xMax - domainCfg.xMin);

    const rawHeight = Math.max(0, BASELINE_Y - pt.y);
    const nomHeight = Math.max(0, BASELINE_Y - nomPt.y);

    const offset = domainCfg.yOffset || 0;
    const yVal = offset + rawHeight * domainCfg.yScale;
    const nomYVal = offset + nomHeight * domainCfg.yScale;

    let metric3 = '';
    let metric4 = '';

    if (domainCfg.domain === 'chromatography' || domainCfg.domain === 'ic_chrom' || domainCfg.domain === 'aas_transient' || domainCfg.domain === 'toc_oxidation' || domainCfg.domain === 'dumas_tcd') {
      const winStart = Math.max(0, activePointIdx - 3);
      const winEnd = Math.min(SAMPLE_POINTS - 1, activePointIdx + 3);
      let areaSum = 0;
      for (let k = winStart; k <= winEnd; k++) {
        areaSum += Math.max(0, BASELINE_Y - morphedPoints[k].y) * domainCfg.yScale * 2.1;
      }
      metric3 = `${rawHeight > 6 ? areaSum.toFixed(domainCfg.domain === 'aas_transient' ? 3 : 0) : '0'} ${domainCfg.yUnit}·s`;
      metric4 = domainCfg.domain === 'aas_transient'
        ? (isFaultActive ? 'Active' : 'Zeeman OK')
        : domainCfg.domain === 'toc_oxidation'
        ? (isFaultActive ? '78.2%' : '99.4%')
        : rawHeight > 8
        ? kpis.tailing.toFixed(2)
        : '—';
    } else if (domainCfg.domain === 'uv_vis' || domainCfg.domain === 'ftir' || domainCfg.domain === 'photometric') {
      const pctT = Math.max(0.5, Math.min(100, Math.pow(10, -yVal) * 100));
      metric3 = `${pctT.toFixed(1)}% T`;
      metric4 = domainCfg.domain === 'ftir' ? `${(12 + rawHeight * 0.14).toFixed(0)} cm⁻¹` : 'Linear';
    } else if (domainCfg.domain === 'raman' || domainCfg.domain === 'icp') {
      metric3 = `${(rawHeight * (isFaultActive ? 1.8 : 9.4)).toFixed(0)}:1`;
      metric4 = domainCfg.domain === 'raman' ? `${(8 + rawHeight * 0.08).toFixed(1)} cm⁻¹` : `${kpis.rsd.toFixed(2)}%`;
    } else if (domainCfg.domain === 'dissolution') {
      metric3 = '≥ 80.0%';
      metric4 = yVal >= 80 ? 'Pass' : yVal >= 50 ? 'Active' : 'Lag';
    } else if (domainCfg.domain === 'particle_size') {
      metric3 = `${(isFaultActive ? 148 : 45.2).toFixed(1)} µm`;
      metric4 = isFaultActive ? 'Multimodal' : 'Unimodal';
    } else if (domainCfg.domain === 'rheology') {
      metric3 = `${Math.min(99, Math.max(5, yVal * 0.045)).toFixed(1)}%`;
      metric4 = isFaultActive ? 'Erratic' : 'Pseudoplastic';
    } else if (domainCfg.domain === 'melting_curve') {
      metric3 = yVal < 20 ? 'Solid' : yVal < 82 ? 'Melting' : 'Liquid';
      metric4 = isFaultActive ? '4.2 °C' : '0.6 °C';
    } else if (domainCfg.domain === 'lod_drying') {
      const prevY = activePointIdx > 0 ? Math.max(0, BASELINE_Y - morphedPoints[activePointIdx - 1].y) * domainCfg.yScale : yVal;
      metric3 = `${Math.abs(yVal - prevY).toFixed(3)} %/s`;
      metric4 = t > 0.72 && !isFaultActive ? 'Equilib.' : 'Drying';
    } else if (domainCfg.domain === 'karl_fischer') {
      metric3 = yVal < 10 ? 'Dry (<10)' : 'Wet Drift';
      metric4 = isFaultActive ? '185 mV' : '42 mV';
    } else if (domainCfg.domain === 'qpcr_amplification') {
      metric3 = isFaultActive ? (faultMode === 'ghost_peaks' ? 'Ct 12.1!' : 'Ct 29.8') : 'Ct 21.4';
      metric4 = isFaultActive ? 'Low Eff.' : 'Exp. Pass';
    } else if (domainCfg.domain === 'electrophoresis_bands') {
      metric3 = t < 0.36 ? '1000 bp' : t < 0.60 ? '500 bp' : '250 bp';
      metric4 = isFaultActive ? 'Smear/Smile' : 'Sharp Band';
    } else if (domainCfg.domain === 'clinical_kinetics') {
      const prevY = activePointIdx > 0 ? Math.max(0, BASELINE_Y - morphedPoints[activePointIdx - 1].y) * domainCfg.yScale : yVal;
      metric3 = `${Math.abs(yVal - prevY).toFixed(1)} mA/step`;
      metric4 = isFaultActive && t > 0.45 ? 'Depleted' : 'Linear 0°';
    } else if (domainCfg.domain === 'cbc_impedance') {
      metric3 = `${(isFaultActive ? 102.6 : 88.4).toFixed(1)} fL`;
      metric4 = isFaultActive ? 'Micro-Clot' : 'Bimodal OK';
    } else if (domainCfg.domain === 'coag_clot') {
      metric3 = yVal > 280 ? 'Fibrin Clot' : 'Lag Phase';
      metric4 = isFaultActive ? 'INR 2.38' : 'INR 1.04';
    } else {
      const prevY = activePointIdx > 0 ? offset + Math.max(0, BASELINE_Y - morphedPoints[activePointIdx - 1].y) * domainCfg.yScale : yVal;
      const deriv = Math.abs(yVal - prevY) * 3.8;
      metric3 = `${deriv.toFixed(1)} /mL`;
      metric4 = isFaultActive ? 'Shift' : 'Sharp Veq';
    }

    const xPercent = (pt.x / SVG_W) * 100;
    return {
      idx: activePointIdx,
      pt,
      nomPt,
      xPercent,
      xLabel: `${xVal.toFixed(xVal < 1 ? 2 : domainCfg.xDecimals)} ${domainCfg.xUnit}`,
      yLabel: `${yVal.toFixed(domainCfg.yDecimals)} ${domainCfg.yUnit}`,
      deltaLabel: `${(yVal - nomYVal >= 0 ? '+' : '')}${(yVal - nomYVal).toFixed(domainCfg.yDecimals)}`,
      metric3,
      metric4,
    };
  }, [activePointIdx, morphedPoints, nominalPts, domainCfg, kpis.tailing, kpis.rsd, isFaultActive]);

  const strokeColor = isFaultActive ? '#F59E0B' : '#10B981';

  return (
    <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-md space-y-4 overflow-hidden">
      {/* Header & Interactive Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Activity className={`w-3.5 h-3.5 ${isFaultActive ? 'text-amber-500' : 'text-emerald-500'}`} />
            <span className="tech-spec-tag font-mono">
              {isAr ? 'محاكي الإشارة التفاعلي • اسحب على المنحني للقراءة' : 'INTERACTIVE SIGNAL SIMULATOR • TOUCH TO SCRUB'}
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {isAr ? 'محاكاة تأثير العطل وقراءة المنحني اللحظية' : 'Simulated Analytical Curve & Crosshair Probe'}
          </h4>
        </div>

        {/* Toggle Normal vs Fault Simulation */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-white/5 p-1 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setIsFaultActive(false)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              !isFaultActive
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isAr ? 'الحالة الطبيعية (USP)' : 'Nominal (USP)'}</span>
          </button>

          <button
            onClick={() => setIsFaultActive(true)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              isFaultActive
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{isAr ? 'محاكاة العطل' : 'Simulate Fault'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Morphing SVG Viewport with Crosshair & Floating Readout */}
      <div className="relative w-full rounded-2xl bg-[#070D19] border border-slate-800/90 overflow-hidden p-3 sm:p-4" dir="ltr">
        {/* Top Overlay Readout Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1 text-[10px] sm:text-[11px] font-mono">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-bold border ${
                isFaultActive
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                  : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
              }`}
            >
              {isFaultActive ? (
                <AlertTriangle className="w-3 h-3 shrink-0" />
              ) : (
                <CheckCircle2 className="w-3 h-3 shrink-0" />
              )}
              <span>{isAr ? kpis.statusAr : kpis.statusEn}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-0.5 bg-emerald-400/70 inline-block" />
              {isAr ? 'مرجعي' : 'Nominal'}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-0.5 inline-block" style={{ backgroundColor: strokeColor }} />
              {isAr ? 'الحية' : 'Live'}
            </span>
            {crosshairReadout && (
              <button
                type="button"
                onClick={() => setActivePointIdx(null)}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
                title={isAr ? 'إلغاء تثبيت المؤشر' : 'Clear Crosshair'}
              >
                <RotateCcw className="w-2.5 h-2.5" />
                <span>{isAr ? 'مسح' : 'Clear'}</span>
              </button>
            )}
          </div>
        </div>

        {/* SVG Chart Container */}
        <div className="relative w-full">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            style={{ touchAction: 'none' }}
            onPointerDown={(e) => {
              setIsPointerDragging(true);
              try {
                (e.currentTarget as Element).setPointerCapture(e.pointerId);
              } catch {
                // Ignore
              }
              updateCrosshairFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (e.pointerType === 'mouse' || isPointerDragging) {
                updateCrosshairFromClientX(e.clientX);
              }
            }}
            onPointerUp={(e) => {
              setIsPointerDragging(false);
              try {
                (e.currentTarget as Element).releasePointerCapture(e.pointerId);
              } catch {
                // Ignore
              }
            }}
            onPointerCancel={() => setIsPointerDragging(false)}
            onMouseLeave={() => {
              if (!isPointerDragging) {
                setActivePointIdx(null);
              }
            }}
            className="w-full h-44 sm:h-52 overflow-visible select-none cursor-crosshair"
          >
            <defs>
              <linearGradient id={`faultAreaGrad-${faultId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={strokeColor} stopOpacity="0.32" />
                <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Precision Calibration Grid Lines */}
            {[42, 86, 131, BASELINE_Y].map((yPos, idx) => (
              <line
                key={idx}
                x1={PAD_X}
                y1={yPos}
                x2={SVG_W - PAD_X}
                y2={yPos}
                stroke="#1E293B"
                strokeWidth="1"
                strokeDasharray={idx === 3 ? undefined : '4 4'}
              />
            ))}
            {[0.2, 0.4, 0.6, 0.8].map((frac, idx) => (
              <line
                key={idx}
                x1={PAD_X + frac * (SVG_W - PAD_X * 2)}
                y1="20"
                x2={PAD_X + frac * (SVG_W - PAD_X * 2)}
                y2={BASELINE_Y}
                stroke="#1E293B"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            ))}

            {/* Ghost Reference Nominal Curve */}
            {isFaultActive && (
              <path
                d={nominalPath}
                fill="none"
                stroke="#10B981"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.42"
              />
            )}

            {/* Shaded Area under live morphed curve */}
            <path d={fillPath} fill={`url(#faultAreaGrad-${faultId})`} />

            {/* Lightweight Translucent Halo + Crisp Main Morphed Live Signal Trace (zero SVG blur cost) */}
            <path
              d={morphedPath}
              fill="none"
              stroke={strokeColor}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.2"
            />
            <path
              d={morphedPath}
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive Crosshair Hairline & Snapped Curve Dots */}
            {crosshairReadout && (
              <g className="pointer-events-none">
                <line
                  x1={crosshairReadout.pt.x}
                  y1={16}
                  x2={crosshairReadout.pt.x}
                  y2={BASELINE_Y}
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />
                <line
                  x1={PAD_X}
                  y1={crosshairReadout.pt.y}
                  x2={SVG_W - PAD_X}
                  y2={crosshairReadout.pt.y}
                  stroke="#38BDF8"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  opacity="0.4"
                />
                {isFaultActive && (
                  <circle
                    cx={crosshairReadout.nomPt.x}
                    cy={crosshairReadout.nomPt.y}
                    r="4"
                    fill="#070D19"
                    stroke="#10B981"
                    strokeWidth="2"
                  />
                )}
                <circle cx={crosshairReadout.pt.x} cy={crosshairReadout.pt.y} r="9" fill="#38BDF8" opacity="0.22" />
                <circle
                  cx={crosshairReadout.pt.x}
                  cy={crosshairReadout.pt.y}
                  r="4.5"
                  fill="#FFFFFF"
                  stroke={strokeColor}
                  strokeWidth="2.5"
                />
              </g>
            )}

            {/* Axis Labels */}
            <text x={PAD_X} y="198" fill="#64748B" fontSize="10" fontFamily="monospace">
              {domainCfg.xMin.toFixed(domainCfg.xMin < 1 ? 1 : domainCfg.xDecimals === 0 ? 0 : 1)} {domainCfg.xUnit}
            </text>
            <text x={SVG_W / 2} y="198" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              {isAr ? domainCfg.xLabelAr : domainCfg.xLabelEn}
            </text>
            <text x={SVG_W - PAD_X} y="198" textAnchor="end" fill="#64748B" fontSize="10" fontFamily="monospace">
              {domainCfg.xMax.toFixed(domainCfg.xDecimals === 0 ? 0 : 1)} {domainCfg.xUnit}
            </text>
          </svg>

          {/* Floating Readout HUD Badge */}
          {crosshairReadout ? (
            <div
              className="pointer-events-none absolute top-1.5 z-20 rounded-xl bg-[#0B1324]/95 border border-cyan-500/45 px-2.5 py-2 shadow-xl text-[10px] sm:text-[11px] font-mono tabular-nums text-slate-100 min-w-[168px] max-w-[220px]"
              style={{
                left:
                  crosshairReadout.xPercent > 56
                    ? `calc(${Math.max(4, crosshairReadout.xPercent - 34)}%)`
                    : `calc(${Math.min(62, crosshairReadout.xPercent + 3)}%)`,
              }}
              dir={isAr ? 'rtl' : 'ltr'}
            >
              <div className="flex items-center justify-between gap-2 pb-1 mb-1 border-b border-slate-700/80 text-cyan-300 font-bold" dir="ltr">
                <span className="inline-flex items-center gap-1">
                  <Crosshair className="w-3 h-3" />
                  <span>{crosshairReadout.xLabel}</span>
                </span>
                <span className={isFaultActive ? 'text-amber-300' : 'text-emerald-300'}>
                  {crosshairReadout.yLabel}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px]">
                <span className="text-slate-400">{isAr ? domainCfg.metric3LabelAr : domainCfg.metric3LabelEn}:</span>
                <span className="text-end font-semibold text-white" dir="ltr">{crosshairReadout.metric3}</span>

                <span className="text-slate-400">{isAr ? domainCfg.metric4LabelAr : domainCfg.metric4LabelEn}:</span>
                <span className="text-end font-semibold text-white" dir="ltr">{crosshairReadout.metric4}</span>

                {isFaultActive && (
                  <>
                    <span className="text-slate-400">{isAr ? 'انحراف Δ:' : 'Delta Δ:'}</span>
                    <span className="text-end font-semibold text-amber-300" dir="ltr">{crosshairReadout.deltaLabel}</span>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="pointer-events-none absolute top-2 right-2 px-2 py-1 rounded-lg bg-slate-900/80 border border-slate-700/70 text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
              <Crosshair className="w-3 h-3 text-cyan-400" />
              <span>{isAr ? 'مرّر إصبعك أو الماوس على المنحني' : 'Hover or slide finger to probe'}</span>
            </div>
          )}
        </div>
      </div>

      {/* Domain-Adaptive System Suitability Telemetry Tickers */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {kpis.cards.map((card, i) => (
          <div
            key={i}
            className="p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-[#E2E8F0] dark:border-[#1E293B]"
          >
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 block">
              {isAr ? card.labelAr : card.labelEn}
            </span>
            <NumberTicker
              value={card.value}
              decimals={card.decimals}
              suffix={card.suffix}
              className={`text-base font-black font-mono tabular-nums ${
                card.ok
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : i % 2 === 1
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
});
