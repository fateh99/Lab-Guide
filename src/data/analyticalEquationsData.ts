import { Instrument, InstrumentEquationSpec, FormulaNode } from '../types/models';

// Concise AST builders for KaTeX-style typographic rendering
const v = (id: string, symbol: string, sub?: string, sup?: string): FormulaNode => ({
  type: 'var',
  id,
  symbol,
  sub,
  sup,
});
const n = (value: string): FormulaNode => ({ type: 'num', value });
const op = (value: string): FormulaNode => ({ type: 'op', value });
const frac = (num: FormulaNode[], den: FormulaNode[]): FormulaNode => ({ type: 'frac', num, den });
const sqrt = (arg: FormulaNode[]): FormulaNode => ({ type: 'sqrt', arg });
const grp = (arg: FormulaNode[], sup?: string): FormulaNode => ({ type: 'group', arg, sup });
const fn = (name: string, arg: FormulaNode[]): FormulaNode => ({ type: 'func', name, arg });

/**
 * Pure mathematical evaluator for interactive mini-calculators across all analytical domains
 */
export function evaluateEquation(formulaKey: string, vals: Record<string, number>): number {
  switch (formulaKey) {
    case 'chromatography_resolution': {
      const tr1 = vals.tr1 ?? 4.2;
      const tr2 = vals.tr2 ?? 5.6;
      const w1 = Math.max(0.05, vals.w1 ?? 0.25);
      const w2 = Math.max(0.05, vals.w2 ?? 0.28);
      return (2 * Math.abs(tr2 - tr1)) / (w1 + w2);
    }
    case 'chromatography_plates': {
      const tr = vals.tr ?? 6.4;
      const w = Math.max(0.03, vals.w ?? 0.21);
      return 16 * Math.pow(tr / w, 2);
    }
    case 'chromatography_tailing': {
      const w05 = vals.w05 ?? 0.26;
      const f = Math.max(0.02, vals.f ?? 0.12);
      return w05 / (2 * f);
    }
    case 'beer_lambert': {
      const eps = vals.eps ?? 12500;
      const b = vals.b ?? 1.0;
      const c = vals.c ?? 0.000045; // mol/L -> ~0.56 AU
      return eps * b * c;
    }
    case 'abs_transmittance': {
      const T = Math.max(0.1, Math.min(100, vals.trans ?? 28.0));
      return -Math.log10(T / 100);
    }
    case 'ir_hooke_wavenumber': {
      const k = vals.k ?? 500; // N/m
      const mu = Math.max(0.5, vals.mu ?? 0.923); // reduced mass in amu (e.g., C-H)
      // Constant 1303.16 converts sqrt(N/m / amu) -> cm^-1
      return 1303.16 * Math.sqrt(k / mu);
    }
    case 'raman_shift': {
      const lambda0 = Math.max(200, vals.lambda0 ?? 785); // nm
      const lambdaS = Math.max(lambda0 + 1, vals.lambdaS ?? 852.4); // nm
      return (1 / lambda0 - 1 / lambdaS) * 1e7;
    }
    case 'lod_calibration': {
      const sigma = vals.sigma ?? 0.012;
      const slope = Math.max(0.001, vals.slope ?? 0.45);
      return (3.3 * sigma) / slope;
    }
    case 'icp_dilution_assay': {
      const cInstr = vals.c_instr ?? 14.5; // ppb
      const vf = vals.vf ?? 50; // mL
      const mass = Math.max(0.05, vals.mass ?? 0.5); // g
      return (cInstr * vf) / (mass * 1000); // ug/g (ppm)
    }
    case 'dissolution_q_percent': {
      const absS = vals.abs_s ?? 0.642;
      const absStd = Math.max(0.05, vals.abs_std ?? 0.720);
      const cStd = vals.c_std ?? 0.02; // mg/mL
      const vol = vals.vol ?? 900; // mL
      const labelClaim = Math.max(1, vals.lc ?? 20); // mg
      return ((absS / absStd) * cStd * vol * 100) / labelClaim;
    }
    case 'noyes_whitney_rate': {
      const D = vals.D ?? 0.00075;
      const A = vals.A ?? 1.8;
      const Cs = vals.Cs ?? 2.4;
      const Ct = vals.Ct ?? 0.4;
      const h = Math.max(0.001, vals.h ?? 0.005);
      return ((D * A) / h) * Math.max(0, Cs - Ct) * 1000;
    }
    case 'usp_41_min_weight': {
      const s = vals.s ?? 0.012; // mg repeatability SD
      const uLimit = Math.max(0.01, vals.u_limit ?? 0.1); // 0.10% -> stored as 0.10
      // m_min = (200 * s) / (uLimit / 100) -> for uLimit=0.10% => 2000 * s / 1? Wait: k=2, 2*s/m <= 0.001 => m >= 2000 * s.
      // General formula: m_min = (200 * s) / (uLimit%)
      return (200 * s) / uLimit;
    }
    case 'moisture_lod_percent': {
      const wWet = Math.max(0.1, vals.w_wet ?? 5.0);
      const wDry = Math.min(wWet, vals.w_dry ?? 4.78);
      return ((wWet - wDry) / wWet) * 100;
    }
    case 'gravimetric_dilution_ratio': {
      const mSample = Math.max(0.05, vals.m_sample ?? 1.0);
      const mSolvent = vals.m_solvent ?? 9.0;
      return (mSample + mSolvent) / mSample;
    }
    case 'weight_oiml_mpe': {
      const nominalG = vals.nominal_g ?? 100;
      // Approximate E2 MPE trend in mg for demo: ~0.0016 * nominal + 0.01
      const measuredDiff = Math.abs(vals.diff_mg ?? 0.08);
      return measuredDiff / Math.max(0.05, 0.0015 * nominalG + 0.01) * 100; // % of MPE budget used
    }
    case 'friability_loss': {
      const wi = Math.max(0.5, vals.w_init ?? 6.500);
      const wf = Math.min(wi, vals.w_final ?? 6.468);
      return ((wi - wf) / wi) * 100;
    }
    case 'hardness_tensile_strength': {
      const F = vals.force_n ?? 95; // N
      const D = Math.max(2, vals.diam_mm ?? 10.0); // mm
      const t = Math.max(1, vals.thick_mm ?? 4.2); // mm
      return (2 * F) / (Math.PI * D * t); // MPa
    }
    case 'kinematic_viscosity': {
      const K = vals.k_const ?? 0.015; // mm2/s2
      const timeS = vals.flow_time ?? 142.0; // s
      return K * timeS; // cSt (mm2/s)
    }
    case 'particle_span': {
      const d90 = vals.d90 ?? 42.0;
      const d10 = Math.min(d90, vals.d10 ?? 8.5);
      const d50 = Math.max(0.5, vals.d50 ?? 21.0);
      return (d90 - d10) / d50;
    }
    case 'disintegration_margin': {
      const maxT = vals.t_max ?? 11.4; // min
      const limit = Math.max(1, vals.t_limit ?? 15.0);
      return (maxT / limit) * 100; // % of limit consumed
    }
    case 'density_buoyancy': {
      const f0 = vals.f0 ?? 120.5;
      const fs = Math.max(50, vals.fs ?? 118.2);
      // Simplified oscillator calibration: rho proportional to (1/f^2)
      return 0.99704 * Math.pow(f0 / fs, 2); // g/cm3 near water/ethanol
    }
    case 'melting_point_range': {
      const tClear = vals.t_clear ?? 169.4;
      const tOnset = Math.min(tClear, vals.t_onset ?? 168.1);
      return tClear - tOnset; // Delta T range
    }
    case 'nernst_ph_slope': {
      const E0 = vals.e0 ?? 0.0; // mV at pH 7
      const tempC = vals.temp_c ?? 25.0;
      const pH = vals.ph_val ?? 4.01;
      const T = tempC + 273.15;
      const nernstFactor = (2.303 * 8.31446 * T) / 96485.33 * 1000; // mV/pH (~59.16 at 25C)
      return E0 + nernstFactor * (7.0 - pH);
    }
    case 'conductivity_specific': {
      const G = vals.cond_g ?? 1280; // uS measured conductance
      const kCell = vals.k_cell ?? 1.00; // cm^-1
      const tempC = vals.temp_c ?? 25.0;
      const alpha = 0.02; // 2%/C
      const kappaRaw = G * kCell;
      return kappaRaw / (1 + alpha * (tempC - 25.0)); // Temp compensated uS/cm
    }
    case 'ise_nikolsky': {
      const S = vals.slope ?? 58.2; // mV/decade
      const cA = Math.max(0.01, vals.c_ion ?? 10.0); // mg/L
      const kSel = vals.k_sel ?? 0.002;
      const cB = vals.c_int ?? 5.0;
      return S * Math.log10(cA + kSel * cB);
    }
    case 'toc_ppb': {
      const cTotal = vals.tc ?? 380; // ppb
      const cInorg = Math.min(cTotal, vals.ic ?? 95); // ppb
      return cTotal - cInorg;
    }
    case 'do_henry_saturation': {
      const pO2 = vals.po2 ?? 20.9; // kPa
      const kH = vals.kh ?? 0.405; // mg/(L*kPa) at 25C
      return pO2 * kH;
    }
    case 'water_bath_pid_error': {
      const tSet = vals.t_set ?? 25.0;
      const tMeasured = vals.t_meas ?? 25.02;
      return Math.abs(tMeasured - tSet);
    }
    case 'karl_fischer_water_pct': {
      const vKf = vals.v_kf ?? 3.45; // mL
      const fKf = vals.f_kf ?? 5.02; // mg H2O / mL
      const mSample = Math.max(0.05, vals.m_sample ?? 1.25); // g
      return (vKf * fKf) / (mSample * 10); // % H2O
    }
    case 'potentiometric_assay_pct': {
      const vEq = vals.v_eq ?? 12.45; // mL
      const conc = vals.conc ?? 0.1; // mol/L
      const mw = vals.mw ?? 180.16; // g/mol
      const mSample = Math.max(10, vals.m_sample ?? 225.0); // mg
      return ((vEq * conc * mw) / mSample) * 100;
    }
    case 'burette_iso_error': {
      const vDisp = vals.v_disp ?? 25.0;
      const vNominal = Math.max(1, vals.v_nom ?? 25.0);
      return ((vDisp - vNominal) / vNominal) * 100;
    }
    case 'conductometric_eq': {
      const cTitrant = vals.c_titr ?? 0.1;
      const vEq = vals.v_eq ?? 8.4;
      const vSample = Math.max(1, vals.v_samp ?? 50.0);
      return (cTitrant * vEq) / vSample;
    }
    case 'kf_oven_net_water': {
      const h2oTotal = vals.h2o_tot ?? 1420; // ug
      const h2oBlank = Math.min(h2oTotal, vals.h2o_blk ?? 65); // ug
      const mSamp = Math.max(0.05, vals.m_samp ?? 0.45); // g
      return ((h2oTotal - h2oBlank) / (mSamp * 10000)); // %
    }
    case 'photometric_titr_assay': {
      const vEq = vals.v_eq ?? 9.2;
      const fEq = vals.f_eq ?? 12.5; // mg/mL
      const mSamp = Math.max(10, vals.m_samp ?? 116.0);
      return ((vEq * fEq) / mSamp) * 100;
    }
    case 'centrifuge_rcf': {
      const rCm = vals.r_cm ?? 12.5;
      const rpm = vals.rpm ?? 4000;
      return 1.118e-5 * rCm * rpm * rpm;
    }
    case 'rotavap_clausius_boiling': {
      const pMbar = Math.max(10, vals.p_mbar ?? 240); // mbar
      const tBath = vals.t_bath ?? 45; // C
      // Approximate acetone/MeOH boiling drop rule + delta T margin
      const tBpReduced = 20 + 18 * Math.log10(pMbar / 40);
      return tBath - tBpReduced; // Delta T vapor driving force (ideal 15-25 C)
    }
    case 'ultrasonic_power_density': {
      const powerW = vals.power_w ?? 240;
      const volL = Math.max(0.5, vals.vol_l ?? 6.0);
      return powerW / volL; // W/L
    }
    case 'fume_hood_face_velocity': {
      const qFlow = vals.q_flow ?? 950; // m3/h
      const sashArea = Math.max(0.15, vals.area_m2 ?? 0.52); // m2
      return qFlow / (3600 * sashArea); // m/s
    }
    case 'spe_recovery_pct': {
      const cRec = vals.c_rec ?? 94.5;
      const cSpike = Math.max(1, vals.c_spike ?? 100.0);
      return (cRec / cSpike) * 100;
    }
    case 'vortex_shear_reynolds': {
      const omega = vals.rpm ?? 2200;
      const dMm = vals.diam_mm ?? 14;
      // Mixing index normalized
      return (omega * dMm) / 1000;
    }
    case 'stirrer_vortex_tip_speed': {
      const rpm = vals.rpm ?? 550;
      const barLenMm = vals.bar_mm ?? 35;
      return (Math.PI * (barLenMm / 1000) * rpm) / 60; // m/s
    }
    case 'filtration_flux': {
      const volMl = vals.vol_ml ?? 500;
      const areaCm2 = Math.max(1, vals.area_cm2 ?? 9.6); // 47mm active = 9.6 cm2
      const timeMin = Math.max(0.2, vals.time_min ?? 2.5);
      return (volMl / 1000) / (areaCm2 / 10000) / (timeMin / 60); // L/m2/h (LMH)
    }
    case 'dispenser_iso_tolerance': {
      const vMeas = vals.v_meas ?? 5.01;
      const vSet = Math.max(0.1, vals.v_set ?? 5.0);
      return ((vMeas - vSet) / vSet) * 100;
    }
    case 'water_resistivity': {
      const kappa = Math.max(0.05, vals.kappa ?? 0.0549); // uS/cm (0.0549 -> 18.21 MOhm*cm)
      return 1 / kappa; // MOhm*cm
    }
    case 'washer_ao_thermal_lethality': {
      const tC = vals.temp_c ?? 85.0;
      const timeS = vals.hold_s ?? 120;
      return timeS * Math.pow(10, (tC - 80) / 10);
    }
    case 'ich_mean_kinetic_temp': {
      const tLow = vals.t_low ?? 39.2;
      const tHigh = vals.t_high ?? 40.8;
      const dH = 83.144; // kJ/mol
      const R = 0.0083144; // kJ/(mol*K)
      const TK1 = tLow + 273.15;
      const TK2 = tHigh + 273.15;
      const avgExp = (Math.exp(-dH / (R * TK1)) + Math.exp(-dH / (R * TK2))) / 2;
      const mktK = (-dH / R) / Math.log(avgExp);
      return mktK - 273.15;
    }
    case 'ich_q1b_lux_hours': {
      const luxKlx = vals.lux_klx ?? 18.0; // klux
      const hours = vals.hours ?? 72; // h
      return (luxKlx * hours) / 1000; // Million lux-hours (ICH Q1B >= 1.2)
    }
    case 'thermal_cycling_ramp': {
      const tHigh = vals.t_high ?? 40.0;
      const tLow = vals.t_low ?? -20.0;
      const mins = Math.max(5, vals.cycle_min ?? 60);
      return Math.abs(tHigh - tLow) / mins; // C/min
    }
    case 'dumas_nitrogen_pct': {
      const mN = vals.m_n ?? 9.65; // mg nitrogen integrated from TCD peak
      const mBlank = Math.min(mN, vals.m_blank ?? 0.05); // mg atmospheric blank
      const mSamp = Math.max(10, vals.m_samp ?? 100.0); // mg EDTA or protein sample
      return ((mN - mBlank) / mSamp) * 100; // % N (EDTA theoretical = 9.59%)
    }
    case 'kjeldahl_nitrogen_pct': {
      const vAcid = vals.v_acid ?? 14.20; // mL H2SO4/HCl consumed
      const vBlank = Math.min(vAcid, vals.v_blank ?? 0.25); // mL blank
      const norm = vals.norm ?? 0.10; // N (eq/L)
      const mSamp = Math.max(20, vals.m_samp ?? 250.0); // mg sample
      return (((vAcid - vBlank) * norm * 14.007) / mSamp) * 100; // % N USP <461>
    }
    case 'usp_281_residue_ignition': {
      const wFinal = vals.w_final ?? 24.5132; // g crucible + ash
      const wCruc = Math.min(wFinal, vals.w_cruc ?? 24.5120); // g constant empty crucible
      const wSamp = Math.max(0.2, vals.w_samp ?? 2.000); // g sample mass
      return ((wFinal - wCruc) / wSamp) * 100; // % ROI / Sulfated Ash
    }
    case 'microwave_digest_conc': {
      const cIcp = vals.c_icp ?? 4.2; // ug/L (ppb) measured in digestate
      const vFinal = vals.v_final ?? 25.0; // mL final volumetric flask
      const mSamp = Math.max(0.05, vals.m_samp ?? 0.50); // g digested tablet sample
      return (cIcp * vFinal) / (mSamp * 1000); // mg/kg (ppm) in original API/drug
    }
    case 'pharma_fridge_mkt': {
      const tLow = vals.t_min ?? 3.8;
      const tHigh = vals.t_max ?? 6.2;
      const dH = 83.144;
      const R = 0.0083144;
      const TK1 = tLow + 273.15;
      const TK2 = tHigh + 273.15;
      const avgExp = (Math.exp(-dH / (R * TK1)) + Math.exp(-dH / (R * TK2))) / 2;
      return (-dH / R) / Math.log(avgExp) - 273.15;
    }
    case 'ir_emissivity_corr': {
      const tMeas = vals.t_meas ?? 4.8; // C read at default epsilon=0.95
      const epsTrue = Math.max(0.10, Math.min(1.0, vals.eps_true ?? 0.95));
      const tAmb = vals.t_amb ?? 22.0; // C ambient receiving bay
      const tApp4 = 0.95 * Math.pow(tMeas + 273.15, 4) + 0.05 * Math.pow(tAmb + 273.15, 4);
      const tObj4 = Math.max(1e6, (tApp4 - (1 - epsTrue) * Math.pow(tAmb + 273.15, 4)) / epsTrue);
      return Math.pow(tObj4, 0.25) - 273.15;
    }
    case 'desiccator_constant_mass': {
      const w1 = vals.w_1 ?? 24.5124; // g
      const w2 = vals.w_2 ?? 24.5122; // g
      return Math.abs(w1 - w2) * 1000; // mg delta
    }
    case 'ionizer_static_bias': {
      const vRes = vals.v_res ?? 15.0; // V surface potential after ionization
      const dMm = Math.max(5.0, vals.d_mm ?? 15.0); // mm pan clearance
      const areaM2 = 0.002; // 20 cm2 sample vessel footprint
      const eps0 = 8.8541878e-12;
      const eField = vRes / (dMm / 1000);
      const forceN = 0.5 * eps0 * areaM2 * eField * eField;
      return (forceN / 9.80665) * 1e6; // equivalent electrostatic mass bias in mg
    }
    case 'air_buoyancy_density': {
      const tC = vals.t_c ?? 21.0;
      const pHpa = vals.p_hpa ?? 1013.25;
      const rhPct = vals.rh_pct ?? 50.0;
      return (0.34848 * pHpa - 0.009 * rhPct * Math.exp(0.061 * tC)) / (273.15 + tC); // mg/cm3
    }
    case 'gas_gen_impurity_sum': {
      const o2 = vals.o2_ppm ?? 0.5;
      const h2o = vals.h2o_ppm ?? 0.4;
      const thc = vals.thc_ppm ?? 0.04;
      return o2 + h2o + thc; // total trace impurities ppm
    }
    case 'usp_905_acceptance_value': {
      const targetDiff = Math.abs(vals.diff_pct ?? 1.2); // |M - Xbar| %
      const sd = vals.sd_pct ?? 1.45; // %RSD / SD of 10 or 20 units
      const k = vals.k_const ?? 2.4; // k = 2.4 (n=10) or 2.0 (n=30)
      return targetDiff + k * sd; // USP <905> Acceptance Value AV <= 15.0
    }
    case 'henry_degas_residual_do': {
      const pVacMbar = Math.max(20, vals.p_vac ?? 120); // mbar
      const tC = vals.t_c ?? 37.0; // degC
      // Approximate residual dissolved oxygen mg/L under partial vacuum (1013 mbar -> ~6.8 mg/L at 37C)
      const sat37 = 6.8 * Math.exp(-0.015 * (tC - 37.0));
      return sat37 * (pVacMbar / 1013.25); // Residual DO mg/L (< 1.5 mg/L ideal USP <1092>)
    }
    case 'specific_optical_rotation': {
      const alpha = vals.alpha_deg ?? 1.325; // observed rotation deg
      const lDm = Math.max(0.1, vals.l_dm ?? 1.0); // path length in dm (100 mm = 1.0 dm)
      const conc = Math.max(0.1, vals.c_g100ml ?? 2.0); // g / 100 mL
      return (100 * alpha) / (lDm * conc); // [alpha] specific rotation deg*mL/(g*dm)
    }
    case 'carr_compressibility_index': {
      const rhoBulk = Math.max(0.05, vals.rho_bulk ?? 0.48); // g/mL
      const rhoTapped = Math.max(rhoBulk, vals.rho_tapped ?? 0.56); // g/mL
      return ((rhoTapped - rhoBulk) / rhoTapped) * 100; // Carr Index % (<= 15% good flow)
    }
    case 'vacuum_leak_differential_p': {
      const pInit = vals.p_init ?? 60.0; // kPa vacuum depth (600 mbar abs -> -60 kPa gauge)
      const pEnd = vals.p_end ?? 59.6; // kPa after 60 s dwell
      return Math.abs(pInit - pEnd); // Delta P decay kPa (<= 1.0 kPa pass)
    }
    case 'wintrobe_mcv_fl': {
      const hct = vals.hct_pct ?? 43.2; // % Hematocrit
      const rbc = Math.max(0.5, vals.rbc_count ?? 4.80); // 10^12 / L (M/uL)
      return (hct * 10) / rbc; // MCV in fL (normal 80 - 100 fL)
    }
    case 'coag_inr_ratio': {
      const ptPatient = vals.pt_patient ?? 28.5; // s
      const mnpt = Math.max(5.0, vals.mnpt ?? 11.8); // s geometric mean normal PT
      const isi = vals.isi ?? 1.02; // International Sensitivity Index of thromboplastin
      return Math.pow(ptPatient / mnpt, isi); // INR (therapeutic warfarin 2.0 - 3.0)
    }
    case 'enzymatic_kinetic_ul': {
      const dAmin = vals.da_min ?? 0.0485; // Abs/min kinetic slope at 340 nm
      const tvMl = vals.tv_ml ?? 0.215; // total reaction volume mL
      const svMl = Math.max(0.002, vals.sv_ml ?? 0.015); // serum sample volume mL
      const epsMm = Math.max(0.5, vals.eps_mm ?? 6.22); // NADH millimolar absorptivity L/(mmol*cm)
      const bCm = Math.max(0.1, vals.b_cm ?? 0.6); // cuvette optical path cm
      return (dAmin * tvMl * 1000) / (epsMm * svMl * bCm); // Catalytic Activity U/L
    }
    case 'franz_higuchi_flux': {
      const dmUg = vals.dm_ug ?? 485; // ug permeated across window
      const areaCm2 = Math.max(0.2, vals.area_cm2 ?? 1.77); // 15 mm Franz orifice = 1.77 cm2
      const dtHr = Math.max(0.25, vals.dt_hr ?? 6.0); // steady-state duration h
      return dmUg / (areaCm2 * dtHr); // Steady-state flux J_ss in ug/(cm2*h)
    }
    case 'dsc_crystallinity_pct': {
      const dHm = vals.dh_meas ?? 165.4; // J/g measured melting enthalpy
      const dHm0 = Math.max(10, vals.dh_100 ?? 293.0); // J/g 100% crystalline HDPE ref = 293 J/g
      return (dHm / dHm0) * 100; // % Crystallinity X_c
    }
    case 'dls_stokes_einstein_nm': {
      const kB = 1.380649e-23; // J/K
      const tK = (vals.temp_c ?? 25.0) + 273.15; // K
      const etaPaS = Math.max(0.0002, (vals.eta_mpa_s ?? 0.8904) * 1e-3); // Pa*s
      const dtM2S = Math.max(1e-13, (vals.dt_um2_s ?? 6.12) * 1e-12); // m2/s
      const dMeters = (kB * tK) / (3 * Math.PI * etaPaS * dtM2S);
      return dMeters * 1e9; // Hydrodynamic diameter d_H in nm (~80.1 nm LNP default)
    }
    case 'filter_bubble_point_pore_um': {
      const gamma = vals.gamma_mn_m ?? 72.8; // mN/m water surface tension at 20C
      const cosTheta = Math.max(0.1, vals.cos_theta ?? 1.0); // hydrophilic PES wetting cos(0) = 1.0
      const pBpBar = Math.max(0.5, vals.p_bp_bar ?? 3.65); // bar observed bubble point
      // 1 mN/m = 1e-3 N/m ; 1 bar = 1e5 Pa ; d(um) = (4 * gamma*1e-3 * cosTheta / (pBpBar*1e5)) * 1e6 = 0.04 * gamma * cosTheta / pBpBar
      return (0.04 * gamma * cosTheta) / pBpBar; // Young-Laplace pore diameter in um
    }
    case 'vhp_ct_dosage_ppm_min': {
      const concPpm = vals.c_vhp ?? 420; // ppm dry H2O2 vapor dwell concentration
      const timeMin = vals.t_exp ?? 18; // min decontamination exposure dwell
      return concPpm * timeMin; // Integrated sporicidal Ct dose (ppm*min, target >= 4500)
    }
    case 'clia_4pl_log_conc': {
      const rlu = vals.rlu ?? 185000; // Relative Light Units
      const ec50 = Math.max(1000, vals.rlu_ec50 ?? 120000);
      const hill = Math.max(0.3, vals.hill ?? 1.05);
      // Simplified monotonic logistic calibration readout (mIU/L or pg/mL)
      return Math.max(0.01, 5.0 * Math.pow(rlu / ec50, 1 / hill));
    }
    case 'henderson_hasselbalch_abg': {
      const hco3 = Math.max(1.0, vals.hco3 ?? 24.0); // mmol/L
      const pco2 = Math.max(5.0, vals.pco2 ?? 40.0); // mmHg
      return 6.1 + Math.log10(hco3 / (0.0307 * pco2)); // Arterial blood pH (~7.40 normal)
    }
    case 'dna_beer_lambert_yield': {
      const a260 = vals.a260 ?? 0.85; // corrected (A260 - A320)
      const factor = vals.factor ?? 50.0; // 50 ug/mL dsDNA, 40 RNA
      const dil = vals.dil ?? 1.0; // dilution factor
      return a260 * factor * dil; // Nucleic acid concentration ng/uL
    }
    case 'qpcr_amplification_eff': {
      const slope = Math.min(-1.5, vals.slope ?? -3.32); // Ct vs log10(copy) standard curve slope
      return (Math.pow(10, -1 / slope) - 1) * 100; // PCR Efficiency % (90% - 110% MIQE)
    }
    case 'pcr_annealing_tm': {
      const atCount = Math.max(2, vals.at_nt ?? 10);
      const gcCount = Math.max(2, vals.gc_nt ?? 10);
      // Wallace rule estimate minus standard 3 °C Ta offset: Ta ≈ (2*(A+T) + 4*(G+C)) - 3
      return 2 * atCount + 4 * gcCount - 3;
    }
    case 'electrophoresis_rf_bp': {
      const dBand = Math.max(2, vals.d_band ?? 42); // band migration mm
      const dDye = Math.max(10, vals.d_dye ?? 80); // bromophenol blue front mm
      return dBand / dDye; // Relative migration mobility Rf
    }
    case 'water_activity_aw': {
      const ts = vals.ts_c ?? 25.0; // Sample temp degC
      const td = Math.min(ts, vals.td_c ?? 12.0); // Chilled-mirror dew-point degC
      const esTd = Math.exp((17.625 * td) / (243.04 + td));
      const esTs = Math.exp((17.625 * ts) / (243.04 + ts));
      return Math.min(1.0, Math.max(0.01, esTd / esTs));
    }
    case 'capillary_kinematic_nu': {
      const kConst = Math.max(0.001, vals.k_const ?? 0.03); // Capillary constant mm^2/s^2
      const tEfflux = Math.max(50, vals.t_efflux ?? 320.0); // Efflux time s
      return kConst * tEfflux; // Kinematic viscosity mm^2/s (cSt)
    }
    case 'osmometer_fp_depression': {
      const dtf = Math.max(0.001, vals.dtf_c ?? 0.540); // Freezing point depression |ΔTf| degC
      return (dtf / 1.858) * 1000; // Osmolality mOsm/kg H2O
    }
    case 'powder_angle_of_repose': {
      const hMm = Math.max(5, vals.h_mm ?? 30.0); // Cone apex height mm
      const dMm = Math.max(50, vals.d_mm ?? 100.0); // Platform diameter mm
      return (Math.atan((2 * hMm) / dMm) * 180) / Math.PI; // Angle of repose deg
    }
    case 'helium_pycnometer_density': {
      const ms = Math.max(0.1, vals.m_s ?? 7.20); // g
      const vc = vals.v_c ?? 10.50; // cm^3 sample chamber
      const vr = vals.v_r ?? 8.00; // cm^3 reference expansion chamber
      const p1 = Math.max(5.0, vals.p1_psi ?? 19.50); // psig
      const p2 = Math.max(2.0, Math.min(p1 - 0.5, vals.p2_psi ?? 11.47)); // psig
      const vs = Math.max(0.25, vc - vr * (p1 / p2 - 1));
      return ms / vs; // True skeletal density g/cm^3
    }
    case 'usp_788_subvisible_counts': {
      const cMl = Math.max(0.1, vals.c_ml ?? 18.5); // mean counts >=10um per mL
      const volMl = Math.max(1.0, vals.vol_ml ?? 20.0); // container volume mL
      return cMl * volMl; // Particles per container
    }
    case 'seal_peel_strength': {
      const fPeak = Math.max(0.5, vals.f_peak ?? 24.0); // Peak force N
      const wMm = Math.max(5.0, vals.w_mm ?? 15.0); // Strip width mm
      return fPeak * (15.0 / wMm); // N / 15mm
    }
    case 'soxhlet_extract_pct': {
      const wRes = Math.max(0.01, vals.w_residue_g ?? 0.74); // g dried fat/extract
      const wSamp = Math.max(0.5, vals.w_sample_g ?? 4.00); // g sample
      return (wRes / wSamp) * 100; // % Extractable Fat
    }
    case 'nephelometric_turbidity': {
      const i90 = Math.max(0.001, vals.i_90 ?? 0.24); // 90 deg scattered signal
      const iRef = Math.max(0.2, vals.i_ref ?? 1.00); // Reference transmitted ratio
      const kCal = Math.max(0.1, vals.k_cal ?? 1.00); // Formazin calibration factor
      return (i90 / iRef) * kCal; // NTU / FNU
    }
    case 'xrf_sulfur_astm_d4294': {
      const kCal = Math.max(1.0, vals.k_cal ?? 85.0); // ppm calibration slope
      const iS = Math.max(10, vals.i_s ?? 1200); // Net S Kalpha cps
      const iComp = Math.max(1000, vals.i_comp ?? 10000); // Compton backscatter cps
      return kCal * (iS / iComp); // ppm (mg/kg) Sulfur
    }
    case 'bomb_calorimetry_hhv': {
      const wCal = Math.max(5000, vals.w_cal ?? 10450); // J/K calorimeter equivalent
      const dtK = Math.max(0.5, vals.dt_k ?? 4.250); // Temperature rise K
      const eCorr = vals.e_corr ?? 120; // J acid + fuse wire correction
      const mSamp = Math.max(0.2, vals.m_s ?? 0.980); // g sample
      return (wCal * dtK - eCorr) / (mSamp * 1000); // HHV MJ/kg
    }
    case 'flash_point_pressure_corr': {
      const tObs = vals.t_obs ?? 61.5; // Observed flash point degC
      const pKpa = vals.p_kpa ?? 96.0; // Ambient barometric kPa
      return tObs + 0.25 * (101.3 - pKpa); // Barometric corrected flash point degC
    }
    case 'mb_orbital_kLa_aeration': {
      const nRpm = Math.max(30, vals.n_rpm ?? 180); // rpm
      const vFill = Math.max(5, vals.v_fill ?? 20); // % flask fill volume
      return 0.45 * (nRpm / 180) * (25 / vFill) * 60; // Approx O2 transfer index h^-1
    }
    case 'mb_autoclave_f0_lethality': {
      const tHold = Math.max(100, vals.t_hold ?? 121.1); // degC
      const durMin = Math.max(1, vals.dur_min ?? 15.0); // min
      const zVal = Math.max(5, vals.z_val ?? 10.0); // degC (10 for G. stearothermophilus)
      return durMin * Math.pow(10, (tHold - 121.1) / zVal); // F0 minutes
    }
    case 'mb_dryheat_fh_log_drop': {
      const tOven = Math.max(180, vals.t_oven ?? 250.0); // degC
      const tMin = Math.max(5, vals.t_min ?? 30.0); // min
      const zDe = 46.4; // USP <1228.1> typical dry-heat endotoxin z-value (degC)
      const d250 = 10.0; // min for 1-log LPS reduction at 250 degC
      const fh = tMin * Math.pow(10, (tOven - 250.0) / zDe);
      return fh / d250; // Log10 endotoxin reduction
    }
    case 'mb_incubator_temp_dev': {
      const tProbe = vals.t_probe ?? 32.6; // degC
      const tTarget = vals.t_target ?? 32.5; // 32.5 bacterial / 22.5 fungal
      return Math.abs(tProbe - tTarget); // degC absolute deviation (spec <= 2.5)
    }
    case 'mb_colony_cfu_dilution': {
      const cfuAvg = Math.max(0, vals.cfu_avg ?? 84); // colonies
      const dFactor = Math.max(1, vals.dil_factor ?? 100); // reciprocal dilution e.g. 10^2
      const vPlated = Math.max(0.05, vals.v_plated ?? 1.0); // mL plated
      return (cfuAvg * dFactor) / vPlated; // CFU / mL or g
    }
    case 'mb_laf_hepa_velocity': {
      const vMeasured = Math.max(0.05, vals.v_meas ?? 0.45); // m/s
      const vNominal = 0.45; // EU GMP Annex 1 target
      return Math.abs(((vMeasured - vNominal) / vNominal) * 100); // % deviation (must <= 20%)
    }
    case 'mb_membrane_cfu_100ml': {
      const colCount = Math.max(0, vals.col_count ?? 4); // CFU counted on 47 mm disc
      const volFilt = Math.max(10, vals.vol_filt ?? 100); // mL filtered
      return (colCount * 100) / volFilt; // CFU per 100 mL
    }
    case 'mb_lal_mvd_calc': {
      const elLimit = Math.max(0.05, vals.el_limit ?? 0.25); // EU/mL or EU/mg
      const conc = Math.max(0.1, vals.conc_mg ?? 1.0); // mg/mL (or 1 for WFI)
      const lambda = Math.max(0.001, vals.lambda_sens ?? 0.005); // EU/mL lysate sensitivity
      return (elLimit * conc) / lambda; // Maximum Valid Dilution (MVD)
    }
    case 'mb_steritest_rinse_ratio': {
      const vSample = Math.max(1, vals.v_samp ?? 100); // mL filtered per canister
      const nRinses = Math.max(1, vals.n_rinses ?? 3); // washes
      const vWash = Math.max(20, vals.v_wash ?? 100); // mL per rinse
      return (nRinses * vWash) / vSample; // Total rinse-to-sample ratio
    }
    case 'mb_apc_particles_m3': {
      const rawCounts = Math.max(0, vals.raw_cnt ?? 42); // raw >=0.5 um particles counted
      const vSampleL = Math.max(10, vals.v_air_l ?? 1000); // total liters sampled (1000 L = 1 m3)
      return (rawCounts * 1000) / vSampleL; // Normalized particles / m^3
    }
    case 'mb_air_sampler_feller': {
      const rCol = Math.max(0, Math.min(299, vals.r_col ?? 8)); // raw colonies on 300-hole head
      const nHoles = Math.max(50, vals.n_holes ?? 300); // sieve holes
      // Feller positive-hole statistical estimate: Pr = N * ln(N / (N - r))
      const safeR = Math.min(rCol, nHoles - 1);
      const pr = safeR === 0 ? 0 : nHoles * Math.log(nHoles / (nHoles - safeR));
      const volM3 = Math.max(0.1, (vals.v_liters ?? 1000) / 1000);
      return pr / volM3; // Corrected CFU / m^3
    }
    case 'mb_bi_spore_log_kill': {
      const f0Delivered = Math.max(0.5, vals.f0_deliv ?? 15.0); // min at 121.1 C
      const d121 = Math.max(0.5, vals.d_121 ?? 1.8); // Geobacillus D-value at 121 C (min)
      return f0Delivered / d121; // Spore Log Reduction (SLR >= 6.0 required)
    }
    case 'mb_plate_agar_thickness': {
      const vFill = Math.max(5, vals.v_agar ?? 18.0); // mL dispensed
      const diamMm = Math.max(50, vals.d_plate ?? 90); // mm inner dish diameter
      const radiusCm = diamMm / 20;
      const areaCm2 = Math.PI * radiusCm * radiusCm;
      return (vFill / areaCm2) * 10; // Agar bed thickness in mm (target 2.8 - 4.0 mm)
    }
    case 'mb_stomacher_dilution': {
      const mSamp = Math.max(1, vals.m_samp ?? 10.0); // g sample
      const vDiluent = Math.max(10, vals.v_dil ?? 90.0); // mL diluent
      return (mSamp + vDiluent) / mSamp; // Dilution factor (e.g., 10x for 1:10)
    }
    case 'mb_abbe_resolution': {
      const lambdaNm = Math.max(400, vals.lambda_nm ?? 550); // nm green/white illumination
      const naObj = Math.max(0.1, vals.na_obj ?? 1.25); // 100x oil immersion N.A. 1.25
      const naCond = Math.max(0.1, vals.na_cond ?? 1.25); // Abbe condenser N.A.
      return (lambdaNm / 1000) / (naObj + naCond); // Abbe spatial resolution in um (<= 0.30 um resolves bacteria)
    }
    case 'mb_mcfarland_cfu': {
      const mcf = Math.max(0.05, vals.mcf_val ?? 0.55); // measured McFarland reading (target 0.50-0.63)
      const factor = Math.max(1.0, vals.scale_e8 ?? 3.0); // 1.0 McF ~ 3.0 x 10^8 CFU/mL (in units of 10^8)
      return mcf * factor; // Suspension density in x 10^8 CFU/mL
    }
    case 'mb_anaerobic_po2': {
      const o2Pct = Math.max(0, vals.o2_pct ?? 0.05); // chamber % residual O2
      const pAtm = Math.max(80, vals.p_atm ?? 101.3); // kPa ambient barometric
      return (o2Pct / 100) * pAtm; // Partial O2 pressure in kPa (<= 0.10 kPa ensures strict anoxia)
    }
    case 'mb_antibiotic_potency_81': {
      const dUnknown = vals.d_unk ?? 18.6; // mm mean zone diameter Unknown
      const dStd = vals.d_std ?? 18.4; // mm mean zone diameter Standard S3
      const slopeB = Math.max(1.0, vals.slope_b ?? 4.5); // mm per log10 potency ratio (USP <81>)
      return 100 * Math.pow(10, (dUnknown - dStd) / slopeB); // Relative Biological Potency % (90-115%)
    }
    case 'mb_atp_net_rlu': {
      const rluMeas = Math.max(0, vals.rlu_meas ?? 18); // raw RLU reading on surface swab
      const rluBlank = Math.max(0, vals.rlu_blank ?? 2); // clean chamber dark blank RLU
      return Math.max(0, rluMeas - rluBlank); // Net ATP Contamination RLU (<= 30 RLU Pass Cleanroom)
    }
    case 'petro_d86_sidney_young': {
      const tObs = vals.t_obs ?? 185.0; // degC observed vapor temp
      const pKpa = vals.p_kpa ?? 96.5; // kPa ambient barometric pressure
      return tObs + 0.0009 * (101.3 - pKpa) * (273.15 + tObs); // Barometric corrected boiling point degC
    }
    case 'petro_cfpp_cold_margin': {
      const tAmbMin = vals.t_amb_min ?? -12.0; // degC lowest winter operating temp
      const cfppVal = vals.cfpp_meas ?? -18.0; // degC measured ASTM D6371 CFPP
      return tAmbMin - cfppVal; // Operability Safety Margin degC (Pass >= +3.0 degC)
    }
    case 'petro_rvp_dvpe_d5191': {
      const pTot = Math.max(5.0, vals.p_tot ?? 64.5); // kPa measured total vapor pressure at 37.8 C
      return 0.965 * pTot - 3.78; // ASTM D5191 Dry Vapor Pressure Equivalent (kPa)
    }
    case 'petro_aki_octane': {
      const ron = Math.max(50.0, vals.ron_val ?? 95.4); // Research Octane Number
      const mon = Math.max(45.0, vals.mon_val ?? 85.2); // Motor Octane Number
      return (ron + mon) / 2.0; // Anti-Knock Index AKI = (R+M)/2
    }
    case 'petro_gcms_istd_conc': {
      const aTarget = Math.max(0, vals.a_target ?? 148500); // Quantifier ion peak area
      const aIstd = Math.max(100, vals.a_istd ?? 120000); // Deuterated ISTD area
      const cIstd = Math.max(0.1, vals.c_istd ?? 10.0); // mg/L (ppm) internal standard spiked
      const rrf = Math.max(0.05, vals.rrf_val ?? 1.05); // Relative Response Factor
      return (aTarget / aIstd) * (cIstd / rrf); // Quantified concentration mg/L (ppm)
    }
    case 'env_cod_photometric_calc': {
      const codRaw = Math.max(0, vals.cod_raw ?? 42.0); // mg/L O2 read from photometer
      const df = Math.max(1.0, vals.df_cod ?? 2.0); // dilution factor for Cl- control
      const blank = Math.max(0, vals.cod_blank ?? 1.5); // reagent blank mg/L
      return Math.max(0, (codRaw - blank) * df); // Net Effluent COD mg/L O2
    }
    case 'env_bod5_manometric_pressure': {
      const dP = Math.max(0, vals.delta_p_hpa ?? 85); // hPa pressure drop over 5 days
      const vGas = Math.max(50, vals.v_gas_ml ?? 260); // mL air headspace in 510 mL bottle
      const vSam = Math.max(10, vals.v_sample_ml ?? 250); // mL sample aliquot
      // Respirometric Ideal Gas conversion at 293.15 K (~1.31 mg O2/L per hPa * Vgas/Vsam simplified calibration factor)
      return (dP * 1.312 * vGas) / vSam; // BOD5 mg/L O2
    }
    case 'env_jar_test_turbidity_removal': {
      const ntu0 = Math.max(1.0, vals.ntu_raw ?? 48.0); // Initial raw water NTU
      const ntuFinal = Math.max(0.05, vals.ntu_settled ?? 1.2); // Clarified supernatant NTU
      return ((ntu0 - ntuFinal) / ntu0) * 100.0; // % Turbidity Removal Efficiency
    }
    case 'env_lcmsms_isotope_dilution': {
      const aNative = Math.max(0, vals.a_native ?? 28500); // Native PFAS MRM area
      const a13c = Math.max(500, vals.a_13c ?? 32000); // 13C-PFAS surrogate area
      const c13c = Math.max(0.5, vals.c_13c ?? 4.0); // ng/L (ppt) 13C internal standard in extract
      const rrf = Math.max(0.2, vals.rrf_pfas ?? 1.02); // Relative response factor
      const cf = Math.max(1.0, vals.spe_conc_factor ?? 1.0); // Pre-concentration ratio (e.g., 250 mL -> 1 mL, scaled)
      return ((aNative / a13c) * (c13c / rrf)) / cf; // ng/L PFAS concentration
    }
    case 'env_mercury_cvafs_recovery': {
      const cRaw = Math.max(0.05, vals.hg_raw_ngl ?? 4.8); // ng/L raw sample concentration
      const cSpiked = Math.max(0.1, vals.hg_spiked_ngl ?? 14.4); // ng/L Matrix Spike sample reading
      const spikeAdded = Math.max(0.5, vals.hg_added_ngl ?? 10.0); // ng/L true Hg spike added
      return ((cSpiked - cRaw) / spikeAdded) * 100.0; // % Matrix Spike Recovery (EPA 1631 limit 71-125%)
    }
    case 'food_tpa_chewiness': {
      const hardness = Math.max(0.1, vals.tpa_hardness ?? 14.5); // N peak Cycle 1 force
      const cohesiveness = Math.max(0.05, Math.min(1.0, vals.tpa_cohesiveness ?? 0.68)); // Area2 / Area1
      const springiness = Math.max(0.05, Math.min(1.2, vals.tpa_springiness ?? 0.85)); // L2 / L1
      return hardness * cohesiveness * springiness; // TPA Chewiness (N)
    }
    case 'food_rancimat_shelf_life': {
      const ipTest = Math.max(0.5, vals.ranc_ip_h ?? 11.2); // hours Induction Period at T_test
      const tTest = Math.max(80, vals.ranc_t_test ?? 110); // degC Rancimat block temp
      const tStore = Math.max(5, vals.ranc_t_store ?? 25); // degC ambient storage temp
      const q10 = Math.max(1.5, vals.ranc_q10 ?? 2.15); // oil Q10 thermal acceleration factor
      const hours = ipTest * Math.pow(q10, (tTest - tStore) / 10.0);
      return hours / (24.0 * 30.0); // Predicted Shelf Life in Months
    }
    case 'food_crude_fiber_pct': {
      const w1 = Math.max(0.1, vals.fiber_w1_g ?? 28.412); // g crucible + fiber + ash after 130 C dry
      const w2 = Math.max(0.1, vals.fiber_w2_g ?? 28.328); // g crucible + ash after 550 C muffle
      const blank = Math.max(0.0, vals.fiber_blank_g ?? 0.002); // g blank correction
      const w0 = Math.max(0.1, vals.fiber_w0_g ?? 1.005); // g initial defatted food weight
      return Math.max(0.0, ((w1 - w2 - blank) / w0) * 100.0); // % Crude Fiber
    }
    case 'food_nir_dry_protein': {
      const pAsIs = Math.max(0.5, vals.nir_protein_as_is ?? 12.1); // % as-is protein from FT-NIR
      const moisture = Math.max(0.0, Math.min(45.0, vals.nir_moisture_pct ?? 13.5)); // % moisture
      return (pAsIs * 100.0) / Math.max(10.0, 100.0 - moisture); // % Protein on Dry Matter Basis (DM)
    }
    case 'food_map_residual_o2_margin': {
      const o2Meas = Math.max(0.001, vals.map_o2_pct ?? 0.35); // % O2 measured in package headspace
      const co2Meas = Math.max(0.0, vals.map_co2_pct ?? 28.0); // % CO2 measured
      return Math.max(0.0, 100.0 - o2Meas - co2Meas); // % Residual Nitrogen Balance (N2%)
    }
    case 'med_ngs_effective_depth': {
      const readsM = Math.max(0.5, vals.ngs_reads_m ?? 25.0); // Million passing-filter reads
      const readLen = Math.max(50, vals.ngs_read_len_bp ?? 300); // Total paired read bp (e.g., 2x150 = 300)
      const q30Frac = Math.max(0.4, Math.min(0.99, vals.ngs_q30_frac ?? 0.88)); // Fraction >= Q30
      const targetMb = Math.max(1.0, vals.ngs_target_mb ?? 50.0); // Captured target panel/exome Mb
      return (readsM * readLen * q30Frac) / targetMb; // Effective Q30 Depth (X)
    }
    case 'med_nanodrop_a260_a280_ratio': {
      const a260 = Math.max(0.05, vals.nano_a260 ?? 1.48); // Absorbance at 260 nm
      const a280 = Math.max(0.02, vals.nano_a280 ?? 0.82); // Absorbance at 280 nm
      const a320 = Math.max(0.0, Math.min(0.15, vals.nano_a320 ?? 0.04)); // Turbidity baseline at 320 nm
      return Math.max(0.0, (a260 - a320) / Math.max(0.01, a280 - a320)); // Corrected Purity Ratio
    }
    case 'med_sanger_field_strength': {
      const voltsKv = Math.max(1.0, vals.sanger_kv ?? 13.5); // Applied electrophoresis voltage (kV)
      const capLenCm = Math.max(22.0, vals.sanger_len_cm ?? 50.0); // Capillary total length (cm)
      return (voltsKv * 1000.0) / capLenCm; // Electric Field Strength E (V/cm)
    }
    case 'med_urinalysis_sediment_conc': {
      const events = Math.max(0, vals.uri_cell_count ?? 142); // Counted cells in analyzed frame/sheath vol
      const volUl = Math.max(0.5, vals.uri_analyzed_ul ?? 2.0); // Analyzed flow cell volume (uL)
      const dilFactor = Math.max(1.0, vals.uri_dil_factor ?? 1.0); // Dilution factor (1 = native)
      return (events / volUl) * dilFactor; // Formed Element Concentration (cells/uL)
    }
    case 'med_bloodbank_gel_rcf': {
      const radiusCm = Math.max(5.0, vals.bb_rotor_r_cm ?? 8.5); // Effective gel-card rotor radius (cm)
      const rpm = Math.max(200, vals.bb_rotor_rpm ?? 1020); // Programmed spin speed (RPM)
      return 1.118e-5 * radiusCm * rpm * rpm; // Relative Centrifugal Force (x g)
    }
    default:
      return 1.0;
  }
}

// Shared rich templates for families where the same physics govern multiple models
const CHROMATOGRAPHY_EQUATIONS: InstrumentEquationSpec[] = [
  {
    id: 'usp_resolution',
    titleAr: 'معادلة الفصل الكروماتوغرافي الدستورية (Resolution)',
    titleEn: 'Chromatographic Resolution (USP <621>)',
    compendialRef: 'USP <621> / EP 2.2.46',
    summaryAr:
      'تقيس كفاءة فصل قمتين متجاورتين تماماً عند خط الأساس، وتُعد شرطاً إلزامياً لاعتماد صلاحية النظام قبل حقن العينات الدوائية.',
    summaryEn:
      'Quantifies baseline separation between two adjacent eluting peaks as the primary System Suitability criterion.',
    lhs: [v('Rs', 'R', 's')],
    rhs: [
      frac(
        [n('2'), grp([v('tr2', 't', 'R2'), op('−'), v('tr1', 't', 'R1')])],
        [v('w1', 'W', '1'), op('+'), v('w2', 'W', '2')]
      ),
    ],
    variables: [
      {
        id: 'tr2',
        symbol: 't',
        sub: 'R2',
        nameAr: 'زمن احتفاظ القمة الثانية',
        nameEn: 'Retention Time (Peak 2)',
        unit: 'min',
        scientificMeaningAr: 'الزمن المستغرق منذ الحقن حتى وصول ذروة المركب الثاني إلى الكاشف.',
        scientificMeaningEn: 'Elapsed time from injection to the apex of the later-eluting peak.',
        impactOnResultAr: 'تباعد tR2 عن tR1 يرفع قيمة الفصل Rs طردياً ويمنع تداخل القمم.',
        impactOnResultEn: 'Greater separation ΔtR directly boosts Rs and eliminates co-elution.',
        isControllable: true,
        defaultValue: 5.6,
        min: 4.3,
        max: 8.5,
        step: 0.05,
      },
      {
        id: 'tr1',
        symbol: 't',
        sub: 'R1',
        nameAr: 'زمن احتفاظ القمة الأولى',
        nameEn: 'Retention Time (Peak 1)',
        unit: 'min',
        scientificMeaningAr: 'الزمن المستغرق لوصول ذروة المركب الأول (المرجعي أو الشائبة المتجاورة).',
        scientificMeaningEn: 'Elapsed time from injection to apex of the earlier-eluting peak.',
        impactOnResultAr: 'اقتراب tR1 من tR2 يقلص Rs وقد يدمج القمتين في قمة واحدة.',
        impactOnResultEn: 'Approaching tR2 collapses Rs toward co-elution.',
      },
      {
        id: 'w1',
        symbol: 'W',
        sub: '1',
        nameAr: 'عرض قاعدة القمة الأولى',
        nameEn: 'Baseline Peak Width 1',
        unit: 'min',
        scientificMeaningAr: 'المسافة الزمنية بين نقطتي تقاطع مماسي القمة الأولى مع خط الأساس.',
        scientificMeaningEn: 'Time span between tangents of the inflection points extrapolated to baseline.',
        impactOnResultAr: 'اتساع القمة نتيجة تآكل العمود أو الحجم الميت يخفض الفصل Rs بشدة.',
        impactOnResultEn: 'Peak broadening due to void volume or column aging sharply degrades Rs.',
        isControllable: true,
        defaultValue: 0.25,
        min: 0.1,
        max: 0.9,
        step: 0.02,
      },
      {
        id: 'w2',
        symbol: 'W',
        sub: '2',
        nameAr: 'عرض قاعدة القمة الثانية',
        nameEn: 'Baseline Peak Width 2',
        unit: 'min',
        scientificMeaningAr: 'عرض قاعدة القمة الثانية عند خط الأساس.',
        scientificMeaningEn: 'Extrapolated tangent baseline width of the second peak.',
        impactOnResultAr: 'زيادة W2 تعني تشتتاً أطولياً أعلى وتناقصاً في كفاءة الفصل.',
        impactOnResultEn: 'Wider W2 lowers chromatographic efficiency and resolution.',
        isControllable: true,
        defaultValue: 0.28,
        min: 0.1,
        max: 0.9,
        step: 0.02,
      },
    ],
    calculator: {
      resultSymbol: 'R',
      resultSub: 's',
      resultLabelAr: 'معامل الفصل الكروماتوغرافي (Rs)',
      resultLabelEn: 'Calculated Resolution (Rs)',
      resultUnit: 'USP Units',
      decimals: 2,
      formulaKey: 'chromatography_resolution',
      gaugeMin: 0,
      gaugeMax: 6,
      passRule: {
        type: 'gte',
        min: 2.0,
        passTextAr: 'مطابق لدستور الأدوية USP <621> (فصل تام عند خط الأساس Rs ≥ 2.0)',
        passTextEn: 'USP <621> Pass — Baseline-resolved peaks (Rs ≥ 2.0)',
        failTextAr: 'مرفوض دستورياً — تداخل جزئي بين القمم (Rs < 2.0)',
        failTextEn: 'Out-of-Spec — Partial co-elution (Rs < 2.0)',
        standardRef: 'USP <621> Requirement: Rs ≥ 2.0',
      },
    },
  },
  {
    id: 'usp_plates',
    titleAr: 'كفاءة العمود وعدد الأطباق النظرية (Theoretical Plates)',
    titleEn: 'Column Efficiency & Theoretical Plates (N)',
    compendialRef: 'USP <621> / EP 2.2.46',
    summaryAr:
      'يعبر عن قدرة العمود على إبقاء حزمة العينة متماسكة ضد الانتشار الطولي؛ كلما ارتفع N ازدادت حدة القمة.',
    summaryEn:
      'Measures column efficiency in minimizing band broadening relative to retention time.',
    lhs: [v('N', 'N')],
    rhs: [n('16'), op('·'), grp([frac([v('tr', 't', 'R')], [v('w', 'W')])], '2')],
    variables: [
      {
        id: 'tr',
        symbol: 't',
        sub: 'R',
        nameAr: 'زمن الاحتفاظ',
        nameEn: 'Retention Time',
        unit: 'min',
        scientificMeaningAr: 'زمن خروج ذروة القمة التحليلية.',
        scientificMeaningEn: 'Time from injection to peak maximum.',
        impactOnResultAr: 'تناسب تربيعي طردي؛ تضاعف tR بنفس عرض القمة يضاعف N أربع مرات.',
        impactOnResultEn: 'Quadratic direct relation with N at constant peak width.',
        isControllable: true,
        defaultValue: 6.4,
        min: 2.0,
        max: 14.0,
        step: 0.2,
      },
      {
        id: 'w',
        symbol: 'W',
        nameAr: 'عرض القمة عند خط الأساس',
        nameEn: 'Peak Width at Baseline',
        unit: 'min',
        scientificMeaningAr: 'عرض القمة المقاس بين المماسين عند خط الأساس.',
        scientificMeaningEn: 'Width between tangent intersections on baseline.',
        impactOnResultAr: 'تناسب تربيعي عكسي؛ أي زيادة بسيطة في العرض تسقط كفاءة العمود.',
        impactOnResultEn: 'Inverse square relation; even slight broadening drastically drops N.',
        isControllable: true,
        defaultValue: 0.21,
        min: 0.08,
        max: 0.75,
        step: 0.01,
      },
    ],
    calculator: {
      resultSymbol: 'N',
      resultLabelAr: 'عدد الأطباق النظرية للعمود',
      resultLabelEn: 'Theoretical Plate Count (N)',
      resultUnit: 'Plates',
      decimals: 0,
      formulaKey: 'chromatography_plates',
      gaugeMin: 0,
      gaugeMax: 25000,
      passRule: {
        type: 'gte',
        min: 2000,
        passTextAr: 'كفاءة العمود مقبولة دستورياً (N ≥ 2000 طبق)',
        passTextEn: 'USP <621> Pass — Column efficiency within limit (N ≥ 2000)',
        failTextAr: 'تدهور في حشوة العمود أو اتساع الحزمة (N < 2000)',
        failTextEn: 'Column efficiency degraded (N < 2000)',
        standardRef: 'USP <621> Typical Limit: N ≥ 2000',
      },
    },
  },
  {
    id: 'usp_tailing',
    titleAr: 'عامل التماثل والتذيل (USP Tailing Factor)',
    titleEn: 'USP Symmetry / Tailing Factor (Tf)',
    compendialRef: 'USP <621>',
    summaryAr:
      'يحدد تناظر القمة عند ارتفاع 5% من ذروتها؛ يكشف التفاعلات الثانوية غير المرغوبة مع السيلانولات أو تلف مدخل العمود.',
    summaryEn:
      'Evaluates peak symmetry at 5% peak height to diagnose secondary silanol interactions or column head voids.',
    lhs: [v('Tf', 'T', 'f')],
    rhs: [frac([v('w05', 'W', '0.05')], [n('2'), op('·'), v('f', 'f')])],
    variables: [
      {
        id: 'w05',
        symbol: 'W',
        sub: '0.05',
        nameAr: 'عرض القمة عند 5% من الارتفاع',
        nameEn: 'Peak Width at 5% Height',
        unit: 'min',
        scientificMeaningAr: 'العرض الكلي للقمة مقاساً على ارتفاع 5% فوق خط الأساس.',
        scientificMeaningEn: 'Total peak width measured at 5% of total peak height.',
        impactOnResultAr: 'اتساع الذيل الخلفي يرفع W0.05 وبالتالي يرفع Tf عن الحد المسموح.',
        impactOnResultEn: 'Extended tail increases W0.05 and elevates Tf above spec.',
        isControllable: true,
        defaultValue: 0.26,
        min: 0.14,
        max: 0.65,
        step: 0.01,
      },
      {
        id: 'f',
        symbol: 'f',
        nameAr: 'نصف العرض الأمامي (Front Half-Width)',
        nameEn: 'Leading Half-Width at 5%',
        unit: 'min',
        scientificMeaningAr: 'المسافة من الحافة الأمامية للقمة إلى محور الذروة عند ارتفاع 5%.',
        scientificMeaningEn: 'Distance from peak front edge to apex perpendicular at 5% height.',
        impactOnResultAr: 'القمة المتماثلة تماماً تحقق W0.05 = 2f فتكون قيمة Tf = 1.00.',
        impactOnResultEn: 'A purely Gaussian peak satisfies W0.05 = 2f, yielding Tf = 1.00.',
        isControllable: true,
        defaultValue: 0.12,
        min: 0.05,
        max: 0.25,
        step: 0.005,
      },
    ],
    calculator: {
      resultSymbol: 'T',
      resultSub: 'f',
      resultLabelAr: 'عامل التذيل الدستوري (Tf)',
      resultLabelEn: 'USP Tailing Factor (Tf)',
      resultUnit: 'Ratio',
      decimals: 2,
      formulaKey: 'chromatography_tailing',
      gaugeMin: 0.5,
      gaugeMax: 3.5,
      passRule: {
        type: 'lte',
        max: 2.0,
        passTextAr: 'القمة متماثلة ومقبولة للتكامل الدقيق (Tf ≤ 2.0)',
        passTextEn: 'USP <621> Pass — Symmetrical peak (Tf ≤ 2.0)',
        failTextAr: 'تذيل حاد أو تشوه يخل بدقة المساحة التكاملية (Tf > 2.0)',
        failTextEn: 'Excessive tailing failure (Tf > 2.0)',
        standardRef: 'USP <621> Limit: Tf ≤ 2.0 (Ideal 0.8–1.5)',
      },
    },
  },
];

const UV_BEER_LAMBERT_EQUATIONS: InstrumentEquationSpec[] = [
  {
    id: 'beer_lambert_law',
    titleAr: 'قانون بير-لامبرت للامتصاص الطيفي (Beer–Lambert Law)',
    titleEn: 'Beer–Lambert Photometric Absorption Law',
    compendialRef: 'USP <857> / EP 2.2.25',
    summaryAr:
      'يربط الامتصاص الضوئي خطياً بالتركيز المولي وطول المسار الضوئي، وهو أساس المعايرة الكمية في نطاق الدقة الضوئية المثلى (0.20–0.85 AU).',
    summaryEn:
      'Relates monochromatic absorbance linearly to molar concentration and optical pathlength within the photometric optimum.',
    lhs: [v('A', 'A')],
    rhs: [v('eps', 'ε'), op('·'), v('b', 'b'), op('·'), v('c', 'c')],
    variables: [
      {
        id: 'eps',
        symbol: 'ε',
        nameAr: 'معامل الامتصاصية المولية',
        nameEn: 'Molar Absorptivity',
        unit: 'L·mol⁻¹·cm⁻¹',
        scientificMeaningAr: 'ثابت فيزيائي نوعي يعبر عن احتمالية امتصاص الجزيء للفوتون عند طول موجي λ محدد.',
        scientificMeaningEn: 'Intrinsic molecular constant quantifying photon capture probability at λmax.',
        impactOnResultAr: 'تحديد λmax يرفع ε ويعظم حساسية التحليل ويقلل الخطأ النسبي.',
        impactOnResultEn: 'Measuring at λmax maximizes ε and analytical sensitivity.',
        isControllable: true,
        defaultValue: 12500,
        min: 2000,
        max: 25000,
        step: 500,
      },
      {
        id: 'b',
        symbol: 'b',
        nameAr: 'طول المسار الضوئي للخلية',
        nameEn: 'Cuvette Optical Pathlength',
        unit: 'cm',
        scientificMeaningAr: 'المسافة الداخلية التي يقطعها الشعاع الضوئي داخل خلية الكوارتز (القياسي 1.00 cm).',
        scientificMeaningEn: 'Internal path thickness traversed by light through the quartz cuvette.',
        impactOnResultAr: 'تناسب طردي مباشر مع A؛ الخلايا القصيرة تخفض الامتصاص للعينات المركزة.',
        impactOnResultEn: 'Directly proportional to absorbance; shorter cells prevent saturation.',
        isControllable: true,
        defaultValue: 1.0,
        min: 0.2,
        max: 2.0,
        step: 0.1,
      },
      {
        id: 'c',
        symbol: 'c',
        nameAr: 'التركيز المولي للمادة الممتصة',
        nameEn: 'Analyte Molar Concentration',
        unit: 'mol/L',
        scientificMeaningAr: 'تركيز المادة الفعالة المذابة داخل المذيب الشفاف ضوئياً.',
        scientificMeaningEn: 'Molar concentration of chromophoric analyte in transparent solvent.',
        impactOnResultAr: 'القراءة المثلى تتطلب تخفيف العينة لتقع ضمن النطاق الخطي لقانون بير.',
        impactOnResultEn: 'Excessive concentration causes Stray Light deviation and plateauing.',
        isControllable: true,
        defaultValue: 0.000045,
        min: 0.000005,
        max: 0.00012,
        step: 0.000005,
      },
    ],
    calculator: {
      resultSymbol: 'A',
      resultLabelAr: 'الامتصاص الضوئي المحسوب (Absorbance)',
      resultLabelEn: 'Predicted Absorbance (A)',
      resultUnit: 'AU',
      decimals: 3,
      formulaKey: 'beer_lambert',
      gaugeMin: 0,
      gaugeMax: 2.0,
      passRule: {
        type: 'range',
        min: 0.2,
        max: 0.9,
        passTextAr: 'ضمن نطاق الخطية والدقة الضوئية المثلى (0.20 – 0.90 AU)',
        passTextEn: 'Optimal Beer-Lambert Linear Window (0.20 – 0.90 AU)',
        failTextAr: 'خارج النطاق المثالي — يلزم تعديل التخفيف أو طول الخلية لتفادي خطأ الضوء الشارد',
        failTextEn: 'Outside optimal photometric window — risk of Stray Light / Readout noise',
        standardRef: 'USP <857> Optimum Photometric Range: 0.20 – 0.90 AU',
      },
    },
  },
  {
    id: 'abs_transmittance_conversion',
    titleAr: 'العلاقة اللوغاريتمية بين الامتصاصية والنفاذية',
    titleEn: 'Absorbance – Transmittance Relation',
    compendialRef: 'USP <857>',
    summaryAr:
      'تحول نسبة الضوء النافذ عبر العينة إلى امتصاصية خطية، وتبين أثر الضوء الشارد عند النفاذيات المنخفضة جداً.',
    summaryEn:
      'Converts percentage optical transmittance into linear absorbance scale.',
    lhs: [v('A', 'A')],
    rhs: [
      op('−'),
      fn('log₁₀', [frac([v('trans', '%T')], [n('100')])]),
    ],
    variables: [
      {
        id: 'trans',
        symbol: '%T',
        nameAr: 'النفاذية الضوئية المئوية',
        nameEn: 'Percent Transmittance',
        unit: '%',
        scientificMeaningAr: 'نسبة شدة الشعاع الخارج إلى شدة الشعاع الساقط مضروبة في 100.',
        scientificMeaningEn: 'Ratio of transmitted radiant power I to incident power I0 (%).',
        impactOnResultAr: 'كل انخفاض بمقدار عُشر في النفاذية يرفع الامتصاصية بمقدار 1.0 AU.',
        impactOnResultEn: 'Each 10-fold drop in transmittance adds 1.0 Absorbance Unit.',
        isControllable: true,
        defaultValue: 28.0,
        min: 1.0,
        max: 90.0,
        step: 1.0,
      },
    ],
    calculator: {
      resultSymbol: 'A',
      resultLabelAr: 'الامتصاصية المكافئة',
      resultLabelEn: 'Converted Absorbance',
      resultUnit: 'AU',
      decimals: 3,
      formulaKey: 'abs_transmittance',
      gaugeMin: 0,
      gaugeMax: 2.2,
      passRule: {
        type: 'range',
        min: 0.15,
        max: 1.0,
        passTextAr: 'إشارة ضوئية مثالية وبعيدة عن حدود الضجيج والتشبع',
        passTextEn: 'Ideal photometric transmission level (10% – 70% T)',
        failTextAr: 'نفاذية منخفضة جداً أو مرتفعة جداً تقلل دقة القياس النسبي',
        failTextEn: 'Sub-optimal %T increases relative photometric concentration error',
        standardRef: 'Optimal Range: 10% ≤ %T ≤ 71%',
      },
    },
  },
];

// Master Map keyed by exact instrument IDs across all 49 instruments
const INSTRUMENT_EQUATIONS_BY_ID: Record<string, InstrumentEquationSpec[]> = {
  // 1. CHROMATOGRAPHY
  generic_hplc: CHROMATOGRAPHY_EQUATIONS,
  generic_uhplc: CHROMATOGRAPHY_EQUATIONS,
  generic_gc: CHROMATOGRAPHY_EQUATIONS,
  generic_ic: CHROMATOGRAPHY_EQUATIONS,

  // 2. SPECTROSCOPY & ELEMENTAL
  generic_uv_vis: UV_BEER_LAMBERT_EQUATIONS,
  generic_ftir: [
    {
      id: 'hooke_ir_frequency',
      titleAr: 'قانون هوك للتردد الاهتزازي للروابط الجزيئية (FTIR)',
      titleEn: 'Vibrational Wavenumber (Hooke’s Law for IR Bonds)',
      compendialRef: 'USP <854> / EP 2.2.24',
      summaryAr:
        'يحدد موقع حزمة الامتصاص في طيف الأشعة تحت الحمراء بناءً على قوة الرابطة الكيميائية والكتلة المختزلة للذرتين.',
      summaryEn:
        'Predicts infrared stretching wavenumber from chemical bond force constant and reduced atomic mass.',
      lhs: [v('nu_bar', 'ν̃')],
      rhs: [
        frac([n('1')], [n('2π'), op('·'), v('c_light', 'c')]),
        op('·'),
        sqrt([frac([v('k', 'k')], [v('mu', 'μ')])]),
      ],
      variables: [
        {
          id: 'k',
          symbol: 'k',
          nameAr: 'ثابت قوة الرابطة الكيميائية',
          nameEn: 'Bond Force Constant',
          unit: 'N/m',
          scientificMeaningAr: 'صلابة الرابطة التساهمية (الأحادية ~500، الثنائية ~1000، الثلاثية ~1500 N/m).',
          scientificMeaningEn: 'Bond stiffness (~500 single, ~1000 double, ~1500 triple bond).',
          impactOnResultAr: 'زيادة رتبة الرابطة (مثل C=O مقارنة بـ C-O) تنقل الامتصاص نحو أعداد موجية أعلى.',
          impactOnResultEn: 'Higher bond order shifts absorption bands to higher wavenumbers.',
          isControllable: true,
          defaultValue: 500,
          min: 200,
          max: 1800,
          step: 50,
        },
        {
          id: 'mu',
          symbol: 'μ',
          nameAr: 'الكتلة المختزلة للذرتين',
          nameEn: 'Reduced Atomic Mass',
          unit: 'amu',
          scientificMeaningAr: 'حاصل ضرب كتلتي الذرتين مقسوماً على مجموعهما m₁m₂ / (m₁+m₂).',
          scientificMeaningEn: 'Effective vibrational mass μ = (m1·m2)/(m1+m2).',
          impactOnResultAr: 'الروابط مع ذرة الهيدروجين الخفيفة (O-H, C-H) تظهر عند أعداد موجية مرتفعة 2800-3600 cm⁻¹.',
          impactOnResultEn: 'Light atoms (H, D) vibrate at much higher wavenumbers than heavy atoms.',
          isControllable: true,
          defaultValue: 0.92,
          min: 0.5,
          max: 8.0,
          step: 0.1,
        },
        {
          id: 'c_light',
          symbol: 'c',
          nameAr: 'سرعة الضوء في الفراغ',
          nameEn: 'Speed of Light',
          unit: 'cm/s',
          scientificMeaningAr: 'ثابت فيزيائي مقداره 2.998 × 10¹⁰ cm/s لتحويل التردد إلى عدد موجي.',
          scientificMeaningEn: 'Constant 2.998 × 10¹⁰ cm/s converting frequency to wavenumber.',
          impactOnResultAr: 'ثابت تحويل فيزيائي.',
          impactOnResultEn: 'Universal conversion constant.',
        },
      ],
      calculator: {
        resultSymbol: 'ν̃',
        resultLabelAr: 'العدد الموجي للامتصاص الاهتزازي',
        resultLabelEn: 'Vibrational Wavenumber',
        resultUnit: 'cm⁻¹',
        decimals: 0,
        formulaKey: 'ir_hooke_wavenumber',
        gaugeMin: 400,
        gaugeMax: 4000,
        passRule: {
          type: 'range',
          min: 400,
          max: 4000,
          passTextAr: 'يقع ضمن النطاق التشخيصي للأشعة تحت الحمراء المتوسطة (Mid-IR 400–4000 cm⁻¹)',
          passTextEn: 'Within Mid-IR Analytical Diagnostic Band (400–4000 cm⁻¹)',
          failTextAr: 'خارج نطاق Mid-IR القياسي (Far-IR أو Near-IR)',
          failTextEn: 'Outside standard Mid-IR diagnostic range (400–4000 cm⁻¹)',
          standardRef: 'USP <854> Mid-IR Range: 400 – 4000 cm⁻¹',
        },
      },
    },
  ],
  generic_raman: [
    {
      id: 'raman_shift_eq',
      titleAr: 'معادلة إزاحة رامان الطيفية (Raman Shift)',
      titleEn: 'Raman Scattering Frequency Shift (Δν̃)',
      compendialRef: 'USP <858> / EP 2.2.48',
      summaryAr:
        'تحول الفرق بين الطول الموجي لليزر الإثارة والطول الموجي للفوتون المشتت غير مرنياً إلى بصمة اهتزازية مستقلة عن الليزر.',
      summaryEn:
        'Converts laser excitation and Stokes scattered wavelength difference into a laser-independent vibrational shift.',
      lhs: [v('delta_nu', 'Δν̃')],
      rhs: [
        grp([
          frac([n('1')], [v('lambda0', 'λ', '0')]),
          op('−'),
          frac([n('1')], [v('lambdaS', 'λ', 's')]),
        ]),
        op('×'),
        n('10⁷'),
      ],
      variables: [
        {
          id: 'lambda0',
          symbol: 'λ',
          sub: '0',
          nameAr: 'الطول الموجي لليزر الإثارة',
          nameEn: 'Excitation Laser Wavelength',
          unit: 'nm',
          scientificMeaningAr: 'الطول الموجي المرجعي لأحادي اللون (مثل 785 nm أو 532 nm أو 1064 nm).',
          scientificMeaningEn: 'Monochromatic laser wavelength (commonly 532, 785, or 1064 nm).',
          impactOnResultAr: 'ثبات λ0 يمنع انزياح محور الأعداد الموجية أثناء المطابقة المكتبية.',
          impactOnResultEn: 'Laser wavelength stability guarantees library match accuracy.',
          isControllable: true,
          defaultValue: 785,
          min: 532,
          max: 1064,
          step: 1,
        },
        {
          id: 'lambdaS',
          symbol: 'λ',
          sub: 's',
          nameAr: 'الطول الموجي لفوتون ستوكس المشتت',
          nameEn: 'Stokes Scattered Wavelength',
          unit: 'nm',
          scientificMeaningAr: 'الطول الموجي الأعلى للضوء المشتت بعد فقد جزء من طاقته لاهتزاز الرابطة.',
          scientificMeaningEn: 'Red-shifted wavelength of inelastically scattered photons.',
          impactOnResultAr: 'ازدياد الفارق عن λ0 يعبر عن اهتزازات روابط ذات طاقة أعلى.',
          impactOnResultEn: 'Larger separation from λ0 corresponds to higher vibrational energy.',
          isControllable: true,
          defaultValue: 852.4,
          min: 550,
          max: 1350,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'Δν̃',
        resultLabelAr: 'إزاحة رامان الطيفية',
        resultLabelEn: 'Raman Shift',
        resultUnit: 'cm⁻¹',
        decimals: 1,
        formulaKey: 'raman_shift',
        gaugeMin: 100,
        gaugeMax: 3600,
        passRule: {
          type: 'range',
          min: 200,
          max: 3400,
          passTextAr: 'ضمن نطاق بصمة رامان التحليلية المعتمدة (200 – 3400 cm⁻¹)',
          passTextEn: 'USP <858> Pass — Within Raman fingerprint window',
          failTextAr: 'خارج النطاق الطيفي الفعال للكاشف أو تداخل حزمة رايلي',
          failTextEn: 'Outside active Raman shift range / Rayleigh filter cutoff',
          standardRef: 'USP <858> Fingerprint Span: 200 – 3400 cm⁻¹',
        },
      },
    },
  ],
  generic_aas: [
    {
      id: 'ich_q2_lod_aas',
      titleAr: 'معادلة حد الكشف الذري (ICH Q2 LOD) وقانون الامتصاص',
      titleEn: 'Limit of Detection (ICH Q2) & Calibration Sensitivity',
      compendialRef: 'USP <852> / ICH Q2(R1)',
      summaryAr:
        'تحسب أدنى تركيز عنصري يمكن تمييزه عن ضجيج الشاهد اعتماداً على انحراف الاستجابة وميل منحنى المعايرة.',
      summaryEn:
        'Determines lowest detectable elemental concentration from blank standard deviation and calibration slope.',
      lhs: [v('LOD', 'LOD')],
      rhs: [frac([n('3.3'), op('·'), v('sigma', 'σ')], [v('slope', 'S')])],
      variables: [
        {
          id: 'sigma',
          symbol: 'σ',
          nameAr: 'الانحراف المعياري لاستجابة الشاهد',
          nameEn: 'Standard Deviation of Blank',
          unit: 'AU',
          scientificMeaningAr: 'تذبذب ضجيج الإشارة الضوئية لمصباح الكاثود المجوف واللهب عند الصفر.',
          scientificMeaningEn: 'Baseline noise standard deviation of blank measurements.',
          impactOnResultAr: 'تنظيف الرأس الحارق وتقليل الضجيج يخفض σ ويحسن حد الكشف.',
          impactOnResultEn: 'Lower baseline noise directly improves elemental detection limits.',
          isControllable: true,
          defaultValue: 0.012,
          min: 0.002,
          max: 0.05,
          step: 0.002,
        },
        {
          id: 'slope',
          symbol: 'S',
          nameAr: 'ميل منحنى المعايرة الخطي',
          nameEn: 'Calibration Curve Slope',
          unit: 'AU/(mg·L⁻¹)',
          scientificMeaningAr: 'حساسية الجهاز للتغير في التركيز (دلتا امتصاص لكل وحدة تركيز).',
          scientificMeaningEn: 'Analytical sensitivity derived from calibration standard regression.',
          impactOnResultAr: 'ضبط لهب الاستيلين وارتفاع الشعاع يعظم الميل S ويخفض LOD.',
          impactOnResultEn: 'Higher calibration slope lowers LOD for trace heavy metals.',
          isControllable: true,
          defaultValue: 0.45,
          min: 0.1,
          max: 1.2,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'LOD',
        resultLabelAr: 'حد الكشف المقدر للعنصر',
        resultLabelEn: 'Estimated Limit of Detection',
        resultUnit: 'mg/L (ppm)',
        decimals: 4,
        formulaKey: 'lod_calibration',
        gaugeMin: 0,
        gaugeMax: 0.5,
        passRule: {
          type: 'lte',
          max: 0.15,
          passTextAr: 'حساسية مقبولة لفحص الشوائب المعدنية الدستورية (LOD ≤ 0.15 ppm)',
          passTextEn: 'Acceptable Trace Sensitivity (LOD ≤ 0.15 ppm)',
          failTextAr: 'حد الكشف مرتفع جداً — راجع محاذاة المصباح أو ضجيج الرذاذ',
          failTextEn: 'Poor sensitivity — verify lamp alignment and nebulizer efficiency',
          standardRef: 'ICH Q2(R1) Signal-to-Noise Formula',
        },
      },
    },
  ],
  generic_icp: [
    {
      id: 'icp_elemental_usp233',
      titleAr: 'معادلة تعيين الشوائب العنصرية بالبلازما (USP <233>)',
      titleEn: 'Elemental Impurity Content Calculation (USP <233>)',
      compendialRef: 'USP <232> / <233>',
      summaryAr:
        'تحول تركيز العنصر المقاس بمطياف البلازما (ppb) إلى تركيز الشائبة الفعلي في المادة الدوائية بالاعتماد على وزن الهضم والحجم النهائي.',
      summaryEn:
        'Converts ICP-MS/OES raw ppb reading into sample concentration (µg/g) using acid digestion mass and final volume.',
      lhs: [v('C_sample', 'C', 'sample')],
      rhs: [
        frac(
          [v('c_instr', 'C', 'ICP'), op('·'), v('vf', 'V', 'f')],
          [v('mass', 'm'), op('·'), n('1000')]
        ),
      ],
      variables: [
        {
          id: 'c_instr',
          symbol: 'C',
          sub: 'ICP',
          nameAr: 'قراءة الجهاز الصافية',
          nameEn: 'Instrument Concentration',
          unit: 'ng/mL (ppb)',
          scientificMeaningAr: 'تركيز العنصر في المحلول المهضوم بعد طرح الشاهد وتصحيح المعيار الداخلي.',
          scientificMeaningEn: 'Blank-subtracted concentration calibrated with internal standard.',
          impactOnResultAr: 'تناسب طردي؛ أي تلوث في حمض الهضم يضخم القراءة النهائية.',
          impactOnResultEn: 'Trace contamination in digestion acids inflates final µg/g value.',
          isControllable: true,
          defaultValue: 14.5,
          min: 1.0,
          max: 60.0,
          step: 0.5,
        },
        {
          id: 'vf',
          symbol: 'V',
          sub: 'f',
          nameAr: 'الحجم النهائي للتحضير',
          nameEn: 'Final Digestion Volume',
          unit: 'mL',
          scientificMeaningAr: 'الحجم الحجمي الكلي الممدد إليه محلول العينة بعد الهضم الميكروويفي.',
          scientificMeaningEn: 'Final volumetric dilution volume post microwave digestion.',
          impactOnResultAr: 'زيادة الحجم تخفض تركيز العينة داخل البلازما لتفادي تأثيرات المصفوفة.',
          impactOnResultEn: 'Larger dilution mitigates TDS matrix suppression in the torch.',
          isControllable: true,
          defaultValue: 50,
          min: 10,
          max: 100,
          step: 5,
        },
        {
          id: 'mass',
          symbol: 'm',
          nameAr: 'وزن العينة المهضومة',
          nameEn: 'Digested Sample Mass',
          unit: 'g',
          scientificMeaningAr: 'كتلة المادة الفعالة أو المستحضر الموزونة قبل إضافة الأحماض.',
          scientificMeaningEn: 'Analytical mass of sample weighed into digestion vessel.',
          impactOnResultAr: 'كلما زادت الكتلة تحسن حد التعيين الكمي مقابل حدود ICH Q3D.',
          impactOnResultEn: 'Higher sample weight lowers method LOQ relative to PDE limits.',
          isControllable: true,
          defaultValue: 0.5,
          min: 0.1,
          max: 2.0,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'sample',
        resultLabelAr: 'تركيز الشائبة العنصرية في الدواء',
        resultLabelEn: 'Sample Impurity Content',
        resultUnit: 'µg/g (ppm)',
        decimals: 3,
        formulaKey: 'icp_dilution_assay',
        gaugeMin: 0,
        gaugeMax: 5,
        passRule: {
          type: 'lte',
          max: 2.0,
          passTextAr: 'ضمن حدود السماح الدستورية ICH Q3D / USP <232> للشوائب العنصرية (< 2.0 ppm)',
          passTextEn: 'ICH Q3D / USP <232> Pass — Below elemental limit (≤ 2.0 ppm)',
          failTextAr: 'تجاوز حد الشوائب العنصرية المسموح — يستوجب تحقيق مخبري فوري',
          failTextEn: 'Exceeds target elemental limit (> 2.0 ppm) — OOS Investigation',
          standardRef: 'USP <232> / ICH Q3D Example Limit: ≤ 2.0 µg/g',
        },
      },
    },
  ],

  // 3. PHYSICAL TESTING
  generic_dissolution: [
    {
      id: 'usp_dissolution_percent',
      titleAr: 'معادلة نسبة المادة الفعالة المتحررة (USP <711> % Dissolved)',
      titleEn: 'Percentage Drug Release Calculation (USP <711>)',
      compendialRef: 'USP <711> / EP 2.9.3',
      summaryAr:
        'تحسب النسبة المئوية للدواء المنحل في وسط الانحلال عند الزمن المحدد ومقارنتها بمعيار القبول الدستوري (Q).',
      summaryEn:
        'Quantifies percentage of labeled active ingredient released into dissolution medium at specified timepoints.',
      lhs: [v('Q', '% Dissolved')],
      rhs: [
        frac([v('abs_s', 'A', 'samp')], [v('abs_std', 'A', 'std')]),
        op('·'),
        frac([v('c_std', 'C', 'std'), op('·'), v('vol', 'V'), op('·'), n('100')], [v('lc', 'L', 'c')]),
      ],
      variables: [
        {
          id: 'abs_s',
          symbol: 'A',
          sub: 'samp',
          nameAr: 'امتصاص عينة الانحلال',
          nameEn: 'Sample Absorbance',
          unit: 'AU',
          scientificMeaningAr: 'القراءة الطيفية أو المساحة الكروماتوغرافية للوسط المسحوب من الوعاء.',
          scientificMeaningEn: 'Photometric absorbance or peak area of filtered dissolution aliquot.',
          impactOnResultAr: 'تزايدها يعكس تحرر الدواء وتفكك الحبة بمرور الزمن.',
          impactOnResultEn: 'Rises proportionally as API dissolves into bulk medium.',
          isControllable: true,
          defaultValue: 0.642,
          min: 0.2,
          max: 0.85,
          step: 0.01,
        },
        {
          id: 'abs_std',
          symbol: 'A',
          sub: 'std',
          nameAr: 'امتصاص المحلول القياسي المرجعي',
          nameEn: 'Standard Absorbance',
          unit: 'AU',
          scientificMeaningAr: 'استجابة المعيار المحضر عند التركيز المرجعي المتوقع عند 100% تحرر.',
          scientificMeaningEn: 'Response of USP Reference Standard at target concentration.',
          impactOnResultAr: 'مرجع المعايرة الكمية لكافة الأوعية الستة (S1).',
          impactOnResultEn: 'Calibration reference across all 6 dissolution vessels.',
        },
        {
          id: 'vol',
          symbol: 'V',
          nameAr: 'حجم وسط الانحلال',
          nameEn: 'Medium Volume',
          unit: 'mL',
          scientificMeaningAr: 'الحجم الدستوري في كل وعاء (عادة 500 أو 900 أو 1000 mL عند 37.0°C).',
          scientificMeaningEn: 'Compendial vessel volume (typically 500, 900, or 1000 mL at 37°C).',
          impactOnResultAr: 'نقص الحجم بالتبخر يرفع التركيز الظاهري ويعطي نتائج موجبة كاذبة.',
          impactOnResultEn: 'Evaporation loss artificially concentrates drug and skews %Q upward.',
          isControllable: true,
          defaultValue: 900,
          min: 500,
          max: 1000,
          step: 50,
        },
        {
          id: 'lc',
          symbol: 'L',
          sub: 'c',
          nameAr: 'الجرعة المصرح بها (Label Claim)',
          nameEn: 'Tablet Label Claim',
          unit: 'mg',
          scientificMeaningAr: 'كمية المادة الفعالة الاسمية المدونة على عبوة القرص أو الكبسولة.',
          scientificMeaningEn: 'Nominal API potency per dosage unit.',
          impactOnResultAr: 'مقام النسبة المئوية للتحرر.',
          impactOnResultEn: 'Denominator normalizing released mg to percentage.',
        },
      ],
      calculator: {
        resultSymbol: '%Q',
        resultLabelAr: 'نسبة الدواء المتحرر (S1 Target Q+5%)',
        resultLabelEn: 'Percent Drug Dissolved',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'dissolution_q_percent',
        gaugeMin: 0,
        gaugeMax: 110,
        passRule: {
          type: 'gte',
          min: 85.0,
          passTextAr: 'مطابق للمرحلة الأولى USP <711> (تحرر ≥ Q + 5% = 85%)',
          passTextEn: 'USP <711> Stage S1 Pass — Each unit ≥ Q + 5% (85%)',
          failTextAr: 'أقل من حد القبول للمرحلة S1 — يتطلب اختبار المرحلة الثانية S2 (12 وحدة)',
          failTextEn: 'Below Stage S1 criterion (< 85%) — Escalate to Stage S2',
          standardRef: 'USP <711> Stage S1 (Q=80%): ≥ 85% Dissolved',
        },
      },
    },
    {
      id: 'noyes_whitney',
      titleAr: 'معادلة نويز-ويتني لمعدل سرعة الانحلال',
      titleEn: 'Noyes–Whitney Dissolution Rate Equation',
      compendialRef: 'Biopharmaceutics / USP <1092>',
      summaryAr:
        'تفسر العوامل الفيزيائية المتحكمة بسرعة ذوبان الدواء: مساحة السطح الفعالة، سمك طبقة الانتشار، والذوبانية المشبعة.',
      summaryEn:
        'Describes physical dissolution kinetics driven by particle surface area, diffusivity, and boundary layer thickness.',
      lhs: [frac([v('dm', 'dM')], [v('dt', 'dt')])],
      rhs: [
        frac([v('D', 'D'), op('·'), v('A', 'A')], [v('h', 'h')]),
        op('·'),
        grp([v('Cs', 'C', 's'), op('−'), v('Ct', 'C', 't')]),
      ],
      variables: [
        {
          id: 'A',
          symbol: 'A',
          nameAr: 'مساحة السطح النوعية للدواء',
          nameEn: 'Exposed Surface Area',
          unit: 'cm²',
          scientificMeaningAr: 'المساحة الفعالة للحبيبات الملامسة لوسط الانحلال.',
          scientificMeaningEn: 'Effective surface area of drug particles exposed to solvent.',
          impactOnResultAr: 'تصغير حجم الجزيئات (Micronization) يرفع A ويسرّع الذوبان.',
          impactOnResultEn: 'Higher surface area sharply accelerates drug release.',
          isControllable: true,
          defaultValue: 1.8,
          min: 0.5,
          max: 4.0,
          step: 0.1,
        },
        {
          id: 'h',
          symbol: 'h',
          nameAr: 'سمك الطبقة الحدية الراكدة',
          nameEn: 'Stagnant Boundary Layer Thickness',
          unit: 'cm',
          scientificMeaningAr: 'سمك الغشاء المائي المحيط بالجسيم والذي ينتشر عبره الدواء.',
          scientificMeaningEn: 'Thickness of diffusion film controlled by paddle RPM.',
          impactOnResultAr: 'رفع سرعة المجداف (RPM) يقلل h ويزيد سرعة الانحلال.',
          impactOnResultEn: 'Faster agitation thins h and raises dissolution rate.',
          isControllable: true,
          defaultValue: 0.005,
          min: 0.002,
          max: 0.015,
          step: 0.001,
        },
        {
          id: 'Cs',
          symbol: 'C',
          sub: 's',
          nameAr: 'الذوبانية العظمى في الوسط',
          nameEn: 'Saturation Solubility',
          unit: 'mg/mL',
          scientificMeaningAr: 'أقصى تركيز يمكن أن يذوب في الطبقة المشبعة حول القرص.',
          scientificMeaningEn: 'Equilibrium solubility at the solid-liquid interface.',
          impactOnResultAr: 'توفير شروط الغطس (Sink Conditions: Cs ≥ 3·Ct) ضروري لتجنب تباطؤ الإطلاق.',
          impactOnResultEn: 'Maintaining Sink Conditions keeps driving force (Cs - Ct) high.',
        },
      ],
      calculator: {
        resultSymbol: 'dM/dt',
        resultLabelAr: 'معدل الذوبان اللحظي',
        resultLabelEn: 'Dissolution Flux Rate',
        resultUnit: 'µg/min',
        decimals: 1,
        formulaKey: 'noyes_whitney_rate',
        gaugeMin: 0,
        gaugeMax: 2500,
        passRule: {
          type: 'gte',
          min: 350,
          passTextAr: 'معدل انتقال كتلي كافٍ وتحت شروط غطس مستقرة (Sink Dynamics)',
          passTextEn: 'Healthy kinetic release profile under hydrodynamics',
          failTextAr: 'بطء حركي في الذوبان — تحقق من تكتل الحبيبات أو ضعف دوران المجداف',
          failTextEn: 'Diffusion-limited slow dissolution rate',
          standardRef: 'USP <1092> Hydrodynamic Sink Control',
        },
      },
    },
  ],
  generic_hardness: [
    {
      id: 'tablet_tensile_strength',
      titleAr: 'معادلة إجهاد الشد الميكانيكي للأقراص (USP <1217>)',
      titleEn: 'Tablet Radial Tensile Strength (Fell & Newton)',
      compendialRef: 'USP <1217> / EP 2.9.8',
      summaryAr:
        'تحول قوة الكسر المطلقة المقاسة بالنيوتن إلى إجهاد شد موحد (MPa) يراعي قطر القرص وسماكته للمقارنة بين الأحجام المختلفة.',
      summaryEn:
        'Normalizes diametral breaking force by tablet diameter and thickness to evaluate true mechanical bond strength.',
      lhs: [v('sigma_t', 'σ', 't')],
      rhs: [
        frac([n('2'), op('·'), v('force_n', 'F')], [n('π'), op('·'), v('diam_mm', 'D'), op('·'), v('thick_mm', 't')]),
      ],
      variables: [
        {
          id: 'force_n',
          symbol: 'F',
          nameAr: 'قوة الكسر القطرية',
          nameEn: 'Diametral Breaking Force',
          unit: 'N',
          scientificMeaningAr: 'القوة اللازمة لإحداث كسر قطري نظيف في القرص.',
          scientificMeaningEn: 'Peak crushing load at diametral tensile failure.',
          impactOnResultAr: 'تناسب طردي مباشر مع إجهاد الشد σt وصلابة القرص.',
          impactOnResultEn: 'Higher breaking force directly raises tensile strength.',
          isControllable: true,
          defaultValue: 95,
          min: 30,
          max: 220,
          step: 5,
        },
        {
          id: 'diam_mm',
          symbol: 'D',
          nameAr: 'قطر القرص',
          nameEn: 'Tablet Diameter',
          unit: 'mm',
          scientificMeaningAr: 'القطر الدائري الخارجي للقرص المضغوط.',
          scientificMeaningEn: 'Circular tablet diameter.',
          impactOnResultAr: 'الأقراص الأكبر قطراً تحتاج قوة N أعلى لتحقيق نفس إجهاد الشد.',
          impactOnResultEn: 'Larger diameters require higher N for equal tensile strength.',
          isControllable: true,
          defaultValue: 10.0,
          min: 6.0,
          max: 16.0,
          step: 0.5,
        },
        {
          id: 'thick_mm',
          symbol: 't',
          nameAr: 'سماكة القرص',
          nameEn: 'Tablet Thickness',
          unit: 'mm',
          scientificMeaningAr: 'السمك المحوري المقاس بالميكرومتر أو جهاز الصلابة الآلي.',
          scientificMeaningEn: 'Axial thickness of cylinder face-to-face.',
          impactOnResultAr: 'كلما قل السمك عند نفس قوة الكبس ارتفع التماسك الداخلي σt.',
          impactOnResultEn: 'Smaller thickness at fixed force corresponds to denser compaction.',
          isControllable: true,
          defaultValue: 4.2,
          min: 2.5,
          max: 7.5,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: 'σ',
        resultSub: 't',
        resultLabelAr: 'إجهاد الشد النوعي للقرص',
        resultLabelEn: 'Radial Tensile Strength',
        resultUnit: 'MPa',
        decimals: 2,
        formulaKey: 'hardness_tensile_strength',
        gaugeMin: 0,
        gaugeMax: 3.5,
        passRule: {
          type: 'range',
          min: 1.0,
          max: 2.5,
          passTextAr: 'متانة ميكانيكية مثالية للتغليف والنقل دون إعاقة التفكك (1.0 – 2.5 MPa)',
          passTextEn: 'Optimal mechanical robustness for coating & packaging (1.0–2.5 MPa)',
          failTextAr: 'خارج النطاق الميكانيكي الموصى به (هشاشة عالية أو فرط ضغط يؤخر التفكك)',
          failTextEn: 'Sub-optimal compaction (risk of capping/friability or delayed disintegration)',
          standardRef: 'USP <1217> Target Tensile Band: 1.0 – 2.5 MPa',
        },
      },
    },
  ],
  generic_viscometer: [
    {
      id: 'kinematic_viscosity_eq',
      titleAr: 'معادلة اللزوجة الكينماتيكية الشعرية (USP <911>)',
      titleEn: 'Capillary Kinematic Viscosity (Ubbelohde / Ostwald)',
      compendialRef: 'USP <911> / EP 2.2.9',
      summaryAr:
        'تحسب اللزوجة الكينماتيكية للسوائل النيوتونية بضرب ثابت المقياس الشعري المعاير في زمن التدفق بدقة حرارية ±0.02°C.',
      summaryEn:
        'Determines kinematic viscosity by multiplying the calibrated capillary constant by efflux time under strict thermostatic control.',
      lhs: [v('nu', 'ν')],
      rhs: [v('k_const', 'K'), op('·'), v('flow_time', 't')],
      variables: [
        {
          id: 'k_const',
          symbol: 'K',
          nameAr: 'ثابت الأنبوب الشعري المعاير',
          nameEn: 'Capillary Viscometer Constant',
          unit: 'mm²/s²',
          scientificMeaningAr: 'ثابت هندسي يعتمد على قطر وطول الأنبوب الشعري ويعاير بزيوت مرجعية معتمدة.',
          scientificMeaningEn: 'Geometric constant calibrated with certified viscosity oil standards.',
          impactOnResultAr: 'اختيار ثابت K مناسب يضمن بقاء زمن الجريان فوق 200 ثانية لتفادي أخطاء التوقيت.',
          impactOnResultEn: 'Proper capillary constant keeps flow time > 200 s for timing precision.',
          isControllable: true,
          defaultValue: 0.015,
          min: 0.005,
          max: 0.1,
          step: 0.005,
        },
        {
          id: 'flow_time',
          symbol: 't',
          nameAr: 'زمن تدفق السائل بين العلامتين',
          nameEn: 'Efflux Flow Time',
          unit: 's',
          scientificMeaningAr: 'الزمن بالثواني لعبور حجم السائل المحدد بين خطي التوقيت العلوي والسفلي.',
          scientificMeaningEn: 'Seconds elapsed for meniscus travel between calibration marks.',
          impactOnResultAr: 'أي ارتفاع 1°C في الحرارة يخفض زمن التدفق واللزوجة بنحو 2–8%.',
          impactOnResultEn: 'Unstable temperature shifts efflux time and skews viscosity.',
          isControllable: true,
          defaultValue: 142,
          min: 60,
          max: 400,
          step: 5,
        },
      ],
      calculator: {
        resultSymbol: 'ν',
        resultLabelAr: 'اللزوجة الكينماتيكية المحسوبة',
        resultLabelEn: 'Kinematic Viscosity',
        resultUnit: 'mm²/s (cSt)',
        decimals: 2,
        formulaKey: 'kinematic_viscosity',
        gaugeMin: 0,
        gaugeMax: 15,
        passRule: {
          type: 'range',
          min: 1.0,
          max: 10.0,
          passTextAr: 'ضمن نطاق المعايرة الشعرية الدقيق ومطابق لحدود المستحضر',
          passTextEn: 'USP <911> Pass — Within calibrated laminar flow regime',
          failTextAr: 'خارج النطاق الشعري الأمثل — استخدم أنبوباً بثابت K مختلفاً',
          failTextEn: 'Outside optimal capillary regime — select appropriate capillary size',
          standardRef: 'USP <911> Laminar Flow Compliance',
        },
      },
    },
  ],
  generic_particle_size: [
    {
      id: 'particle_distribution_span',
      titleAr: 'معامل التشتت الحجمي للحبيبات (PSD Span - USP <429>)',
      titleEn: 'Particle Size Distribution Span (Laser Diffraction)',
      compendialRef: 'USP <429> / ISO 13320',
      summaryAr:
        'يعبر عن عرض التوزع الحجمي للجسيمات مقارنة بالقطر الوسيط Dv(50)؛ القيم المنخفضة تشير إلى تجانس حجمي عالٍ يضمن تجانس المحتوى.',
      summaryEn:
        'Measures the width of particle size distribution normalized to the median volume diameter Dv(50).',
      lhs: [v('span', 'Span')],
      rhs: [frac([v('d90', 'D', 'v90'), op('−'), v('d10', 'D', 'v10')], [v('d50', 'D', 'v50')])],
      variables: [
        {
          id: 'd90',
          symbol: 'D',
          sub: 'v90',
          nameAr: 'القطر المئيني 90%',
          nameEn: '90th Percentile Volume Diameter',
          unit: 'µm',
          scientificMeaningAr: 'القطر الذي تقل تحته نسبة 90% من الحجم الكلي للجسيمات (يكشف الخشونة).',
          scientificMeaningEn: 'Diameter below which 90% of particle volume resides.',
          impactOnResultAr: 'وجود تكتلات غير مفتتة يرفع Dv90 ويوسع التشتت بشدة.',
          impactOnResultEn: 'Agglomerates spike Dv90 and degrade powder flow uniformity.',
          isControllable: true,
          defaultValue: 42.0,
          min: 15.0,
          max: 120.0,
          step: 1.0,
        },
        {
          id: 'd10',
          symbol: 'D',
          sub: 'v10',
          nameAr: 'القطر المئيني 10%',
          nameEn: '10th Percentile Volume Diameter',
          unit: 'µm',
          scientificMeaningAr: 'القطر الذي تقل تحته نسبة 10% من حجم الحبيبات (يكشف النعومة المفرطة).',
          scientificMeaningEn: 'Diameter below which 10% of sample volume resides.',
          impactOnResultAr: 'وجود غبار ناعم جداً يخفض Dv10 ويرفع Span.',
          impactOnResultEn: 'Excessive fines widen the distribution span.',
          isControllable: true,
          defaultValue: 8.5,
          min: 1.0,
          max: 25.0,
          step: 0.5,
        },
        {
          id: 'd50',
          symbol: 'D',
          sub: 'v50',
          nameAr: 'القطر الحجمي الوسيط',
          nameEn: 'Median Volume Diameter',
          unit: 'µm',
          scientificMeaningAr: 'القطر المتوسط الذي يقسم التوزع الحجمي إلى نصفين متساويين.',
          scientificMeaningEn: 'Volume median particle diameter Dv(50).',
          impactOnResultAr: 'يحدد سرعة الانحلال والانسيابية في آلات الكبس.',
          impactOnResultEn: 'Governs dissolution surface area and tablet press flowability.',
          isControllable: true,
          defaultValue: 21.0,
          min: 5.0,
          max: 60.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'Span',
        resultLabelAr: 'معامل تشتت الحبيبات (Span)',
        resultLabelEn: 'Distribution Span',
        resultUnit: 'Dimensionless',
        decimals: 2,
        formulaKey: 'particle_span',
        gaugeMin: 0,
        gaugeMax: 4,
        passRule: {
          type: 'lte',
          max: 2.0,
          passTextAr: 'توزع حجمي متجانس ومثالي لضبط الجرعة والانحلال (Span ≤ 2.0)',
          passTextEn: 'ISO 13320 / USP <429> Pass — Narrow uniform distribution',
          failTextAr: 'تباين واسع في أحجام الجسيمات — خطر انفصال المزيج الدوائي (Span > 2.0)',
          failTextEn: 'Wide polydisperse distribution — segregation risk (Span > 2.0)',
          standardRef: 'Pharmaceutical Monodispersity Target: Span ≤ 2.0',
        },
      },
    },
  ],
  generic_disintegration: [
    {
      id: 'disintegration_compliance',
      titleAr: 'نسبة استهلاك الزمن الدستوري للتفكك (USP <701>)',
      titleEn: 'Disintegration Time Margin (USP <701>)',
      compendialRef: 'USP <701> / EP 2.9.1',
      summaryAr:
        'تحسب نسبة الزمن الفعلي لتفكك آخر قرص من الأقراص الستة مقارنة بالحد الدستوري المقرر (15 دقيقة للأقراص غير المغلفة).',
      summaryEn:
        'Evaluates observed maximum tablet disintegration time against the compendial time limit.',
      lhs: [v('margin', '% Limit')],
      rhs: [frac([v('t_max', 't', 'max')], [v('t_limit', 't', 'USP')]), op('×'), n('100')],
      variables: [
        {
          id: 't_max',
          symbol: 't',
          sub: 'max',
          nameAr: 'زمن تفكك آخر قرص كامل',
          nameEn: 'Max Disintegration Time',
          unit: 'min',
          scientificMeaningAr: 'الزمن حتى زوال أي لب غير متفكك على شبكة السلة 10-mesh عند 37±2°C.',
          scientificMeaningEn: 'Time until all 6 tablets pass completely through 10-mesh screen.',
          impactOnResultAr: 'تأخر التفكك بسبب زيادة الرطوبة أو الضغط يرفع t_max عن الحد.',
          impactOnResultEn: 'Over-compression or binder aging extends disintegration time.',
          isControllable: true,
          defaultValue: 11.4,
          min: 2.0,
          max: 25.0,
          step: 0.5,
        },
        {
          id: 't_limit',
          symbol: 't',
          sub: 'USP',
          nameAr: 'الحد الزمني الدستوري للنوع الصيدلاني',
          nameEn: 'Compendial Time Limit',
          unit: 'min',
          scientificMeaningAr: '15 دقيقة للأقراص غير المغلفة (EP) أو 30 دقيقة للأقراص المغلفة.',
          scientificMeaningEn: '15 min (uncoated EP/USP) or 30 min (film-coated).',
          impactOnResultAr: 'يجب ألا تتجاوز نسبة الاستهلاك 100% لضمان القبول الدستوري.',
          impactOnResultEn: 'Must remain ≤ 100% of compendial allowance.',
          isControllable: true,
          defaultValue: 15.0,
          min: 10.0,
          max: 30.0,
          step: 5.0,
        },
      ],
      calculator: {
        resultSymbol: '% Limit',
        resultLabelAr: 'نسبة الزمن المستهلك من الحد الدستوري',
        resultLabelEn: 'Compendial Limit Utilization',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'disintegration_margin',
        gaugeMin: 0,
        gaugeMax: 150,
        passRule: {
          type: 'lte',
          max: 100,
          passTextAr: 'تفكك كامل ضمن الزمن الدستوري (USP <701> Pass ≤ 100%)',
          passTextEn: 'USP <701> Pass — Complete disintegration within limit',
          failTextAr: 'تجاوز الزمن الدستوري — يلزم إعادة الاختبار على 12 قرصاً إضافياً',
          failTextEn: 'Exceeds compendial limit — Retest 12 additional tablets',
          standardRef: 'USP <701> Criterion: All 6 units ≤ 100% Limit',
        },
      },
    },
  ],
  generic_friability: [
    {
      id: 'friability_weight_loss',
      titleAr: 'معادلة نسبة الفقد الوزني والهشاشة (USP <1216>)',
      titleEn: 'Tablet Friability Percentage Loss (USP <1216>)',
      compendialRef: 'USP <1216> / EP 2.9.7',
      summaryAr:
        'تحسب الفقد المئوي في كتلة الأقراص بعد تعرضها لـ 100 دورة سقوط حر في الأسطوانة بسرعة 25 دورة/دقيقة.',
      summaryEn:
        'Quantifies mechanical abrasion weight loss after 100 drum revolutions at 25 rpm.',
      lhs: [v('friab', '%F')],
      rhs: [frac([v('w_init', 'W', '0'), op('−'), v('w_final', 'W', 'f')], [v('w_init', 'W', '0')]), op('×'), n('100')],
      variables: [
        {
          id: 'w_init',
          symbol: 'W',
          sub: '0',
          nameAr: 'الوزن الابتدائي للأقراص قبل الدوران',
          nameEn: 'Initial Pre-Test Weight',
          unit: 'g',
          scientificMeaningAr: 'وزن العينة المنزوعة الغبار بدقة (≥ 6.5 g للأقراص ≤ 650 mg).',
          scientificMeaningEn: 'De-dusted initial mass (≥ 6.5 g total or 10 tablets if > 650 mg).',
          impactOnResultAr: 'وجود غبار عالق قبل الوزن يرفع W0 ويزيف نسبة الفقد.',
          impactOnResultEn: 'Failure to de-dust tablets beforehand falsely inflates %F.',
          isControllable: true,
          defaultValue: 6.5,
          min: 5.0,
          max: 12.0,
          step: 0.1,
        },
        {
          id: 'w_final',
          symbol: 'W',
          sub: 'f',
          nameAr: 'الوزن النهائي بعد 100 دورة',
          nameEn: 'Final Post-Test Weight',
          unit: 'g',
          scientificMeaningAr: 'وزن الأقراص السليمة بعد إزالة الفتات والغبار بعد التدوير.',
          scientificMeaningEn: 'Mass of de-dusted intact tablets after 100 rotations.',
          impactOnResultAr: 'أي تآكل في حواف الأقراص يخفض Wf ويرفع نسبة الهشاشة.',
          impactOnResultEn: 'Edge chipping lowers Wf and elevates % friability loss.',
          isControllable: true,
          defaultValue: 6.468,
          min: 6.2,
          max: 6.5,
          step: 0.005,
        },
      ],
      calculator: {
        resultSymbol: '%F',
        resultLabelAr: 'نسبة الفقد المئوي بالهشاشة',
        resultLabelEn: 'Calculated Friability Loss',
        resultUnit: '%',
        decimals: 2,
        formulaKey: 'friability_loss',
        gaugeMin: 0,
        gaugeMax: 2.5,
        passRule: {
          type: 'lte',
          max: 1.0,
          passTextAr: 'مطابق لدستور الأدوية USP <1216> (الفقد الوزني ≤ 1.0% دون كسر)',
          passTextEn: 'USP <1216> Pass — Weight loss ≤ 1.0% with zero cracked tablets',
          failTextAr: 'مرفوض دستورياً — هشاشة مفرطة تتجاوز الحد المسموح (> 1.0%)',
          failTextEn: 'Friability Failure (> 1.0%) — Inadequate binder / compression force',
          standardRef: 'USP <1216> Compendial Limit: ≤ 1.0%',
        },
      },
    },
  ],
  generic_density_refractometer: [
    {
      id: 'density_oscillating_utube',
      titleAr: 'معادلة مقياس الكثافة بالأنبوب المهتز U-Tube (USP <841>)',
      titleEn: 'Oscillating U-Tube Density Calculation (USP <841>)',
      compendialRef: 'USP <841> / ASTM D4052',
      summaryAr:
        'تحسب الكثافة المطلقة للسائل اعتماداً على مربع نسبة تردد اهتزاز أنبوب البوروسيليكات المملوء بالماء المرجعي إلى تردد العينة.',
      summaryEn:
        'Computes true liquid density from resonance frequency shifts of a thermostated oscillating U-tube.',
      lhs: [v('rho', 'ρ')],
      rhs: [
        v('rho0', 'ρ', 'H₂O'),
        op('·'),
        grp([frac([v('f0', 'f', '0')], [v('fs', 'f', 's')])], '2'),
      ],
      variables: [
        {
          id: 'f0',
          symbol: 'f',
          sub: '0',
          nameAr: 'التردد الرنيني للأنبوب بالماء فائق النقاوة',
          nameEn: 'Water Reference Frequency',
          unit: 'Hz',
          scientificMeaningAr: 'التردد المرجعي المسجل عند معايرة الجهاز بماء خالٍ من الغازات عند 20.0°C.',
          scientificMeaningEn: 'Calibration resonance frequency of degassed Type 1 water.',
          impactOnResultAr: 'تراكم أي ترسبات على جدار الأنبوب يغير الكتلة الفعالة ويحرف f0.',
          impactOnResultEn: 'Biofilm or residue on the U-tube shifts calibration baseline.',
          isControllable: true,
          defaultValue: 120.5,
          min: 110,
          max: 130,
          step: 0.5,
        },
        {
          id: 'fs',
          symbol: 'f',
          sub: 's',
          nameAr: 'التردد الرنيني للعينة قيد الفحص',
          nameEn: 'Sample Resonance Frequency',
          unit: 'Hz',
          scientificMeaningAr: 'تردد اهتزاز الأنبوب المملوء بالعينة الخالية تماماً من الفقاعات الهوائية.',
          scientificMeaningEn: 'Measured oscillation frequency with bubble-free sample.',
          impactOnResultAr: 'وجود فقاعة هواء واحدة يرفع fs بشكل خاطئ ويخفض الكثافة المقاسة.',
          impactOnResultEn: 'Micro-bubbles falsely raise frequency and under-report density.',
          isControllable: true,
          defaultValue: 118.2,
          min: 100,
          max: 140,
          step: 0.2,
        },
      ],
      calculator: {
        resultSymbol: 'ρ',
        resultLabelAr: 'الكثافة النوعية المقدرة عند 25°C',
        resultLabelEn: 'Estimated Specific Density',
        resultUnit: 'g/cm³',
        decimals: 4,
        formulaKey: 'density_buoyancy',
        gaugeMin: 0.65,
        gaugeMax: 1.5,
        passRule: {
          type: 'range',
          min: 0.78,
          max: 1.35,
          passTextAr: 'قيمة كثافة متسقة وخالية من تشوه الفقاعات الغازية',
          passTextEn: 'USP <841> Valid Density Range (Bubble-free reading)',
          failTextAr: 'تغير حاد يشير لوجود فقاعة غاز في أنبوب U-Tube أو خطأ درجة الحرارة',
          failTextEn: 'Anomalous density — inspect U-tube window for entrapped bubbles',
          standardRef: 'USP <841> Temperature Stability: ±0.02°C',
        },
      },
    },
  ],
  generic_melting_point: [
    {
      id: 'melting_range_purity',
      titleAr: 'مدى الانصهار الحراري ومعيار النقاوة (USP <741>)',
      titleEn: 'Melting Point Range (ΔT Purity Indicator)',
      compendialRef: 'USP <741> / EP 2.2.14',
      summaryAr:
        'يحدد اتساع مدى الانصهار بين بداية الانهيار البلوري والانصهار الصافي؛ ضيق المدى (≤ 2.0°C) يثبت النقاوة البلورية العالية.',
      summaryEn:
        'Quantifies thermal melting range between meniscus onset and clear point as a sensitive purity diagnostic.',
      lhs: [v('delta_T', 'ΔT', 'melt')],
      rhs: [v('t_clear', 'T', 'clear'), op('−'), v('t_onset', 'T', 'onset')],
      variables: [
        {
          id: 't_clear',
          symbol: 'T',
          sub: 'clear',
          nameAr: 'درجة حرارة الانصهار التام',
          nameEn: 'Clear Point Temperature',
          unit: '°C',
          scientificMeaningAr: 'اللحظة التي يختفي فيها آخر بلورة صلبة داخل الأنبوب الشعري.',
          scientificMeaningEn: 'Temperature at which the last solid crystal liquefies completely.',
          impactOnResultAr: 'تتأثر بدرجة نقاوة المادة ومعدل التسخين الدستوري (1.0 °C/min).',
          impactOnResultEn: 'Excessive ramp rate (> 1 °C/min) causes thermal lag overshoot.',
          isControllable: true,
          defaultValue: 169.4,
          min: 168.0,
          max: 174.0,
          step: 0.1,
        },
        {
          id: 't_onset',
          symbol: 'T',
          sub: 'onset',
          nameAr: 'درجة حرارة بدء الانصهار',
          nameEn: 'Onset Melting Temperature',
          unit: '°C',
          scientificMeaningAr: 'أول ظهور لقطرات سائلة على جدران العينة البلورية المرصوصة.',
          scientificMeaningEn: 'Temperature where initial liquefaction droplets appear.',
          impactOnResultAr: 'وجود شوائب (تأثير الإذابة الأوتكتي) يخفض T_onset ويوسع ΔT بوضوح.',
          impactOnResultEn: 'Impurities depress onset temperature and widen ΔT markedly.',
          isControllable: true,
          defaultValue: 168.1,
          min: 163.0,
          max: 169.0,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: 'ΔT',
        resultLabelAr: 'اتساع مدى الانصهار الحراري',
        resultLabelEn: 'Melting Interval (ΔT)',
        resultUnit: '°C',
        decimals: 2,
        formulaKey: 'melting_point_range',
        gaugeMin: 0,
        gaugeMax: 6,
        passRule: {
          type: 'lte',
          max: 2.0,
          passTextAr: 'مادة نقية بلورياً (اتساع الانصهار ≤ 2.0°C مطابق لدستور الأدوية)',
          passTextEn: 'USP <741> Pass — Sharp melting range (ΔT ≤ 2.0°C)',
          failTextAr: 'انصهار عريض — يشير لوجود شوائب كيميائية أو رطوبة أو تحول بوليمورفي',
          failTextEn: 'Broad melting range (> 2.0°C) — Impurity depression detected',
          standardRef: 'USP <741> Purity Benchmark: ΔT ≤ 2.0°C',
        },
      },
    },
  ],

  // 4. BALANCES & GRAVIMETRY
  generic_analytical_balance: [
    {
      id: 'usp_41_min_weight',
      titleAr: 'معادلة الحد الأدنى للوزن الدستوري (USP <41> Minimum Weight)',
      titleEn: 'USP <41> Minimum Sample Weight Formula',
      compendialRef: 'USP <41> / USP <1251>',
      summaryAr:
        'تحسب أصغر كتلة يجوز وزنها على الميزان التحليلي بحيث لا يتجاوز خطأ التكرارية الموسع (2·s) نسبة 0.10% من الكتلة الموزونة.',
      summaryEn:
        'Establishes the smallest legally weighable mass ensuring expanded repeatability uncertainty (2s) stays within 0.10%.',
      lhs: [v('m_min', 'm', 'min')],
      rhs: [frac([n('200'), op('·'), v('s', 's')], [v('u_limit', 'U', 'limit')])],
      variables: [
        {
          id: 's',
          symbol: 's',
          nameAr: 'الانحراف المعياري للتكرارية (10 وزنات)',
          nameEn: 'Repeatability Std Dev (s)',
          unit: 'mg',
          scientificMeaningAr: 'الانحراف المعياري لـ 10 قراءات متتالية لعيار اختبار (ويحسب بحد أدنى 0.41d).',
          scientificMeaningEn: 'Standard deviation of 10 replicate test weightings (floored at 0.41d).',
          impactOnResultAr: 'تيارات الهواء أو الاهتزازات ترفع s فتضاعف الحد الأدنى للوزن المسموح فوراً.',
          impactOnResultEn: 'Air drafts or floor vibration raise s and increase m_min.',
          isControllable: true,
          defaultValue: 0.08,
          min: 0.041,
          max: 0.35,
          step: 0.005,
        },
        {
          id: 'u_limit',
          symbol: 'U',
          sub: 'limit',
          nameAr: 'نسبة التفاوت الدستورية المسموحة',
          nameEn: 'Compendial Tolerance Limit',
          unit: '%',
          scientificMeaningAr: 'الحد الأقصى المسموح لعدم اليقين العشوائي في دستور الأدوية (0.10%).',
          scientificMeaningEn: 'USP <41> maximum allowed relative uncertainty (0.10%).',
          impactOnResultAr: 'قيمة ثابتة دستورياً 0.10% لمعايرات المواد الفعالة المرجعية.',
          impactOnResultEn: 'Fixed at 0.10% for compendial potency assay weighing.',
          isControllable: true,
          defaultValue: 0.1,
          min: 0.05,
          max: 0.2,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'm',
        resultSub: 'min',
        resultLabelAr: 'الحد الأدنى الآمن للوزن (m_min)',
        resultLabelEn: 'USP <41> Minimum Net Weight',
        resultUnit: 'mg',
        decimals: 1,
        formulaKey: 'usp_41_min_weight',
        gaugeMin: 0,
        gaugeMax: 600,
        passRule: {
          type: 'lte',
          max: 250,
          passTextAr: 'أداء ممتاز للميزان — الحد الأدنى للوزن منخفض وعملي (< 250 mg)',
          passTextEn: 'USP <41> Optimal Stability — Practical m_min (< 250 mg)',
          failTextAr: 'تذبذب عالٍ يرفع الحد الأدنى للوزن — افحص باب غرفة الهواء وطاولة الجرانيت',
          failTextEn: 'High m_min (> 250 mg) — Check draft shields & anti-vibration table',
          standardRef: 'USP <41> Rule: 2s / m ≤ 0.10%',
        },
      },
    },
  ],
  generic_micro_balance: [
    {
      id: 'usp_41_micro_min_weight',
      titleAr: 'الحد الأدنى لوزن الميزان الميكروي (d = 0.001 mg)',
      titleEn: 'Microbalance Minimum Sample Weight (USP <41>)',
      compendialRef: 'USP <41> / USP <1251>',
      summaryAr:
        'يسمح الميزان الميكروي بدقة 1 ميكروغرام بوزن كميات ضئيلة جداً من المعايير الدوائية باهظة الثمن تحت ضبط شحنات إلكتروستاتيكي صارم.',
      summaryEn:
        'Enables sub-milligram weighing of scarce API standards under anti-static ionization control.',
      lhs: [v('m_min', 'm', 'min')],
      rhs: [frac([n('200'), op('·'), v('s', 's')], [v('u_limit', 'U', 'limit')])],
      variables: [
        {
          id: 's',
          symbol: 's',
          nameAr: 'انحراف التكرارية الميكروي',
          nameEn: 'Microbalance Repeatability SD',
          unit: 'mg',
          scientificMeaningAr: 'انحراف معياري بمرتبة الميكروغرامات (نموذجياً 0.0008 – 0.0020 mg).',
          scientificMeaningEn: 'Microgram-scale standard deviation (typically 0.0008–0.0020 mg).',
          impactOnResultAr: 'الشحنات الساكنة على عبوة الوزن هي السبب الأول لارتفاع s في الميزان الميكروي.',
          impactOnResultEn: 'Electrostatic charge is the primary driver of repeatability drift.',
          isControllable: true,
          defaultValue: 0.0015,
          min: 0.0005,
          max: 0.008,
          step: 0.0002,
        },
        {
          id: 'u_limit',
          symbol: 'U',
          sub: 'limit',
          nameAr: 'حد التفاوت الدستوري',
          nameEn: 'Compendial Limit',
          unit: '%',
          scientificMeaningAr: 'الحد الأقصى لعدم اليقين الموسع (0.10%).',
          scientificMeaningEn: 'USP <41> maximum repeatability limit (0.10%).',
          impactOnResultAr: 'ثابت عند 0.10% للتحاليل الكمية.',
          impactOnResultEn: 'Standard 0.10% requirement.',
        },
      ],
      calculator: {
        resultSymbol: 'm',
        resultSub: 'min',
        resultLabelAr: 'الحد الأدنى الدستوري للوزن الميكروي',
        resultLabelEn: 'Microbalance m_min',
        resultUnit: 'mg',
        decimals: 2,
        formulaKey: 'usp_41_min_weight',
        gaugeMin: 0,
        gaugeMax: 20,
        passRule: {
          type: 'lte',
          max: 5.0,
          passTextAr: 'مطابق للمواصفة الميكروية (< 5.0 mg) — صالح لوزن المعايير المرجعية النزرة',
          passTextEn: 'Micro-Assay Qualified (m_min ≤ 5.0 mg)',
          failTextAr: 'انحراف مرتفع — فعّل مؤين إزالة الشحنات الساكنة (Ionizer)',
          failTextEn: 'Elevated m_min (> 5.0 mg) — Activate static ionizer & check drafts',
          standardRef: 'USP <41> Microbalance Benchmark: m_min ≤ 5.0 mg',
        },
      },
    },
  ],
  generic_precision_top_loading_balance: [
    {
      id: 'usp_41_top_loading',
      titleAr: 'الحد الأدنى لوزن الميزان الدقيق العلوي (Top-Loading)',
      titleEn: 'Precision Balance Minimum Weight (USP <41>)',
      compendialRef: 'USP <41> / OIML R76',
      summaryAr:
        'يحدد أقل كمية صافية مسموحة عند تحضير المحاليل المنظمة والكواشف والأوزان التحضيرية الكبرى على الميزان العلوي.',
      summaryEn:
        'Defines minimum net sample weight for reliable preparation of buffers, mobile phases, and reagents.',
      lhs: [v('m_min', 'm', 'min')],
      rhs: [frac([n('200'), op('·'), v('s', 's')], [v('u_limit', 'U', 'limit')])],
      variables: [
        {
          id: 's',
          symbol: 's',
          nameAr: 'انحراف التكرارية (بالملغرام)',
          nameEn: 'Repeatability Std Dev',
          unit: 'mg',
          scientificMeaningAr: 'عادة 1 mg إلى 10 mg لموازين التحضير ذات دقة d = 0.01 g أو 0.001 g.',
          scientificMeaningEn: 'Standard deviation across 10 test weightings (typically 1–10 mg).',
          impactOnResultAr: 'تيارات تكييف السقف تضاعف خطأ الميزان المفتوح بدون زجاج واقٍ.',
          impactOnResultEn: 'HVAC air currents directly increase repeatability error.',
          isControllable: true,
          defaultValue: 5.0,
          min: 1.0,
          max: 25.0,
          step: 0.5,
        },
        {
          id: 'u_limit',
          symbol: 'U',
          sub: 'limit',
          nameAr: 'نسبة الدقة المطلوبة للتحضير',
          nameEn: 'Target Weighing Tolerance',
          unit: '%',
          scientificMeaningAr: '0.10% للتحاليل الكمية أو 0.50% لتحضير الأطوار المتحركة.',
          scientificMeaningEn: '0.10% quantitative or 0.50% buffer prep tolerance.',
          impactOnResultAr: 'توسيع التفاوت عند تحضير الأوساط يخفض الوزن الأدنى المطلوب.',
          impactOnResultEn: 'Buffer tolerance allows lower minimum weights.',
          isControllable: true,
          defaultValue: 0.1,
          min: 0.1,
          max: 0.5,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: 'm',
        resultSub: 'min',
        resultLabelAr: 'الحد الأدنى الآمن للوزن (بالمليغرام)',
        resultLabelEn: 'Precision Minimum Weight',
        resultUnit: 'mg',
        decimals: 0,
        formulaKey: 'usp_41_min_weight',
        gaugeMin: 0,
        gaugeMax: 25000,
        passRule: {
          type: 'lte',
          max: 12000,
          passTextAr: 'ضمن النطاق الموثوق لتحضير المحاليل والكواشف القياسية (≤ 12 g)',
          passTextEn: 'Qualified for Buffer & Reagent Preparation (≤ 12 g)',
          failTextAr: 'يوصى بنقل العينة إلى ميزان تحليلي أعلى دقة لهذه الكتلة',
          failTextEn: 'High m_min (> 12 g) — Switch to 0.1 mg Analytical Balance',
          standardRef: 'USP <41> / <1251> Fit-for-Purpose',
        },
      },
    },
  ],
  generic_moisture_analyzer_balance: [
    {
      id: 'lod_moisture_percent',
      titleAr: 'معادلة الفقد بالتجفيف الحراري (Loss on Drying - USP <731>)',
      titleEn: 'Thermogravimetric Loss on Drying (%LOD)',
      compendialRef: 'USP <731> / EP 2.2.32',
      summaryAr:
        'تحسب النسبة المئوية للرطوبة والمواد المتطايرة المفقودة بالتسخين الهالوجيني حتى استقرار الكتلة الثابت.',
      summaryEn:
        'Computes percentage moisture and volatiles evaporated via halogen heating to constant weight.',
      lhs: [v('lod', '%LOD')],
      rhs: [
        frac([v('w_wet', 'W', '0'), op('−'), v('w_dry', 'W', 'f')], [v('w_wet', 'W', '0')]),
        op('×'),
        n('100'),
      ],
      variables: [
        {
          id: 'w_wet',
          symbol: 'W',
          sub: '0',
          nameAr: 'الوزن الرطب الابتدائي للعينة',
          nameEn: 'Initial Wet Mass',
          unit: 'g',
          scientificMeaningAr: 'كتلة المسحوق الموزعة بشكل متجانس على طبق الألمنيوم عند بدء التسخين.',
          scientificMeaningEn: 'Initial sample weight distributed evenly on aluminum pan.',
          impactOnResultAr: 'يجب أن يكون الوزن الابتدائي 3–5 g لتقليل أخطاء التكرارية.',
          impactOnResultEn: 'Uniform thin spreading prevents crusting and trapped moisture.',
          isControllable: true,
          defaultValue: 5.0,
          min: 1.0,
          max: 10.0,
          step: 0.5,
        },
        {
          id: 'w_dry',
          symbol: 'W',
          sub: 'f',
          nameAr: 'الوزن الجاف الثابت بعد التجفيف',
          nameEn: 'Constant Final Dry Mass',
          unit: 'g',
          scientificMeaningAr: 'الكتلة المستقرة عند تحقق معيار الإيقاف (تغير < 1 mg خلال 50 ثانية).',
          scientificMeaningEn: 'Equilibrium dry mass at shut-off criterion (< 1 mg / 50 s).',
          impactOnResultAr: 'فرط الحرارة قد يفحم المواد العضوية فيخفض Wf ويعطي رطوبة كاذبة.',
          impactOnResultEn: 'Excessive drying temperature decomposes excipients and skews %LOD.',
          isControllable: true,
          defaultValue: 4.78,
          min: 4.0,
          max: 5.0,
          step: 0.02,
        },
      ],
      calculator: {
        resultSymbol: '%LOD',
        resultLabelAr: 'نسبة الفقد بالتجفيف',
        resultLabelEn: 'Loss on Drying',
        resultUnit: '% w/w',
        decimals: 2,
        formulaKey: 'moisture_lod_percent',
        gaugeMin: 0,
        gaugeMax: 15,
        passRule: {
          type: 'lte',
          max: 5.0,
          passTextAr: 'محتوى الرطوبة ضمن المواصفة الدوائية النموذجية للأقراص/السواغات (≤ 5.0%)',
          passTextEn: 'USP <731> Pass — Moisture content within typical spec (≤ 5.0%)',
          failTextAr: 'رطوبة مرتفعة (> 5.0%) — خطر تميؤ المادة الفعالة وتدهور الثبات',
          failTextEn: 'Elevated moisture (> 5.0%) — Hydrolysis & caking risk',
          standardRef: 'USP <731> Typical Granulation Spec: ≤ 5.0% w/w',
        },
      },
    },
  ],
  generic_gravimetric_diluter: [
    {
      id: 'gravimetric_dilution_factor',
      titleAr: 'معادلة معامل التخفيف الوزني الدقيق (USP <1251>)',
      titleEn: 'Gravimetric Dilution Factor (DFw/w)',
      compendialRef: 'USP <1251> / ISO 17025',
      summaryAr:
        'تستبدل القياس الحجمي المعرض لتمدد المذيبات بالوزن المباشر للمذاب والمذيب لتقليص خطأ التحضير إلى < 0.05%.',
      summaryEn:
        'Eliminates thermal solvent expansion errors by calculating exact dilution ratios from net weighed masses.',
      lhs: [v('df', 'DF', 'grav')],
      rhs: [frac([v('m_sample', 'm', 'samp'), op('+'), v('m_solvent', 'm', 'solv')], [v('m_sample', 'm', 'samp')])],
      variables: [
        {
          id: 'm_sample',
          symbol: 'm',
          sub: 'samp',
          nameAr: 'وزن العينة الصافي',
          nameEn: 'Net Sample Mass',
          unit: 'g',
          scientificMeaningAr: 'كتلة العينة أو المحلول المركّز المضاف قبل ضخ المذيب.',
          scientificMeaningEn: 'Actual mass of sample dispensed into tared flask.',
          impactOnResultAr: 'لا يتطلب الوصول لقيمة مستهدفة حرفية لأن النظام يضبط المذيب تلقائياً.',
          impactOnResultEn: 'Dosing controller dynamically adjusts solvent mass to hit target DF.',
          isControllable: true,
          defaultValue: 1.0,
          min: 0.2,
          max: 5.0,
          step: 0.1,
        },
        {
          id: 'm_solvent',
          symbol: 'm',
          sub: 'solv',
          nameAr: 'وزن المذيب المضاف آلياً',
          nameEn: 'Dispensed Solvent Mass',
          unit: 'g',
          scientificMeaningAr: 'كتلة المذيب التي تضخها المضخة الحلقية المغلقة للوصول لمعامل التخفيف.',
          scientificMeaningEn: 'Mass of diluent pumped by gravimetric feedback loop.',
          impactOnResultAr: 'تجنب تماماً أخطاء الماصات الحجمية والمنيسكوس (Meniscus).',
          impactOnResultEn: 'Removes volumetric meniscus and temperature error.',
          isControllable: true,
          defaultValue: 9.0,
          min: 1.0,
          max: 50.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'DF',
        resultLabelAr: 'معامل التخفيف الوزني الفعلي',
        resultLabelEn: 'Exact Dilution Factor',
        resultUnit: '× (w/w)',
        decimals: 3,
        formulaKey: 'gravimetric_dilution_ratio',
        gaugeMin: 1,
        gaugeMax: 30,
        passRule: {
          type: 'range',
          min: 2.0,
          max: 25.0,
          passTextAr: 'تحضير وزني عالي الدقة — معامل تخفيف مثالي لتقليل انتشار الخطأ',
          passTextEn: 'Optimal single-step gravimetric dilution factor (2× – 25×)',
          failTextAr: 'معامل تخفيف خارج النطاق الأمثل لخطوة واحدة (يفضل تخفيف متسلسل)',
          failTextEn: 'Use serial dilution or adjust sample mass to optimize uncertainty',
          standardRef: 'USP <1251> Gravimetric Preparation Accuracy',
        },
      },
    },
  ],
  generic_calibration_weights: [
    {
      id: 'oiml_mpe_budget',
      titleAr: 'معادلة استهلاك الخطأ الأقصى المسموح لعيار OIML R111',
      titleEn: 'OIML R111 E2 Weight MPE Budget Check',
      compendialRef: 'OIML R111-1 / ASTM E617',
      summaryAr:
        'تقارن انحراف قراءة الميزان عن القيمة الاسمية للعيار المرجعي مع الحد الأقصى للخطأ المسموح (MPE) لاعتماد المعايرة اليومية.',
      summaryEn:
        'Evaluates balance deviation against OIML Class E2 Maximum Permissible Error bounds.',
      lhs: [v('mpe_pct', '%MPE')],
      rhs: [frac([grp([op('|'), v('diff_mg', 'Δm'), op('|')]), op('×'), n('100')], [v('mpe_lim', 'MPE', 'E2')])],
      variables: [
        {
          id: 'diff_mg',
          symbol: 'Δm',
          nameAr: 'انحراف القراءة عن القيمة الاسمية',
          nameEn: 'Measured Mass Deviation',
          unit: 'mg',
          scientificMeaningAr: 'الفرق المطلق بين قراءة الميزان والقيمة الشهادية للعيار المصححة بالطفو.',
          scientificMeaningEn: 'Absolute error between readout and certified conventional mass.',
          impactOnResultAr: 'بصمات الأصابع أو الغبار على العيار ترفع Δm وتفسد شهادة المعايرة.',
          impactOnResultEn: 'Fingerprints or dust on weights cause immediate calibration failure.',
          isControllable: true,
          defaultValue: 0.08,
          min: 0.0,
          max: 0.4,
          step: 0.01,
        },
        {
          id: 'nominal_g',
          symbol: 'M',
          sub: 'nom',
          nameAr: 'الكتلة الاسمية للعيار القياسي',
          nameEn: 'Nominal Weight Mass',
          unit: 'g',
          scientificMeaningAr: 'قيمة العيار الفولاذي غير المغناطيسي المستخدم في الاختبار اليومي.',
          scientificMeaningEn: 'Nominal value of OIML E2 stainless steel reference weight.',
          impactOnResultAr: 'كلما كبرت الكتلة الاسمية زادت سماحية MPE المطلقة بالمليغرام.',
          impactOnResultEn: 'Absolute MPE tolerance scales with nominal mass.',
          isControllable: true,
          defaultValue: 100,
          min: 10,
          max: 200,
          step: 10,
        },
      ],
      calculator: {
        resultSymbol: '%MPE',
        resultLabelAr: 'نسبة استهلاك حدود الخطأ المسموح',
        resultLabelEn: 'OIML MPE Budget Used',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'weight_oiml_mpe',
        gaugeMin: 0,
        gaugeMax: 150,
        passRule: {
          type: 'lte',
          max: 100,
          passTextAr: 'الميزان ضمن حدود دقة الفئة E2 (≤ 100% MPE)',
          passTextEn: 'OIML R111 Pass — Balance accuracy within Class E2 MPE',
          failTextAr: 'تجاوز حد الخطأ المسموح (> 100% MPE) — يلزم ضبط داخلي أو صيانة',
          failTextEn: 'Exceeds Class E2 MPE (> 100%) — Perform internal adjustment',
          standardRef: 'OIML R111-1 Class E2 MPE Verification',
        },
      },
    },
  ],

  // 5. PH, CONDUCTIVITY & ELECTROCHEMISTRY
  generic_ph_meter: [
    {
      id: 'nernst_ph_equation',
      titleAr: 'معادلة نرنست للجهد الكهروكيميائي للأس الهيدروجيني (USP <791>)',
      titleEn: 'Nernst Equation for Glass pH Electrode',
      compendialRef: 'USP <791> / EP 2.2.3',
      summaryAr:
        'تحسب الجهد الملي فولتي الناتج عن اختلاف فعالية أيونات الهيدروجين عبر الغشاء الزجاجي الحساس مع تصحيح درجة الحرارة المطلقة بالكلفن.',
      summaryEn:
        'Determines electrode millivolt response across the pH-sensitive glass membrane with thermodynamic temperature compensation.',
      lhs: [v('E', 'E')],
      rhs: [
        v('e0', 'E', '0'),
        op('+'),
        frac([n('2.303'), op('·'), v('R', 'R'), op('·'), v('temp_k', 'T')], [v('n_val', 'n'), op('·'), v('F', 'F')]),
        op('·'),
        grp([n('7.00'), op('−'), v('ph_val', 'pH')]),
      ],
      variables: [
        {
          id: 'ph_val',
          symbol: 'pH',
          nameAr: 'الرقم الهيدروجيني للمحلول',
          nameEn: 'Solution pH Value',
          unit: 'pH Units',
          scientificMeaningAr: 'اللوغاريتم السالب لفعالية أيونات الهيدرونيوم −log₁₀(aH+).',
          scientificMeaningEn: 'Negative decadic logarithm of hydrogen ion activity.',
          impactOnResultAr: 'تبتعد قراءة pH عن 7.00 فينتج جهد بمقدار ±59.16 mV لكل وحدة pH عند 25°C.',
          impactOnResultEn: 'Each pH unit shift from pH 7 generates ±59.16 mV at 25 °C.',
          isControllable: true,
          defaultValue: 4.01,
          min: 1.0,
          max: 13.0,
          step: 0.1,
        },
        {
          id: 'temp_c',
          symbol: 'T',
          nameAr: 'درجة حرارة المحلول (ATC)',
          nameEn: 'Solution Temperature',
          unit: '°C',
          scientificMeaningAr: 'درجة الحرارة المقاسة بمسبار Pt1000 لتعديل ميل نرنست.',
          scientificMeaningEn: 'Fluid temperature compensating the Nernstian slope factor.',
          impactOnResultAr: 'كل تغير حراري يغير الميل بنحو 0.198 mV/(pH·°C).',
          impactOnResultEn: 'Temperature rises steepen the mV/pH Nernst slope linearly.',
          isControllable: true,
          defaultValue: 25.0,
          min: 5.0,
          max: 60.0,
          step: 1.0,
        },
        {
          id: 'e0',
          symbol: 'E',
          sub: '0',
          nameAr: 'جهد عدم التماثل الصفري (Offset at pH 7)',
          nameEn: 'Zero-Point Offset Potential',
          unit: 'mV',
          scientificMeaningAr: 'الجهد المتبقي عند pH 7.00؛ يجب أن يقع ضمن ±30 mV للقطب السليم.',
          scientificMeaningEn: 'Electrode asymmetry potential at pH 7.00 (spec ±30 mV).',
          impactOnResultAr: 'انحراف E0 عن ±30 mV يشير لانسداد الوصلة أو شيخوخة القطب الداخلي.',
          impactOnResultEn: 'Offset beyond ±30 mV signals clogged junction or aged Ag/AgCl.',
          isControllable: true,
          defaultValue: 0.0,
          min: -35.0,
          max: 35.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'E',
        resultLabelAr: 'الجهد الكهروكيميائي النظري للقطب',
        resultLabelEn: 'Expected Electrode Potential',
        resultUnit: 'mV',
        decimals: 1,
        formulaKey: 'nernst_ph_slope',
        gaugeMin: -420,
        gaugeMax: 420,
        passRule: {
          type: 'range',
          min: -380,
          max: 380,
          passTextAr: 'استجابة نرنست مثالية — القطب في حالة استقرار ضمن نطاق USP <791>',
          passTextEn: 'USP <791> Pass — Ideal Nernstian mV potential response',
          failTextAr: 'جهد متطرف عند الحدود الطرفية للمحلول — يوصى بتجديد إلكتروليت KCl',
          failTextEn: 'Extreme mV potential — verify alkaline error / reference junction',
          standardRef: 'USP <791> Theoretical Slope: 59.16 mV/pH at 25°C',
        },
      },
    },
  ],
  generic_conductivity_meter: [
    {
      id: 'specific_conductivity_usp645',
      titleAr: 'معادلة التوصيلية الكهربائية النوعية المصححة حرارياً (USP <645>)',
      titleEn: 'Temperature-Compensated Specific Conductivity',
      compendialRef: 'USP <645> / EP 2.2.38',
      summaryAr:
        'تحول المواصلة المقاسة عبر ثابت الخلية إلى توصيلية نوعية (µS/cm) مع إلغاء أثر التغير الحراري عند 25.0°C لفحص نقاوة المياه الدوائية.',
      summaryEn:
        'Converts raw conductance using cell constant K and applies 2%/°C thermal compensation for Purified Water/WFI checks.',
      lhs: [v('kappa', 'κ', '25°C')],
      rhs: [
        frac([v('cond_g', 'G'), op('·'), v('k_cell', 'K', 'cell')], [n('1'), op('+'), n('0.02'), op('·'), grp([v('temp_c', 'T'), op('−'), n('25')])]),
      ],
      variables: [
        {
          id: 'cond_g',
          symbol: 'G',
          nameAr: 'المواصلة الكهربائية المقاسة',
          nameEn: 'Measured Conductance',
          unit: 'µS',
          scientificMeaningAr: 'مقلوب المقاومة الكهربائية المقاسة بين قطبي البلاتين/التيتانيوم.',
          scientificMeaningEn: 'Reciprocal electrical resistance measured across electrode plates.',
          impactOnResultAr: 'تزيد فوراً بذوبان ثاني أكسيد الكربون الجوي CO2 أو أي أيونات شوائب.',
          impactOnResultEn: 'Dissolved atmospheric CO2 rapidly elevates water conductance.',
          isControllable: true,
          defaultValue: 1.15,
          min: 0.05,
          max: 3.5,
          step: 0.05,
        },
        {
          id: 'k_cell',
          symbol: 'K',
          sub: 'cell',
          nameAr: 'ثابت خلية التوصيلية',
          nameEn: 'Conductivity Cell Constant',
          unit: 'cm⁻¹',
          scientificMeaningAr: 'النسبة الهندسية L/A للمسافة بين الصفيحتين إلى مساحتهما (0.01 أو 0.1 للمياه فائقة النقاوة).',
          scientificMeaningEn: 'Geometric ratio L/A (0.01 or 0.1 cm⁻¹ for low-conductivity water).',
          impactOnResultAr: 'اختيار ثابت خلية غير معاير يضرب النتيجة بخطأ نظامي بنسبة مئوية مباشرة.',
          impactOnResultEn: 'Uncalibrated cell constant causes proportional systematic error.',
          isControllable: true,
          defaultValue: 1.0,
          min: 0.1,
          max: 1.5,
          step: 0.1,
        },
        {
          id: 'temp_c',
          symbol: 'T',
          nameAr: 'درجة حرارة العينة المائية',
          nameEn: 'Sample Temperature',
          unit: '°C',
          scientificMeaningAr: 'ملاحظة دستور الأدوية USP <645>: المرحلة 1 تقاس غير مصححة حرارياً أولاً.',
          scientificMeaningEn: 'Fluid temperature; Note USP <645> Stage 1 evaluates uncompensated κ.',
          impactOnResultAr: 'الحرارة تسرّع حركة الأيونات وترفع القراءة بنحو 2% لكل درجة مئوية.',
          impactOnResultEn: 'Higher temperature accelerates ion mobility (~2% per °C).',
          isControllable: true,
          defaultValue: 25.0,
          min: 10.0,
          max: 45.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'κ',
        resultSub: '25°C',
        resultLabelAr: 'التوصيلية النوعية عند 25°C',
        resultLabelEn: 'Specific Conductivity',
        resultUnit: 'µS/cm',
        decimals: 3,
        formulaKey: 'conductivity_specific',
        gaugeMin: 0,
        gaugeMax: 3.0,
        passRule: {
          type: 'lte',
          max: 1.3,
          passTextAr: 'مطابق للماء النقي ومياه الحقن (USP <645> Stage 1 ≤ 1.30 µS/cm at 25°C)',
          passTextEn: 'USP <645> Pass — Purified Water / WFI Spec (≤ 1.30 µS/cm)',
          failTextAr: 'تجاوز الحد الدستوري 1.30 µS/cm — انتقل لفحص المرحلة 2 (موازنة CO2 عند 25°C)',
          failTextEn: 'Exceeds Stage 1 (1.30 µS/cm) — Proceed to Stage 2 equilibration',
          standardRef: 'USP <645> Limit at 25°C: ≤ 1.3 µS/cm',
        },
      },
    },
  ],
  generic_ise_meter: [
    {
      id: 'nikolsky_eisenman_ise',
      titleAr: 'معادلة نيكولسكي-أيزنمان للأقطاب الانتقائية للأيونات (ISE)',
      titleEn: 'Nikolsky–Eisenman Ion-Selective Equation',
      compendialRef: 'USP <791> / IUPAC ISE',
      summaryAr:
        'تصف جهد القطب الانتقائي استجابة لتركيز الأيون المستهدف مع إدخال معامل الانتقائية للأيونات المتداخلة في مصفوفة العينة.',
      summaryEn:
        'Models ISE potential taking into account target analyte activity and interfering co-ion selectivity coefficient.',
      lhs: [v('delta_e', 'ΔE')],
      rhs: [
        v('slope', 'S'),
        op('·'),
        fn('log₁₀', [v('c_ion', 'C', 'A'), op('+'), v('k_sel', 'k', 'A,B'), op('·'), v('c_int', 'C', 'B')]),
      ],
      variables: [
        {
          id: 'c_ion',
          symbol: 'C',
          sub: 'A',
          nameAr: 'تركيز الأيون المستهدف (مثل F⁻ أو Ca²⁺)',
          nameEn: 'Target Ion Concentration',
          unit: 'mg/L',
          scientificMeaningAr: 'تركيز الأيون المراد قياسه بضبط القوة الأيونية بمحلول TISAB.',
          scientificMeaningEn: 'Primary analyte ion concentration buffered with TISAB.',
          impactOnResultAr: 'علاقة لوغاريتمية؛ مضاعفة التركيز 10 مرات تضيف 59.2/z ملي فولت.',
          impactOnResultEn: 'Tenfold concentration rise shifts potential by 59.2/z mV.',
          isControllable: true,
          defaultValue: 10.0,
          min: 0.5,
          max: 100.0,
          step: 0.5,
        },
        {
          id: 'slope',
          symbol: 'S',
          nameAr: 'ميل استجابة القطب الانتقائي',
          nameEn: 'Electrode Decade Slope',
          unit: 'mV/decade',
          scientificMeaningAr: 'نموذجياً 54–60 mV للأيونات أحادية الشحنة و27–30 mV للثنائية.',
          scientificMeaningEn: 'Typical 54–60 mV/decade (monovalent) or 27–30 mV (divalent).',
          impactOnResultAr: 'هبوط الميل تحت 54 mV يستدعي صقل بلورة اللانثانوم أو استبدال الغشاء.',
          impactOnResultEn: 'Slope < 54 mV warrants crystal polishing or membrane refresh.',
          isControllable: true,
          defaultValue: 58.2,
          min: 25.0,
          max: 62.0,
          step: 0.5,
        },
        {
          id: 'c_int',
          symbol: 'C',
          sub: 'B',
          nameAr: 'تركيز الأيون المتداخل',
          nameEn: 'Interfering Ion Concentration',
          unit: 'mg/L',
          scientificMeaningAr: 'تركيز أيون منافس في العينة (مثل OH⁻ عند قياس F⁻).',
          scientificMeaningEn: 'Co-existing competing ion concentration in sample matrix.',
          impactOnResultAr: 'يعطي خطأ موجباً إذا زاد جداء k·CB عن تركيز الأيون الرئيسي.',
          impactOnResultEn: 'Causes positive bias when selectivity-weighted CB is significant.',
          isControllable: true,
          defaultValue: 5.0,
          min: 0.0,
          max: 50.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'ΔE',
        resultLabelAr: 'الاستجابة اللوغاريتمية للقطب الانتقائي',
        resultLabelEn: 'Predicted ISE Response',
        resultUnit: 'mV',
        decimals: 1,
        formulaKey: 'ise_nikolsky',
        gaugeMin: -20,
        gaugeMax: 140,
        passRule: {
          type: 'range',
          min: 10,
          max: 130,
          passTextAr: 'ضمن النطاق الخطي المثالي للقطب الانتقائي (Linear Nernstian Range)',
          passTextEn: 'Optimal Linear Nernstian Detection Band',
          failTextAr: 'قريب من حد الكشف السفلي أو تشبع التداخل — أضف منظم TISAB',
          failTextEn: 'Near detection limit / matrix interference — add TISAB adjuster',
          standardRef: 'IUPAC Selectivity & Linear Response Range',
        },
      },
    },
  ],
  generic_toc_analyzer: [
    {
      id: 'toc_difference_usp643',
      titleAr: 'معادلة الكربون العضوي الكلي (USP <643> TOC = TC − IC)',
      titleEn: 'Total Organic Carbon Mass Balance (USP <643>)',
      compendialRef: 'USP <643> / EP 2.2.44',
      summaryAr:
        'تحسب الكربون العضوي الكلي بطرح الكربون غير العضوي (الكربونات وCO2 المذاب) من الكربون الكلي الناتج بعد الأكسدة الضوئية/الكيميائية.',
      summaryEn:
        'Determines Total Organic Carbon by subtracting Inorganic Carbon from oxidized Total Carbon in pharmaceutical water.',
      lhs: [v('toc', 'TOC')],
      rhs: [v('tc', 'TC'), op('−'), v('ic', 'IC')],
      variables: [
        {
          id: 'tc',
          symbol: 'TC',
          nameAr: 'الكربون الكلي المقاس بعد الأكسدة UV',
          nameEn: 'Total Oxidized Carbon',
          unit: 'ppb',
          scientificMeaningAr: 'مجموع الكربون الناتج عن الأكسدة التامة بأشعة UV 185 nm والبيرسلفات.',
          scientificMeaningEn: 'Total CO2 measured after UV 185 nm / persulfate oxidation.',
          impactOnResultAr: 'تلف مصباح الأشعة فوق البنفسجية يترك جزءاً من المواد العضوية دون أكسدة فينخفض TC.',
          impactOnResultEn: 'Degraded UV lamp leads to incomplete oxidation and under-reported TOC.',
          isControllable: true,
          defaultValue: 380,
          min: 50,
          max: 1200,
          step: 10,
        },
        {
          id: 'ic',
          symbol: 'IC',
          nameAr: 'الكربون غير العضوي (البيكربونات)',
          nameEn: 'Inorganic Carbon',
          unit: 'ppb',
          scientificMeaningAr: 'تركيز ثاني أكسيد الكربون المذاب وأيونات الكربونات المقاسة بالتحميض.',
          scientificMeaningEn: 'Carbonates & dissolved CO2 released prior to UV oxidation.',
          impactOnResultAr: 'أي تسرب في مضخة الحمض يربك فصل IC ويحدث خطأً في TOC الصافي.',
          impactOnResultEn: 'Inaccurate IC subtraction distorts true organic impurity readout.',
          isControllable: true,
          defaultValue: 95,
          min: 10,
          max: 500,
          step: 5,
        },
      ],
      calculator: {
        resultSymbol: 'TOC',
        resultLabelAr: 'تركيز الكربون العضوي الكلي الصافي',
        resultLabelEn: 'Net Total Organic Carbon',
        resultUnit: 'ppb (µg C/L)',
        decimals: 0,
        formulaKey: 'toc_ppb',
        gaugeMin: 0,
        gaugeMax: 1000,
        passRule: {
          type: 'lte',
          max: 500,
          passTextAr: 'مطابق لدستور الأدوية USP <643> لمياه النقاوة ومياه الحقن (TOC ≤ 500 ppb)',
          passTextEn: 'USP <643> Pass — Complies with 500 ppb Pharmacopeial Limit',
          failTextAr: 'تجاوز حد الـ 500 ppb — تحقق من نمو البايوفيلم أو استهلاك مرشح الراتنج',
          failTextEn: 'OOS (> 500 ppb) — Inspect water loop for biofilm or resin exhaustion',
          standardRef: 'USP <643> Compendial Limit: ≤ 500 ppb',
        },
      },
    },
  ],
  generic_dissolved_oxygen_meter: [
    {
      id: 'henry_dissolved_oxygen',
      titleAr: 'قانون هنري لذوبانية الأكسجين المذاب (DO Saturation)',
      titleEn: 'Henry’s Law for Dissolved Oxygen Concentration',
      compendialRef: 'ISO 5814 / Standard Methods 4500-O',
      summaryAr:
        'يربط تركيز الأكسجين المذاب في السائل بضغطه الجزئي في الطور الغازي وثابت هنري المعتمد على الحرارة والملوحة.',
      summaryEn:
        'Relates equilibrium dissolved oxygen concentration directly to oxygen partial pressure via Henry’s temperature-dependent constant.',
      lhs: [v('do_conc', '[O₂]')],
      rhs: [v('kh', 'K', 'H(T)'), op('·'), v('po2', 'P', 'O₂')],
      variables: [
        {
          id: 'po2',
          symbol: 'P',
          sub: 'O₂',
          nameAr: 'الضغط الجزئي للأكسجين الجوي',
          nameEn: 'Oxygen Partial Pressure',
          unit: 'kPa',
          scientificMeaningAr: 'حصة الأكسجين (20.95%) من الضغط الجوي المحلي (≈ 21.2 kPa عند سطح البحر).',
          scientificMeaningEn: 'Atmospheric O2 partial pressure (~21.2 kPa at 1 atm sea level).',
          impactOnResultAr: 'تعديل الضغط الجوي والارتفاع عن سطح البحر أساسي عند المعايرة في الهواء المشبع.',
          impactOnResultEn: 'Barometric compensation is mandatory during 100% air calibration.',
          isControllable: true,
          defaultValue: 20.9,
          min: 10.0,
          max: 25.0,
          step: 0.2,
        },
        {
          id: 'kh',
          symbol: 'K',
          sub: 'H(T)',
          nameAr: 'ثابت ذوبانية هنري للأكسجين في الماء',
          nameEn: 'Henry Solubility Constant',
          unit: 'mg/(L·kPa)',
          scientificMeaningAr: 'معامل يبلغ ~0.405 mg/(L·kPa) عند 25°C وينخفض مع ارتفاع الحرارة أو الملوحة.',
          scientificMeaningEn: 'Thermal solubility factor (~0.405 at 25 °C; drops as T rises).',
          impactOnResultAr: 'ارتفاع حرارة الماء يطرد الأكسجين المذاب ويخفض قيمة التشبع.',
          impactOnResultEn: 'Warmer water holds less dissolved oxygen at saturation.',
          isControllable: true,
          defaultValue: 0.405,
          min: 0.3,
          max: 0.55,
          step: 0.005,
        },
      ],
      calculator: {
        resultSymbol: '[O₂]',
        resultLabelAr: 'تركيز الأكسجين المذاب النظري',
        resultLabelEn: 'Equilibrium Dissolved Oxygen',
        resultUnit: 'mg/L (ppm)',
        decimals: 2,
        formulaKey: 'do_henry_saturation',
        gaugeMin: 0,
        gaugeMax: 14,
        passRule: {
          type: 'range',
          min: 6.5,
          max: 11.5,
          passTextAr: 'ضمن نطاق التشبع المرجعي لمياه المعايرة النظيفة (6.5 – 11.5 mg/L)',
          passTextEn: 'ISO 5814 Pass — Normal atmospheric saturation range',
          failTextAr: 'انحراف خارج نطاق التشبع — تحقق من سلامة غشاء/غطاء الفلورسنت',
          failTextEn: 'Abnormal DO saturation — inspect optical cap / electrolyte',
          standardRef: 'ISO 5814 Saturation at 25°C/1 atm: 8.26 mg/L',
        },
      },
    },
  ],
  generic_thermostatic_water_bath: [
    {
      id: 'pid_thermal_stability_bath',
      titleAr: 'معادلة انحراف الاتزان الحراري الدقيق (PID Thermostability)',
      titleEn: 'Thermostatic Bath Thermal Deviation (|T_meas − T_set|)',
      compendialRef: 'USP <791> / USP <645> / DIN 12876',
      summaryAr:
        'تقيس الانحراف اللحظي لحوض الماء الحراري عن نقطة الضبط المرجعية (25.00°C أو 37.00°C) لضمان إلغاء خطأ نرنست وحركية الأنزيمات.',
      summaryEn:
        'Evaluates absolute thermal stability offset relative to setpoint for pH, conductivity, and viscometry calibrations.',
      lhs: [v('delta_t', '|ΔT|')],
      rhs: [op('|'), v('t_meas', 'T', 'meas'), op('−'), v('t_set', 'T', 'set'), op('|')],
      variables: [
        {
          id: 't_meas',
          symbol: 'T',
          sub: 'meas',
          nameAr: 'درجة الحرارة الفعلية بالحوض',
          nameEn: 'Measured Bath Temperature',
          unit: '°C',
          scientificMeaningAr: 'القراءة الموثقة عبر مسبار بلاتيني مرجعي Pt100 معاير في وسط الحوض.',
          scientificMeaningEn: 'Calibrated Pt100 reference thermometer readout.',
          impactOnResultAr: 'توقف المضخة الدوارة يسبب تدرجاً طبقياً في الحرارة يتجاوز 0.5°C.',
          impactOnResultEn: 'Circulation failure generates thermal stratification gradients.',
          isControllable: true,
          defaultValue: 25.02,
          min: 24.8,
          max: 25.2,
          step: 0.01,
        },
        {
          id: 't_set',
          symbol: 'T',
          sub: 'set',
          nameAr: 'درجة الحرارة المرجعية المستهدفة',
          nameEn: 'Target Calibration Setpoint',
          unit: '°C',
          scientificMeaningAr: 'نقطة الضبط الدستورية المحددة (25.00°C للمعايرة أو 37.00°C للانحلال).',
          scientificMeaningEn: 'Compendial setpoint (25.00 °C reference or 37.00 °C).',
          impactOnResultAr: 'ثبات الفرق تحت ±0.05°C ضروري لدقة فحص اللزوجة والتوصيلية.',
          impactOnResultEn: 'Tight control ≤ ±0.05 °C protects viscometry & USP <645>.',
          isControllable: true,
          defaultValue: 25.0,
          min: 24.9,
          max: 25.1,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: '|ΔT|',
        resultLabelAr: 'الانحراف الحراري عن المرجع',
        resultLabelEn: 'Thermal Stability Offset',
        resultUnit: '°C',
        decimals: 3,
        formulaKey: 'water_bath_pid_error',
        gaugeMin: 0,
        gaugeMax: 0.2,
        passRule: {
          type: 'lte',
          max: 0.05,
          passTextAr: 'اتزان حراري فائق الدقة مطابق لمعايير DIN 12876 و USP (|ΔT| ≤ 0.05°C)',
          passTextEn: 'DIN 12876 Pass — Precision PID stability (|ΔT| ≤ 0.05 °C)',
          failTextAr: 'انحراف حراري زائد (> 0.05°C) — افحص مضخة التدوير أو مستوى الماء',
          failTextEn: 'Stability drift (> 0.05 °C) — Inspect circulation impeller & PID tune',
          standardRef: 'DIN 12876 Class III Stability: ≤ ±0.05°C',
        },
      },
    },
  ],

  // 6. TITRATION
  generic_karl_fischer_titrator: [
    {
      id: 'kf_volumetric_water',
      titleAr: 'معادلة تعيين نسبة الرطوبة بمعايرة كارل فيشر الحجمية (USP <921>)',
      titleEn: 'Karl Fischer Volumetric Water Content (USP <921>)',
      compendialRef: 'USP <921> Method Ia / EP 2.5.12',
      summaryAr:
        'تحسب المحتوى المائي المئوي من حجم كاشف اليود-ثنائي أكسيد الكبريت المستهلك ومعامل معايرته الحقيقي المحدث يومياً.',
      summaryEn:
        'Quantifies trace water (% w/w) from KF titrant volume consumed and daily standardized water equivalence factor.',
      lhs: [v('h2o_pct', '%H₂O')],
      rhs: [
        frac([v('v_kf', 'V', 'KF'), op('·'), v('f_kf', 'F', 'KF')], [v('m_sample', 'm'), op('·'), n('10')]),
      ],
      variables: [
        {
          id: 'v_kf',
          symbol: 'V',
          sub: 'KF',
          nameAr: 'حجم كاشف كارل فيشر المستهلك',
          nameEn: 'KF Titrant Volume',
          unit: 'mL',
          scientificMeaningAr: 'الحجم الدقيق المحقون من السحاحة الآلية حتى ثبات إشارة القطب البلاتيني المزدوج.',
          scientificMeaningEn: 'Precise titrant dispensed to reach bi-amperometric endpoint.',
          impactOnResultAr: 'تسرب رطوبة الجو لداخل الخلية يرفع VKF بمقدار خطأ الانجراف (Drift).',
          impactOnResultEn: 'Moisture ingress through worn septa inflates V_KF and background drift.',
          isControllable: true,
          defaultValue: 3.45,
          min: 0.2,
          max: 12.0,
          step: 0.1,
        },
        {
          id: 'f_kf',
          symbol: 'F',
          sub: 'KF',
          nameAr: 'معامل معايرة الكاشف (Titer)',
          nameEn: 'Titrant Equivalence Factor',
          unit: 'mg H₂O/mL',
          scientificMeaningAr: 'كمية الماء المكافئة لكل 1 mL من الكاشف (تعاير بمعيار طرطرات الصوديوم ثنائي الهيدرات).',
          scientificMeaningEn: 'Mass of water neutralized per mL titrant (standardized daily).',
          impactOnResultAr: 'تراجع Titer مع تقادم الكاشف يجعل الاعتماد على قيمة قديمة يعطي أخطاءً جسيمة.',
          impactOnResultEn: 'Unstandardized old titer introduces proportional assay bias.',
          isControllable: true,
          defaultValue: 5.02,
          min: 1.0,
          max: 6.0,
          step: 0.05,
        },
        {
          id: 'm_sample',
          symbol: 'm',
          nameAr: 'وزن العينة الصافي',
          nameEn: 'Sample Weight',
          unit: 'g',
          scientificMeaningAr: 'كتلة المسحوق أو السائل المحقون والموزون بالفرق.',
          scientificMeaningEn: 'Net sample mass weighed by difference.',
          impactOnResultAr: 'يجب وزن كتلة كافية لاستهلاك 10–90% من حجم أسطوانة السحاحة.',
          impactOnResultEn: 'Too little mass amplifies burette step uncertainty.',
          isControllable: true,
          defaultValue: 1.25,
          min: 0.2,
          max: 3.0,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: '%H₂O',
        resultLabelAr: 'نسبة الماء الحقيقية بالعينة',
        resultLabelEn: 'Water Content (% w/w)',
        resultUnit: '% H₂O',
        decimals: 3,
        formulaKey: 'karl_fischer_water_pct',
        gaugeMin: 0,
        gaugeMax: 8,
        passRule: {
          type: 'lte',
          max: 3.5,
          passTextAr: 'محتوى مائي مقبول ضمن حدود المواصفة القياسية للمادة الفعالة (≤ 3.5%)',
          passTextEn: 'USP <921> Pass — Acceptable water content (≤ 3.5% w/w)',
          failTextAr: 'رطوبة مفرطة (> 3.5%) — خطر تفكك الاسترات أو فشل الثبات',
          failTextEn: 'Excess water (> 3.5% w/w) — Hydrolytic stability concern',
          standardRef: 'USP <921> Target Range: 0.05 – 3.5% w/w',
        },
      },
    },
  ],
  generic_potentiometric_titrator: [
    {
      id: 'potentiometric_assay_calc',
      titleAr: 'معادلة التعيين الكمي بالمعايرة الجهدية (% Assay - USP <541>)',
      titleEn: 'Potentiometric Assay Stoichiometry (% Purity)',
      compendialRef: 'USP <541> / EP 2.2.20',
      summaryAr:
        'تحول حجم نقطة التكافؤ المستنتج من المشتقة الأولى (dE/dV) إلى النسبة المئوية لنقاوة المادة الفعالة.',
      summaryEn:
        'Calculates active substance percentage purity from the potentiometric equivalence point inflection.',
      lhs: [v('assay', '%Assay')],
      rhs: [
        frac([v('v_eq', 'V', 'eq'), op('·'), v('conc', 'C'), op('·'), v('mw', 'M', 'w')], [v('m_sample', 'm')]),
        op('×'),
        n('100'),
      ],
      variables: [
        {
          id: 'v_eq',
          symbol: 'V',
          sub: 'eq',
          nameAr: 'حجم نقطة التكافؤ المشتق',
          nameEn: 'Equivalence Point Volume',
          unit: 'mL',
          scientificMeaningAr: 'الحجم عند ذروة المشتقة الأولى dE/dV لمنحنى الجهد-الحجم.',
          scientificMeaningEn: 'Volume at maximum first-derivative dE/dV inflection.',
          impactOnResultAr: 'تخلف الحساس الزجاجي أو وجود فقاعة في رأس السحاحة يزيح Veq.',
          impactOnResultEn: 'Bubbles in dosing tip shift Veq upward causing false high assay.',
          isControllable: true,
          defaultValue: 12.45,
          min: 8.0,
          max: 16.0,
          step: 0.05,
        },
        {
          id: 'conc',
          symbol: 'C',
          nameAr: 'المولارية الفعلية للمحلول المعاير',
          nameEn: 'Standardized Titrant Molarity',
          unit: 'mol/L',
          scientificMeaningAr: 'التركيز المولي المصحح بعامل المعايرة المرجعي (مثل 0.1 M NaOH أو HClO4).',
          scientificMeaningEn: 'Factor-corrected molarity of volumetric titrant.',
          impactOnResultAr: 'تغير تركيز القلوي بامتصاص CO2 يخفض C الفعلي ويزيف النتيجة.',
          impactOnResultEn: 'Carbonation reduces effective NaOH molarity.',
          isControllable: true,
          defaultValue: 0.1,
          min: 0.095,
          max: 0.105,
          step: 0.001,
        },
        {
          id: 'm_sample',
          symbol: 'm',
          nameAr: 'كتلة العينة الموزونة',
          nameEn: 'Weighed Sample Mass',
          unit: 'mg',
          scientificMeaningAr: 'وزن المادة المأخوذ بالملغرام على ميزان تحليلي.',
          scientificMeaningEn: 'Dry analytical sample mass in mg.',
          impactOnResultAr: 'تناسب عكسي مباشر في معادلة النقاوة.',
          impactOnResultEn: 'Denominator normalizing calculated mg analyte.',
          isControllable: true,
          defaultValue: 225.0,
          min: 180.0,
          max: 270.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: '%Assay',
        resultLabelAr: 'نقاوة العينة المحسوبة',
        resultLabelEn: 'Calculated Potentiometric Assay',
        resultUnit: '%',
        decimals: 2,
        formulaKey: 'potentiometric_assay_pct',
        gaugeMin: 90,
        gaugeMax: 105,
        passRule: {
          type: 'range',
          min: 98.0,
          max: 102.0,
          passTextAr: 'نقاوة المادة الفعالة مطابقة لدستور الأدوية (98.0% – 102.0%)',
          passTextEn: 'USP <541> Pass — API Purity within 98.0% – 102.0%',
          failTextAr: 'خارج حدود العيار الدستوري — تحقق من خلو إبر التوزيع من الفقاعات أو التبلور',
          failTextEn: 'OOS Assay — Inspect burette piston & standardize titrant factor',
          standardRef: 'USP Monograph API Assay: 98.0% – 102.0%',
        },
      },
    },
  ],
  generic_digital_burette: [
    {
      id: 'burette_iso8655_error',
      titleAr: 'معادلة الخطأ النظامي للمحقنة/السحاحة الرقمية (ISO 8655-3)',
      titleEn: 'Burette Systematic Volumetric Error (ISO 8655-3)',
      compendialRef: 'ISO 8655-3 / USP <31>',
      summaryAr:
        'تقارن الحجم الفعلي الموزون بالماء المقطر (المصحح بالكثافة) مع القراءة الرقمية الظاهرة على شاشة السحاحة.',
      summaryEn:
        'Evaluates systematic dispensing bias by comparing gravimetrically verified delivered volume against nominal digital readout.',
      lhs: [v('err', 'e', 'sys')],
      rhs: [frac([v('v_disp', 'V', 'real'), op('−'), v('v_nom', 'V', 'set')], [v('v_nom', 'V', 'set')]), op('×'), n('100')],
      variables: [
        {
          id: 'v_disp',
          symbol: 'V',
          sub: 'real',
          nameAr: 'الحجم الفعلي الموزون وزناً',
          nameEn: 'Gravimetric Delivered Volume',
          unit: 'mL',
          scientificMeaningAr: 'كتلة الماء الصافية مقسومة على كثافته عند حرارة الاختبار (مصحح بمعامل Z).',
          scientificMeaningEn: 'Water mass converted to true mL via temperature Z-factor.',
          impactOnResultAr: 'تآكل حاشية المكبس PTFE يسبب انحرافاً سالباً في Vreal.',
          impactOnResultEn: 'Worn PTFE piston seal leaks fluid yielding negative volume error.',
          isControllable: true,
          defaultValue: 25.03,
          min: 24.8,
          max: 25.2,
          step: 0.01,
        },
        {
          id: 'v_nom',
          symbol: 'V',
          sub: 'set',
          nameAr: 'الحجم الرقمي المعروض على الشاشة',
          nameEn: 'Nominal Readout Volume',
          unit: 'mL',
          scientificMeaningAr: 'القراءة المسجلة على عداد السحاحة الإلكترونية.',
          scientificMeaningEn: 'Digital volume readout set on burette display.',
          impactOnResultAr: 'أساس المقارنة الدستورية لفحص دقة التوزيع.',
          impactOnResultEn: 'Reference nominal target volume.',
        },
      ],
      calculator: {
        resultSymbol: 'e',
        resultSub: 'sys',
        resultLabelAr: 'الخطأ النسبي النظامي للسحاحة',
        resultLabelEn: 'Systematic Volume Error',
        resultUnit: '%',
        decimals: 2,
        formulaKey: 'burette_iso_error',
        gaugeMin: -0.5,
        gaugeMax: 0.5,
        passRule: {
          type: 'range',
          min: -0.2,
          max: 0.2,
          passTextAr: 'مطابق لمعيار ISO 8655-3 الفئة A (الخطأ النظامي ضمن ±0.20%)',
          passTextEn: 'ISO 8655-3 Class A Pass (Error within ±0.20%)',
          failTextAr: 'تجاوز حد السماحية الحجمية — أعد تصفير المكبس أو استبدل الحشية',
          failTextEn: 'Out of ISO 8655 tolerance — Bleed air & inspect piston seal',
          standardRef: 'ISO 8655-3 Burette Class A Limit: ±0.20%',
        },
      },
    },
  ],
  generic_conductometric_titrator: [
    {
      id: 'conductometric_molarity',
      titleAr: 'معادلة تعيين التركيز عند تقاطع التوصيلية (Conductometric Eq)',
      titleEn: 'Conductometric Equivalence Concentration',
      compendialRef: 'EP 2.2.38 / Analytical Electrochemistry',
      summaryAr:
        'تحدد تركيز الأحماض الضعيفة أو الأملاح غير الواضحة لونياً من تقاطع مستقيمي الهبوط والصعود في منحنى التوصيلية الكهربائية.',
      summaryEn:
        'Computes weak acid/base concentration from the V-shaped intersection point of conductance slopes.',
      lhs: [v('c_samp', 'C', 'samp')],
      rhs: [frac([v('c_titr', 'C', 'titr'), op('·'), v('v_eq', 'V', 'eq')], [v('v_samp', 'V', 'samp')])],
      variables: [
        {
          id: 'v_eq',
          symbol: 'V',
          sub: 'eq',
          nameAr: 'حجم تقاطع خطي التوصيلية',
          nameEn: 'Slope-Intersection Equivalence Vol',
          unit: 'mL',
          scientificMeaningAr: 'نقطة التقاء التغير الخطي للأيونات السريعة (H+/OH-) مع استقرار التكافؤ.',
          scientificMeaningEn: 'Sharp intersection of pre- and post-equivalence linear regressions.',
          impactOnResultAr: 'تجنب التخفيف المفرط بالحفاظ على تركيز المعاير ≥ 10 أضعاف تركيز العينة.',
          impactOnResultEn: 'Concentrated titrant keeps V-curve lines straight without dilution curvature.',
          isControllable: true,
          defaultValue: 8.4,
          min: 2.0,
          max: 20.0,
          step: 0.2,
        },
        {
          id: 'v_samp',
          symbol: 'V',
          sub: 'samp',
          nameAr: 'حجم العينة الابتدائي في الكأس',
          nameEn: 'Initial Sample Volume',
          unit: 'mL',
          scientificMeaningAr: 'حجم المحلول المقاس بماصة فئة A قبل الإضافة المائية لغمر الخلية.',
          scientificMeaningEn: 'Exact aliquot transferred by Class A volumetric pipette.',
          impactOnResultAr: 'يجب تغطية أقطاب الخلية بالكامل بماء منزوع الأيونات قبل البدء.',
          impactOnResultEn: 'Cell plates must remain fully submerged for stable conductance.',
          isControllable: true,
          defaultValue: 50.0,
          min: 20.0,
          max: 100.0,
          step: 5.0,
        },
        {
          id: 'c_titr',
          symbol: 'C',
          sub: 'titr',
          nameAr: 'تركيز المعاير القياسي',
          nameEn: 'Standard Titrant Concentration',
          unit: 'mol/L',
          scientificMeaningAr: 'تركيز القاعدة أو الحمض المعاير المضاف بالخطوات التلقائية.',
          scientificMeaningEn: 'Normalized concentration of strong electrolyte titrant.',
          impactOnResultAr: 'تناسب طردي مع تركيز العينة.',
          impactOnResultEn: 'Directly scales calculated sample molarity.',
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'samp',
        resultLabelAr: 'التركيز المولي للعينة',
        resultLabelEn: 'Sample Molarity',
        resultUnit: 'mol/L',
        decimals: 4,
        formulaKey: 'conductometric_eq',
        gaugeMin: 0,
        gaugeMax: 0.08,
        passRule: {
          type: 'range',
          min: 0.005,
          max: 0.05,
          passTextAr: 'نسبة تركيز مثالية تحقق زوايا تقاطع توصيلية حادة وواضحة',
          passTextEn: 'Sharp V-intersection achieved within optimal molarity window',
          failTextAr: 'حجم غير متوازن قد يسبب انحناء منحنى التخفيف عند التكافؤ',
          failTextEn: 'Dilution curvature risk — adjust aliquot or titrant strength',
          standardRef: 'Linear Extrapolation Requirement: C_titrant ≥ 10·C_sample',
        },
      },
    },
  ],
  generic_kf_oven: [
    {
      id: 'kf_oven_net_moisture',
      titleAr: 'معادلة استخلاص الرطوبة بفرن كارل فيشر الغازي (USP <921>)',
      titleEn: 'KF Coulometric Oven Net Moisture Calculation',
      compendialRef: 'USP <921> Method Ic',
      summaryAr:
        'تحسب الرطوبة المحررة حرارياً عبر تيار الغاز الناقل الجاف مع طرح شاهد القارورة الفارغة المغلقة بالسبتا.',
      summaryEn:
        'Computes net moisture evaporated in the headspace oven after subtracting empty vial blank water (µg).',
      lhs: [v('h2o_net', '%H₂O')],
      rhs: [
        frac([v('h2o_tot', 'm', 'H₂O,tot'), op('−'), v('h2o_blk', 'm', 'blank')], [v('m_samp', 'm', 'samp'), op('×'), n('10⁴')]),
      ],
      variables: [
        {
          id: 'h2o_tot',
          symbol: 'm',
          sub: 'H₂O,tot',
          nameAr: 'إجمالي الماء الكولومتري المقاس',
          nameEn: 'Total Coulometric Water',
          unit: 'µg',
          scientificMeaningAr: 'كمية الماء المحررة بالفرن والواصلة إلى خلية التوليد اليودية (قانون فاراداي).',
          scientificMeaningEn: 'Total µg H2O swept by dry N2 carrier gas to coulometric cell.',
          impactOnResultAr: 'درجة حرارة غير كافية تترك ماءً مرتبطاً بالبلورات وتقلل القراءة.',
          impactOnResultEn: 'Too low oven temperature under-extracts hydrate moisture.',
          isControllable: true,
          defaultValue: 1420,
          min: 150,
          max: 4500,
          step: 50,
        },
        {
          id: 'h2o_blk',
          symbol: 'm',
          sub: 'blank',
          nameAr: 'شاهد رطوبة هواء القارورة الفارغة',
          nameEn: 'Empty Vial Blank Moisture',
          unit: 'µg',
          scientificMeaningAr: 'متوسط رطوبة 3 قوارير فارغة مختومة بنفس البيئة المختبرية.',
          scientificMeaningEn: 'Mean background moisture measured from sealed empty vials.',
          impactOnResultAr: 'تأخر إغلاق القارورة أو رطوبة الغرفة العالية يرفع الشاهد ويضعف الدقة.',
          impactOnResultEn: 'High ambient humidity inflates vial blank subtraction error.',
          isControllable: true,
          defaultValue: 65,
          min: 10,
          max: 250,
          step: 5,
        },
        {
          id: 'm_samp',
          symbol: 'm',
          sub: 'samp',
          nameAr: 'كتلة العينة في القارورة',
          nameEn: 'Sample Mass in Vial',
          unit: 'g',
          scientificMeaningAr: 'الوزن الصافي للعينة الصلبة أو البوليمرية غير الذائبة في الميثانول.',
          scientificMeaningEn: 'Mass of insoluble solid sealed in headspace vial.',
          impactOnResultAr: 'وزن مناسب يجعل إشارة العينة > 5 أضعاف قيمة الشاهد.',
          impactOnResultEn: 'Ensure signal-to-blank ratio ≥ 5:1 for trace accuracy.',
          isControllable: true,
          defaultValue: 0.45,
          min: 0.1,
          max: 1.5,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: '%H₂O',
        resultLabelAr: 'الرطوبة الصافية المستخلصة حرارياً',
        resultLabelEn: 'Net Extracted Water Content',
        resultUnit: '% w/w',
        decimals: 3,
        formulaKey: 'kf_oven_net_water',
        gaugeMin: 0,
        gaugeMax: 1.5,
        passRule: {
          type: 'lte',
          max: 0.8,
          passTextAr: 'محتوى مائي نزْر مضبوط بدقة كولومترية مطابقة لـ USP <921>',
          passTextEn: 'USP <921> Method Ic Pass — Controlled trace moisture (≤ 0.8%)',
          failTextAr: 'تجاوز حد الرطوبة النزرة أو تفكك حراري يطلق ماءً إضافياً',
          failTextEn: 'Elevated water (> 0.8%) — Verify sample thermal decomposition',
          standardRef: 'USP <921> Coulometric Oven Spec: ≤ 0.80%',
        },
      },
    },
  ],
  generic_photometric_titrator: [
    {
      id: 'photometric_titr_calc',
      titleAr: 'معادلة التعيين الكمي بالمعايرة الضوئية (Photometric Assay)',
      titleEn: 'Optical Endpoint Titration Assay Calculation',
      compendialRef: 'USP <541> / EP 2.5.11 Complexometry',
      summaryAr:
        'تحدد نقطة نهاية المعايرات اللونية (مثل EDTA مع الكالسيوم والمغنيسيوم) آلياً من انكسار الامتصاص الضوئي بمسبار ضوئي مقاوم للعكارة.',
      summaryEn:
        'Quantifies analyte percentage using an automated optical optrode detecting sharp absorbance slope breaks.',
      lhs: [v('assay', '%Assay')],
      rhs: [frac([v('v_eq', 'V', 'eq'), op('·'), v('f_eq', 'F', 'eq')], [v('m_samp', 'm')]), op('×'), n('100')],
      variables: [
        {
          id: 'v_eq',
          symbol: 'V',
          sub: 'eq',
          nameAr: 'حجم نقطة التحول اللوني الضوئي',
          nameEn: 'Photometric Equivalence Volume',
          unit: 'mL',
          scientificMeaningAr: 'الحجم عند نقطة الانكسار الطيفي للون المشعر (مثل 520 nm أو 610 nm).',
          scientificMeaningEn: 'Volume at photometric indicator inflection wavelength.',
          impactOnResultAr: 'تجنب تجاوز نقطة النهاية باستخدام سرعة ضخ متدرجة قرب التكافؤ.',
          impactOnResultEn: 'Dynamic slow dosing prevents indicator overshoot.',
          isControllable: true,
          defaultValue: 9.2,
          min: 5.0,
          max: 14.0,
          step: 0.05,
        },
        {
          id: 'f_eq',
          symbol: 'F',
          sub: 'eq',
          nameAr: 'معامل التكافؤ الكتلي للمعاير',
          nameEn: 'Equivalence Mass Factor',
          unit: 'mg/mL',
          scientificMeaningAr: 'كمية المادة المكافئة لكل مليلتر واحد من المعاير القياسي.',
          scientificMeaningEn: 'mg analyte equivalent per mL standardized titrant.',
          impactOnResultAr: 'يعتمد على التكافؤ الكيميائي ونقاوة المعيار.',
          impactOnResultEn: 'Stoichiometric mass conversion constant.',
        },
        {
          id: 'm_samp',
          symbol: 'm',
          nameAr: 'وزن العينة الصافي',
          nameEn: 'Weighed Sample Mass',
          unit: 'mg',
          scientificMeaningAr: 'كتلة العينة المذابة قبل إضافة المحلول المنظم والمشعر.',
          scientificMeaningEn: 'Sample mass dissolved prior to indicator buffering.',
          impactOnResultAr: 'دقة الوزن تنعكس مباشرة في العيار المئوي النهائي.',
          impactOnResultEn: 'Direct inverse relation to final %Assay.',
          isControllable: true,
          defaultValue: 116.0,
          min: 90.0,
          max: 150.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: '%Assay',
        resultLabelAr: 'النتيجة الكمية بالمعايرة الضوئية',
        resultLabelEn: 'Photometric Titration Assay',
        resultUnit: '%',
        decimals: 2,
        formulaKey: 'photometric_titr_assay',
        gaugeMin: 90,
        gaugeMax: 108,
        passRule: {
          type: 'range',
          min: 97.5,
          max: 102.5,
          passTextAr: 'مطابق للمواصفة الدستورية (97.5% – 102.5%) بدون خطأ التقدير البصري',
          passTextEn: 'Pass — Eliminates human visual color judgment error',
          failTextAr: 'خارج النطاق المقرر — نظف مسبار الألياف الضوئية وتحقق من pH المحلول',
          failTextEn: 'OOS — Clean optrode glass tip & verify buffer pH',
          standardRef: 'EP 2.5.11 Complexometric Assay Window: 97.5 – 102.5%',
        },
      },
    },
  ],

  // 7. SAMPLE PREPARATION
  generic_centrifuge: [
    {
      id: 'centrifuge_rcf_equation',
      titleAr: 'معادلة قوة الطرد المركزي النسبية (RCF / g-force)',
      titleEn: 'Relative Centrifugal Force (RCF) Conversion',
      compendialRef: 'GLP / Bioprocessing & USP Centrifugation',
      summaryAr:
        'تحول سرعة الدوران (RPM) ونصف قطر الدوار الفعلي (r) إلى قوة تسارع جاذبي قياسية (× g) قابلة للنقل بين مختلف أجهزة الطرد المركزي.',
      summaryEn:
        'Converts rotor speed (RPM) and radial distance into standardized g-force so protocols transfer accurately across different rotors.',
      lhs: [v('rcf', 'RCF')],
      rhs: [n('1.118×10⁻⁵'), op('·'), v('r_cm', 'r'), op('·'), grp([v('rpm', 'RPM')], '2')],
      variables: [
        {
          id: 'rpm',
          symbol: 'RPM',
          nameAr: 'سرعة دوران الدوار في الدقيقة',
          nameEn: 'Rotor Angular Speed',
          unit: 'rev/min',
          scientificMeaningAr: 'عدد الدورات الكاملة التي ينجزها الدوار في الدقيقة الواحدة.',
          scientificMeaningEn: 'Revolutions per minute of the balanced centrifuge rotor.',
          impactOnResultAr: 'تأثير تربيعي؛ مضاعفة RPM ترفع قوة الفصل RCF أربع مرات والحمل الحراري كذلك.',
          impactOnResultEn: 'Quadratic effect: doubling RPM quadruples centrifugal separation force.',
          isControllable: true,
          defaultValue: 4000,
          min: 1000,
          max: 14000,
          step: 250,
        },
        {
          id: 'r_cm',
          symbol: 'r',
          nameAr: 'نصف قطر الدوار الأقصى (r_max)',
          nameEn: 'Effective Rotor Radius',
          unit: 'cm',
          scientificMeaningAr: 'المسافة من محور الدوران المركزي إلى قاع أنبوب العينة.',
          scientificMeaningEn: 'Distance from rotor spindle axis to bottom of tube.',
          impactOnResultAr: 'يختلف من دوار لآخر، لذا يُحظر نسخ RPM حرفياً دون تحويلها إلى RCF.',
          impactOnResultEn: 'Never copy RPM across differently sized rotors without converting to RCF.',
          isControllable: true,
          defaultValue: 12.5,
          min: 6.0,
          max: 20.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'RCF',
        resultLabelAr: 'قوة الطرد المركزي القياسية',
        resultLabelEn: 'Relative Centrifugal Force',
        resultUnit: '× g',
        decimals: 0,
        formulaKey: 'centrifuge_rcf',
        gaugeMin: 0,
        gaugeMax: 25000,
        passRule: {
          type: 'range',
          min: 1000,
          max: 20000,
          passTextAr: 'قوة فصل مثالية لترسيب البروتينات أو فصل البلازما بسلامة تامة للأنابيب',
          passTextEn: 'Optimal RCF band for rapid plasma/precipitate clarification',
          failTextAr: 'أقل من الحد الفعال للفصل السريع أو قريب من الحد الأقصى لتحمل الزجاج/البولي بروبيلين',
          failTextEn: 'Below effective pelleting or exceeding standard glass tube rating',
          standardRef: 'Standard Plasma/Protein Separation: 1,500 – 15,000 × g',
        },
      },
    },
  ],
  generic_rotary_evaporator: [
    {
      id: 'rotavap_delta_t_20',
      titleAr: 'قاعدة دلتا-تي للتبخير الدوار بدون فوران (ΔT = 20°C Rule)',
      titleEn: 'Rotary Evaporator Delta-20 Thermal Driving Force',
      compendialRef: 'GLP Solvent Recovery Guidelines',
      summaryAr:
        'تضمن وجود فارق حراري قدره 20°C بين حرارة حمام الماء ونقطة غليان المذيب عند ضغط التفريغ المختار لمنع الفوران والارتداد المفاجئ (Bumping).',
      summaryEn:
        'Maintains a 20 °C gradient between water bath and vacuum-depressed solvent boiling point to prevent violent bumping.',
      lhs: [v('delta_t', 'ΔT', 'evap')],
      rhs: [v('t_bath', 'T', 'bath'), op('−'), v('t_bp', 'T', 'bp(P)')],
      variables: [
        {
          id: 'p_mbar',
          symbol: 'P',
          sub: 'vac',
          nameAr: 'ضغط التفريغ المضبوط بالمتحكم',
          nameEn: 'Controlled Vacuum Pressure',
          unit: 'mbar',
          scientificMeaningAr: 'الضغط المنخفض الذي يخفض درجة غليان المذيب العضوي (مثلاً 337 mbar للميثانول عند 40°C).',
          scientificMeaningEn: 'Vacuum setpoint lowering solvent boiling point (e.g. 337 mbar for MeOH).',
          impactOnResultAr: 'خفض الضغط فجأة تحت نقطة الغليان يسبب فوران العينة إلى المكثف.',
          impactOnResultEn: 'Sudden excessive vacuum triggers foaming and sample loss into condenser.',
          isControllable: true,
          defaultValue: 240,
          min: 20,
          max: 600,
          step: 10,
        },
        {
          id: 't_bath',
          symbol: 'T',
          sub: 'bath',
          nameAr: 'درجة حرارة الحمام المائي الدوار',
          nameEn: 'Heating Bath Temperature',
          unit: '°C',
          scientificMeaningAr: 'حرارة الماء المحيط بالدورق الدوار (عملياً 40–60°C للعينات الدوائية).',
          scientificMeaningEn: 'Water bath temperature (typically 40–60 °C for labile drugs).',
          impactOnResultAr: 'تطبيق قاعدة 60/40/20 يحقق أعلى كفاءة استرداد دون تفكيك المركب.',
          impactOnResultEn: 'Applying 20 °C steps (Bath 60 / Vapor 40 / Chiller 20) maximizes recovery.',
          isControllable: true,
          defaultValue: 45,
          min: 30,
          max: 70,
          step: 1,
        },
      ],
      calculator: {
        resultSymbol: 'ΔT',
        resultLabelAr: 'قوة الدفع الحرارية للتبخير (المستهدف 15–25°C)',
        resultLabelEn: 'Evaporation Thermal Gradient',
        resultUnit: '°C',
        decimals: 1,
        formulaKey: 'rotavap_clausius_boiling',
        gaugeMin: -10,
        gaugeMax: 40,
        passRule: {
          type: 'range',
          min: 10,
          max: 28,
          passTextAr: 'تطابق ممتاز مع قاعدة 20°C — تبخير متزن وآمن من الفوران المفاجئ',
          passTextEn: 'Optimal Delta-20 Regime — Smooth bump-free evaporation',
          failTextAr: 'تدرج غير متزن (بطء شديد أو خطر فوران وارتداد إلى المكثف)',
          failTextEn: 'Imbalanced gradient — adjust vacuum mbar or bath temperature',
          standardRef: 'Delta-20 Solvent Evaporation Rule: 10°C ≤ ΔT ≤ 28°C',
        },
      },
    },
  ],
  generic_ultrasonic_bath: [
    {
      id: 'ultrasonic_power_density',
      titleAr: 'كثافة الطاقة فوق الصوتية للاستخلاص ونزع الغازات',
      titleEn: 'Acoustic Cavitation Power Density (W/L)',
      compendialRef: 'USP <621> / Sample Extraction SOP',
      summaryAr:
        'تحدد شدة التكهف الصوتي المتاحة لكل لتر من حجم الحوض؛ تكفي 20–50 W/L لإذابة الأدوية وتفريغ المذيبات بفاعلية دون تسخين مفرط.',
      summaryEn:
        'Quantifies acoustic cavitation intensity per liter of bath liquid for uniform drug extraction and solvent degassing.',
      lhs: [v('pd', 'P', 'density')],
      rhs: [frac([v('power_w', 'P', 'RMS')], [v('vol_l', 'V', 'bath')])],
      variables: [
        {
          id: 'power_w',
          symbol: 'P',
          sub: 'RMS',
          nameAr: 'القدرة الصوتية الفعالة للمحولات',
          nameEn: 'Ultrasonic Transducer Power',
          unit: 'Watts',
          scientificMeaningAr: 'الطاقة الكهربائية المحولة إلى موجات تكهف 37–40 kHz.',
          scientificMeaningEn: 'Continuous acoustic output power delivered to piezo transducers.',
          impactOnResultAr: 'طاقة أعلى تسرع التفتيت ولكن يجب ضبط حرارة الحوض للمركبات الحساسة.',
          impactOnResultEn: 'Higher power speeds extraction but heats bath fluid rapidly.',
          isControllable: true,
          defaultValue: 240,
          min: 80,
          max: 600,
          step: 20,
        },
        {
          id: 'vol_l',
          symbol: 'V',
          sub: 'bath',
          nameAr: 'حجم ماء التشغيل في الحوض',
          nameEn: 'Operating Bath Volume',
          unit: 'Liters',
          scientificMeaningAr: 'مستوى الماء الذي يجب ألا يقل عن خط التشغيل (2/3 سعة الحوض) لحماية المحولات.',
          scientificMeaningEn: 'Bath fill level (must match fill line to prevent cavitation erosion).',
          impactOnResultAr: 'نقص الماء يرفع كثافة الطاقة موضعياً ويتلف قاع الفولاذ.',
          impactOnResultEn: 'Under-filling concentrates energy and damages transducer bonding.',
          isControllable: true,
          defaultValue: 6.0,
          min: 2.0,
          max: 15.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'P/V',
        resultLabelAr: 'كثافة القدرة الصوتية الفعالة',
        resultLabelEn: 'Cavitation Power Density',
        resultUnit: 'W/L',
        decimals: 1,
        formulaKey: 'ultrasonic_power_density',
        gaugeMin: 0,
        gaugeMax: 90,
        passRule: {
          type: 'range',
          min: 20,
          max: 60,
          passTextAr: 'كثافة تكهف قياسية مثالية للاستخلاص الكمي ونزع فقاعات HPLC (20–60 W/L)',
          passTextEn: 'Optimal Cavitation Window (20–60 W/L)',
          failTextAr: 'طاقة ضعيفة لا تفكك التكتلات أو مفرطة تسبب سخونة وتحلل العينات',
          failTextEn: 'Sub-optimal cavitation intensity — check water fill level',
          standardRef: 'Analytical Sonication Target: 20 – 60 W/L',
        },
      },
    },
  ],
  generic_fume_hood: [
    {
      id: 'fume_hood_face_velocity',
      titleAr: 'معادلة سرعة السحب الوجهي لهواء الساحبة (ASHRAE 110 / OSHA)',
      titleEn: 'Fume Hood Face Velocity (ASHRAE 110)',
      compendialRef: 'ASHRAE 110 / EN 14175 / OSHA',
      summaryAr:
        'تربط معدل تدفق الشفط الحجمي بمساحة فتحة الزجاج (Sash) لضمان سرعة هوائية آمنة تمنع هروب الأبخرة السامة نحو المحلل.',
      summaryEn:
        'Balances exhaust airflow against sash opening area to contain toxic solvent vapors within safe capture velocity.',
      lhs: [v('vf', 'V', 'face')],
      rhs: [frac([v('q_flow', 'Q', 'exhaust')], [n('3600'), op('·'), v('area_m2', 'A', 'sash')])],
      variables: [
        {
          id: 'q_flow',
          symbol: 'Q',
          sub: 'exhaust',
          nameAr: 'معدل السحب الحجمي لمروحة الطرد',
          nameEn: 'Exhaust Volumetric Airflow',
          unit: 'm³/h',
          scientificMeaningAr: 'كمية الهواء المسحوبة عبر مدخنة الساحبة في الساعة.',
          scientificMeaningEn: 'Total exhaust air volume pulled through hood plenum.',
          impactOnResultAr: 'توقف أو بطء محرك السحب يُطلق إنذار تدفق الهواء المنخفض فوراً.',
          impactOnResultEn: 'Exhaust drop triggers low-velocity containment alarm.',
          isControllable: true,
          defaultValue: 950,
          min: 450,
          max: 1600,
          step: 50,
        },
        {
          id: 'area_m2',
          symbol: 'A',
          sub: 'sash',
          nameAr: 'مساحة فتحة الزجاج الأمامي (Sash)',
          nameEn: 'Sash Opening Area',
          unit: 'm²',
          scientificMeaningAr: 'ارتفاع فتحة العمل (القياسي الآمن ≤ 45–50 cm) مضروباً في عرض الساحبة.',
          scientificMeaningEn: 'Working sash height (safely marked at ≤ 45 cm) × hood width.',
          impactOnResultAr: 'رفع الزجاج فوق العلامة الحمراء يهبط بسرعة السحب تحت حد الأمان فوراً.',
          impactOnResultEn: 'Raising sash above stop line collapses capture velocity.',
          isControllable: true,
          defaultValue: 0.52,
          min: 0.25,
          max: 1.0,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'V',
        resultSub: 'face',
        resultLabelAr: 'سرعة الهواء الوجهية عند فتحة العمل',
        resultLabelEn: 'Hood Face Velocity',
        resultUnit: 'm/s',
        decimals: 2,
        formulaKey: 'fume_hood_face_velocity',
        gaugeMin: 0,
        gaugeMax: 1.0,
        passRule: {
          type: 'range',
          min: 0.4,
          max: 0.65,
          passTextAr: 'منطقة الأمان القياسية لاحتواء الأبخرة دون دوامات مرتدة (0.40 – 0.65 m/s)',
          passTextEn: 'ASHRAE 110 / EN 14175 Pass — Safe laminar containment (0.40–0.65 m/s)',
          failTextAr: 'خطر! سرعة غير كافية لاحتواء الأبخرة (< 0.40) أو دوامات مفرطة (> 0.65)',
          failTextEn: 'Unsafe Containment — Adjust sash height to safety stop mark',
          standardRef: 'OSHA / ASHRAE 110 Safety Band: 0.40 – 0.65 m/s (80–125 fpm)',
        },
      },
    },
  ],
  generic_spe_manifold: [
    {
      id: 'spe_recovery_ich',
      titleAr: 'معادلة نسبة الاسترداد المطلق للاستخلاص بالطور الصلب (SPE %Recovery)',
      titleEn: 'Solid-Phase Extraction Absolute Recovery (ICH Q2)',
      compendialRef: 'ICH Q2(R1) / Bioanalytical Guidelines',
      summaryAr:
        'تقيس كفاءة استخلاص المركب من المصفوفة المعقدة وتنقيته عبر خرطوشة الطور الصلب مقارنة بالتركيز المضاف المعلوم.',
      summaryEn:
        'Quantifies analyte retention and elution efficiency through SPE sorbent cartridges vs nominal spike.',
      lhs: [v('rec', '%R')],
      rhs: [frac([v('c_rec', 'C', 'eluate')], [v('c_spike', 'C', 'nominal')]), op('×'), n('100')],
      variables: [
        {
          id: 'c_rec',
          symbol: 'C',
          sub: 'eluate',
          nameAr: 'التركيز المسترد بعد الغسل والشطف',
          nameEn: 'Recovered Eluate Concentration',
          unit: 'µg/mL',
          scientificMeaningAr: 'كمية المادة المستخلصة في أنبوب التجميع النهائي بعد الغسل بالخرطوشة.',
          scientificMeaningEn: 'Quantified analyte concentration after SPE washing & elution.',
          impactOnResultAr: 'ارتفاع تفريغ الهواء (Vacuum) يسرّع المرور ويمنع تفاعل المادة مع الطور الصلب فيسقط الاسترداد.',
          impactOnResultEn: 'Excess vacuum speeds flow beyond equilibrium and drops %Recovery.',
          isControllable: true,
          defaultValue: 94.5,
          min: 60.0,
          max: 110.0,
          step: 0.5,
        },
        {
          id: 'c_spike',
          symbol: 'C',
          sub: 'nominal',
          nameAr: 'التركيز القياسي المضاف الأصلي',
          nameEn: 'Nominal Spiked Concentration',
          unit: 'µg/mL',
          scientificMeaningAr: 'التركيز الحقيقي للمعيار المحقون في العينة قبل تمريرها في الخرطوشة.',
          scientificMeaningEn: 'Known pre-extraction standard concentration.',
          impactOnResultAr: 'مرجع التقييم للتحقق من خلو الخرطوشة من الامتزاز الدائم.',
          impactOnResultEn: 'Baseline for extraction efficiency validation.',
        },
      ],
      calculator: {
        resultSymbol: '%R',
        resultLabelAr: 'نسبة الاسترداد الكمي بالـ SPE',
        resultLabelEn: 'SPE Absolute Recovery',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'spe_recovery_pct',
        gaugeMin: 50,
        gaugeMax: 120,
        passRule: {
          type: 'range',
          min: 85.0,
          max: 115.0,
          passTextAr: 'استخلاص فعال ومتسق مطابق لمعايير التحقق الحيوي والتحليلي (85% – 115%)',
          passTextEn: 'ICH / Bioanalytical Pass — Consistent high recovery (85%–115%)',
          failTextAr: 'استرداد غير مكتمل أو تأثير مصفوفة — أبطئ معدل التفريغ لـ 1 قطرة/ثانية',
          failTextEn: 'Recovery OOS — Slow vacuum flow to ~1 drop/sec & verify wash solvent',
          standardRef: 'Validation Recovery Target: 85.0% – 115.0%',
        },
      },
    },
  ],
  generic_vortex_mixer: [
    {
      id: 'vortex_shear_index',
      titleAr: 'معامل القص الحجمي للخلط الدوامي السريع (Vortex Mixing)',
      titleEn: 'Vortex Hydrodynamic Mixing Intensity',
      compendialRef: 'GLP Sample Homogenization SOP',
      summaryAr:
        'يربط سرعة الاهتزاز المداري بقطر الأنبوب لتكوين دوامة مركزية تصل لقاع الأنبوب دون قذف العينة على السدادة.',
      summaryEn:
        'Balances orbital orbital RPM with tube diameter to generate full-depth vortex mixing without cap splashing.',
      lhs: [v('mi', 'I', 'mix')],
      rhs: [frac([v('rpm', 'RPM'), op('·'), v('diam_mm', 'D', 'tube')], [n('1000')])],
      variables: [
        {
          id: 'rpm',
          symbol: 'RPM',
          nameAr: 'سرعة الاهتزاز المداري',
          nameEn: 'Orbital Speed',
          unit: 'rpm',
          scientificMeaningAr: 'تردد المدار اللامركزي (عادة 1500 – 3000 دورة/دقيقة).',
          scientificMeaningEn: 'Eccentric orbital oscillation speed (typically 1500–3000 rpm).',
          impactOnResultAr: 'تحتاج لأنابيب الميكروسينتريفيوج الصغيرة سرعة أعلى مقارنة بالأنابيب الواسعة.',
          impactOnResultEn: 'Narrow microtubes require higher RPM to break surface tension.',
          isControllable: true,
          defaultValue: 2200,
          min: 500,
          max: 3200,
          step: 100,
        },
        {
          id: 'diam_mm',
          symbol: 'D',
          sub: 'tube',
          nameAr: 'القطر الداخلي لأنبوب العينة',
          nameEn: 'Tube Internal Diameter',
          unit: 'mm',
          scientificMeaningAr: 'قطر الأنبوب الزجاجي أو البلاستيكي المستخدم بالتحضير.',
          scientificMeaningEn: 'Inner diameter of centrifuge or Eppendorf tube.',
          impactOnResultAr: 'الأنابيب الواسعة تحقق دوامة كاملة عند سرعات أقل.',
          impactOnResultEn: 'Wider tubes achieve full vortex at lower orbital speed.',
          isControllable: true,
          defaultValue: 14,
          min: 8,
          max: 28,
          step: 2,
        },
      ],
      calculator: {
        resultSymbol: 'I',
        resultSub: 'mix',
        resultLabelAr: 'مؤشر شدة الدوامة الهيدروديناميكية',
        resultLabelEn: 'Vortex Mixing Index',
        resultUnit: 'k·mm/min',
        decimals: 1,
        formulaKey: 'vortex_shear_reynolds',
        gaugeMin: 0,
        gaugeMax: 65,
        passRule: {
          type: 'range',
          min: 18,
          max: 48,
          passTextAr: 'دوامة متجانسة تغطي قاع الأنبوب دون تكون مستحلبات رغوية مفرطة',
          passTextEn: 'Optimal Vortex Depth — Rapid homogenization without foaming',
          failTextAr: 'خلط غير كافٍ للراسب أو شدة قص مفرطة قد تكسر الأحماض النووية/البروتين',
          failTextEn: 'Incomplete resuspension or excessive shear — adjust RPM knob',
          standardRef: 'GLP Optimal Vortex Range: 18 – 48 Index',
        },
      },
    },
  ],

  // 8. REAGENT PREP
  generic_magnetic_stirrer: [
    {
      id: 'stirrer_tip_speed',
      titleAr: 'السرعة المحيطية لقضيب التحريك المغناطيسي (Hydrodynamic Shear)',
      titleEn: 'Magnetic Stir Bar Tip Speed',
      compendialRef: 'Buffer & Mobile Phase Prep SOP',
      summaryAr:
        'تحسب السرعة الخطية لطرف قضيب التحريك PTFE لتأمين إذابة كاملة لأملاح الدارئات دون تحلل فك الاقتران المغناطيسي (Spin-out).',
      summaryEn:
        'Computes linear tip speed of the PTFE stir bar to ensure rapid salt dissolution without magnetic decoupling.',
      lhs: [v('vt', 'v', 'tip')],
      rhs: [frac([n('π'), op('·'), v('bar_mm', 'L', 'bar'), op('·'), v('rpm', 'RPM')], [n('60000')])],
      variables: [
        {
          id: 'rpm',
          symbol: 'RPM',
          nameAr: 'سرعة دوران الحقل المغناطيسي',
          nameEn: 'Magnetic Drive Speed',
          unit: 'rpm',
          scientificMeaningAr: 'سرعة تدوير المحرك الحثي أسفل سطح السيراميك الزجاجي.',
          scientificMeaningEn: 'Rotational speed of internal drive magnet.',
          impactOnResultAr: 'تجاوز 1000 RPM في السوائل اللزجة قد يؤدي لانفلات قضيب التحريك (Decoupling).',
          impactOnResultEn: 'Excess RPM in viscous buffers causes spin-out decoupling.',
          isControllable: true,
          defaultValue: 550,
          min: 100,
          max: 1400,
          step: 50,
        },
        {
          id: 'bar_mm',
          symbol: 'L',
          sub: 'bar',
          nameAr: 'طول قضيب التحريك المغلف بالتيفلون',
          nameEn: 'PTFE Stir Bar Length',
          unit: 'mm',
          scientificMeaningAr: 'يجب أن يتناسب طوله مع قطر قاع الدورق المسطح (عادة 25–50 mm).',
          scientificMeaningEn: 'Length matched to flask bottom diameter (typically 25–50 mm).',
          impactOnResultAr: 'قضيب أطول يولد خلطاً مضاعفاً عند سرعة دوران مريحة.',
          impactOnResultEn: 'Matched bar length yields steady vortex at lower RPM.',
          isControllable: true,
          defaultValue: 35,
          min: 15,
          max: 60,
          step: 5,
        },
      ],
      calculator: {
        resultSymbol: 'v',
        resultSub: 'tip',
        resultLabelAr: 'السرعة الخطية للخلط',
        resultLabelEn: 'Stir Bar Tip Velocity',
        resultUnit: 'm/s',
        decimals: 2,
        formulaKey: 'stirrer_vortex_tip_speed',
        gaugeMin: 0,
        gaugeMax: 3.5,
        passRule: {
          type: 'range',
          min: 0.4,
          max: 1.8,
          passTextAr: 'نطاق خلط مستقر لإذابة أملاح الفوسفات دون سحب فقاعات هوائية عميقة',
          passTextEn: 'Stable laminar-turbulent dissolution zone (0.40–1.80 m/s)',
          failTextAr: 'خلط بطيء غير متجانس أو سرعة عالية تسبب انفلات القضيب المغناطيسي',
          failTextEn: 'Too slow for salt dissolution or spin-out aeration risk',
          standardRef: 'Optimal Stirring Velocity: 0.40 – 1.80 m/s',
        },
      },
    },
  ],
  generic_solvent_filtration: [
    {
      id: 'filtration_membrane_flux',
      titleAr: 'معادلة تدفق الترشيح الغشائي تحت التفريغ (J = V / A·t)',
      titleEn: 'Vacuum Membrane Filtration Flux (LMH)',
      compendialRef: 'USP <621> Mobile Phase Prep',
      summaryAr:
        'تحسب معدل نفاذية الطور المتحرك عبر غشاء 0.22/0.45 µm؛ الهبوط الحاد في التدفق يكشف انسداد المسام أو استخدام غشاء غير متوافق كيميائياً.',
      summaryEn:
        'Determines membrane permeation flux (L/m²/h); sharp drops warn of pore fouling or solvent-membrane incompatibility.',
      lhs: [v('flux', 'J')],
      rhs: [frac([v('vol_ml', 'V')], [v('area_cm2', 'A', 'eff'), op('·'), v('time_min', 't')])],
      variables: [
        {
          id: 'vol_ml',
          symbol: 'V',
          nameAr: 'حجم الطور المتحرك المرشّح',
          nameEn: 'Filtered Mobile Phase Volume',
          unit: 'mL',
          scientificMeaningAr: 'حجم المذيب أو الدارئ المسحوب عبر قمع الترشيح البوروسيليكاتي.',
          scientificMeaningEn: 'Volume passed through 47 mm filtration funnel.',
          impactOnResultAr: 'ترشيح 500–1000 mL من الدارئات يوفر طوراً منزوع الغازات والجسيمات.',
          impactOnResultEn: 'Standard batch volume for degassed mobile phase.',
          isControllable: true,
          defaultValue: 500,
          min: 100,
          max: 1000,
          step: 50,
        },
        {
          id: 'time_min',
          symbol: 't',
          nameAr: 'زمن إتمام الترشيح بالتفريغ',
          nameEn: 'Filtration Duration',
          unit: 'min',
          scientificMeaningAr: 'المدة المستغرقة لمرور كامل الكمية تحت تفريغ مضبوط (~ -70 kPa).',
          scientificMeaningEn: 'Total elapsed vacuum filtration time.',
          impactOnResultAr: 'بطء الترشيح فوق 10 دقائق يدل على ترسب أملاح أو جزيئات كثيفة في المذيب.',
          impactOnResultEn: 'Slowing flux indicates particulate fouling or clogged glass frit.',
          isControllable: true,
          defaultValue: 2.5,
          min: 0.5,
          max: 15.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'J',
        resultLabelAr: 'معدل تدفق الغشاء المسامي',
        resultLabelEn: 'Membrane Permeation Flux',
        resultUnit: 'L/m²/h (LMH)',
        decimals: 0,
        formulaKey: 'filtration_flux',
        gaugeMin: 0,
        gaugeMax: 30000,
        passRule: {
          type: 'gte',
          min: 3000,
          passTextAr: 'تدفق غشائي سليم وخالٍ من الانسداد والانحلال الكيميائي للغشاء',
          passTextEn: 'Healthy Membrane Flux (≥ 3,000 LMH) — Compatible solvent & clean frit',
          failTextAr: 'انسداد مسامي حاد أو انتفاخ غشاء غير متوافق (استبدل الغشاء بـ PTFE أو Nylon)',
          failTextEn: 'Severe pore fouling or membrane swelling (< 3,000 LMH)',
          standardRef: '47mm Vacuum Filtration Flow Benchmark: ≥ 3,000 LMH',
        },
      },
    },
  ],
  generic_bottle_top_dispenser: [
    {
      id: 'dispenser_iso_8655_5',
      titleAr: 'معادلة دقة التوزيع الحجمي لموزع الزجاجات (ISO 8655-5)',
      titleEn: 'Bottle-Top Dispenser Systematic Deviation',
      compendialRef: 'ISO 8655-5 Class A',
      summaryAr:
        'تتحقق من تطابق الحجم الموزع وزناً مع التدريج الرقمي المضبوط، خاصة مع المذيبات المتطايرة ذات الضغط البخاري المرتفع.',
      summaryEn:
        'Verifies gravimetrically delivered reagent volume against the digital stepped dial within Class A bounds.',
      lhs: [v('err', 'E', 'sys')],
      rhs: [frac([v('v_meas', 'V', 'meas'), op('−'), v('v_set', 'V', 'set')], [v('v_set', 'V', 'set')]), op('×'), n('100')],
      variables: [
        {
          id: 'v_meas',
          symbol: 'V',
          sub: 'meas',
          nameAr: 'الحجم الفعلي المحسوب وزناً',
          nameEn: 'Gravimetric Measured Volume',
          unit: 'mL',
          scientificMeaningAr: 'الحجم الناتج من وزن الماء المقطر في كأس مغلق مقسوماً على الكثافة.',
          scientificMeaningEn: 'True delivered volume determined on analytical balance.',
          impactOnResultAr: 'عدم تفريغ فقاعة الهواء عبر صمام إعادة التدوير يعطي حجماً ناقصاً دائماً.',
          impactOnResultEn: 'Failure to purge air via recirculation valve causes under-delivery.',
          isControllable: true,
          defaultValue: 5.01,
          min: 4.9,
          max: 5.1,
          step: 0.005,
        },
        {
          id: 'v_set',
          symbol: 'V',
          sub: 'set',
          nameAr: 'الحجم المحدد على القرص المدرج',
          nameEn: 'Selected Dispenser Volume',
          unit: 'mL',
          scientificMeaningAr: 'القيمة الاسمية المضبوطة على مسنن السحب الإيجابي.',
          scientificMeaningEn: 'Target nominal volume dialled on the dispenser.',
          impactOnResultAr: 'النسبة المسموحة للخطأ النظامي هي ±0.50% وفق ISO 8655-5.',
          impactOnResultEn: 'ISO 8655-5 allows maximum systematic deviation of ±0.50%.',
        },
      ],
      calculator: {
        resultSymbol: 'E',
        resultSub: 'sys',
        resultLabelAr: 'الانحراف الحجمي النظامي',
        resultLabelEn: 'Dispensing Bias (%)',
        resultUnit: '%',
        decimals: 2,
        formulaKey: 'dispenser_iso_tolerance',
        gaugeMin: -1.0,
        gaugeMax: 1.0,
        passRule: {
          type: 'range',
          min: -0.5,
          max: 0.5,
          passTextAr: 'مطابق لمعيار ISO 8655-5 الفئة A (الخطأ ضمن ±0.50%)',
          passTextEn: 'ISO 8655-5 Pass — Accurate delivery within ±0.50%',
          failTextAr: 'خارج حد الدقة المسموح — أعد تحضير المكبس وتأكد من إحكام صمامات الياقوت',
          failTextEn: 'Out of ISO 8655-5 limit — Inspect sapphire ball check valves',
          standardRef: 'ISO 8655-5 Limit: ±0.50%',
        },
      },
    },
  ],
  generic_ultrapure_water: [
    {
      id: 'water_resistivity_law',
      titleAr: 'معادلة المقاومة النوعية للماء فائق النقاء Type 1 (USP <1231>)',
      titleEn: 'Ultrapure Water Resistivity – Conductivity Inverse Law',
      compendialRef: 'USP <1231> / ASTM D1125 / ISO 3696',
      summaryAr:
        'تبين العلاقة العكسية الصارمة بين المقاومة النوعية للماء المقطر الخالي من الأيونات وتوصيليته الكهربائية عند 25.0°C.',
      summaryEn:
        'Establishes the fundamental inverse relationship between ultrapure Type 1 water resistivity and ionic conductivity at 25 °C.',
      lhs: [v('rho', 'ρ', '25°C')],
      rhs: [frac([n('1')], [v('kappa', 'κ')])],
      variables: [
        {
          id: 'kappa',
          symbol: 'κ',
          nameAr: 'التوصيلية الكهربائية للماء المنتج',
          nameEn: 'Ionic Conductivity',
          unit: 'µS/cm',
          scientificMeaningAr: 'القيمة الحدية للماء الخالص النظري عند 25°C هي 0.0549 µS/cm (أيونات H+ و OH- فقط).',
          scientificMeaningEn: 'Theoretical pure H2O limit at 25 °C is 0.0549 µS/cm.',
          impactOnResultAr: 'أي ارتفاع ولو بجزء في المليار من الأملاح يرفع κ ويهبط بالمقاومة عن 18.2 MΩ·cm فوراً.',
          impactOnResultEn: 'Even ppb ionic leakage spikes κ and drops resistivity below 18.2 MΩ·cm.',
          isControllable: true,
          defaultValue: 0.0549,
          min: 0.0549,
          max: 0.2,
          step: 0.005,
        },
      ],
      calculator: {
        resultSymbol: 'ρ',
        resultSub: '25°C',
        resultLabelAr: 'المقاومة الكهربائية النوعية',
        resultLabelEn: 'Water Resistivity',
        resultUnit: 'MΩ·cm',
        decimals: 2,
        formulaKey: 'water_resistivity',
        gaugeMin: 0,
        gaugeMax: 18.5,
        passRule: {
          type: 'gte',
          min: 18.0,
          passTextAr: 'مياه من الدرجة التحليلية القصوى Type 1 صالحة للـ LC-MS و ICP-MS (≥ 18.0 MΩ·cm)',
          passTextEn: 'ISO 3696 Type 1 Pass — Ultrapure LC-MS grade (≥ 18.0 MΩ·cm)',
          failTextAr: 'انخفاض المقاومة عن 18.0 MΩ·cm — استبدل خرطوشة الراتنج التلميعي (Polishing Pack)',
          failTextEn: 'Degraded water purity — Replace mixed-bed polishing cartridge',
          standardRef: 'ISO 3696 / ASTM Type I Spec: ≥ 18.0 MΩ·cm at 25°C',
        },
      },
    },
  ],
  generic_glassware_washer: [
    {
      id: 'washer_a0_thermal_disinfection',
      titleAr: 'معادلة قيمة الفتك الحراري A₀ لغسالة الزجاجيات (ISO 15883)',
      titleEn: 'Thermal Disinfection A₀ Value (ISO 15883)',
      compendialRef: 'ISO 15883 / GLP Glassware Validation',
      summaryAr:
        'تحسب المكافئ الزمني للتعقيم عند درجة حرارة مرجعية 80°C؛ تتطلب غسالات المختبرات الدوائية تحقيق A₀ ≥ 600–3000 لضمان التطهير الكامل.',
      summaryEn:
        'Quantifies thermal lethality equivalent seconds at 80 °C reference temperature for validated laboratory decontamination.',
      lhs: [v('a0', 'A', '0')],
      rhs: [v('hold_s', 't'), op('·'), n('10'), grp([frac([v('temp_c', 'T'), op('−'), n('80')], [n('10')])])],
      variables: [
        {
          id: 'temp_c',
          symbol: 'T',
          nameAr: 'درجة حرارة الشطف الحراري النهائي',
          nameEn: 'Thermal Rinse Temperature',
          unit: '°C',
          scientificMeaningAr: 'حرارة الماء منزوع الأيونات في دورة الشطف المطهرة داخل حجرة 316L.',
          scientificMeaningEn: 'Purified rinse temperature inside the 316L wash chamber.',
          impactOnResultAr: 'كل ارتفاع بمقدار 10°C يضاعف سرعة الفتك الحراري عشر مرات.',
          impactOnResultEn: 'Every +10 °C increase multiplies thermal lethality 10-fold.',
          isControllable: true,
          defaultValue: 85.0,
          min: 70.0,
          max: 95.0,
          step: 1.0,
        },
        {
          id: 'hold_s',
          symbol: 't',
          nameAr: 'زمن الثبات الحراري (Hold Time)',
          nameEn: 'Thermal Hold Duration',
          unit: 's',
          scientificMeaningAr: 'المدة التي تبقى فيها الحرارة عند درجة الذروة (بالثواني).',
          scientificMeaningEn: 'Seconds held at target thermal disinfection plateau.',
          impactOnResultAr: 'يتناسب طردياً مع قيمة A0 الكلية.',
          impactOnResultEn: 'Linear exposure multiplier for cumulative A0.',
          isControllable: true,
          defaultValue: 180,
          min: 30,
          max: 600,
          step: 30,
        },
      ],
      calculator: {
        resultSymbol: 'A',
        resultSub: '0',
        resultLabelAr: 'قيمة التعقيم الحراري المكافئة (A₀)',
        resultLabelEn: 'Cumulative A₀ Value',
        resultUnit: 's (at 80°C)',
        decimals: 0,
        formulaKey: 'washer_ao_thermal_lethality',
        gaugeMin: 0,
        gaugeMax: 3500,
        passRule: {
          type: 'gte',
          min: 600,
          passTextAr: 'تطهير حراري معتمد مطابق لمعيار ISO 15883 (A₀ ≥ 600)',
          passTextEn: 'ISO 15883 Pass — Validated thermal decontamination (A₀ ≥ 600)',
          failTextAr: 'دورة حرارية غير كافية — ارفع زمن الثبات أو حرارة الشطف النهائي',
          failTextEn: 'Insufficient A₀ (< 600) — Extend thermal hold duration',
          standardRef: 'ISO 15883 Validation Threshold: A₀ ≥ 600',
        },
      },
    },
  ],

  // 9. STABILITY CHAMBERS
  generic_ich_climatic_chamber: [
    {
      id: 'ich_mkt_haynes',
      titleAr: 'معادلة متوسط درجة الحرارة الحركي الدوائي (ICH Q1A MKT)',
      titleEn: 'Mean Kinetic Temperature (MKT — USP <1079> / ICH Q1A)',
      compendialRef: 'ICH Q1A(R2) / USP <1079>',
      summaryAr:
        'تحسب درجة الحرارة الوحيدة المحسوبة حركياً والمكافئة للتأثير التراكمي للتذبذبات الحرارية على تفكك الدواء استناداً إلى معادلة أرهينيوس.',
      summaryEn:
        'Computes the single steady temperature producing the equivalent cumulative drug degradation as fluctuating chamber excursions.',
      lhs: [v('mkt', 'T', 'K')],
      rhs: [
        frac(
          [frac([v('dh', 'ΔH')], [v('r_gas', 'R')])],
          [
            op('−'),
            fn('ln', [
              frac(
                [fn('∑', [n('exp'), grp([op('−'), frac([v('dh', 'ΔH')], [v('r_gas', 'R'), op('·'), v('ti', 'T', 'i')])])])],
                [v('n_pts', 'n')]
              ),
            ]),
          ]
        ),
      ],
      variables: [
        {
          id: 't_low',
          symbol: 'T',
          sub: 'min',
          nameAr: 'أدنى درجة حرارة مسجلة بالغرفة',
          nameEn: 'Minimum Recorded Temp',
          unit: '°C',
          scientificMeaningAr: 'أقل نقطة حرارة مسجلة عبر حساسات Pt100 الموزعة داخل الحجرة.',
          scientificMeaningEn: 'Lowest chamber excursion temperature.',
          impactOnResultAr: 'توزيع الهواء القسري بالريش يمنع تشكل جيوب باردة أو ساخنة.',
          impactOnResultEn: 'Uniform airflow prevents hot/cold spots across shelves.',
          isControllable: true,
          defaultValue: 39.2,
          min: 36.0,
          max: 40.5,
          step: 0.1,
        },
        {
          id: 't_high',
          symbol: 'T',
          sub: 'max',
          nameAr: 'أقصى درجة حرارة مسجلة بالغرفة',
          nameEn: 'Maximum Recorded Temp',
          unit: '°C',
          scientificMeaningAr: 'أعلى نقطة حرارة مسجلة (الذروات الساخنة تهيمن أسّياً على MKT).',
          scientificMeaningEn: 'Peak chamber temperature (high peaks disproportionately drive MKT).',
          impactOnResultAr: 'أي ارتفاع حاد وجيز يرفع MKT بمعدل أسرع من المتوسط الحسابي البسيط.',
          impactOnResultEn: 'Brief high excursions weigh exponentially heavier in Arrhenius kinetics.',
          isControllable: true,
          defaultValue: 40.8,
          min: 39.5,
          max: 45.0,
          step: 0.1,
        },
        {
          id: 'dh',
          symbol: 'ΔH',
          nameAr: 'طاقة التنشيط للتفكك الدوائي',
          nameEn: 'Activation Energy (Haynes Default)',
          unit: 'kJ/mol',
          scientificMeaningAr: 'قيمة افتراضية معتمدة دستورياً تساوي 83.144 kJ/mol ما لم يُحدد غيرها.',
          scientificMeaningEn: 'Standard pharmacopeial activation energy constant (83.144 kJ/mol).',
          impactOnResultAr: 'ثابت حركي لربط الحرارة بسرعة التفاعل الكيميائي.',
          impactOnResultEn: 'Arrhenius kinetic scaling constant.',
        },
      ],
      calculator: {
        resultSymbol: 'MKT',
        resultLabelAr: 'متوسط درجة الحرارة الحركي (40°C Accelerated)',
        resultLabelEn: 'Mean Kinetic Temperature',
        resultUnit: '°C',
        decimals: 2,
        formulaKey: 'ich_mean_kinetic_temp',
        gaugeMin: 36,
        gaugeMax: 44,
        passRule: {
          type: 'range',
          min: 38.0,
          max: 42.0,
          passTextAr: 'مطابق لشرط الثبات المعجل ICH Q1A (40.0 ± 2.0°C)',
          passTextEn: 'ICH Q1A Accelerated Pass — MKT within 40.0 ± 2.0 °C',
          failTextAr: 'خارج نطاق التفاوت الدستوري ±2.0°C — سجل انحراف ثبات وحقق بالدفعة',
          failTextEn: 'Chamber Excursion OOS — Trigger ICH deviation investigation',
          standardRef: 'ICH Q1A Accelerated Condition: 40.0 ± 2.0°C / 75% RH',
        },
      },
    },
  ],
  generic_photostability_chamber: [
    {
      id: 'ich_q1b_light_dose',
      titleAr: 'معادلة الجرعة الضوئية التراكمية للثبات الضوئي (ICH Q1B)',
      titleEn: 'Cumulative Photostability Illumination Dose (ICH Q1B)',
      compendialRef: 'ICH Q1B Option 2',
      summaryAr:
        'تحسب إجمالي التعرض الضوئي بوحدة مليون لوكس-ساعة من شدة الإضاءة وزمن التعرض؛ تشترط ICH Q1B جرعة ≥ 1.2 مليون لوكس·ساعة + 200 W·h/m² أشعة UV.',
      summaryEn:
        'Computes cumulative visible illumination exposure; ICH Q1B Option 2 mandates ≥ 1.2 million lux·hours plus ≥ 200 W·h/m² near-UV.',
      lhs: [v('dose', 'D', 'lux')],
      rhs: [frac([v('lux_klx', 'I', 'klux'), op('·'), v('hours', 't', 'h')], [n('1000')])],
      variables: [
        {
          id: 'lux_klx',
          symbol: 'I',
          sub: 'klux',
          nameAr: 'شدة الإضاءة داخل الحجرة (D65/ID65)',
          nameEn: 'Chamber Illuminance Intensity',
          unit: 'klux',
          scientificMeaningAr: 'شدة الضوء المرئي على مستوى الرف المقاسة بمجس لوكس معاير.',
          scientificMeaningEn: 'Calibrated visible lux sensor reading at sample shelf plane.',
          impactOnResultAr: 'معايرة المصابيح وتنظيف الفلاتر الزجاجية يضمن استقرار التدفق الضوئي.',
          impactOnResultEn: 'Lamp aging reduces illuminance requiring longer exposure cycles.',
          isControllable: true,
          defaultValue: 18.0,
          min: 5.0,
          max: 30.0,
          step: 1.0,
        },
        {
          id: 'hours',
          symbol: 't',
          sub: 'h',
          nameAr: 'ساعات التعرض الضوئي المتواصل',
          nameEn: 'Cumulative Exposure Time',
          unit: 'hours',
          scientificMeaningAr: 'إجمالي الساعات الفعلية لإتمام دورة التأكيد الضوئي.',
          scientificMeaningEn: 'Total active irradiation hours logged.',
          impactOnResultAr: 'يوقف الجهاز التعرض تلقائياً فور بلوغ العداد الرقمي الحد المبرمج.',
          impactOnResultEn: 'Programmable lux-hour integrator terminates cycle upon target.',
          isControllable: true,
          defaultValue: 72,
          min: 24,
          max: 144,
          step: 6,
        },
      ],
      calculator: {
        resultSymbol: 'D',
        resultSub: 'lux',
        resultLabelAr: 'الجرعة الضوئية المرئية التراكمية',
        resultLabelEn: 'Cumulative Light Exposure',
        resultUnit: 'M lux·h',
        decimals: 2,
        formulaKey: 'ich_q1b_lux_hours',
        gaugeMin: 0,
        gaugeMax: 3.0,
        passRule: {
          type: 'gte',
          min: 1.2,
          passTextAr: 'استوفى الشرط الإلزامي لاختبار الثبات الضوئي ICH Q1B (≥ 1.20 مليون لوكس·ساعة)',
          passTextEn: 'ICH Q1B Pass — Minimum 1.20 Million lux·hours achieved',
          failTextAr: 'جرعة ضوئية غير مكتملة (< 1.20 M lux·h) — استكمل زمن التعرض',
          failTextEn: 'Insufficient Dose (< 1.20 M lux·h) — Continue irradiation',
          standardRef: 'ICH Q1B Minimum Integrated Dose: ≥ 1.20 M lux·h',
        },
      },
    },
  ],
  generic_thermal_cycling_chamber: [
    {
      id: 'thermal_cycling_ramp_rate',
      titleAr: 'معدل التغير الحراري في دورات التجميد والذوبان (Freeze–Thaw)',
      titleEn: 'Thermal Cycling Ramp Rate (ΔT / Δt)',
      compendialRef: 'ICH Q1A / ISTA 7D / WHO PQS',
      summaryAr:
        'يحدد سرعة الانتقال بين درجات الحرارة المتطرفة (−20°C إلى +40°C) للتحقق من عدم ترسب المادة الفعالة أو تشقق الأمبولات واللصاقات.',
      summaryEn:
        'Controls temperature transition rate between freeze and heat stress extremes to reveal precipitation, crystal growth, or seal failure.',
      lhs: [v('ramp', 'R', 'ramp')],
      rhs: [frac([op('|'), v('t_high', 'T', 'high'), op('−'), v('t_low', 'T', 'low'), op('|')], [v('cycle_min', 'Δt')])],
      variables: [
        {
          id: 't_high',
          symbol: 'T',
          sub: 'high',
          nameAr: 'درجة حرارة ذروة التسخين بالدورة',
          nameEn: 'High Cycle Temperature',
          unit: '°C',
          scientificMeaningAr: 'الطرف الحار للدورة الاختبارية (عادة +40°C أو +50°C).',
          scientificMeaningEn: 'Upper thermal soak setpoint (typically +40 °C).',
          impactOnResultAr: 'تختبر ثبات المستحلبات والمعلقات ضد الانفصال الحراري.',
          impactOnResultEn: 'Stresses emulsion viscosity and volatile seal tightness.',
          isControllable: true,
          defaultValue: 40,
          min: 25,
          max: 60,
          step: 5,
        },
        {
          id: 't_low',
          symbol: 'T',
          sub: 'low',
          nameAr: 'درجة حرارة ذروة التجميد بالدورة',
          nameEn: 'Low Cycle Temperature',
          unit: '°C',
          scientificMeaningAr: 'الطرف المتجمد للدورة (عادة −20°C أو −10°C).',
          scientificMeaningEn: 'Sub-zero freeze soak setpoint (typically −20 °C).',
          impactOnResultAr: 'يكشف تبلور المحاليل الفموية أو انكماش سدادات المطاط.',
          impactOnResultEn: 'Exposes API crystallization and elastomer shrinkage leaks.',
          isControllable: true,
          defaultValue: -20,
          min: -30,
          max: 5,
          step: 5,
        },
        {
          id: 'cycle_min',
          symbol: 'Δt',
          nameAr: 'زمن الانتقال الحراري بين الحدين',
          nameEn: 'Transition Ramp Duration',
          unit: 'min',
          scientificMeaningAr: 'الدقائق المستغرقة للوصول من T_low إلى T_high دون صدمة زجاجية.',
          scientificMeaningEn: 'Minutes allowed for controlled linear ramp.',
          impactOnResultAr: 'معدل مفرط السرعة يكسر القوارير الزجاجية بالإجهاد الحراري.',
          impactOnResultAr2: '',
          impactOnResultEn: 'Excessively rapid ramping risks glass vial thermal shock.',
          isControllable: true,
          defaultValue: 60,
          min: 15,
          max: 180,
          step: 15,
        } as any,
      ],
      calculator: {
        resultSymbol: 'R',
        resultSub: 'ramp',
        resultLabelAr: 'معدل التغير الحراري المبرمج',
        resultLabelEn: 'Controlled Ramp Rate',
        resultUnit: '°C/min',
        decimals: 2,
        formulaKey: 'thermal_cycling_ramp',
        gaugeMin: 0,
        gaugeMax: 5,
        passRule: {
          type: 'range',
          min: 0.3,
          max: 2.5,
          passTextAr: 'معدل تغير حراري مضبوط ومتوازن يقي القوارير من الصدمة الحرارية',
          passTextEn: 'Controlled Thermal Ramp (0.30–2.50 °C/min) — Safe for vials',
          failTextAr: 'معدل سريع جداً يسبب صدمة حرارية وتكثفاً مفاجئاً، أو بطيء جداً',
          failTextEn: 'Excessive thermal shock rate or sluggish compressor recovery',
          standardRef: 'ICH/ISTA Ramp Guideline: 0.30 – 2.50 °C/min',
        },
      },
    },
  ],
  // 10. ELEMENTAL, NITROGEN & ASHING ROOM (CH-ROOM-08)
  generic_dumas_analyzer: [
    {
      id: 'dumas_nitrogen_combustion',
      titleAr: 'معادلة النيتروجين الكلي بطريقة دوماس (Dumas Combustion %N — EDTA Check)',
      titleEn: 'Dumas Total Nitrogen & EDTA Recovery Equation (USP <1057> / AOAC 990.03)',
      compendialRef: 'USP <1057> / EP 2.5.33 / AOAC 990.03',
      summaryAr:
        'تحسب نسبة النيتروجين المئوية من كتلة N2 المكاملة بكاشف TCD بعد طرح الشاهد الجوي، وتُضرب في معامل تحويل البروتين (6.25 أو 6.38 للألبان)؛ معيار التحقق EDTA النظري يساوي 9.59% N.',
      summaryEn:
        'Calculates % Total Nitrogen from blank-corrected TCD peak mass integration; multiplied by Jones Factor (6.25) for crude protein. EDTA SST standard theoretical = 9.59% N.',
      lhs: [v('pct_n', '%N')],
      rhs: [frac([grp([v('m_n', 'm', 'N'), op('−'), v('m_blank', 'm', 'blank')])], [v('m_samp', 'm', 'sample')]), op('×'), n('100')],
      variables: [
        {
          id: 'm_n',
          symbol: 'm',
          sub: 'N',
          nameAr: 'كتلة النيتروجين المكاملة بكاشف TCD',
          nameEn: 'TCD Integrated Nitrogen Mass',
          unit: 'mg',
          scientificMeaningAr: 'كمية غاز N2 المحسوبة من مساحة قمة TCD ومعايرة الأسبارتيك/EDTA.',
          scientificMeaningEn: 'Mass of elemental N2 integrated from calibrated TCD chromatogram.',
          impactOnResultAr: 'عمود نحاس مستنفد أو تسرب أكسجين يشوه قمة TCD ويغير m_N.',
          impactOnResultEn: 'Exhausted copper reactor or air leaks distort TCD integration.',
          isControllable: true,
          defaultValue: 9.65,
          min: 5.0,
          max: 15.0,
          step: 0.05,
        },
        {
          id: 'm_blank',
          symbol: 'm',
          sub: 'blank',
          nameAr: 'شاهد الهواء الجوي المحصور بالكبسولة',
          nameEn: 'Trapped Air & Capsule Blank',
          unit: 'mg',
          scientificMeaningAr: 'كمية النيتروجين الخلفية من كبسولة القصدير وتطهير القرص الدوار.',
          scientificMeaningEn: 'Residual background nitrogen from empty foil capsule.',
          impactOnResultAr: 'يجب طي الكبسولة بإحكام لمنع تضخم الشاهد بالنيتروجين الجوي.',
          impactOnResultEn: 'Tight tin crimping minimizes trapped 78% N2 air.',
          isControllable: true,
          defaultValue: 0.05,
          min: 0.01,
          max: 1.0,
          step: 0.02,
        },
        {
          id: 'm_samp',
          symbol: 'm',
          sub: 'sample',
          nameAr: 'كتلة عينة EDTA الموزونة بالميزان',
          nameEn: 'Sample / EDTA Mass Weighed',
          unit: 'mg',
          scientificMeaningAr: 'الكتلة الموزونة بدقة على ميزان مايكرو أو 0.01 ملغ قبل الكبس.',
          scientificMeaningEn: 'Gravimetric sample mass sealed into tin capsule.',
          impactOnResultAr: 'تجنب انسكاب المسحوق خارج الكبسولة لضمان تناسب الكتلة.',
          impactOnResultEn: 'Static powder spill causes erroneously low %N.',
          isControllable: true,
          defaultValue: 100.0,
          min: 60.0,
          max: 150.0,
          step: 2.0,
        },
      ],
      calculator: {
        resultSymbol: '%N',
        resultLabelAr: 'نسبة النيتروجين الكلي (اختبار EDTA القياسي = 9.59%)',
        resultLabelEn: 'Total Nitrogen (% w/w — EDTA Ref 9.59%)',
        resultUnit: '% w/w',
        decimals: 2,
        formulaKey: 'dumas_nitrogen_pct',
        gaugeMin: 5,
        gaugeMax: 14,
        passRule: {
          type: 'range',
          min: 9.40,
          max: 9.75,
          passTextAr: 'مطابق لمعيار تحقق EDTA الدستوري (9.40 – 9.75 %N)',
          passTextEn: 'EDTA SST Pass — Recovery within 9.40 – 9.75 %N (±1.5% rel)',
          failTextAr: 'خارج مجال تحقق EDTA — افحص عمود الاختزال النحاسي أو إحكام الغاز',
          failTextEn: 'EDTA Recovery Out-of-Spec — Check Cu reduction tube & gas seals',
          standardRef: 'USP <1057> / AOAC 990.03 EDTA Acceptance: 9.40 – 9.75 %N',
        },
      },
    },
  ],
  generic_kjeldahl_system: [
    {
      id: 'kjeldahl_nitrogen_assay',
      titleAr: 'معادلة تقدير النيتروجين الدستوري بطريقة كلدال (USP <461>)',
      titleEn: 'Kjeldahl Volumetric Nitrogen Equation (USP <461> / EP 2.5.9)',
      compendialRef: 'USP <461> / EP 2.5.9',
      summaryAr:
        'تحسب نسبة النيتروجين الكلي من صافي حجم حمض المعايرة المستهلك (V_s − V_b) مضروباً في عياريته والوزن الذري للنيتروجين 14.007.',
      summaryEn:
        'Computes total reduced nitrogen % from net standard acid titrant volume, acid normality, and nitrogen atomic mass (14.007 mg/meq).',
      lhs: [v('pct_n_kj', '%N')],
      rhs: [
        frac(
          [grp([v('v_acid', 'V', 'S'), op('−'), v('v_blank', 'V', 'B')]), op('·'), v('norm', 'N', 'acid'), op('·'), n('14.007')],
          [v('m_samp', 'm', 'mg')]
        ),
        op('×'),
        n('100'),
      ],
      variables: [
        {
          id: 'v_acid',
          symbol: 'V',
          sub: 'S',
          nameAr: 'حجم حمض المعايرة المستهلك للعينة',
          nameEn: 'Sample Titration Acid Volume',
          unit: 'mL',
          scientificMeaningAr: 'حجم HCl أو H2SO4 القياسي المستهلك لمعادلة NH3 المقطرة بحمض البوريك.',
          scientificMeaningEn: 'Standard acid volume required to titrate trapped ammonium borate.',
          impactOnResultAr: 'أي تسرب لأبخرة NH3 من المكثف يخفض V_S بشكل حاد.',
          impactOnResultEn: 'Condenser NH3 vapor loss causes directly lower V_S.',
          isControllable: true,
          defaultValue: 14.20,
          min: 5.0,
          max: 25.0,
          step: 0.1,
        },
        {
          id: 'v_blank',
          symbol: 'V',
          sub: 'B',
          nameAr: 'حجم الشاهد الكيميائي (Reagent Blank)',
          nameEn: 'Reagent Blank Titration Volume',
          unit: 'mL',
          scientificMeaningAr: 'حجم الحمض المستهلك لاختبار الشاهد الحاوي على H2SO4 وأقراص المحفز فقط.',
          scientificMeaningEn: 'Titrant consumed by reagent-only blank run.',
          impactOnResultAr: 'ارتفاع الشاهد عن 0.5 mL يدل على تلوث الكواشف أو طفر NaOH.',
          impactOnResultEn: 'Blank > 0.5 mL indicates contaminated H3BO3 or caustic splash.',
          isControllable: true,
          defaultValue: 0.25,
          min: 0.05,
          max: 1.5,
          step: 0.05,
        },
        {
          id: 'norm',
          symbol: 'N',
          sub: 'acid',
          nameAr: 'عيارية محلول الحمض القياسي',
          nameEn: 'Standard Acid Normality',
          unit: 'eq/L',
          scientificMeaningAr: 'التركيز العياري الدقيق لحمض الكلور أو الكبريت المعاير.',
          scientificMeaningEn: 'Standardized normality of titrant acid.',
          impactOnResultAr: 'ثابت معايرة التفاعلات الحجمية.',
          impactOnResultEn: 'Stoichiometric titration factor.',
        },
        {
          id: 'm_samp',
          symbol: 'm',
          sub: 'mg',
          nameAr: 'كتلة العينة المهضومة بالميلليغرام',
          nameEn: 'Digested Sample Mass',
          unit: 'mg',
          scientificMeaningAr: 'الكتلة الأولية الموزونة داخل أنبوب كلدال الزجاجي 250 مل.',
          scientificMeaningEn: 'Initial specimen mass weighed into digestion tube.',
          impactOnResultAr: 'يتناسب عكسياً في المقام لتعيين النسبة المئوية.',
          impactOnResultEn: 'Denominator normalization to % w/w.',
          isControllable: true,
          defaultValue: 250.0,
          min: 150.0,
          max: 400.0,
          step: 10.0,
        },
      ],
      calculator: {
        resultSymbol: '%N',
        resultLabelAr: 'نسبة النيتروجين المحسوبة بكلدال',
        resultLabelEn: 'Kjeldahl Nitrogen (% w/w)',
        resultUnit: '% w/w',
        decimals: 2,
        formulaKey: 'kjeldahl_nitrogen_pct',
        gaugeMin: 2,
        gaugeMax: 15,
        passRule: {
          type: 'range',
          min: 7.40,
          max: 8.20,
          passTextAr: 'نتيجة مطابقة لمجال الدواء القياسي (7.40 – 8.20 %N — USP <461>)',
          passTextEn: 'USP <461> Pass — Nitrogen within specification (7.40 – 8.20%)',
          failTextAr: 'خارج النطاق المحدد — تحقق من تمام الهضم، تبريد المكثف، وحجم الشاهد',
          failTextEn: 'Out-of-Spec — Verify complete acid mineralization & NH3 condensation',
          standardRef: 'USP <461> / EP 2.5.9 Model Assay Spec: 7.40 – 8.20 %N',
        },
      },
    },
  ],
  generic_muffle_furnace: [
    {
      id: 'usp_281_roi_calc',
      titleAr: 'معادلة المتبقي عند الاشتعال والرماد الكبريتي (USP <281>)',
      titleEn: 'Residue on Ignition / Sulfated Ash Equation (USP <281> / EP 2.4.14)',
      compendialRef: 'USP <281> / EP 2.4.14',
      summaryAr:
        'تحسب نسبة الشوائب غير العضوية المتبقية بعد تفحيم العينة العضوية وحرقها عند 600 ± 50 °C مع حمض الكبريتيك حتى ثبات الوزن (اختلاف ≤ 0.5 mg خلال نصف ساعة إشعال إضافي).',
      summaryEn:
        'Quantifies inorganic residue (%ROI) left after sulfated charring and 600 ± 50 °C ignition to constant crucible mass (± 0.5 mg between successive 30-min ignitions).',
      lhs: [v('roi_pct', '%ROI')],
      rhs: [frac([grp([v('w_final', 'W', 'final'), op('−'), v('w_cruc', 'W', 'crucible')])], [v('w_samp', 'W', 'sample')]), op('×'), n('100')],
      variables: [
        {
          id: 'w_final',
          symbol: 'W',
          sub: 'final',
          nameAr: 'وزن البوتقة مع الرماد بعد التبريد بالمجفف',
          nameEn: 'Ignited Crucible + Ash Weight',
          unit: 'g',
          scientificMeaningAr: 'الكتلة النهائية للبوتقة الخزفية أو البلاتينية بعد تبريدها 30 دقيقة في المجفف.',
          scientificMeaningEn: 'Constant post-ignition mass after desiccator equilibration.',
          impactOnResultAr: 'الوزن والـ بوتقة ساخنة أو رطبة بالهواء يرفع W_final خطأً.',
          impactOnResultEn: 'Weighing warm or moisture-exposed crucibles causes drift.',
          isControllable: true,
          defaultValue: 24.5132,
          min: 24.5120,
          max: 24.5200,
          step: 0.0002,
        },
        {
          id: 'w_cruc',
          symbol: 'W',
          sub: 'crucible',
          nameAr: 'وزن البوتقة الفارغة المعايرة بالفرن (Tare)',
          nameEn: 'Tared Empty Crucible Weight',
          unit: 'g',
          scientificMeaningAr: 'وزن البوتقة الفارغة المحروقة مسبقاً عند 600 °C حتى ثبات الوزن.',
          scientificMeaningEn: 'Pre-ignited constant crucible tare weight.',
          impactOnResultAr: 'خط الأساس الوزني لحساب كتلة الرماد الصافي.',
          impactOnResultEn: 'Gravimetric zero baseline.',
        },
        {
          id: 'w_samp',
          symbol: 'W',
          sub: 'sample',
          nameAr: 'وزن العينة الدوائية الأصلية',
          nameEn: 'Initial Sample Weight',
          unit: 'g',
          scientificMeaningAr: 'عادة 1.0 إلى 2.0 غرام من المادة الفعالة وفق دستور الأدوية.',
          scientificMeaningEn: 'Compendial specimen charge (typically 1.0–2.0 g).',
          impactOnResultAr: 'كتلة صغيرة جداً تقلل دقة قياس الرماد الميكروي.',
          impactOnResultEn: 'Larger sample weights improve ash gravimetric sensitivity.',
          isControllable: true,
          defaultValue: 2.000,
          min: 1.000,
          max: 5.000,
          step: 0.250,
        },
      ],
      calculator: {
        resultSymbol: '%ROI',
        resultLabelAr: 'نسبة المتبقي عند الاشتعال (الرماد الكبريتي)',
        resultLabelEn: 'Residue on Ignition (% Sulfated Ash)',
        resultUnit: '% w/w',
        decimals: 3,
        formulaKey: 'usp_281_residue_ignition',
        gaugeMin: 0,
        gaugeMax: 0.30,
        passRule: {
          type: 'lte',
          max: 0.10,
          passTextAr: 'مطابق للمواصفة الدستورية للمواد الفعالة (ROI ≤ 0.10% USP <281>)',
          passTextEn: 'USP <281> Pass — Sulfated Ash NMT 0.10%',
          failTextAr: 'تجاوز حد الرماد الدستوري (> 0.10%) — تأكد من تمام احتراق الكربون أو حقق بالشوائب',
          failTextEn: 'Fail (> 0.10%) — Verify complete ash whiteness or investigate inorganic contamination',
          standardRef: 'Typical Compendial Limit (USP <281>): NMT 0.10%',
        },
      },
    },
  ],
  generic_microwave_digester: [
    {
      id: 'microwave_elemental_dilution',
      titleAr: 'معادلة تركيز الشوائب العنصرية بعد الهضم بالميكروويف (USP <233>)',
      titleEn: 'Post-Digestion Elemental Concentration Conversion (USP <233> / ICH Q3D)',
      compendialRef: 'USP <233> / ICH Q3D',
      summaryAr:
        'تحول قراءة المحلول المهضوم المقاسة بجهاز ICP-MS/AAS (بوحدة µg/L) إلى تركيز الشائبة المعدنية الحقيقي داخل الدواء الصلب (mg/kg) بمعلومية الحجم النهائي للدورق ووزن العينة.',
      summaryEn:
        'Converts ICP-MS/AAS digestate ppb concentration into true solid drug elemental impurity concentration (mg/kg) against ICH Q3D PDE thresholds.',
      lhs: [v('c_drug', 'C', 'drug')],
      rhs: [frac([v('c_icp', 'C', 'ICP'), op('·'), v('v_final', 'V', 'digest')], [v('m_samp', 'm', 'sample'), op('·'), n('1000')])],
      variables: [
        {
          id: 'c_icp',
          symbol: 'C',
          sub: 'ICP',
          nameAr: 'تركيز الرصاص المقاس في المحلول المهضوم',
          nameEn: 'Measured Digestate Conc (Pb)',
          unit: 'µg/L (ppb)',
          scientificMeaningAr: 'قراءة ICP-MS للمحلول الصافي بعد الهضم الحمضي المغلق.',
          scientificMeaningEn: 'Instrumental concentration measured in acid digestate.',
          impactOnResultAr: 'الترسيب غير التام يخفض C_ICP ويعطي نتيجة مطمئنة كاذبة.',
          impactOnResultEn: 'Incomplete mineralization causes false-low trace element signal.',
          isControllable: true,
          defaultValue: 4.2,
          min: 0.5,
          max: 25.0,
          step: 0.5,
        },
        {
          id: 'v_final',
          symbol: 'V',
          sub: 'digest',
          nameAr: 'الحجم النهائي بعد إكمال الهضم بالماء فائق النقاء',
          nameEn: 'Final Volumetric Flask Volume',
          unit: 'mL',
          scientificMeaningAr: 'حجم التخفيف القياسي للمحلول بعد تفريغ وعاء TFM وتكملته.',
          scientificMeaningEn: 'Calibrated Class A volume post-digestion transfer.',
          impactOnResultAr: 'تخفيف مضاعف يرفع معامل الضرب وتزداد أهمية عدم التلوث.',
          impactOnResultEn: 'Lower dilution volumes improve trace method LOD.',
          isControllable: true,
          defaultValue: 25.0,
          min: 10.0,
          max: 100.0,
          step: 5.0,
        },
        {
          id: 'm_samp',
          symbol: 'm',
          sub: 'sample',
          nameAr: 'كتلة الدواء المهضوم داخل وعاء PTFE-TFM',
          nameEn: 'Digested Sample Charge',
          unit: 'g',
          scientificMeaningAr: 'عادة 0.25 – 0.50 g للتحلل التام دون ضغط غازي مفرط.',
          scientificMeaningEn: 'Organic charge limited per high-pressure rotor rating.',
          impactOnResultAr: 'تجاوز 0.5 g للأحماض المركزة يرفع ضغط الوعاء خطر فتح صمام الأمان.',
          impactOnResultEn: 'Excessive organic mass causes runaway CO2/NOx pressure spikes.',
          isControllable: true,
          defaultValue: 0.50,
          min: 0.20,
          max: 1.00,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'Pb',
        resultLabelAr: 'تركيز الرصاص الكلي في المستحضر (ICH Q3D حد الفموي = 0.50 ppm)',
        resultLabelEn: 'Sample Lead Concentration (ICH Q3D Oral Limit = 0.50 mg/kg)',
        resultUnit: 'mg/kg (ppm)',
        decimals: 3,
        formulaKey: 'microwave_digest_conc',
        gaugeMin: 0,
        gaugeMax: 1.2,
        passRule: {
          type: 'lte',
          max: 0.50,
          passTextAr: 'مطابق لحد ICH Q3D الفموي لعنصر الرصاص (Pb ≤ 0.50 mg/kg)',
          passTextEn: 'ICH Q3D / USP <232> Pass — Lead NMT 0.50 mg/kg (ppm)',
          failTextAr: 'تجاوز حد السُّمية الدستوري (> 0.50 ppm) — تحقق من نظافة أوعية TFM وبلانك الحمض',
          failTextEn: 'OOS (> 0.50 mg/kg) — Check HNO3 acid blank & vessel TFM leaching',
          standardRef: 'ICH Q3D Class 1 Oral Concentration Limit (Pb): NMT 0.50 µg/g',
        },
      },
    },
  ],
  generic_pharma_refrigerator: [
    {
      id: 'pharma_fridge_mkt_eq',
      titleAr: 'متوسط الحرارة الحركية في ثلاجة الحجر الصحي (USP <1079> MKT 2–8 °C)',
      titleEn: 'Quarantine Refrigerator Mean Kinetic Temperature (USP <1079> 2–8 °C)',
      compendialRef: 'USP <1079> / EU GDP',
      summaryAr:
        'يُظهر التأثير الأسي للارتفاعات الحرارية العابرة في ثلاجات حفظ العينات المبردة (2.0–8.0 °C) باستخدام طاقة التنشيط الدستورية ΔH = 83.144 kJ/mol.',
      summaryEn:
        'Evaluates cumulative thermal stress across temperature swings in 2–8 °C sample quarantine refrigerators via Arrhenius kinetics.',
      lhs: [v('MKT', 'T', 'K')],
      rhs: [
        frac(
          [op('−'), v('dH', 'ΔH', '')],
          [v('R', 'R', ''), op('·'), fn('ln', [frac([fn('exp', [op('−'), v('k1', 'ΔH/RT₁', '')]), op('+'), fn('exp', [op('−'), v('k2', 'ΔH/RT₂', '')])], [n('2')])])]
        ),
      ],
      variables: [
        {
          id: 't_min',
          symbol: 'T',
          sub: 'min',
          nameAr: 'أدنى قراءة حرارة لجلايكول الثلاجة',
          nameEn: 'Minimum Glycol Probe Temperature',
          unit: '°C',
          scientificMeaningAr: 'يجب بقاؤها ≥ 2.0 °C لمنع تجمد المحاليل البيولوجية.',
          scientificMeaningEn: 'Must remain ≥ 2.0 °C to avoid freezing labile biologics.',
          impactOnResultAr: 'الهبوط دون 2 °C يكسر مستحلبات اللقاحات ويعطب البروتينات.',
          impactOnResultEn: 'Sub-2 °C excursions freeze-denature biologics and emulsions.',
          isControllable: true,
          defaultValue: 3.8,
          min: 0.5,
          max: 7.0,
          step: 0.2,
        },
        {
          id: 't_max',
          symbol: 'T',
          sub: 'max',
          nameAr: 'أعلى قراءة حرارة لجلايكول الثلاجة',
          nameEn: 'Maximum Glycol Probe Temperature',
          unit: '°C',
          scientificMeaningAr: 'ذروة الحرارة المسجلة أثناء فتح الباب المتكرر.',
          scientificMeaningEn: 'Peak recorded ballast temperature across shift.',
          impactOnResultAr: 'تزيد أُسياً في متوسط الحرارة الحركية المرجح.',
          impactOnResultEn: 'Contributes exponentially higher weight to MKT.',
          isControllable: true,
          defaultValue: 6.2,
          min: 3.0,
          max: 14.0,
          step: 0.2,
        },
      ],
      calculator: {
        resultSymbol: 'MKT',
        resultLabelAr: 'متوسط الحرارة الحركية الفعلي داخل الثلاجة (2.0–8.0 °C)',
        resultLabelEn: 'Quarantine Refrigerator Mean Kinetic Temperature',
        resultUnit: '°C',
        decimals: 2,
        formulaKey: 'pharma_fridge_mkt',
        gaugeMin: 0,
        gaugeMax: 15,
        passRule: {
          type: 'range',
          min: 2.0,
          max: 8.0,
          passTextAr: 'ضمن نطاق التبريد الصيدلاني الصارم 2.0 – 8.0 °C',
          passTextEn: 'Compendial Cold-Chain Pass (2.0 – 8.0 °C)',
          failTextAr: 'خروج عن نطاق 2–8 °C — مراجعة محضر الانحراف وتقليل زمن فتح الباب',
          failTextEn: 'Cold-Chain Excursion (< 2 or > 8 °C) — Trigger CAPA audit',
          standardRef: 'USP <1079> Good Storage & Distribution (2–8 °C)',
        },
      },
    },
  ],
  generic_ir_thermometer: [
    {
      id: 'ir_coldchain_emissivity',
      titleAr: 'تصحيح قراءة الأشعة تحت الحمراء وفق معامل الانبعاثية (Stefan-Boltzmann)',
      titleEn: 'Emissivity-Corrected Surface Temperature (Stefan-Boltzmann Law)',
      compendialRef: 'USP <1079> / ASTM E1965',
      summaryAr:
        'تحسب الحرارة الحقيقية للعبوة المستلمة من الإشعاع المقاس عند ε = 0.95 مع عزل انعكاس حرارة غرفة الاستلام عند تغير انبعاثية السطح.',
      summaryEn:
        'Recovers true cold-chain surface temperature by stripping reflected room radiation when target emissivity differs from ε = 0.95.',
      lhs: [v('T', 'T', 'obj'), op('⁴')],
      rhs: [
        frac(
          [v('Tapp', 'T', 'app'), op('⁴'), op('−'), grp([n('1'), op('−'), v('eps_true', 'ε', '')]), v('Tamb', 'T', 'amb'), op('⁴')],
          [v('eps_true', 'ε', '')]
        ),
      ],
      variables: [
        {
          id: 't_meas',
          symbol: 'T',
          sub: 'meas',
          nameAr: 'القراءة الظاهرة على شاشة المقياس الليزري',
          nameEn: 'Uncorrected Displayed IR Reading',
          unit: '°C',
          scientificMeaningAr: 'القراءة الظاهرية المقاسة عند الضبط الافتراضي ε = 0.95.',
          scientificMeaningEn: 'Displayed reading taken with gun fixed at ε = 0.95.',
          impactOnResultAr: 'تطابق الحقيقة على الكرتون (ε=0.95) لكنها تخطئ بشدة على المعدن.',
          impactOnResultEn: 'Accurate on matte cartons but severely biased on shiny foils.',
          isControllable: true,
          defaultValue: 4.8,
          min: 0.0,
          max: 20.0,
          step: 0.2,
        },
        {
          id: 'eps_true',
          symbol: 'ε',
          nameAr: 'معامل الانبعاثية الحقيقي لسطح العبوة',
          nameEn: 'True Target Surface Emissivity',
          unit: '',
          scientificMeaningAr: '0.95 للورق/الزجاج الملصق، ~0.20 للألمنيوم اللامع.',
          scientificMeaningEn: '0.95 for matte cardboard/glass, ~0.20 for polished foil.',
          impactOnResultAr: 'انخفاض ε يجعل الحساس يلتقط حرارة سقف الغرفة المنعكسة.',
          impactOnResultEn: 'Low ε reflects warm room ceiling radiation into the sensor.',
          isControllable: true,
          defaultValue: 0.95,
          min: 0.20,
          max: 1.00,
          step: 0.05,
        },
        {
          id: 't_amb',
          symbol: 'T',
          sub: 'amb',
          nameAr: 'درجة حرارة الهواء في غرفة الاستلام',
          nameEn: 'Ambient Receiving Room Temp',
          unit: '°C',
          scientificMeaningAr: 'الحرارة الخلفية التي تنعكس عن الأسطح قليلة الانبعاثية.',
          scientificMeaningEn: 'Background room temperature reflected off low-ε foils.',
          impactOnResultAr: 'تسبب ارتفاعاً كاذباً في القراءة إذا كان السطح عاكساً.',
          impactOnResultEn: 'Elevates apparent reading on reflective targets.',
          isControllable: true,
          defaultValue: 22.0,
          min: 15.0,
          max: 30.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'T',
        resultSub: 'obj',
        resultLabelAr: 'الحرارة الفعلية المصححة للعبوة المستلمة',
        resultLabelEn: 'True Emissivity-Corrected Package Temperature',
        resultUnit: '°C',
        decimals: 2,
        formulaKey: 'ir_emissivity_corr',
        gaugeMin: -10,
        gaugeMax: 15,
        passRule: {
          type: 'range',
          min: 2.0,
          max: 8.0,
          passTextAr: 'سلسلة التبريد سليمة عند الاستلام (2.0 – 8.0 °C)',
          passTextEn: 'Cold-Chain Intact at Receipt (2.0 – 8.0 °C)',
          failTextAr: 'قراءة خارج الحد أو خطأ انبعاثية حاد — استخدم شريطاً معتماً ε=0.95 أو مسبار Type-K',
          failTextEn: 'Out of 2–8 °C or severe ε error — Apply matte tape / verify via Type-K probe',
          standardRef: 'USP <1079> Cold-Chain Verification (2–8 °C)',
        },
      },
    },
  ],
  generic_vacuum_desiccator: [
    {
      id: 'desiccator_constant_weight_eq',
      titleAr: 'معيار ثبات الوزن الدستوري بعد التبريد في المجفف (USP <281> / <731>)',
      titleEn: 'Compendial Constant Mass Equilibrium Verification',
      compendialRef: 'USP <281> / USP <731>',
      summaryAr:
        'تتحقق من عدم امتصاص العينة أو البوتقة لأي رطوبة أثناء التبريد في المجفف الزجاجي بحيث لا يتجاوز فرق الوزنين المتتاليين 0.50 mg.',
      summaryEn:
        'Confirms complete dryness and desiccator seal integrity between consecutive cooling/weighing cycles (Δm ≤ 0.50 mg).',
      lhs: [v('dm', 'Δm', '')],
      rhs: [op('|'), v('w_1', 'W', '1'), op('−'), v('w_2', 'W', '2'), op('|'), op('×'), n('1000')],
      variables: [
        {
          id: 'w_1',
          symbol: 'W',
          sub: '1',
          nameAr: 'الوزن الأول بعد التبريد 30 دقيقة في المجفف',
          nameEn: 'First Mass After 30-min Desiccator Cooling',
          unit: 'g',
          scientificMeaningAr: 'كتلة البوتقة/المعيار الموزونة فور استخراجها من المجفف.',
          scientificMeaningEn: 'Mass recorded after primary desiccator equilibration.',
          impactOnResultAr: 'تُقارن مع دورة التجفيف والتبريد الثانية.',
          impactOnResultEn: 'Reference baseline for consecutive constant-weight check.',
          isControllable: true,
          defaultValue: 24.5124,
          min: 24.5000,
          max: 24.5300,
          step: 0.0002,
        },
        {
          id: 'w_2',
          symbol: 'W',
          sub: '2',
          nameAr: 'الوزن الثاني بعد إعادة التسخين والتبريد في المجفف',
          nameEn: 'Second Mass After Re-Drying & Cooling',
          unit: 'g',
          scientificMeaningAr: 'يجب أن يقارب W₁ بفارق لا يتعدى 0.50 مغ.',
          scientificMeaningEn: 'Repeat weighing verifying zero moisture reabsorption.',
          impactOnResultAr: 'تباعد القيمتين يدل على تشبع السليكا جيل أو تسرب الحافة.',
          impactOnResultEn: 'Divergence indicates spent desiccant or vacuum flange leak.',
          isControllable: true,
          defaultValue: 24.5122,
          min: 24.5000,
          max: 24.5300,
          step: 0.0002,
        },
      ],
      calculator: {
        resultSymbol: 'Δm',
        resultLabelAr: 'فرق الكتلة بين دورتي التبريد في المجفف',
        resultLabelEn: 'Consecutive Weighing Mass Delta (Δm)',
        resultUnit: 'mg',
        decimals: 2,
        formulaKey: 'desiccator_constant_mass',
        gaugeMin: 0,
        gaugeMax: 1.5,
        passRule: {
          type: 'lte',
          max: 0.50,
          passTextAr: 'تحقق ثبات الوزن الدستوري (Δm ≤ 0.50 mg) والمجفف محكم تماماً',
          passTextEn: 'Constant Mass Achieved (Δm ≤ 0.50 mg per USP <281>/<731>)',
          failTextAr: 'عدم ثبات الوزن (> 0.50 mg) — نشّط السليكا جيل وأعد تشحيم الشفة وكرر الدورة',
          failTextEn: 'Mass Not Constant (> 0.50 mg) — Regenerate silica gel & repeat cycle',
          standardRef: 'USP <281> & <731> Constant Weight Criterion: Δm ≤ 0.50 mg',
        },
      },
    },
  ],
  generic_antistatic_ionizer: [
    {
      id: 'ionizer_coulomb_bias_eq',
      titleAr: 'خطأ الوزن الكاذب الناتج عن الشحنة الاستاتيكية المتبقية (USP <1251>)',
      titleEn: 'Electrostatic Coulomb Force Weighing Bias (USP <1251>)',
      compendialRef: 'USP <1251> / ANSI ESD STM3.1',
      summaryAr:
        'يحسب القوة الكهروستاتيكية الكاذبة بالملليغرام التي يقرؤها الميزان التحليلي نتيجة بقاء فولتية ساكنة على الوعاء ومدى نجاح المؤيّن في إخمادها.',
      summaryEn:
        'Calculates phantom balance mass drift (mg) induced by un-neutralized surface voltage against the grounded weighing pan.',
      lhs: [v('dm', 'Δm', 'ESD')],
      rhs: [
        frac(
          [v('eps0', 'ε', '0'), v('A', 'A', ''), grp([frac([v('v_res', 'V', 'res')], [v('d_mm', 'd', '')])], '2')],
          [n('2'), v('g', 'g', '')]
        ),
      ],
      variables: [
        {
          id: 'v_res',
          symbol: 'V',
          sub: 'res',
          nameAr: 'الشحنة الكهربائية المتبقية على الوعاء',
          nameEn: 'Residual Vessel Surface Voltage',
          unit: 'V',
          scientificMeaningAr: 'بعد المؤيّن تهبط من 2500 V إلى أقل من ±15 V.',
          scientificMeaningEn: 'Drops from 2500 V static buildup to < ±15 V post-ionizer.',
          impactOnResultAr: 'تتناسب القوة الكاذبة مع مربع الجهد المتبقي (V²).',
          impactOnResultEn: 'Error scales quadratically (V²) with residual static voltage.',
          isControllable: true,
          defaultValue: 15,
          min: 0,
          max: 2500,
          step: 25,
        },
        {
          id: 'd_mm',
          symbol: 'd',
          nameAr: 'المسافة بين سطح الوعاء المشحون وهيكل الميزان',
          nameEn: 'Vessel-to-Floor Ground Separation',
          unit: 'mm',
          scientificMeaningAr: 'المسافة الفاصلة داخل حجرة الوزن (نموذجياً 15 مم).',
          scientificMeaningEn: 'Clearance to grounded weighing floor.',
          impactOnResultAr: 'اقتراب العينة يزيد شدة الحقل والانزياح الوهمي.',
          impactOnResultEn: 'Smaller separation intensifies capacitive electrostatic pull.',
          isControllable: true,
          defaultValue: 15,
          min: 5,
          max: 40,
          step: 1,
        },
      ],
      calculator: {
        resultSymbol: 'Δm',
        resultSub: 'ESD',
        resultLabelAr: 'انحراف الوزن الاستاتيكي الوهمي على كفة الميزان',
        resultLabelEn: 'Phantom Electrostatic Balance Drift',
        resultUnit: 'mg',
        decimals: 4,
        formulaKey: 'ionizer_static_bias',
        gaugeMin: 0,
        gaugeMax: 5.0,
        passRule: {
          type: 'lte',
          max: 0.05,
          passTextAr: 'تم تفريغ الشحنات بنجاح (الخطأ الاستاتيكي ≤ 0.05 mg — آمن للوزن التحليلي)',
          passTextEn: 'Static Neutralized (Bias ≤ 0.05 mg — USP <1251> Safe)',
          failTextAr: 'انحراف استاتيكي خطير (> 0.05 mg) — مرّر القارورة أمام إبر المؤيّن قبل الوزن',
          failTextEn: 'Severe Static Bias (> 0.05 mg) — Neutralize vessel before pan placement',
          standardRef: 'USP <1251> Weighing on an Analytical Balance (Electrostatic Control)',
        },
      },
    },
  ],
  generic_thermo_hygrometer: [
    {
      id: 'air_buoyancy_density_eq',
      titleAr: 'معادلة كثافة الهواء الدستورية لتصحيح دافعة الطفو (OIML R111 / USP <41>)',
      titleEn: 'OIML R111 Air Density Formula for Buoyancy Mass Correction',
      compendialRef: 'OIML R111-1 / USP <41>',
      summaryAr:
        'تحسب كثافة الهواء الحقيقية ρₐ من الحرارة والرطوبة والضغط البارومتري لحساب عامل تصحيح الطفو الهوائي في غرف الموازين التحليلية والميكروية.',
      summaryEn:
        'Computes ambient air density ρₐ (mg/cm³) from room T, RH%, and barometric pressure to correct air-buoyancy displacement errors.',
      lhs: [v('rho_a', 'ρ', 'a')],
      rhs: [
        frac(
          [n('0.34848'), v('p_hpa', 'P', ''), op('−'), n('0.009'), v('rh_pct', 'RH', ''), fn('exp', [n('0.061'), v('t_c', 'T', '')])],
          [n('273.15'), op('+'), v('t_c', 'T', '')]
        ),
      ],
      variables: [
        {
          id: 't_c',
          symbol: 'T',
          nameAr: 'درجة حرارة غرفة الموازين',
          nameEn: 'Balance Room Temperature',
          unit: '°C',
          scientificMeaningAr: 'النطاق القياسي الدستوري 21.0 ± 0.5 °C.',
          scientificMeaningEn: 'Standard metrology target 21.0 ± 0.5 °C.',
          impactOnResultAr: 'تمدد الهواء بالحرارة يخفض كثافته ρₐ.',
          impactOnResultEn: 'Warmer air decreases ambient air density.',
          isControllable: true,
          defaultValue: 21.0,
          min: 15.0,
          max: 30.0,
          step: 0.2,
        },
        {
          id: 'p_hpa',
          symbol: 'P',
          nameAr: 'الضغط الجوي البارومتري',
          nameEn: 'Barometric Pressure',
          unit: 'hPa',
          scientificMeaningAr: 'الضغط القياسي عند سطح البحر 1013.25 hPa.',
          scientificMeaningEn: 'Standard sea-level pressure 1013.25 hPa.',
          impactOnResultAr: 'العامل الأكبر تأثيراً في كثافة الهواء ودافعة الطفو.',
          impactOnResultEn: 'Dominant physical variable governing air buoyancy force.',
          isControllable: true,
          defaultValue: 1013.25,
          min: 800,
          max: 1050,
          step: 1.0,
        },
        {
          id: 'rh_pct',
          symbol: 'RH',
          nameAr: 'الرطوبة النسبية في غرفة الموازين',
          nameEn: 'Relative Humidity',
          unit: '%',
          scientificMeaningAr: 'المثالي 45–55% RH لمنع جفاف الهواء والكهرباء الساكنة.',
          scientificMeaningEn: 'Optimal 45–55% RH prevents static buildup & hydration.',
          impactOnResultAr: 'بخار الماء أخف من الهواء الجاف فيخفض الكثافة قليلاً.',
          impactOnResultEn: 'Humid air is slightly less dense than dry nitrogen/oxygen.',
          isControllable: true,
          defaultValue: 50.0,
          min: 20,
          max: 80,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'ρ',
        resultSub: 'a',
        resultLabelAr: 'كثافة الهواء اللحظية في غرفة الموازين (القياسية ≈ 1.20 mg/cm³)',
        resultLabelEn: 'Ambient Air Density in Balance Room (ρₐ)',
        resultUnit: 'mg/cm³',
        decimals: 4,
        formulaKey: 'air_buoyancy_density',
        gaugeMin: 0.85,
        gaugeMax: 1.35,
        passRule: {
          type: 'range',
          min: 1.08,
          max: 1.26,
          passTextAr: 'كثافة الهواء ضمن النطاق المعياري OIML R111 (1.08–1.26 mg/cm³)',
          passTextEn: 'Standard Metrology Air Density Band (OIML R111 Compliant)',
          failTextAr: 'انحراف جوي كبير (ارتفاع جغرافي أو خلل تكييف) — طبّق معامل تصحيح الطفو إلزامياً',
          failTextEn: 'Outside standard band — Apply full CIPM buoyancy factor before release',
          standardRef: 'OIML R111-1 Reference Air Density (ρ₀ = 1.2 mg/cm³)',
        },
      },
    },
  ],
  generic_gas_generator: [
    {
      id: 'gas_gen_impurity_eq',
      titleAr: 'مجموع الشوائب الغازية التراكمي لمولدات الكروماتوغرافيا (GC Grade ≥ 99.9995%)',
      titleEn: 'Total Carrier / Fuel Gas Trace Impurity Budget (GC-FID / MS)',
      compendialRef: 'USP <621> / ISO 8573-1',
      summaryAr:
        'يجمع تركيزات الأكسجين وبخار الماء والهيدروكربونات (THC) للتحقق من نقاوة الغاز المنتَج وحماية الطور الثابت لعمود GC ومنع ضوضاء اللهب.',
      summaryEn:
        'Sums residual O₂, moisture, and hydrocarbon traces to confirm ≥ 99.9995% (5.0 ppm max total impurities) chromatography grade.',
      lhs: [v('c_imp', 'ΣC', 'imp')],
      rhs: [v('o2_ppm', '[O₂]', ''), op('+'), v('h2o_ppm', '[H₂O]', ''), op('+'), v('thc_ppm', '[THC]', '')],
      variables: [
        {
          id: 'o2_ppm',
          symbol: '[O₂]',
          nameAr: 'الأكسجين المتبقي بعد برج النيتروجين PSA',
          nameEn: 'Residual O₂ Trace',
          unit: 'ppm',
          scientificMeaningAr: 'يؤكسد الطور الثابت للعمود الشعري عند التسخين فوق 200 °C.',
          scientificMeaningEn: 'Oxidizes polysiloxane capillary stationary phases at high T.',
          impactOnResultAr: 'يرفع نزف العمود (Column Bleed) ويقصر عمره.',
          impactOnResultEn: 'Drives rapid column bleed and ECD detector saturation.',
          isControllable: true,
          defaultValue: 0.5,
          min: 0.05,
          max: 8.0,
          step: 0.1,
        },
        {
          id: 'h2o_ppm',
          symbol: '[H₂O]',
          nameAr: 'بخار الماء المتبقي بعد المجفف',
          nameEn: 'Residual Moisture Trace',
          unit: 'ppm',
          scientificMeaningAr: 'نقطة الندى −75 °C تعادل ~0.5–1.0 ppm رطوبة.',
          scientificMeaningEn: 'Corresponds to −75 °C dew point (< 1 ppm H₂O).',
          impactOnResultAr: 'تشبع خرطوشة التجفيف يسبب ذيول القمم وإتلاف الأعمدة.',
          impactOnResultEn: 'Saturated dryer causes hydrolytic column phase stripping.',
          isControllable: true,
          defaultValue: 0.4,
          min: 0.05,
          max: 8.0,
          step: 0.1,
        },
        {
          id: 'thc_ppm',
          symbol: '[THC]',
          nameAr: 'الهيدروكربونات الكلية في الهواء الصفري',
          nameEn: 'Zero-Air Total Hydrocarbons',
          unit: 'ppm',
          scientificMeaningAr: 'يخفضها المحفز البلاتيني الساخن إلى < 0.05 ppm.',
          scientificMeaningEn: 'Catalytic oven lowers VOCs below 0.05 ppm methane eq.',
          impactOnResultAr: 'ترفع خط الأساس القاعدي في كاشف FID وتطمس القمم النزرة.',
          impactOnResultEn: 'Elevates FID baseline noise, ruining trace LOD.',
          isControllable: true,
          defaultValue: 0.04,
          min: 0.01,
          max: 3.0,
          step: 0.02,
        },
      ],
      calculator: {
        resultSymbol: 'ΣC',
        resultSub: 'imp',
        resultLabelAr: 'مجموع الشوائب الغازية الكلية (الحد الأقصى ≤ 5.0 ppm)',
        resultLabelEn: 'Total Gas Stream Impurities (NMT 5.0 ppm)',
        resultUnit: 'ppm',
        decimals: 2,
        formulaKey: 'gas_gen_impurity_sum',
        gaugeMin: 0,
        gaugeMax: 10,
        passRule: {
          type: 'lte',
          max: 5.0,
          passTextAr: 'غاز كروماتوغرافي فائق النقاوة ≥ 99.9995% (آمن لأعمدة GC وكواشف FID/MS)',
          passTextEn: 'UHP 5.0 Grade Verified (≥ 99.9995% Purity — Column Safe)',
          failTextAr: 'ارتفاع الشوائب (> 5.0 ppm) — استبدل مصيدة الرطوبة أو تحقق من حرارة فرن Zero-Air',
          failTextEn: 'Impurity Limit Exceeded (> 5.0 ppm) — Service desiccant & catalyst bed',
          standardRef: 'GC-FID / GC-MS Grade 5.0 Purity (Total Impurities ≤ 5.0 ppm)',
        },
      },
    },
  ],
  generic_weight_variation_balance: [
    {
      id: 'usp_905_av_eq',
      titleAr: 'معادلة قيمة القبول لتجانس الجرعات والوزن (USP <905> Acceptance Value)',
      titleEn: 'USP <905> Content & Weight Variation Acceptance Value (AV)',
      compendialRef: 'USP <905> / EP 2.9.5 / EP 2.9.40',
      summaryAr:
        'تحسب قيمة القبول الإحصائية لتجانس أوزان المضغوطات والكبسولات بجمع انحراف المتوسط عن المرجع مع الانحراف المعياري مضروباً بثابت القبول k.',
      summaryEn:
        'Computes compendial dosage uniformity Acceptance Value (AV) combining mean bias |M − X̄| and sample standard deviation weighted by factor k.',
      lhs: [v('av', 'AV', '')],
      rhs: [grp([v('diff_pct', '|M − X̄|', '')]), op('+'), v('k_const', 'k', ''), op('·'), v('sd_pct', 's', '')],
      variables: [
        {
          id: 'diff_pct',
          symbol: '|M−X̄|',
          nameAr: 'انحراف المتوسط عن القيمة المستهدفة',
          nameEn: 'Mean Deviation |M - X̄|',
          unit: '%',
          scientificMeaningAr: 'الفرق المطلق بين متوسط أوزان الوحدات العينية والوزن الاسمي المستهدف.',
          scientificMeaningEn: 'Absolute % difference between sample mean mass and nominal target.',
          impactOnResultAr: 'كلما انحرف ضبط المكبس، ارتفعت قيمة AV بسرعة.',
          impactOnResultEn: 'Any press fill-weight drift increases AV directly.',
          isControllable: true,
          defaultValue: 1.2,
          min: 0.0,
          max: 8.0,
          step: 0.1,
        },
        {
          id: 'k_const',
          symbol: 'k',
          nameAr: 'ثابت القبول الدستوري',
          nameEn: 'Acceptability Constant (k)',
          unit: '',
          scientificMeaningAr: 'يساوي 2.4 لعينة من 10 وحدات أو 2.0 لعينة من 30 وحدة.',
          scientificMeaningEn: 'Equals 2.4 for Stage L1 (n=10) or 2.0 for L2 (n=30).',
          impactOnResultAr: 'توسيع العينة يقلص عامل التكبير الإحصائي.',
          impactOnResultEn: 'Stage 2 n=30 testing reduces multiplier from 2.4 to 2.0.',
          isControllable: true,
          defaultValue: 2.4,
          min: 2.0,
          max: 2.4,
          step: 0.4,
        },
        {
          id: 'sd_pct',
          symbol: 's',
          nameAr: 'الانحراف المعياري النسبي للأوزان',
          nameEn: 'Sample Standard Deviation (s)',
          unit: '%',
          scientificMeaningAr: 'تشتت الأوزان الفردية بين المضغوطات أثناء الكبس.',
          scientificMeaningEn: 'Inter-tablet weight scatter resulting from powder flow variation.',
          impactOnResultAr: 'يمثل تضخماً بمقدار 2.4 ضعف عند حساب L1.',
          impactOnResultEn: 'Multiplied by 2.4× in Stage L1 evaluation.',
          isControllable: true,
          defaultValue: 1.45,
          min: 0.2,
          max: 7.0,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'AV',
        resultSub: '905',
        resultLabelAr: 'قيمة القبول الدستورية (USP <905> L1 ≤ 15.0)',
        resultLabelEn: 'Uniformity Acceptance Value (L1 Limit ≤ 15.0)',
        resultUnit: '',
        decimals: 2,
        formulaKey: 'usp_905_acceptance_value',
        gaugeMin: 0,
        gaugeMax: 25,
        passRule: {
          type: 'lte',
          max: 15.0,
          passTextAr: 'التشغيلة مطابقة للمرحلة L1 (AV ≤ 15.0) وفق USP <905>',
          passTextEn: 'Batch Passes Stage L1 Uniformity (AV ≤ 15.0)',
          failTextAr: 'تجاوز حد AV > 15.0 — انتقل للمرحلة L2 (30 وحدة) وراجع انسياب المسحوق',
          failTextEn: 'AV > 15.0 Exceeded — Initiate Stage L2 (30 units) & inspect hopper flow',
          standardRef: 'USP <905> Uniformity of Dosage Units (L1 ≤ 15.0)',
        },
      },
    },
  ],
  generic_media_degasser: [
    {
      id: 'henry_degas_eq',
      titleAr: 'قانون هنري لنزع الأكسجين المذاب من أوساط الانحلال (USP <1092>)',
      titleEn: 'Henry’s Law Vacuum-Thermal Media Degassing (Residual DO)',
      compendialRef: 'USP <711> / USP <1092>',
      summaryAr:
        'يُظهر كيف يخفض التفريغ الجزئي بالتزامن مع التسخين إلى 37 °C تركيز الهواء والفقاعات المذابة دون الحد المسبب لالتصاق الفقاعات على القرص.',
      summaryEn:
        'Relates vacuum chamber pressure and media temperature to residual dissolved oxygen (mg/L), ensuring bubble-free USP <711> dissolution vessels.',
      lhs: [v('do_res', 'C', 'O₂')],
      rhs: [
        v('sat', 'C', 'sat(T)'),
        op('·'),
        frac([v('p_vac', 'P', 'vac')], [n('1013.25')]),
      ],
      variables: [
        {
          id: 'p_vac',
          symbol: 'P',
          sub: 'vac',
          nameAr: 'ضغط حجرة التفريغ المطلق',
          nameEn: 'Vacuum Chamber Pressure',
          unit: 'mbar',
          scientificMeaningAr: 'كلما انخفض الضغط عن الضغط الجوي طُردت الغازات المذابة.',
          scientificMeaningEn: 'Lower absolute chamber pressure strips dissolved N₂/O₂.',
          impactOnResultAr: 'تحت 250 mbar ينخفض الأكسجين المذاب لما دون 1.7 mg/L.',
          impactOnResultEn: 'Vacuum ≤ 250 mbar drops DO safely below USP <1092> bubble threshold.',
          isControllable: true,
          defaultValue: 120,
          min: 50,
          max: 800,
          step: 10,
        },
        {
          id: 't_c',
          symbol: 'T',
          nameAr: 'درجة حرارة وسط الانحلال',
          nameEn: 'Media Temperature',
          unit: '°C',
          scientificMeaningAr: 'ترتبط ذوبانية الغازات عكسياً مع حرارة الوسط (معيار 37 °C).',
          scientificMeaningEn: 'Gas solubility decreases inversely with temperature (37 °C standard).',
          impactOnResultAr: 'التسخين المسبق يمنع تكون فقاعات دقيقة عند صب الوسط في الكؤوس.',
          impactOnResultEn: 'Preheating prevents outgassing micro-bubbles on tablets.',
          isControllable: true,
          defaultValue: 37.0,
          min: 20.0,
          max: 45.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'DO',
        resultSub: 'res',
        resultLabelAr: 'تركيز الأكسجين المتبقي بعد نزع الغازات (الحد ≤ 3.0 mg/L)',
        resultLabelEn: 'Residual Dissolved Oxygen (Recommended ≤ 3.0 mg/L)',
        resultUnit: 'mg/L',
        decimals: 2,
        formulaKey: 'henry_degas_residual_do',
        gaugeMin: 0,
        gaugeMax: 7,
        passRule: {
          type: 'lte',
          max: 3.0,
          passTextAr: 'وسط منزوع الغازات دستورياً — لا توجد فقاعات تلتصق بالقرص أو السلة',
          passTextEn: 'Degassed Media Compliant (USP <1092> Bubble-Free)',
          failTextAr: 'تركيز غازات مرتفع (> 3.0 mg/L) — خفّض ضغط التفريغ أو زد زمن التدوير',
          failTextEn: 'High Residual Gas (> 3.0 mg/L) — Lower vacuum setpoint / check inline pump',
          standardRef: 'USP <1092> Dissolution Media Deaeration (< 3.0 mg/L DO)',
        },
      },
    },
  ],
  generic_polarimeter: [
    {
      id: 'specific_rotation_eq',
      titleAr: 'معادلة الدوران البصري النوعي للمركبات الكيرالية (Biot’s Law — USP <781>)',
      titleEn: 'Specific Optical Rotation [α]D (Biot’s Law — USP <781>)',
      compendialRef: 'USP <781> / EP 2.2.7',
      summaryAr:
        'تحسب الدوران النوعي المعياري [α] عند خط الصوديوم D (589.3 nm) بتطبيع زاوية الانحراف المقاسة α مع طول أنبوب العينة والتركيز.',
      summaryEn:
        'Normalizes observed optical rotation α at 589.3 nm against polarimeter tube length (dm) and concentration (g/100 mL) to verify chiral enantiomeric purity.',
      lhs: [v('spec_rot', '[α]', 'D²⁰')],
      rhs: [frac([n('100'), op('·'), v('alpha_deg', 'α', '')], [v('l_dm', 'l', ''), op('·'), v('c_g100ml', 'c', '')])],
      variables: [
        {
          id: 'alpha_deg',
          symbol: 'α',
          nameAr: 'زاوية الدوران المقاسة',
          nameEn: 'Observed Optical Angle (α)',
          unit: '°',
          scientificMeaningAr: 'انزياح مستوى الضوء المستقطب مقاساً بمحلل LED 589 nm.',
          scientificMeaningEn: 'Plane-polarized rotation angle recorded by 589 nm optical detector.',
          impactOnResultAr: 'يتناسب طردياً مع النقاوة الكيرالية ونسبة المتصاوغ النشط.',
          impactOnResultEn: 'Proportional to active enantiomer excess.',
          isControllable: true,
          defaultValue: 1.325,
          min: 0.2,
          max: 3.0,
          step: 0.005,
        },
        {
          id: 'l_dm',
          symbol: 'l',
          nameAr: 'طول أنبوب القياس بالديسيمتر',
          nameEn: 'Polarimeter Cell Path (dm)',
          unit: 'dm',
          scientificMeaningAr: 'طول الأنبوب القياسي 100 مم يعادل 1.0 dm بالضبط.',
          scientificMeaningEn: 'Standard 100 mm Peltier tube equals 1.000 dm.',
          impactOnResultAr: 'مضاعفة الطول تضاعف الزاوية المرصودة دون تغيير [α].',
          impactOnResultEn: 'Doubling path length doubles raw angle while keeping [α] invariant.',
          isControllable: true,
          defaultValue: 1.0,
          min: 0.5,
          max: 2.0,
          step: 0.5,
        },
        {
          id: 'c_g100ml',
          symbol: 'c',
          nameAr: 'تركيز المحلول الدوائي',
          nameEn: 'Sample Concentration (g/100 mL)',
          unit: 'g/dL',
          scientificMeaningAr: 'كتلة المادة المذابة بالغرام في كل 100 مل محلول.',
          scientificMeaningEn: 'Solute mass in grams dissolved per 100 mL volumetric flask.',
          impactOnResultAr: 'الدقة في الوزن والحجم تضمن مطابقة النطاق الدستوري.',
          impactOnResultEn: 'Volumetric dilution precision protects [α] accuracy.',
          isControllable: true,
          defaultValue: 2.0,
          min: 0.5,
          max: 5.0,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: '[α]',
        resultSub: 'D',
        resultLabelAr: 'الدوران النوعي النوعي المحسوب (نطاق مرجعي 60.0° – 70.0°)',
        resultLabelEn: 'Specific Optical Rotation (Ref Band +60.0° to +70.0°)',
        resultUnit: '°',
        decimals: 2,
        formulaKey: 'specific_optical_rotation',
        gaugeMin: 20,
        gaugeMax: 110,
        passRule: {
          type: 'range',
          min: 60.0,
          max: 70.0,
          passTextAr: 'النقاوة البصرية والكيرالية مطابقة للدستور USP <781>',
          passTextEn: 'Chiral Optical Purity Within Pharmacopeial Specification',
          failTextAr: 'خارج النطاق المرجعي — افحص وجود فقاعة هوائية في الخلية أو ثبات حرارة 20.0 °C',
          failTextEn: 'Out of Spec — Check polarimeter tube for air bubbles or Peltier 20.0 °C lock',
          standardRef: 'USP <781> Optical Rotation / Ph. Eur. 2.2.7',
        },
      },
    },
  ],
  generic_tapped_density_sieve: [
    {
      id: 'carr_index_eq',
      titleAr: 'مؤشر كار للانضغاطية وتدفق المساحيق (Carr’s Index — USP <1174>/<616>)',
      titleEn: 'Carr’s Compressibility Index for Powder Flowability (USP <1174>)',
      compendialRef: 'USP <616> / USP <1174>',
      summaryAr:
        'يحدد قابلية انسياب المساحيق والحبيبات الدوائية عبر الفرق النسبي بين الكثافة الظاهرية السائبة والكثافة المطروقة بعد الدق الآلي.',
      summaryEn:
        'Quantifies powder flowability and tableting suitability by comparing loose poured bulk density against mechanically tapped density (USP <616>).',
      lhs: [v('ci', 'CI', '')],
      rhs: [
        n('100'),
        op('·'),
        frac([v('rho_tapped', 'ρ', 'tap'), op('−'), v('rho_bulk', 'ρ', 'bulk')], [v('rho_tapped', 'ρ', 'tap')]),
      ],
      variables: [
        {
          id: 'rho_bulk',
          symbol: 'ρ',
          sub: 'bulk',
          nameAr: 'الكثافة الظاهرية غير المضغوطة',
          nameEn: 'Unsettled Bulk Density',
          unit: 'g/mL',
          scientificMeaningAr: 'نسبة كتلة المسحوق إلى حجمه الطبيعي عند السكب الحر في المخبار.',
          scientificMeaningEn: 'Mass divided by initial poured bulk volume.',
          impactOnResultAr: 'تقارب ρ_bulk مع ρ_tap يدل على انسياب ممتاز دون تكتل.',
          impactOnResultEn: 'Closer bulk and tapped values indicate superior free flow.',
          isControllable: true,
          defaultValue: 0.48,
          min: 0.25,
          max: 0.75,
          step: 0.01,
        },
        {
          id: 'rho_tapped',
          symbol: 'ρ',
          sub: 'tap',
          nameAr: 'الكثافة المطروقة المستقرة',
          nameEn: 'Final Tapped Density',
          unit: 'g/mL',
          scientificMeaningAr: 'الكثافة بعد إتمام دقات السقوط القياسية (500 / 1250 دقة).',
          scientificMeaningEn: 'Density after standardized mechanical tapping strokes.',
          impactOnResultAr: 'تباعد كبير يدل على فراغات وتماسك يعيقان تغذية قوالب الكبس.',
          impactOnResultEn: 'High gap reflects inter-particle cohesion & poor die filling.',
          isControllable: true,
          defaultValue: 0.56,
          min: 0.30,
          max: 0.85,
          step: 0.01,
        },
      ],
      calculator: {
        resultSymbol: 'CI',
        resultSub: 'powder',
        resultLabelAr: 'مؤشر كار للانضغاطية % (الحد المثالي للكبس ≤ 15.0%)',
        resultLabelEn: 'Carr Index % (Good Free Flow ≤ 15.0%)',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'carr_compressibility_index',
        gaugeMin: 0,
        gaugeMax: 35,
        passRule: {
          type: 'lte',
          max: 15.0,
          passTextAr: 'انسياب مسحوق ممتاز إلى جيد (≤ 15%) — مناسب للكبس المباشر',
          passTextEn: 'Excellent / Good Powder Flowability (≤ 15% — Tableting Ready)',
          failTextAr: 'انسياب ضعيف أو متماسك (> 15%) — راجع التحبيب أو نسبة مزلق Mg Stearate',
          failTextEn: 'Fair/Poor Cohesion Flow (> 15%) — Adjust granulation or glidant ratio',
          standardRef: 'USP <1174> Powder Flow & USP <616> Bulk/Tapped Density',
        },
      },
    },
  ],
  generic_vacuum_leak_tester: [
    {
      id: 'vacuum_decay_leak_eq',
      titleAr: 'معادلة استقرار التفريغ وفقدان الضغط (USP <1207> / ASTM D3078)',
      titleEn: 'Vacuum Hold Stability & Differential Pressure Decay (ΔP)',
      compendialRef: 'USP <1207> / ASTM D3078',
      summaryAr:
        'ترصد أي تسرب هوائي عبر حشية الحجرة أو ثقوب الأشرطة عبر قياس التغير التفاضلي في التفريغ ΔP خلال زمن الإمساك (Dwell Time).',
      summaryEn:
        'Monitors vacuum chamber pressure stability across the hold dwell interval; excessive decay ΔP reveals compromised container closure or lid gasket leak.',
      lhs: [v('dp', 'ΔP', '')],
      rhs: [grp([v('p_init', 'P', '0'), op('−'), v('p_end', 'P', 't')])],
      variables: [
        {
          id: 'p_init',
          symbol: 'P',
          sub: '0',
          nameAr: 'عمق التفريغ الابتدائي',
          nameEn: 'Target Vacuum Level (P₀)',
          unit: 'kPa',
          scientificMeaningAr: 'مستوى التفريغ المضبوط عند بدء زمن التثبيت (معيار −60 kPa).',
          scientificMeaningEn: 'Initial evacuated chamber differential pressure (60 kPa std).',
          impactOnResultAr: 'تطبيق تفريغ دقيق يوفر فرق ضغط موثوق لكشف الفقاعات أو الصبغة.',
          impactOnResultEn: 'Consistent vacuum creates calibrated driving force for dye/bubble test.',
          isControllable: true,
          defaultValue: 60.0,
          min: 30.0,
          max: 85.0,
          step: 1.0,
        },
        {
          id: 'p_end',
          symbol: 'P',
          sub: 't',
          nameAr: 'مستوى التفريغ عند نهاية التثبيت',
          nameEn: 'End-of-Dwell Vacuum (Pₜ)',
          unit: 'kPa',
          scientificMeaningAr: 'القراءة المسجلة بعد انتهاء 60 ثانية من العزل التام.',
          scientificMeaningEn: 'Measured vacuum level after 60 s isolation hold.',
          impactOnResultAr: 'هبوط الضغط يدل على تسرب الحجرة أو فشل لحام الأشرطة.',
          impactOnResultEn: 'Significant drop flags leak through blister seal or O-ring.',
          isControllable: true,
          defaultValue: 59.6,
          min: 30.0,
          max: 85.0,
          step: 0.2,
        },
      ],
      calculator: {
        resultSymbol: 'ΔP',
        resultSub: 'leak',
        resultLabelAr: 'هبوط التفريغ خلال الفحص (الحد المسموح ≤ 1.0 kPa)',
        resultLabelEn: 'Vacuum Pressure Decay ΔP (Pass Limit ≤ 1.0 kPa)',
        resultUnit: 'kPa',
        decimals: 2,
        formulaKey: 'vacuum_leak_differential_p',
        gaugeMin: 0,
        gaugeMax: 5,
        passRule: {
          type: 'lte',
          max: 1.0,
          passTextAr: 'ثبات تفريغ مثالي — فحص إحكام الأشرطة معتمد (0 تسرّب)',
          passTextEn: 'Chamber Vacuum Hold Certified — Container Closure Integrity Valid',
          failTextAr: 'تسرّب ضغط (> 1.0 kPa) — افحص جلدة السيليكون العلوية وأعد اختبار الصبغة',
          failTextEn: 'Pressure Decay Alert (> 1.0 kPa) — Inspect silicone lid seal / blister crimp',
          standardRef: 'USP <1207> Package Integrity Evaluation & ASTM D3078',
        },
      },
    },
  ],
  generic_cbc_hematology: [
    {
      id: 'wintrobe_mcv_eq',
      titleAr: 'مؤشر الحجم الكروي الوسطي لكريات الدم الحمراء (Wintrobe MCV Index)',
      titleEn: 'Mean Corpuscular Volume (Wintrobe MCV) Hematology Index',
      compendialRef: 'CLSI H20 / ICSH / ISO 15189',
      summaryAr:
        'يربط بين نسبة الهيماتوكريت المقاسة وتعداد كريات الدم الحمراء لتصنيف أنواع فقر الدم (صغير الكريات Microcytic أو كبيرها Macrocytic).',
      summaryEn:
        'Correlates Hematocrit (%) and Red Blood Cell count (×10¹²/L) to calculate Mean Corpuscular Volume (fL) for anemia classification and impedance calibration checks.',
      lhs: [v('mcv', 'MCV', '')],
      rhs: [frac([v('hct_pct', 'Hct', ''), op('·'), n('10')], [v('rbc_count', 'RBC', '')])],
      variables: [
        {
          id: 'hct_pct',
          symbol: 'Hct',
          nameAr: 'الهيماتوكريت (نسبة حجم الكريات)',
          nameEn: 'Hematocrit (Hct %)',
          unit: '%',
          scientificMeaningAr: 'النسبة المئوية لحجم كريات الدم الحمراء في الدم الكامل.',
          scientificMeaningEn: 'Packed red cell volume percentage in anticoagulated whole blood.',
          impactOnResultAr: 'تؤدي فقاعات السحب أو التجلط الجزئي إلى انخفاض كاذب.',
          impactOnResultEn: 'Dilution or micro-clots distort Hct and calculated MCV.',
          isControllable: true,
          defaultValue: 43.2,
          min: 20.0,
          max: 60.0,
          step: 0.2,
        },
        {
          id: 'rbc_count',
          symbol: 'RBC',
          nameAr: 'تعداد كريات الدم الحمراء',
          nameEn: 'RBC Count (×10¹²/L)',
          unit: 'M/µL',
          scientificMeaningAr: 'عدد الكريات بالملايين لكل ميكرولتر مقاساً بمعاوقة كولتر.',
          scientificMeaningEn: 'Erythrocyte concentration measured via DC Coulter aperture impedance.',
          impactOnResultAr: 'تراص الكريات (Cold Agglutinins) يخفض RBC ويرفع MCV كاذباً.',
          impactOnResultEn: 'Cold agglutinins halve apparent RBC count, causing high MCV flag.',
          isControllable: true,
          defaultValue: 4.80,
          min: 2.0,
          max: 7.0,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'MCV',
        resultSub: 'fL',
        resultLabelAr: 'الحجم الكروي الوسطي للكرية (المدى المرجعي 80.0 – 100.0 fL)',
        resultLabelEn: 'Mean Corpuscular Volume (Normocytic Range 80–100 fL)',
        resultUnit: 'fL',
        decimals: 1,
        formulaKey: 'wintrobe_mcv_fl',
        gaugeMin: 55,
        gaugeMax: 125,
        passRule: {
          type: 'range',
          min: 80.0,
          max: 100.0,
          passTextAr: 'حجم كريات طبيعي (Normocytic: 80–100 fL) — مؤشرات Rule of 3 متطابقة',
          passTextEn: 'Normocytic Erythrocyte Index (80–100 fL) Verified',
          failTextAr: 'خارج المدى الطبيعي — تحقّق من لطاخة الدم وMCHC > 36.5 g/dL (احتمال تراص بارد)',
          failTextEn: 'Microcytic/Macrocytic Flag — Review blood smear & check cold agglutinin artifact',
          standardRef: 'ICSH Reference Hematology Indices / CLSI H20',
        },
      },
    },
  ],
  generic_coagulation_analyzer: [
    {
      id: 'coag_inr_eq',
      titleAr: 'معادلة النسبة المعيارية الدولية للتخثر (INR — WHO / CLSI H47)',
      titleEn: 'International Normalized Ratio (INR) Prothrombin Equation',
      compendialRef: 'CLSI H47-A2 / WHO ISTH',
      summaryAr:
        'توحّد زمن البروثرومبين PT عبر مختلف كواشف الثرومبوبلاستين باستخدام عامل الحساسية الدولي ISI لضبط جرعات مضادات التخثر.',
      summaryEn:
        'Standardizes Prothrombin Time across commercial thromboplastin reagents using the lot-specific International Sensitivity Index (ISI) relative to MNPT.',
      lhs: [v('inr', 'INR', '')],
      rhs: [
        grp([frac([v('pt_patient', 'PT', 'patient')], [v('mnpt', 'MNPT', '')])], 'ISI'),
      ],
      variables: [
        {
          id: 'pt_patient',
          symbol: 'PT',
          sub: 'pat',
          nameAr: 'زمن بروثرومبين المريض',
          nameEn: 'Patient Prothrombin Time',
          unit: 's',
          scientificMeaningAr: 'الزمن بالثواني لتشكل خثرة الفيبرين في المسار الخارجي.',
          scientificMeaningEn: 'Seconds until optical/mechanical fibrin clot formation.',
          impactOnResultAr: 'يرتفع عند العلاج بالوارفارين أو نقص عوامل التخثر الكبدية.',
          impactOnResultEn: 'Prolongs proportionally under vitamin-K antagonist therapy.',
          isControllable: true,
          defaultValue: 28.5,
          min: 9.5,
          max: 65.0,
          step: 0.2,
        },
        {
          id: 'mnpt',
          symbol: 'MNPT',
          nameAr: 'المتوسط الهندسي الطبيعي لـ PT',
          nameEn: 'Mean Normal PT (MNPT)',
          unit: 's',
          scientificMeaningAr: 'متوسط هندسي لـ 20 متبرعاً سليماً لكل تشغيلة كاشف جديدة.',
          scientificMeaningEn: 'Geometric mean of ≥ 20 healthy donors per reagent lot.',
          impactOnResultAr: 'تغيّر تشغيلة الكاشف دون تحديث MNPT يحرّف قيمة INR.',
          impactOnResultEn: 'Uncalibrated lot MNPT introduces systematic clinical INR bias.',
          isControllable: true,
          defaultValue: 11.8,
          min: 9.0,
          max: 15.0,
          step: 0.1,
        },
        {
          id: 'isi',
          symbol: 'ISI',
          nameAr: 'مؤشر الحساسية الدولي للثرومبوبلاستين',
          nameEn: 'Thromboplastin ISI Factor',
          unit: '',
          scientificMeaningAr: 'عامل المعايرة المطبوع على باركود عبوة الكاشف (مثالي ~1.0).',
          scientificMeaningEn: 'WHO calibration exponent printed on reagent barcoded lot.',
          impactOnResultAr: 'القيم القريبة من 1.0 تعطي أدق حساسية سريرية.',
          impactOnResultEn: 'Recombinant ISI ≈ 1.0 minimizes exponential error magnification.',
          isControllable: true,
          defaultValue: 1.02,
          min: 0.85,
          max: 1.40,
          step: 0.01,
        },
      ],
      calculator: {
        resultSymbol: 'INR',
        resultSub: 'WHO',
        resultLabelAr: 'النسبة المعيارية الدولية للتخثر (المدى العلاجي 2.0 – 3.0)',
        resultLabelEn: 'Calculated INR (Standard Anticoagulant Band 2.0–3.0)',
        resultUnit: '',
        decimals: 2,
        formulaKey: 'coag_inr_ratio',
        gaugeMin: 0.7,
        gaugeMax: 5.5,
        passRule: {
          type: 'range',
          min: 2.0,
          max: 3.0,
          passTextAr: 'قيمة INR ضمن المدى العلاجي المستهدف (2.0 – 3.0)',
          passTextEn: 'INR Within Standard Anticoagulation Therapeutic Window (2.0–3.0)',
          failTextAr: 'خارج المدى العلاجي (أو حالة طبيعية ~1.0 / خطر نزفي > 4.0) — راجع ملء أنبوب السيترات 9:1',
          failTextEn: 'Outside 2.0–3.0 Band — Verify 9:1 blue-top citrate fill volume & clot curve',
          standardRef: 'CLSI H47-A2 & WHO Expert Committee on Biological Standardization',
        },
      },
    },
  ],
  generic_clinical_chemistry: [
    {
      id: 'enzymatic_kinetic_eq',
      titleAr: 'معادلة الفعالية الإنزيمية الحركية في المصل (IFCC Kinetic Beer-Lambert)',
      titleEn: 'Enzymatic Serum Activity (IFCC Kinetic ΔA/min U/L)',
      compendialRef: 'IFCC / CLSI C24 / ISO 15189',
      summaryAr:
        'تحوّل معدل تغير الامتصاصية الطيفية ΔA/min عند 340 nm إلى وحدات دولية للفعالية الإنزيمية (U/L) عبر معامل امتصاصية NADH وحجم المزيج.',
      summaryEn:
        'Converts continuous 340 nm absorbance slope (ΔA/min) into catalytic enzyme units (U/L) using NADH millimolar absorptivity (6.22) and exact dilution geometry.',
      lhs: [v('act', 'Activity', 'U/L')],
      rhs: [
        frac(
          [v('da_min', 'ΔA/min', ''), op('·'), v('tv_ml', 'V', 'tot'), op('·'), n('1000')],
          [v('eps_mm', 'ε', 'NADH'), op('·'), v('sv_ml', 'V', 'samp'), op('·'), v('b_cm', 'b', '')]
        ),
      ],
      variables: [
        {
          id: 'da_min',
          symbol: 'ΔA/min',
          nameAr: 'معدل تغير الامتصاصية الحركي',
          nameEn: 'Kinetic Absorbance Rate (ΔA/min)',
          unit: 'Abs/min',
          scientificMeaningAr: 'ميل الخط المستقيم لتكون أو استهلاك NADH عند 340 nm.',
          scientificMeaningEn: 'Linear regression absorbance slope during zero-order phase.',
          impactOnResultAr: 'تجاوز التركيز العالي يؤدي لاستنزاف الركيزة (Substrate Depletion).',
          impactOnResultEn: 'Extreme enzyme elevations cause non-linear substrate exhaustion.',
          isControllable: true,
          defaultValue: 0.0485,
          min: 0.005,
          max: 0.25,
          step: 0.002,
        },
        {
          id: 'tv_ml',
          symbol: 'V',
          sub: 'tot',
          nameAr: 'الحجم التفاعلي الكلي',
          nameEn: 'Total Cuvette Volume',
          unit: 'mL',
          scientificMeaningAr: 'مجموع حجم العينة مع الكاشف R1 و R2 داخل الكيوفيت.',
          scientificMeaningEn: 'Combined reagent R1 + R2 + specimen volume in optical cell.',
          impactOnResultAr: 'أي فقاعة هوائية في الكاشف تغيّر عامل التخفيف الكلي.',
          impactOnResultEn: 'Reagent probe air bubbles distort total reaction volume.',
          isControllable: true,
          defaultValue: 0.215,
          min: 0.15,
          max: 0.35,
          step: 0.005,
        },
        {
          id: 'sv_ml',
          symbol: 'V',
          sub: 'samp',
          nameAr: 'حجم مصل المريض المحقون',
          nameEn: 'Serum Sample Volume',
          unit: 'mL',
          scientificMeaningAr: 'حجم السحب الدقيق بإبرة العينة (مثلاً 15 µL = 0.015 mL).',
          scientificMeaningEn: 'Precision aspirated serum aliquot (e.g., 15 µL = 0.015 mL).',
          impactOnResultAr: 'انسداد إبرة السحب بجلطة فيبرين يخفض التركيز بشكل حاد.',
          impactOnResultEn: 'Partial fibrin clot aspirates cause falsely low U/L results.',
          isControllable: true,
          defaultValue: 0.015,
          min: 0.003,
          max: 0.030,
          step: 0.001,
        },
        {
          id: 'eps_mm',
          symbol: 'ε',
          sub: '340',
          nameAr: 'معامل الامتصاصية الملي مولي لـ NADH',
          nameEn: 'NADH Millimolar ε (340 nm)',
          unit: 'L/(mmol·cm)',
          scientificMeaningAr: 'ثابت فيزيائي مقداره 6.22 L·mmol⁻¹·cm⁻¹ لـ NADH عند 340 nm.',
          scientificMeaningEn: 'Physical constant 6.22 L/(mmol·cm) for NADH/NADPH at 340 nm.',
          impactOnResultAr: 'انحراف مصفوفة الطول الموجي أو تهالك المصباح يكسر الخطية.',
          impactOnResultEn: 'Filter aging shifts effective ε and requires calibration factor.',
          isControllable: false,
          defaultValue: 6.22,
          min: 6.0,
          max: 6.4,
          step: 0.01,
        },
        {
          id: 'b_cm',
          symbol: 'b',
          nameAr: 'المسار الضوئي للكيوفيت',
          nameEn: 'Cuvette Path Length (b)',
          unit: 'cm',
          scientificMeaningAr: 'عرض الكيوفيت البصرية المصنعة من الكوارتز أو الـ PMMA (مثلاً 0.6 cm).',
          scientificMeaningEn: 'Optical pathlength inside reaction rotor cuvette (e.g. 0.6 cm).',
          impactOnResultAr: 'خدوش الكيوفيت تشتت الشعاع وترفع خط الأساس.',
          impactOnResultEn: 'Cuvette scratches fail blank water absorbance check.',
          isControllable: false,
          defaultValue: 0.6,
          min: 0.5,
          max: 1.0,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: 'U/L',
        resultSub: 'IFCC',
        resultLabelAr: 'الفعالية الإنزيمية المحسوبة (المدى المرجعي ALT 7.0 – 45.0 U/L)',
        resultLabelEn: 'Enzymatic Serum Activity (Normal Adult Band 7–45 U/L)',
        resultUnit: 'U/L',
        decimals: 1,
        formulaKey: 'enzymatic_kinetic_ul',
        gaugeMin: 0,
        gaugeMax: 160,
        passRule: {
          type: 'range',
          min: 7.0,
          max: 45.0,
          passTextAr: 'فعالية إنزيمية طبيعية ضمن المدى المرجعي (7 – 45 U/L)',
          passTextEn: 'Normal Catalytic Activity Within IFCC Reference Interval',
          failTextAr: 'ارتفاع إنزيمي — تحقّق من مؤشر انحلال الدم (Hemolysis H-Index) ومنحني الخطية الحركي',
          failTextEn: 'Elevated Activity — Inspect HIL hemolysis flag & check for substrate depletion',
          standardRef: 'IFCC 37 °C Reference Enzymology & CLSI EP06 Linearity',
        },
      },
    },
  ],
  generic_clia_elisa_analyzer: [
    {
      id: 'clia_4pl_eq',
      titleAr: 'معادلة المعايرة اللوجستية الرباعية للتألق الكيميائي (CLIA 4-PL Dose-Response)',
      titleEn: 'Chemiluminescence 4-Parameter Logistic Calibration Curve',
      compendialRef: 'CLSI I/LA21 / ISO 15189',
      summaryAr:
        'تربط شدة الفوتونات المتألقة (RLU) مع تركيز الهرمون أو الدلالة المناعية عبر دالة لوجستية غير خطية تتجنب أخطاء التمدد العالي (Hook Effect).',
      summaryEn:
        'Maps photomultiplier photon counts (RLU) against analyte concentration using a 4-parameter logistic fit calibrated with master reagent curves.',
      lhs: [v('conc', 'C', 'imm')],
      rhs: [
        v('conc0', 'C', '0'),
        op('·'),
        grp([frac([v('rlu', 'RLU', '')], [v('rlu_ec50', 'RLU', '50')])], '1/h'),
      ],
      variables: [
        {
          id: 'rlu',
          symbol: 'RLU',
          nameAr: 'شدة الفوتونات المقاسة (RLU)',
          nameEn: 'Measured Chemiluminescence RLU',
          unit: 'counts',
          scientificMeaningAr: 'نبضات الضوء المنبعثة من ركيزة Acridinium/Luminol في حجرة PMT المظلمة.',
          scientificMeaningEn: 'PMT photon pulse count integrated upon flash trigger injection.',
          impactOnResultAr: 'ضعف الغسيل المغناطيسي يرفع الخلفية ويعطي نتائج إيجابية كاذبة.',
          impactOnResultEn: 'Incomplete magnetic bead wash causes falsely elevated background RLU.',
          isControllable: true,
          defaultValue: 185000,
          min: 5000,
          max: 950000,
          step: 5000,
        },
        {
          id: 'rlu_ec50',
          symbol: 'RLU',
          sub: '50',
          nameAr: 'نقطة منتصف المعاير الرئيسي',
          nameEn: 'Master Curve Midpoint (RLU₅₀)',
          unit: 'counts',
          scientificMeaningAr: 'شدة التألق المعايرة لتركيز المنتصف المدمجة في شريحة RFID للكاشف.',
          scientificMeaningEn: 'Lot-specific master curve inflection midpoint adjusted by 2-pt CAL.',
          impactOnResultAr: 'تدهور الركيزة الكيميائية يخفض RLU₅₀ ويستوجب إعادة المعايرة.',
          impactOnResultEn: 'Trigger reagent aging shifts RLU₅₀ downward requiring recalibration.',
          isControllable: true,
          defaultValue: 120000,
          min: 40000,
          max: 300000,
          step: 5000,
        },
        {
          id: 'hill',
          symbol: 'h',
          nameAr: 'معامل انحدار هيل (Hill Slope)',
          nameEn: 'Hill Slope Parameter (h)',
          unit: '',
          scientificMeaningAr: 'يصف حساسية المنحنى المناعي في منطقة الاستجابة الخطية.',
          scientificMeaningEn: 'Describes binding steepness around the assay EC50 region.',
          impactOnResultAr: 'انخفاض الانحدار يضعف التمييز عند تراكيز الحد الفاصل Cut-off.',
          impactOnResultEn: 'Shallow slope degrades discrimination near medical decision limits.',
          isControllable: true,
          defaultValue: 1.05,
          min: 0.70,
          max: 1.60,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'CLIA',
        resultLabelAr: 'التركيز الهرموني المحسوب (نطاق سوي 0.40 – 12.0 mIU/L)',
        resultLabelEn: 'Immunoassay Concentration (Reference Band 0.4–12.0 mIU/L)',
        resultUnit: 'mIU/L',
        decimals: 2,
        formulaKey: 'clia_4pl_log_conc',
        gaugeMin: 0,
        gaugeMax: 30,
        passRule: {
          type: 'range',
          min: 0.4,
          max: 12.0,
          passTextAr: 'قراءة مناعية سويّة ومستقرة (ضبط Westgard سليم)',
          passTextEn: 'Immunoassay Concentration Within Analytical Reference Band',
          failTextAr: 'خارج النطاق المرجعي — نفّذ تمديد آلي للتحقق من ظاهرة الخطاف (Hook Effect) وافحص الغسل المغناطيسي',
          failTextEn: 'Out of Reference Band — Run auto-dilution to exclude Hook Effect & check wash',
          standardRef: 'CLSI I/LA21 & ISO 15189 Quantitative Immunoassay Control',
        },
      },
    },
  ],
  generic_abg_ise_analyzer: [
    {
      id: 'henderson_hasselbalch_eq',
      titleAr: 'معادلة هندرسون-هاسلبالخ لتوازن الحمض-القاعدة الشرياني (ABG)',
      titleEn: 'Henderson–Hasselbalch Arterial Blood Gas Acid–Base Equation',
      compendialRef: 'CLSI C46-A2 / ISO 15189',
      summaryAr:
        'تحسب درجة حموضة الدم الشرياني pH بدلالة تركيز البيكربونات الاستقلابي [HCO₃⁻] وضغط ثاني أكسيد الكربون التنفسي pCO₂ للتحقق الفوري من التوازن الداخلي.',
      summaryEn:
        'Links metabolic bicarbonate [HCO₃⁻] and respiratory pCO₂ to arterial blood pH, providing real-time validation of electrode readings and acid–base disorders.',
      lhs: [v('ph', 'pH', 'arterial')],
      rhs: [
        n('6.10'),
        op('+'),
        fn('log', [frac([v('hco3', '[HCO₃⁻]', '')], [n('0.0307'), op('·'), v('pco2', 'pCO₂', '')])]),
      ],
      variables: [
        {
          id: 'hco3',
          symbol: '[HCO₃⁻]',
          nameAr: 'تركيز البيكربونات الفعلي',
          nameEn: 'Actual Bicarbonate [HCO₃⁻]',
          unit: 'mmol/L',
          scientificMeaningAr: 'المكون الاستقلابي المنظم بالكلية (الطبيعي 22–26 mmol/L).',
          scientificMeaningEn: 'Renal metabolic buffer base (normal 22–26 mmol/L).',
          impactOnResultAr: 'نقصه الحاد يسبب حماضاً استقلابياً (Metabolic Acidosis).',
          impactOnResultEn: 'Depletion shifts blood pH toward metabolic acidosis.',
          isControllable: true,
          defaultValue: 24.0,
          min: 8.0,
          max: 42.0,
          step: 0.5,
        },
        {
          id: 'pco2',
          symbol: 'pCO₂',
          nameAr: 'الضغط الجزئي لثاني أكسيد الكربون',
          nameEn: 'Arterial pCO₂',
          unit: 'mmHg',
          scientificMeaningAr: 'المكون التنفسي المقاس بقطب Severinghaus (الطبيعي 35–45 mmHg).',
          scientificMeaningEn: 'Respiratory component sensed by Severinghaus CO₂ electrode.',
          impactOnResultAr: 'فقاعة هواء في السرنجة تخفّض pCO₂ وترفع pH و pO₂ كاذباً.',
          impactOnResultEn: 'Air bubbles in syringe purge CO₂ downward causing false alkalosis.',
          isControllable: true,
          defaultValue: 40.0,
          min: 18.0,
          max: 85.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'pH',
        resultSub: '37°C',
        resultLabelAr: 'الأس الهيدروجيني الشرياني المحسوب (الطبيعي 7.35 – 7.45)',
        resultLabelEn: 'Arterial Blood pH at 37 °C (Normal Range 7.35–7.45)',
        resultUnit: '',
        decimals: 3,
        formulaKey: 'henderson_hasselbalch_abg',
        gaugeMin: 6.9,
        gaugeMax: 7.7,
        passRule: {
          type: 'range',
          min: 7.35,
          max: 7.45,
          passTextAr: 'توازن حمض-قاعدة شرياني طبيعي (pH 7.35 – 7.45) ومعايرة غازات سليمة',
          passTextEn: 'Normal Arterial Acid–Base Homeostasis (7.35–7.45)',
          failTextAr: 'اضطراب حمضي/قلوي أو تسرّب فقاعة هواء — تحقّق من التخلص الفوري من الهواء ودرجة حرارة المريض',
          failTextEn: 'Acidosis/Alkalosis Alert — Verify anaerobic bubble-free syringe & temp correction',
          standardRef: 'CLSI C46-A2 Blood Gas & pH Analysis and Related Measurements',
        },
      },
    },
  ],
  generic_dna_rna_extractor: [
    {
      id: 'dna_yield_beer_lambert_eq',
      titleAr: 'معادلة تقدير تركيز الحمض النووي المستخلص عند 260 nm (USP <1057> / MIQE)',
      titleEn: 'Nucleic Acid Spectrophotometric Yield (260 nm Constant)',
      compendialRef: 'CLSI MM03 / MIQE Guidelines',
      summaryAr:
        'تحسب تركيز الـ DNA أو RNA المستخلص من الخلايا والمصل بعد الطرد المغناطيسي مع طرح خلفية A320 وتطبيق معامل نوع الحمض النووي.',
      summaryEn:
        'Calculates eluted dsDNA or ssRNA concentration (ng/µL) from background-corrected 260 nm absorbance multiplied by extinction factor and dilution.',
      lhs: [v('yield', 'C', 'NA')],
      rhs: [v('a260', 'A', '260−320'), op('·'), v('factor', 'F', 'NA'), op('·'), v('dil', 'DF', '')],
      variables: [
        {
          id: 'a260',
          symbol: 'A',
          sub: '260',
          nameAr: 'الامتصاصية المصححة عند 260 nm',
          nameEn: 'Corrected Absorbance A260',
          unit: 'AU',
          scientificMeaningAr: 'ذروة امتصاص القواعد النيتروجينية في مسار مكافئ 10 مم.',
          scientificMeaningEn: 'Purine/pyrimidine UV absorption normalized to 10 mm path.',
          impactOnResultAr: 'تُقيّم نقاوته بنسبة A260/A280 (≥ 1.8 للـ DNA).',
          impactOnResultEn: 'Purity verified simultaneously via A260/A280 ≥ 1.80.',
          isControllable: true,
          defaultValue: 0.85,
          min: 0.05,
          max: 3.0,
          step: 0.05,
        },
        {
          id: 'factor',
          symbol: 'F',
          sub: 'NA',
          nameAr: 'معامل التحويل الجزيئي (50 dsDNA / 40 RNA)',
          nameEn: 'Conversion Factor (50 DNA / 40 RNA)',
          unit: 'µg/mL',
          scientificMeaningAr: '1.0 AU عند 260 nm يعادل 50 ng/µL من dsDNA أو 40 ng/µL من RNA.',
          scientificMeaningEn: '1.0 AU equals 50 ng/µL double-stranded DNA or 40 ng/µL RNA.',
          impactOnResultAr: 'اختيار المعامل الصحيح يمنع أخطاء 20% في تقدير القالب قبل qPCR.',
          impactOnResultEn: 'Correct factor prevents 20% template quantification error.',
          isControllable: true,
          defaultValue: 50.0,
          min: 33.0,
          max: 50.0,
          step: 1.0,
        },
        {
          id: 'dil',
          symbol: 'DF',
          nameAr: 'معامل التخفيف',
          nameEn: 'Dilution Factor',
          unit: '',
          scientificMeaningAr: '1 للميكرو-سبكترو المباشر أو أكبر للعينات المركزة.',
          scientificMeaningEn: '1.0 for undiluted microvolume; ≥ 2 for high-yield prep.',
          impactOnResultAr: 'يُبقي القراءة ضمن النطاق الخطي الأمثل 0.1–1.5 AU.',
          impactOnResultEn: 'Keeps spectrophotometer within linear 0.1–1.5 AU window.',
          isControllable: true,
          defaultValue: 1.0,
          min: 1.0,
          max: 10.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'NA',
        resultLabelAr: 'تركيز الحمض النووي المستخلص (الحد الموصى به ≥ 10.0 ng/µL)',
        resultLabelEn: 'Extracted Nucleic Acid Yield (qPCR Minimum ≥ 10 ng/µL)',
        resultUnit: 'ng/µL',
        decimals: 1,
        formulaKey: 'dna_beer_lambert_yield',
        gaugeMin: 0,
        gaugeMax: 200,
        passRule: {
          type: 'gte',
          min: 10.0,
          passTextAr: 'حصيلة استخلاص مثالية (≥ 10 ng/µL) جاهزة لتحضير مزيج qPCR',
          passTextEn: 'High-Yield Nucleic Acid Eluate Ready for qPCR Amplification',
          failTextAr: 'تركيز منخفض جداً — تحقق من اكتمال التحلل بالبروتينيز K أو بقاء إيثانول غسيل يثبط التفكك',
          failTextEn: 'Low Eluate Yield — Check Proteinase K lysis & magnetic bead dry-out step',
          standardRef: 'CLSI MM03 Molecular Diagnostic Methods & MIQE QC',
        },
      },
    },
  ],
  generic_qpcr_cycler: [
    {
      id: 'qpcr_efficiency_eq',
      titleAr: 'معادلة كفاءة التضخيم الكمي لـ Real-Time qPCR (MIQE Guidelines)',
      titleEn: 'Real-Time qPCR Standard Curve Amplification Efficiency (E%)',
      compendialRef: 'MIQE Guidelines / CLSI MM06',
      summaryAr:
        'تحسب النسبة المئوية لمضاعفة جزيئات الـ DNA في كل دورة حرارية اعتماداً على ميل منحنى التمديدات المتسلسلة العشرية (-3.32 = كفاءة 100%).',
      summaryEn:
        'Quantifies cycle-by-cycle template doubling efficiency from the slope of a 10-fold serial dilution Ct standard curve (slope −3.322 equals ideal 100% doubling).',
      lhs: [v('eff', 'E', 'qPCR')],
      rhs: [
        grp([n('10'), op('^(−1 / '), v('slope', 'slope', ''), op(') − 1')]),
        op('·'),
        n('100'),
      ],
      variables: [
        {
          id: 'slope',
          symbol: 'Slope',
          nameAr: 'ميل المنحنى القياسي (Ct مقابل log₁₀)',
          nameEn: 'Standard Curve Regression Slope',
          unit: 'Ct/dec',
          scientificMeaningAr: 'الفرق في دورة العتبة Ct بين كل تخفيف عشري (المثالي −3.322).',
          scientificMeaningEn: 'ΔCt spacing per 10-fold dilution step (−3.322 theoretical ideal).',
          impactOnResultAr: 'مثبطات PCR أو تصميم البادئات الضعيف يشتت الميل خارج −3.1 إلى −3.6.',
          impactOnResultEn: 'PCR inhibitors (ethanol/heparin) flatten slope beyond −3.6.',
          isControllable: true,
          defaultValue: -3.32,
          min: -4.20,
          max: -2.70,
          step: 0.02,
        },
      ],
      calculator: {
        resultSymbol: 'E',
        resultSub: 'PCR',
        resultLabelAr: 'كفاءة التضخيم المئوية (معيار القبول MIQE: 90% – 110%)',
        resultLabelEn: 'Amplification Efficiency (MIQE Acceptance 90.0% – 110.0%)',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'qpcr_amplification_eff',
        gaugeMin: 65,
        gaugeMax: 135,
        passRule: {
          type: 'range',
          min: 90.0,
          max: 110.0,
          passTextAr: 'كفاءة تضخيم مثالية (90–110%) — الكمّية الفيروسية والجينية دقيقة تماماً',
          passTextEn: 'MIQE Compliant PCR Efficiency (90–110%) — Accurate Viral Load / Gene Quant',
          failTextAr: 'كفاءة خارج الحدود (<90% تثبيط أو >110% ثنائيات بادئ) — افحص دقة الماصة ونظافة الاستخلاص',
          failTextEn: 'Efficiency Out of Spec — Inspect extraction carry-over, primer dimers, or pipetting',
          standardRef: 'MIQE Guidelines (Bustin et al.) / ISO 15189 Molecular Testing',
        },
      },
    },
  ],
  generic_pcr_thermal_cycler: [
    {
      id: 'pcr_annealing_temp_eq',
      titleAr: 'حساب درجة حرارة الالتحام المثالية لبادئات PCR (Wallace Rule & Ta)',
      titleEn: 'PCR Primer Annealing Temperature Estimate (Ta from GC/AT Content)',
      compendialRef: 'CLSI MM03 / ISO 20395',
      summaryAr:
        'تحسب حرارة الالتحام المرجعية للبادئات استناداً إلى عدد نيوكليوتيدات A+T ذات الرابطتين الهيدروجينيتين و G+C ذات الثلاث روابط.',
      summaryEn:
        'Estimates optimal gradient annealing temperature (Ta) from primer nucleotide base composition (2×[A+T] + 4×[G+C] − 3 °C).',
      lhs: [v('ta', 'T', 'a')],
      rhs: [
        grp([n('2·'), v('at', 'n', 'A+T'), op(' + '), n('4·'), v('gc', 'n', 'G+C')]),
        op(' − '),
        n('3'),
      ],
      variables: [
        {
          id: 'at_nt',
          symbol: 'n(A+T)',
          nameAr: 'عدد قواعد الأدينين والثايمين في البادئ',
          nameEn: 'Adenine + Thymine Nucleotide Count',
          unit: 'nt',
          scientificMeaningAr: 'القواعد الثنائية الرابطة الهيدروجينية التي تساهم بـ +2 °C لكل قاعدة.',
          scientificMeaningEn: 'Weak 2-H-bond base pairs contributing +2 °C each to duplex stability.',
          impactOnResultAr: 'طول البادئ المتوازن 18–24 nt يحقق التحاماً نوعياً.',
          impactOnResultEn: 'Balanced 18–24 mer primers avoid off-target priming.',
          isControllable: true,
          defaultValue: 10,
          min: 4,
          max: 18,
          step: 1,
        },
        {
          id: 'gc_nt',
          symbol: 'n(G+C)',
          nameAr: 'عدد قواعد الغوانين والسيتوزين في البادئ',
          nameEn: 'Guanine + Cytosine Nucleotide Count',
          unit: 'nt',
          scientificMeaningAr: 'القواعد الثلاثية الرابطة التي ترفع Tm بمقدار +4 °C لكل قاعدة.',
          scientificMeaningEn: 'Triple-H-bond GC pairs contributing +4 °C each.',
          impactOnResultAr: 'ارتفاع GC% أكثر من 65% يسبب ثنائيات البوادئ والتصاقاً غير نوعي.',
          impactOnResultEn: 'Extreme GC content requires gradient annealing optimization.',
          isControllable: true,
          defaultValue: 10,
          min: 4,
          max: 18,
          step: 1,
        },
      ],
      calculator: {
        resultSymbol: 'Ta',
        resultSub: 'opt',
        resultLabelAr: 'درجة حرارة الالتحام المستهدفة للـ Gradient (النطاق المثالي: 52–65 °C)',
        resultLabelEn: 'Target Primer Annealing Temperature (Optimal 52–65 °C)',
        resultUnit: '°C',
        decimals: 1,
        formulaKey: 'pcr_annealing_tm',
        gaugeMin: 35,
        gaugeMax: 85,
        passRule: {
          type: 'range',
          min: 52,
          max: 65,
          passTextAr: 'درجة التحام مثالية (52–65 °C) تضمن حزمة مفردة ونقية خالية من ثنائيات البوادئ',
          passTextEn: 'Optimal Ta Window — High specificity amplification free of non-specific bands',
          failTextAr: 'خارج النطاق الموصى به — استخدم التدرج الحراري 12 عموداً أو أعد تصميم البادئات',
          failTextEn: 'Sub-optimal Ta — Run 12-column Gradient PCR sweep or adjust primer length',
          standardRef: 'CLSI MM03 / ISO 15189 Molecular Testing',
        },
      },
    },
  ],
  generic_electrophoresis_system: [
    {
      id: 'electrophoresis_rf_mobility_eq',
      titleAr: 'معامل الهجرة النسبية Rf لشدف الحمض النووي في هلام الأغاروز',
      titleEn: 'Agarose Gel Relative Migration Mobility (Rf = d_band / d_front)',
      compendialRef: 'USP <1057> / CLSI MM03',
      summaryAr:
        'يُستخدم معامل الهجرة النسبية Rf لربط مسافة الحزمة المفصولة بالوزن الجزيئي (log₁₀ bp) مقارنة بسلم القياس القياسي DNA Ladder.',
      summaryEn:
        'Normalizes DNA fragment migration distance against the tracking dye front to calibrate base-pair size against a co-migrated DNA ladder.',
      lhs: [v('rf', 'R', 'f')],
      rhs: [v('dband', 'd', 'band'), op(' / '), v('ddye', 'd', 'front')],
      variables: [
        {
          id: 'd_band',
          symbol: 'd_band',
          nameAr: 'مسافة هجرة حزمة الـ DNA من البئر',
          nameEn: 'DNA Amplicon Band Migration',
          unit: 'mm',
          scientificMeaningAr: 'المسافة المقاسة بالمليمتر من حافة البئر حتى مركز الحزمة المتفلورة.',
          scientificMeaningEn: 'Distance traveled from loading well center to stained amplicon band.',
          impactOnResultAr: 'تزداد بزيادة الجهد أو انخفاض نسبة الأغاروز.',
          impactOnResultEn: 'Inversely scales with log10(bp) and agarose percentage.',
          isControllable: true,
          defaultValue: 42,
          min: 5,
          max: 95,
          step: 1,
        },
        {
          id: 'd_dye',
          symbol: 'd_front',
          nameAr: 'مسافة هجرة جبهة صبغة التتبع',
          nameEn: 'Tracking Dye Front Migration',
          unit: 'mm',
          scientificMeaningAr: 'مسافة تقدم صبغة Bromophenol Blue أو Xylene Cyanol في نفس المسار.',
          scientificMeaningEn: 'Migration front of loading buffer tracking dye within the same lane.',
          impactOnResultAr: 'توقف الهجرة قبل تجاوز 85% من طول الهلام يمنع فقدان الشدف الصغيرة.',
          impactOnResultEn: 'Halting run before dye reaches 85% avoids eluting <150 bp fragments.',
          isControllable: true,
          defaultValue: 80,
          min: 20,
          max: 110,
          step: 1,
        },
      ],
      calculator: {
        resultSymbol: 'Rf',
        resultSub: 'DNA',
        resultLabelAr: 'معامل الهجرة النسبية Rf (المقبول للفصل القياسي: 0.25 – 0.85)',
        resultLabelEn: 'Relative Fragment Mobility Rf (Optimal Sizing Window 0.25 – 0.85)',
        resultUnit: '',
        decimals: 2,
        formulaKey: 'electrophoresis_rf_bp',
        gaugeMin: 0,
        gaugeMax: 1.0,
        passRule: {
          type: 'range',
          min: 0.25,
          max: 0.85,
          passTextAr: 'فصل ضمن النطاق الخطي الأمثل — قراءة الطول بالزوج القاعدي bp دقيقة',
          passTextEn: 'Optimal Linear Sizing Range — Reliable DNA Ladder Calibration',
          failTextAr: 'فصل غير كافٍ (<0.25) أو هجرة مفرطة (>0.85) — عدّل نسبة الأغاروز أو زمن الفصل',
          failTextEn: 'Insufficient separation (<0.25) or near front bleed (>0.85) — Adjust % agarose',
          standardRef: 'USP <1057> Biotechnology Articles / CLSI MM03',
        },
      },
    },
  ],
  generic_water_activity_meter: [
    {
      id: 'water_activity_ratio_eq',
      titleAr: 'معادلة النشاط المائي الترموديناميكي بالمرآة المبرّدة (USP <1112>)',
      titleEn: 'Thermodynamic Chilled-Mirror Water Activity (aw)',
      compendialRef: 'USP <1112> / USP <922> / ISO 18787',
      summaryAr:
        'تقارن ضغط بخار الإشباع عند نقطة الندى المقاسة على المرآة المبردة (Td) بضغط الإشباع عند حرارة سطح العينة (Ts) للتنبؤ بحدود النمو الميكروبي والثبات الكيميائي.',
      summaryEn:
        'Computes free equilibrium water activity directly from optical dew-point Td and IR-measured sample temperature Ts to enforce microbial safety thresholds (< 0.60 aw).',
      lhs: [v('aw', 'a', 'w')],
      rhs: [
        frac([fn('psat', [v('td_c', 'T', 'd')])], [fn('psat', [v('ts_c', 'T', 's')])]),
      ],
      variables: [
        {
          id: 'td_c',
          symbol: 'T',
          sub: 'd',
          nameAr: 'درجة نقطة الندى على المرآة',
          nameEn: 'Chilled-Mirror Dew Point',
          unit: '°C',
          scientificMeaningAr: 'الحرارة التي تبدأ عندها قطرات الندى المجهرية بالتكثف على المرآة.',
          scientificMeaningEn: 'Exact temperature at which headspace water vapor condenses on mirror.',
          impactOnResultAr: 'تلوث المرآة بمواد متطايرة يرفع Td ظاهرياً ويعطي aw أعلى كاذباً.',
          impactOnResultEn: 'Volatile condensation biases Td upward; keep Td < Ts for stable reading.',
          isControllable: true,
          defaultValue: 12.0,
          min: -10.0,
          max: 35.0,
          step: 0.5,
        },
        {
          id: 'ts_c',
          symbol: 'T',
          sub: 's',
          nameAr: 'حرارة سطح العينة بالأشعة تحت الحمراء',
          nameEn: 'IR Sample Surface Temperature',
          unit: '°C',
          scientificMeaningAr: 'حرارة العينة المقاسة لا تلامسياً لحساب ضغط الإشباع المرجعي p₀.',
          scientificMeaningEn: 'Non-contact IR sample temperature defining saturation pressure p₀.',
          impactOnResultAr: 'توازن العينة عند 25.0 °C يزيل أخطاء الانحراف الحراري.',
          impactOnResultEn: 'Thermal equilibration at 25.0 °C removes vapor-pressure lag error.',
          isControllable: true,
          defaultValue: 25.0,
          min: 15.0,
          max: 40.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'a',
        resultSub: 'w',
        resultLabelAr: 'النشاط المائي الحر (الحد الميكروبي الآمن ≤ 0.600 aw)',
        resultLabelEn: 'Equilibrium Water Activity (Microbial Safe ≤ 0.600 aw)',
        resultUnit: 'aw',
        decimals: 3,
        formulaKey: 'water_activity_aw',
        gaugeMin: 0.05,
        gaugeMax: 1.0,
        passRule: {
          type: 'lte',
          max: 0.6,
          passTextAr: 'نشاط مائي آمن ميكروبيولوجياً (≤ 0.600 aw) — يمنع نمو البكتيريا والفطور',
          passTextEn: 'Microbially Safe Formulation (≤ 0.600 aw) per USP <1112>',
          failTextAr: 'تجاوز حد الأمان الميكروبي (> 0.600 aw) — يلزم تجفيف أو تغليف عازل للرطوبة',
          failTextEn: 'Exceeds USP <1112> 0.600 aw Threshold — Microbial spoilage risk',
          standardRef: 'USP <1112> Application of Water Activity Determination',
        },
      },
    },
  ],
  generic_capillary_viscometer: [
    {
      id: 'ubbelohde_kinematic_eq',
      titleAr: 'معادلة بوازوي للزوجة الكينماتيكية في أنبوب أوبيلودي (ASTM D445 / USP <911>)',
      titleEn: 'Ubbelohde Capillary Efflux Kinematic Viscosity (ASTM D445 / USP <911>)',
      compendialRef: 'USP <911> / ASTM D445 / ISO 3104',
      summaryAr:
        'تحسب اللزوجة الكينماتيكية بضرب ثابت المعايرة الهندسي K لأنبوب أوبيلودي في زمن هبوط السائل الصفيحي المقاس بالبوابات الضوئية عند ±0.01 °C.',
      summaryEn:
        'Derives kinematic viscosity ν (mm²/s / cSt) by multiplying certified Ubbelohde tube calibration constant K by near-IR optical efflux time t.',
      lhs: [v('nu', 'ν')],
      rhs: [v('k_const', 'C', 'tube'), op('·'), v('t_efflux', 't', 'efflux')],
      variables: [
        {
          id: 'k_const',
          symbol: 'C',
          sub: 'tube',
          nameAr: 'ثابت معايرة الأنبوب الشعري',
          nameEn: 'Calibrated Capillary Constant',
          unit: 'mm²/s²',
          scientificMeaningAr: 'ثابت هندسي يعكس القطر الداخلي للأنبوب الشعري بالمعايرة الأولية.',
          scientificMeaningEn: 'Geometric Poiseuille factor specific to each Ubbelohde bore.',
          impactOnResultAr: 'يجب اختيار أنبوب بثابت يبقي زمن الجريان t فوق 200 ثانية.',
          impactOnResultEn: 'Choose tube constant C so efflux duration t remains > 200 s.',
          isControllable: true,
          defaultValue: 0.03,
          min: 0.005,
          max: 0.15,
          step: 0.005,
        },
        {
          id: 't_efflux',
          symbol: 't',
          sub: 'efflux',
          nameAr: 'زمن العبور بين البوابتين الضوئيتين',
          nameEn: 'Measured Efflux Time',
          unit: 's',
          scientificMeaningAr: 'الزمن اللازم لتدفق حجم البصلة عبر الأنبوب تحت الجاذبية.',
          scientificMeaningEn: 'Optical passage interval between upper and lower NIR gates.',
          impactOnResultAr: 'أزمنة أقل من 200 s تُدخل خطأ الطاقة الحركية وتبطل الدقة.',
          impactOnResultEn: 'Times under 200 s introduce Hagenbach kinetic energy error.',
          isControllable: true,
          defaultValue: 320.0,
          min: 180.0,
          max: 700.0,
          step: 10.0,
        },
      ],
      calculator: {
        resultSymbol: 'ν',
        resultLabelAr: 'اللزوجة الكينماتيكية (نطاق التوصيف المستهدف 2.0–25.0 mm²/s)',
        resultLabelEn: 'Kinematic Viscosity (Target Band 2.0 – 25.0 mm²/s)',
        resultUnit: 'mm²/s (cSt)',
        decimals: 2,
        formulaKey: 'capillary_kinematic_nu',
        gaugeMin: 0,
        gaugeMax: 45,
        passRule: {
          type: 'range',
          min: 2.0,
          max: 25.0,
          passTextAr: 'لزوجة كينماتيكية متوافقة ضمن النطاق المرجعي في حمام ±0.01 °C',
          passTextEn: 'Kinematic Viscosity Within Target ASTM D445 / USP <911> Band',
          failTextAr: 'لزوجة خارج النطاق المستهدف أو تحتاج تغيير ثابت الأنبوب K',
          failTextEn: 'Outside Target Viscosity Band — Re-check capillary constant C',
          standardRef: 'ASTM D445 / USP <911> Viscosity — Capillary Method',
        },
      },
    },
  ],
  generic_osmometer: [
    {
      id: 'osmometer_cryoscopic_eq',
      titleAr: 'معادلة خفض نقطة التجمد للأسمولية الكلية (USP <785>)',
      titleEn: 'Cryoscopic Freezing-Point Osmolality Equation (USP <785>)',
      compendialRef: 'USP <785> / EP 2.2.35 / CLSI C34',
      summaryAr:
        'تحوّل مقدار انخفاض نقطة التجمد ΔTf المقاس بدقة ±0.001 °C إلى التركيز الأسموزي الكلي بوحدة mOsm/kg H₂O للتحقق من تساوي التوتر للحقن والقطرات العينية.',
      summaryEn:
        'Converts observed aqueous freezing-point depression ΔTf into total osmolality (mOsm/kg H₂O) to validate physiological isotonicity (270–310 mOsm/kg).',
      lhs: [v('osm', 'Osm')],
      rhs: [frac([v('dtf_c', 'ΔT', 'f')], [n('1.858')]), op('·'), n('1000')],
      variables: [
        {
          id: 'dtf_c',
          symbol: 'ΔT',
          sub: 'f',
          nameAr: 'انخفاض نقطة التجمد عن 0 °C',
          nameEn: 'Freezing-Point Depression |ΔTf|',
          unit: '°C',
          scientificMeaningAr: 'الفرق الحراري بين تجمد الماء النقي وهضبة تجمد العينة.',
          scientificMeaningEn: 'Magnitude of freezing temperature depression relative to pure water.',
          impactOnResultAr: 'الماء الفيزيولوجي المتساوي التوتر (~0.9% NaCl) يتجمد عند −0.54 °C.',
          impactOnResultEn: 'Isotonic saline (~290 mOsm/kg) exhibits ΔTf ≈ 0.540 °C.',
          isControllable: true,
          defaultValue: 0.54,
          min: 0.1,
          max: 1.2,
          step: 0.01,
        },
      ],
      calculator: {
        resultSymbol: 'Osm',
        resultLabelAr: 'الأسمولية الكلية (النطاق المتساوي التوتر 270–310 mOsm/kg)',
        resultLabelEn: 'Solution Osmolality (Isotonic Range 270–310 mOsm/kg)',
        resultUnit: 'mOsm/kg',
        decimals: 1,
        formulaKey: 'osmometer_fp_depression',
        gaugeMin: 50,
        gaugeMax: 650,
        passRule: {
          type: 'range',
          min: 270,
          max: 310,
          passTextAr: 'محلول متساوي التوتر (Isotonic: 270–310 mOsm/kg) آمن للحقن والقطرات',
          passTextEn: 'Physiologically Isotonic (270–310 mOsm/kg) per USP <785>',
          failTextAr: 'توتر خارج المجال الفيزيولوجي (ناقص أو مفرط التوتر) — يلزم تعديل تركيز NaCl/السواغ',
          failTextEn: 'Hypotonic or Hypertonic Formulation — Adjust tonicity modifier',
          standardRef: 'USP <785> Osmolality and Osmolarity',
        },
      },
    },
  ],
  generic_powder_flow_tester: [
    {
      id: 'powder_repose_angle_eq',
      titleAr: 'معادلة زاوية الراحة لتقييم انسياب المساحيق والحبيبات (USP <1174>)',
      titleEn: 'Powder Angle of Repose Equation (USP <1174> / EP 2.9.36)',
      compendialRef: 'USP <1174> / EP 2.9.36 / ISO 4324',
      summaryAr:
        'تحسب الزاوية الداخلية α لمخروط المسحوق المتدفق عبر القمع فوق قرص قطره D؛ تشير الزاوية ≤ 35° إلى انسياب ممتاز أو جيد يضمن انتظام تعبئة مكابس الأقراص.',
      summaryEn:
        'Calculates static Angle of Repose α from laser-measured heap height h over platform diameter D; values ≤ 35° signify Good-to-Excellent powder flowability.',
      lhs: [v('alpha', 'α')],
      rhs: [fn('arctan', [frac([n('2'), op('·'), v('h_mm', 'h')], [v('d_mm', 'D')])])],
      variables: [
        {
          id: 'h_mm',
          symbol: 'h',
          nameAr: 'ارتفاع مخروط المسحوق المقاس بالليزر',
          nameEn: 'Powder Cone Apex Height',
          unit: 'mm',
          scientificMeaningAr: 'المسافة الرأسية من سطح القاعدة القياسية حتى قمة المخروط المستقرة.',
          scientificMeaningEn: 'Undisturbed apex elevation measured non-contact via laser cursor.',
          impactOnResultAr: 'كلما ارتفعت الكومة بزاوية حادة دلّ ذلك على التماسك وضعف الانسياب.',
          impactOnResultEn: 'Steeper tall cones reflect strong inter-particle cohesion and poor flow.',
          isControllable: true,
          defaultValue: 30.0,
          min: 15.0,
          max: 60.0,
          step: 0.5,
        },
        {
          id: 'd_mm',
          symbol: 'D',
          nameAr: 'قطر القاعدة الدائرية القياسية',
          nameEn: 'Circular Platform Diameter',
          unit: 'mm',
          scientificMeaningAr: 'القطر الدستوري للقرص المعدني الداعم للمخروط (قياسي 100 mm).',
          scientificMeaningEn: 'Standardized circular base disc diameter (100.0 mm).',
          impactOnResultAr: 'يحافظ القرص الموحد على هندسة القياس عند مقارنة تشغيلات المساحيق.',
          impactOnResultEn: 'Standard 100 mm base keeps inter-batch comparisons consistent.',
          isControllable: true,
          defaultValue: 100.0,
          min: 80.0,
          max: 120.0,
          step: 5.0,
        },
      ],
      calculator: {
        resultSymbol: 'α',
        resultLabelAr: 'زاوية الراحة الساكنة (حد الانسياب الجيد USP <1174>: ≤ 35.0°)',
        resultLabelEn: 'Angle of Repose (USP <1174> Good Flow ≤ 35.0°)',
        resultUnit: '°',
        decimals: 1,
        formulaKey: 'powder_angle_of_repose',
        gaugeMin: 15,
        gaugeMax: 60,
        passRule: {
          type: 'lte',
          max: 35.0,
          passTextAr: 'انسياب مسحوق جيد جداً/ممتاز (≤ 35.0°) — مناسب لسرعات الكبس العالية',
          passTextEn: 'Good/Excellent USP <1174> Flowability (≤ 35.0°) — Press Ready',
          failTextAr: 'انسياب ضعيف أو متماسك (> 35.0°) — أضف مزلق SiO₂ أو أعد التحبيب',
          failTextEn: 'Fair/Poor Cohesive Flow (> 35.0°) — Optimize glidant or granulation',
          standardRef: 'USP <1174> Powder Flow Scale',
        },
      },
    },
  ],
  generic_helium_pycnometer: [
    {
      id: 'pycnometer_boyle_eq',
      titleAr: 'معادلة إزاحة غاز الهيليوم للكثافة الهيكلية الحقيقية (USP <699>)',
      titleEn: 'Helium Gas Expansion True Density Equation (USP <699> / ASTM B923)',
      compendialRef: 'USP <699> / ASTM B923 / ISO 12154',
      summaryAr:
        'تستنتج الحجم الهيكلي الصافي للجسيمات بعد استبعاد كافة المسامات المفتوحة عبر تمدد الهيليوم وفق قانون بويل-ماريوت لحساب الكثافة الحقيقية بدقة ±0.03%.',
      summaryEn:
        'Applies isothermal Boyle-Mariotte Helium expansion between calibrated cell Vc and reference volume Vr to resolve true skeletal density excluding open pores.',
      lhs: [v('rho_true', 'ρ', 'true')],
      rhs: [
        frac(
          [v('m_s', 'm', 's')],
          [
            v('v_c', 'V', 'c'),
            op('−'),
            v('v_r', 'V', 'r'),
            op('·'),
            grp([frac([v('p1_psi', 'P', '1')], [v('p2_psi', 'P', '2')]), op('−'), n('1')]),
          ]
        ),
      ],
      variables: [
        {
          id: 'm_s',
          symbol: 'm',
          sub: 's',
          nameAr: 'كتلة العينة الجافة الصافية',
          nameEn: 'Net Dry Sample Mass',
          unit: 'g',
          scientificMeaningAr: 'كتلة المسحوق الموزون بعد التجفيف بالميزان التحليلي 0.1 mg.',
          scientificMeaningEn: 'Pre-dried sample net mass weighed to 0.1 mg precision.',
          impactOnResultAr: 'امتصاص الرطوبة يغيّر الكتلة ويطلق بخاراً يرفع P₂ لاحقاً.',
          impactOnResultEn: 'Moisture skews mass and outgasses into chamber during P₂.',
          isControllable: true,
          defaultValue: 7.2,
          min: 2.0,
          max: 14.0,
          step: 0.2,
        },
        {
          id: 'v_c',
          symbol: 'V',
          sub: 'c',
          nameAr: 'حجم حجرة العينة المعاير',
          nameEn: 'Calibrated Sample Cell Volume',
          unit: 'cm³',
          scientificMeaningAr: 'الحجم الفارغ الدقيق لكأس القياس المحدد بكرات المعايرة.',
          scientificMeaningEn: 'Empty calibrated sample cell volume verified with NIST spheres.',
          impactOnResultAr: 'ثابت معايرة أساسي لحساب حجم إزاحة الهيليوم.',
          impactOnResultEn: 'Fundamental baseline calibration volume.',
          isControllable: false,
          defaultValue: 10.5,
        },
        {
          id: 'v_r',
          symbol: 'V',
          sub: 'r',
          nameAr: 'حجم حجرة التمدد المرجعية',
          nameEn: 'Reference Expansion Volume',
          unit: 'cm³',
          scientificMeaningAr: 'حجم الحجرة الثانوية الذي يتمدد إليه الغاز بعد فتح الصمام.',
          scientificMeaningEn: 'Secondary reference manifold volume into which Helium expands.',
          impactOnResultAr: 'يحافظ التصميم الأيزوثرمي عند 25 °C على ثبات Vr التام.',
          impactOnResultEn: 'Isothermal housing holds Vr constant across all cycles.',
          isControllable: false,
          defaultValue: 8.0,
        },
        {
          id: 'p1_psi',
          symbol: 'P',
          sub: '1',
          nameAr: 'ضغط الشحن الأولي بالهيليوم',
          nameEn: 'Initial Helium Charge P₁',
          unit: 'psig',
          scientificMeaningAr: 'ضغط الهيليوم المتوازن داخل حجرة العينة قبل التمدد.',
          scientificMeaningEn: 'Equilibrated Helium pressure prior to opening expansion valve.',
          impactOnResultAr: 'النموذجي 19.5 psig لملء كافة المسامات الدقيقة.',
          impactOnResultEn: 'Standard 19.5 psig drives sub-nanometer pore permeation.',
          isControllable: true,
          defaultValue: 19.5,
          min: 16.0,
          max: 21.0,
          step: 0.2,
        },
        {
          id: 'p2_psi',
          symbol: 'P',
          sub: '2',
          nameAr: 'ضغط التمدد النهائي المتوازن',
          nameEn: 'Expanded Equilibrium Pressure P₂',
          unit: 'psig',
          scientificMeaningAr: 'الضغط المشترك في الحجرتين بعد فتح صمام التمدد.',
          scientificMeaningEn: 'Combined equilibrium pressure after expansion valve opens.',
          impactOnResultAr: 'كلما صغر الحجم الفارغ المتبقي بسبب ضخامة العينة ارتفع P₂.',
          impactOnResultEn: 'Larger sample skeletal volume yields higher P₂.',
          isControllable: true,
          defaultValue: 11.47,
          min: 8.5,
          max: 15.0,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'ρ',
        resultSub: 'true',
        resultLabelAr: 'الكثافة الحقيقية للهيكل الصلب (g/cm³)',
        resultLabelEn: 'True Skeletal Density (g/cm³)',
        resultUnit: 'g/cm³',
        decimals: 3,
        formulaKey: 'helium_pycnometer_density',
        gaugeMin: 0.4,
        gaugeMax: 3.5,
        passRule: {
          type: 'range',
          min: 0.8,
          max: 2.5,
          passTextAr: 'كثافة حقيقية متسقة (0.80–2.50 g/cm³) مناسبة لحساب مسامية الأقراص والبودرة',
          passTextEn: 'Consistent True Density (0.80–2.50 g/cm³) per USP <699>',
          failTextAr: 'كثافة شاذة — تحقق من خلو الختم O-Ring من التسريب أو تجفيف العينة',
          failTextEn: 'Out-of-Range Density — Check sample drying or lid O-ring leak',
          standardRef: 'USP <699> Density of Solids / ASTM B923',
        },
      },
    },
  ],
  generic_subvisible_particle_counter: [
    {
      id: 'usp_788_particle_count_eq',
      titleAr: 'معادلة تعداد الجسيمات دون المرئية للعبوات الحقنية (USP <788> / EP 2.9.19)',
      titleEn: 'USP <788> Sub-Visible Particulate Count per SVP Container',
      compendialRef: 'USP <788> / USP <789> / EP 2.9.19',
      summaryAr:
        'تضرب متوسط التركيز المسحوب من القراءات 2–4 في الحجم الكلي للفيال أو الأمبولة للتحقق من عدم تجاوز حد الدستور ≤ 6000 جسيم (≥ 10 µm) بالعبوة الواحدة.',
      summaryEn:
        'Multiplies average Light-Obscuration particle concentration (runs 2–4) by nominal fill volume to enforce the USP <788> Test 1.B SVP ceiling (≤ 6000 counts ≥ 10 µm per container).',
      lhs: [v('n_cont', 'N', 'container')],
      rhs: [v('c_ml', 'C', '≥10µm'), op('·'), v('vol_ml', 'V', 'fill')],
      variables: [
        {
          id: 'c_ml',
          symbol: 'C',
          sub: '≥10µm',
          nameAr: 'متوسط عدد الجسيمات لكل مليلتر',
          nameEn: 'Mean Counts ≥ 10 µm per mL',
          unit: '#/mL',
          scientificMeaningAr: 'متوسط السحبات الثلاث (2–4) من كاشف حجب الضوء بعد نزع الغازات.',
          scientificMeaningEn: 'Average HIAC optical count from replicates 2–4 after priming.',
          impactOnResultAr: 'الفقاعات الهوائية تضاعف C بشكل حاد وتؤدي لرفض كاذب للدفعة.',
          impactOnResultEn: 'Entrained micro-bubbles inflate C sharply causing false batch failure.',
          isControllable: true,
          defaultValue: 18.5,
          min: 1.0,
          max: 150.0,
          step: 2.5,
        },
        {
          id: 'vol_ml',
          symbol: 'V',
          sub: 'fill',
          nameAr: 'الحجم الاسمي للحقنة / الفيال (≤ 100 mL)',
          nameEn: 'Nominal Container Fill Volume',
          unit: 'mL',
          scientificMeaningAr: 'السعة المعبأة في الأمبولة أو القارورة الدوائية.',
          scientificMeaningEn: 'Label fill volume of the injectable vial or ampoule.',
          impactOnResultAr: 'تُضرب النتيجة في V لإصدار مجموع الجسيمات بالعبوة الواحدة.',
          impactOnResultEn: 'Converts counts/mL into total container particulate load.',
          isControllable: true,
          defaultValue: 20.0,
          min: 2.0,
          max: 60.0,
          step: 2.0,
        },
      ],
      calculator: {
        resultSymbol: 'N',
        resultSub: '≥10µm',
        resultLabelAr: 'عدد الجسيمات ≥ 10 µm بالعبوة (الحد الأقصى USP <788>: ≤ 6000)',
        resultLabelEn: 'Particles ≥ 10 µm per Container (USP <788> Max ≤ 6000)',
        resultUnit: 'counts/vial',
        decimals: 0,
        formulaKey: 'usp_788_subvisible_counts',
        gaugeMin: 0,
        gaugeMax: 8000,
        passRule: {
          type: 'lte',
          max: 6000,
          passTextAr: 'مطابق لحدود الحقن الصغيرة SVP وفق USP <788> (≤ 6000 / عبوة عند ≥ 10 µm)',
          passTextEn: 'USP <788> Test 1.B SVP Pass (≤ 6000 particles ≥ 10 µm/vial)',
          failTextAr: 'تجاوز حد 6000 جسيم — افحص ترشيح 0.22 µm أو نزع فقاعات الهواء ثم انتقل للميكروسكوب',
          failTextEn: 'Exceeds 6000 Limit — Degas sample or escalate to Stage 2 Microscopy',
          standardRef: 'USP <788> Particulate Matter in Injections',
        },
      },
    },
  ],
  generic_torque_seal_tester: [
    {
      id: 'astm_f88_seal_peel_eq',
      titleAr: 'معادلة قوة تقشير اللحام الحراري للتغليف (ASTM F88)',
      titleEn: 'ASTM F88 Heat-Seal Peel Strength Equation',
      compendialRef: 'ASTM F88 / ISO 11607 / USP <671>',
      summaryAr:
        'تحوّل قوة السحب المقاسة أثناء فصل شريحة اللحام الحراري في البليستر أو الأكياس إلى القوة المعيارية لكل 15 mm عرض لضمان إحكام حاجز الرطوبة.',
      summaryEn:
        'Normalizes peak tensile separation force across test strip width to standard N/15 mm peel strength for Alu-PVC blisters and medical/food retort pouches.',
      lhs: [v('s_peel', 'S', 'peel')],
      rhs: [v('f_peak', 'F', 'peak'), op('·'), frac([n('15')], [v('w_mm', 'w', 'strip')])],
      variables: [
        {
          id: 'f_peak',
          symbol: 'F',
          sub: 'peak',
          nameAr: 'قوة القشر القصوى المقاسة',
          nameEn: 'Measured Peak Peel Force',
          unit: 'N',
          scientificMeaningAr: 'ذروة المقاومة التي يسجلها ذراع الشد الخطي أثناء فصل الرقاقة.',
          scientificMeaningEn: 'Peak tensile force logged at 200–300 mm/min grip separation.',
          impactOnResultAr: 'تعتمد مباشرة على حرارة وضغط وزمن مكبس اللحام الحراري.',
          impactOnResultEn: 'Reflects sealing bar temperature, dwell time, and pressure balance.',
          isControllable: true,
          defaultValue: 24.0,
          min: 5.0,
          max: 55.0,
          step: 1.0,
        },
        {
          id: 'w_mm',
          symbol: 'w',
          sub: 'strip',
          nameAr: 'عرض شريحة الاختبار المقصوصة',
          nameEn: 'Cut Test Strip Width',
          unit: 'mm',
          scientificMeaningAr: 'العرض الدقيق للشريحة المقطوعة بالقاطع الثنائي (قياسي 15.0 mm).',
          scientificMeaningEn: 'Precision sample ribbon width (standard 15.0 mm).',
          impactOnResultAr: 'أي ثلم في الحافة أثناء القص يمزق الرقاقة مبكراً.',
          impactOnResultEn: 'Nicked edges initiate premature film tearing rather than seam peel.',
          isControllable: true,
          defaultValue: 15.0,
          min: 10.0,
          max: 25.0,
          step: 2.5,
        },
      ],
      calculator: {
        resultSymbol: 'S',
        resultSub: 'peel',
        resultLabelAr: 'متانة اللحام المعيارية (النطاق المستهدف 15.0–50.0 N/15mm)',
        resultLabelEn: 'Standardized Seal Strength (Target 15.0–50.0 N/15mm)',
        resultUnit: 'N/15mm',
        decimals: 1,
        formulaKey: 'seal_peel_strength',
        gaugeMin: 0,
        gaugeMax: 70,
        passRule: {
          type: 'range',
          min: 15.0,
          max: 50.0,
          passTextAr: 'لحام حراري متين ومتوازن (15–50 N/15mm) — حاجز رطوبة محكم بدون تمزق',
          passTextEn: 'ASTM F88 Compliant Seal Strength (15–50 N/15mm)',
          failTextAr: 'لحام ضعيف (<15 N يسبب تسريباً) أو مفرط التلدن (>50 N يتمزق عند الفتح)',
          failTextEn: 'Under-Sealed (<15 N) or Over-Welded Brittle Seal (>50 N)',
          standardRef: 'ASTM F88 Seal Strength of Flexible Barrier Materials',
        },
      },
    },
  ],
  generic_soxhlet_fat_extractor: [
    {
      id: 'soxhlet_fat_percent_eq',
      titleAr: 'معادلة النسبة الوزنية للدهون والمستخلصات العضوية (AOAC 920.39 / ISO 11085)',
      titleEn: 'Gravimetric Soxhlet / Randall Extractable Fat Equation',
      compendialRef: 'AOAC 920.39 / ISO 11085 / EPA 3540C',
      summaryAr:
        'تحسب النسبة المئوية للدهون الكلية في الأغذية والأعلاف أو المواد القابلة للاستخلاص بالهكسان في التربة والبوليمرات بعد تبخير المذيب وتبريد الكأس في المجفف.',
      summaryEn:
        'Determines % crude lipid in food/feed or % hexane-extractable residue in polymers and soils from desiccator-cooled cup mass gain divided by initial dry sample mass.',
      lhs: [v('fat_pct', '%Fat')],
      rhs: [frac([v('w_residue_g', 'W', 'res')], [v('w_sample_g', 'W', 's')]), op('·'), n('100')],
      variables: [
        {
          id: 'w_residue_g',
          symbol: 'W',
          sub: 'res',
          nameAr: 'وزن المتبقي الدهني الصافي (W₂ − W₁)',
          nameEn: 'Net Dried Extract Mass (W₂ − W₁)',
          unit: 'g',
          scientificMeaningAr: 'الزيادة الصافية في وزن الكأس بعد التجفيف عند 105 °C والتبريد 30 د بالمجفف.',
          scientificMeaningEn: 'Gravimetric mass gained in pre-tared extraction cup after 105 °C drying.',
          impactOnResultAr: 'وزن الكأس ساخناً يسبب خطأ تيارات الحمل الحرارية (Buoyancy Error).',
          impactOnResultEn: 'Weighing warm cups directly from oven induces convective negative error.',
          isControllable: true,
          defaultValue: 0.74,
          min: 0.05,
          max: 2.5,
          step: 0.02,
        },
        {
          id: 'w_sample_g',
          symbol: 'W',
          sub: 's',
          nameAr: 'وزن العينة الجافة داخل الكبسولة',
          nameEn: 'Dry Sample Mass in Thimble',
          unit: 'g',
          scientificMeaningAr: 'كتلة المادة الغذائية أو التربة الموزونة قبل إدخالها لحمام الهكسان المغلي.',
          scientificMeaningEn: 'Initial weighed mass of homogenized food/soil loaded into cellulose thimble.',
          impactOnResultAr: 'تجب مساواة الرطوبة مسبقاً لمنع عرقلة اختراق الهكسان غير القطبي.',
          impactOnResultEn: 'Sample moisture blocks non-polar solvent penetration into lipid matrix.',
          isControllable: true,
          defaultValue: 4.0,
          min: 1.0,
          max: 10.0,
          step: 0.25,
        },
      ],
      calculator: {
        resultSymbol: '%Fat',
        resultLabelAr: 'نسبة المستخلص الدهني / العضوي (% w/w)',
        resultLabelEn: 'Extractable Crude Fat / Organics (% w/w)',
        resultUnit: '%',
        decimals: 2,
        formulaKey: 'soxhlet_extract_pct',
        gaugeMin: 0,
        gaugeMax: 60,
        passRule: {
          type: 'range',
          min: 1.0,
          max: 45.0,
          passTextAr: 'استخلاص وزني ضمن المدى التحليلي الدقيق لـ AOAC 920.39 و ISO 11085',
          passTextEn: 'Gravimetric Extractable % Within AOAC 920.39 Calibration Band',
          failTextAr: 'نسبة شاذة (<1% أو >45%) — تحقق من اكتمال التجفيف وتثبيت وزن الكأس',
          failTextEn: 'Verify sample drying & desiccator tare cooling equilibrium',
          standardRef: 'AOAC 920.39 / ISO 11085 Soxhlet Lipid Extraction',
        },
      },
    },
  ],
  generic_turbidity_meter: [
    {
      id: 'nephelometric_ratio_eq',
      titleAr: 'معادلة العكارة النفلومترية بزاوية 90° وتصحيح النسبة (EPA 180.1 / ISO 7027)',
      titleEn: '90° Ratio Nephelometric Turbidity Equation (EPA 180.1 / ISO 7027)',
      compendialRef: 'EPA 180.1 / ISO 7027 / USP <855>',
      summaryAr:
        'تعاير شدة الضوء المتشتت جانبياً عند زاوية 90° منسوبة لإشارة المرجع النافذ لمعادلة تداخل اللون الطبيعي وإثبات نقاوة مياه الشرب دون 1.0 NTU.',
      summaryEn:
        'Normalizes 90° particulate scatter against transmitted detector intensity to cancel sample color interference and verify potable water clarity (≤ 1.0 NTU).',
      lhs: [v('ntu', 'NTU')],
      rhs: [v('k_cal', 'K', 'cal'), op('·'), frac([v('i_90', 'I', '90°')], [v('i_ref', 'I', 'ref')])],
      variables: [
        {
          id: 'i_90',
          symbol: 'I',
          sub: '90°',
          nameAr: 'شدة الضوء المتشتت عند 90°',
          nameEn: '90° Scattered Light Signal',
          unit: 'V',
          scientificMeaningAr: 'استجابة الكاشف المتعامد الحساس للجسيمات العالقة.',
          scientificMeaningEn: 'Orthogonal photodiode scatter voltage generated by suspended particles.',
          impactOnResultAr: 'خدوش الزجاج أو الفقاعات ترفع I_90° وتشير لعكارة كاذبة.',
          impactOnResultEn: 'Un-oiled scratches or micro-bubbles artificially spike I_90°.',
          isControllable: true,
          defaultValue: 0.24,
          min: 0.02,
          max: 2.5,
          step: 0.02,
        },
        {
          id: 'i_ref',
          symbol: 'I',
          sub: 'ref',
          nameAr: 'إشارة المرجع التعويضية',
          nameEn: 'Transmitted Reference Ratio',
          unit: 'V',
          scientificMeaningAr: 'توزن توهين الإضاءة بسبب لون الماء أو انخفاض شدة المصباح.',
          scientificMeaningEn: 'Compensates for background color attenuation and lamp aging.',
          impactOnResultAr: 'تُثبت القراءة في العصائر والمياه الملونة.',
          impactOnResultEn: 'Stabilizes readings in colored beverages and organic water.',
          isControllable: true,
          defaultValue: 1.0,
          min: 0.5,
          max: 1.5,
          step: 0.05,
        },
        {
          id: 'k_cal',
          symbol: 'K',
          sub: 'cal',
          nameAr: 'ثابت معايرة الفورمازين',
          nameEn: 'Formazin Calibration Slope',
          unit: 'NTU',
          scientificMeaningAr: 'عامل المعايرة المشتق من قوارير StablCal المرجعية المختومة.',
          scientificMeaningEn: 'Slope constant calibrated against primary Formazin suspensions.',
          impactOnResultAr: 'التحقق بالمعيار يمنع الانحراف على المدى المنخفض.',
          impactOnResultEn: 'Verification ensures sub-NTU trace accuracy.',
          isControllable: false,
          defaultValue: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'NTU',
        resultLabelAr: 'العكارة المقاسة (حد مياه الشرب الآمن ≤ 1.00 NTU)',
        resultLabelEn: 'Compensated Turbidity (Potable Limit ≤ 1.00 NTU)',
        resultUnit: 'NTU',
        decimals: 3,
        formulaKey: 'nephelometric_turbidity',
        gaugeMin: 0,
        gaugeMax: 3.0,
        passRule: {
          type: 'lte',
          max: 1.0,
          passTextAr: 'مياه صافية وعالية الجودة (≤ 1.00 NTU) متوافقة مع EPA 180.1 و ISO 7027',
          passTextEn: 'Clear Water / Filtered Compliance (≤ 1.00 NTU) per EPA 180.1',
          failTextAr: 'عكارة مرتفعة (> 1.00 NTU) — تحقق من نزع الفقاعات وزيت السيليكون أو كفاءة الفلتر',
          failTextEn: 'High Turbidity (> 1.00 NTU) — Check de-gassing, vial oiling, or filter integrity',
          standardRef: 'WHO / EPA 180.1 / ISO 7027 Turbidity Compliance',
        },
      },
    },
  ],
  generic_xrf_analyzer: [
    {
      id: 'xrf_compton_sulfur_eq',
      titleAr: 'معادلة تعيين الكبريت المطبّع بتشتت كومبتون في XRF (ASTM D4294)',
      titleEn: 'ED-XRF Compton-Normalized Sulfur Equation (ASTM D4294)',
      compendialRef: 'ASTM D4294 / ISO 13032 / EPA 6200',
      summaryAr:
        'تحسب تركيز الكبريت (ppm) في الديزل والوقود بقسمة شدة فوتونات الكبريت Kα (2.31 keV) على شدة التشتت الخلفي لكومبتون لتصحيح فروق كثافة ونسبة C/H المصفوفة.',
      summaryEn:
        'Quantifies Ultra-Low Sulfur Diesel (ULSD < 15 ppm) by normalizing net 2.31 keV Sulfur Kα count rate against primary-tube Compton backscatter to correct hydrocarbon matrix variations.',
      lhs: [v('cs_ppm', 'C', 'S')],
      rhs: [v('k_cal', 'K', 'cal'), op('·'), frac([v('i_s', 'I', 'S-Kα')], [v('i_comp', 'I', 'Compton')])],
      variables: [
        {
          id: 'i_s',
          symbol: 'I',
          sub: 'S-Kα',
          nameAr: 'شدة قمة الكبريت عند 2.31 keV',
          nameEn: 'Net Sulfur Kα Count Rate',
          unit: 'cps',
          scientificMeaningAr: 'معدل عدّ الفوتونات الصافية عند خط إشعاع الكبريت في كاشف SDD.',
          scientificMeaningEn: 'Background-subtracted S Kα fluorescence peak intensity.',
          impactOnResultAr: 'تتطلب كسح غاز الهيليوم لمنع امتصاص الهواء للأشعة اللينة.',
          impactOnResultEn: 'Requires active Helium purge to avoid air absorption of 2.31 keV photons.',
          isControllable: true,
          defaultValue: 1200,
          min: 100,
          max: 3500,
          step: 100,
        },
        {
          id: 'i_comp',
          symbol: 'I',
          sub: 'Compton',
          nameAr: 'شدة خلفية تشتت كومبتون',
          nameEn: 'Tube Compton Scatter Signal',
          unit: 'cps',
          scientificMeaningAr: 'مرجع داخلي يصحح اختلاف نسبة الكربون/الهيدروجين والكثافة.',
          scientificMeaningEn: 'Internal scatter peak correcting hydrocarbon C/H density differences.',
          impactOnResultAr: 'يقلل الحاجة لمعايرات متعددة بين الكيروسين والديزل والبيوديزل.',
          impactOnResultEn: 'Eliminates bias across diesel, biodiesel, and heavy distillate blends.',
          isControllable: true,
          defaultValue: 10000,
          min: 6000,
          max: 16000,
          step: 500,
        },
        {
          id: 'k_cal',
          symbol: 'K',
          sub: 'cal',
          nameAr: 'ميل معايرة الكبريت',
          nameEn: 'Calibration Slope Factor',
          unit: 'ppm',
          scientificMeaningAr: 'معامل المعايرة المشتق من معايير الزيت المعدني القياسية المعتمدة.',
          scientificMeaningEn: 'Slope constant derived from NIST-traceable mineral oil S standards.',
          impactOnResultAr: 'يربط النسبة الطيفية مباشرة بالتركيز ppm (mg/kg).',
          impactOnResultEn: 'Maps normalized intensity directly to mg/kg concentration.',
          isControllable: false,
          defaultValue: 85.0,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'S',
        resultLabelAr: 'تركيز الكبريت الكلي (حد الديزل النظيف ULSD: ≤ 15.0 ppm)',
        resultLabelEn: 'Total Sulfur Content (ULSD Limit ≤ 15.0 ppm)',
        resultUnit: 'ppm (mg/kg)',
        decimals: 1,
        formulaKey: 'xrf_sulfur_astm_d4294',
        gaugeMin: 0,
        gaugeMax: 35,
        passRule: {
          type: 'lte',
          max: 15.0,
          passTextAr: 'وقود منخفض الكبريت فائق النظافة ULSD مطابق لـ ASTM D4294 (≤ 15.0 ppm)',
          passTextEn: 'ULSD Fuel Compliant (≤ 15.0 ppm Total Sulfur) per ASTM D4294',
          failTextAr: 'تجاوز حد الكبريت (> 15.0 ppm) — افحص إزالة الكبريت أو كسح الهيليوم وغشاء Mylar',
          failTextEn: 'Exceeds 15 ppm ULSD Spec — Check hydrotreating or Helium/Mylar film integrity',
          standardRef: 'ASTM D4294 Sulfur in Petroleum by ED-XRF',
        },
      },
    },
  ],
  generic_bomb_calorimeter: [
    {
      id: 'bomb_hhv_equation',
      titleAr: 'معادلة القيمة الحرارية الكلية العليا بالمسعر الأوكسجيني (ASTM D240 / ISO 9831)',
      titleEn: 'Isoperibol Bomb Calorimetry Gross Heating Value (HHV)',
      compendialRef: 'ASTM D240 / ASTM D5865 / ISO 9831',
      summaryAr:
        'تحسب المحتوى الحراري الكلي بالاحتراق التام في 30 بار أكسجين عبر ضرب الارتفاع الحراري ΔT في المكافئ المعاير W وطرح تصحيحات السلك والأحماض.',
      summaryEn:
        'Calculates Gross Heat of Combustion (MJ/kg) from high-resolution ΔT multiplied by Benzoic-acid calorimeter equivalent W minus fuse/acid corrections divided by charge mass.',
      lhs: [v('hhv', 'H', 'g')],
      rhs: [
        frac(
          [v('w_cal', 'W', 'cal'), op('·'), v('dt_k', 'ΔT'), op('−'), v('e_corr', '∑e', 'acid/fuse')],
          [v('m_s', 'm', 's'), op('·'), n('1000')]
        ),
      ],
      variables: [
        {
          id: 'dt_k',
          symbol: 'ΔT',
          nameAr: 'الارتفاع الحراري المصحح لدلو الماء',
          nameEn: 'Corrected Bucket ΔT Rise',
          unit: 'K (°C)',
          scientificMeaningAr: 'الزيادة الحرارية الناتجة عن الاحتراق بعد تصحيح رينو-بفاوندلر.',
          scientificMeaningEn: 'Exothermic bucket rise logged at 0.0001 °C with jacket correction.',
          impactOnResultAr: 'احتراق غير تام (سخام أسود) يخفض ΔT ويبطل الاختبار كلياً.',
          impactOnResultEn: 'Carbon soot from low O₂ pressure lowers ΔT and voids assay.',
          isControllable: true,
          defaultValue: 4.25,
          min: 1.5,
          max: 5.5,
          step: 0.05,
        },
        {
          id: 'm_s',
          symbol: 'm',
          sub: 's',
          nameAr: 'كتلة العينة المحروقة',
          nameEn: 'Combusted Sample Mass',
          unit: 'g',
          scientificMeaningAr: 'وزن الوقود أو الفحم أو العلف الموزون بدقة 0.1 mg داخل البوتقة.',
          scientificMeaningEn: 'Weighed fuel/coal/food mass inside alloy crucible.',
          impactOnResultAr: 'تُضبط الكتلة بين 0.5–1.0 g بحيث تبقى الطاقة الإجمالية ضمن حد الأمان ≤ 40 kJ.',
          impactOnResultEn: 'Limit mass ~0.5–1.0 g to stay cleanly within bomb safety energy.',
          isControllable: true,
          defaultValue: 0.98,
          min: 0.5,
          max: 1.4,
          step: 0.02,
        },
        {
          id: 'w_cal',
          symbol: 'W',
          sub: 'cal',
          nameAr: 'المكافئ الحراري للمسعر',
          nameEn: 'Calorimeter Energy Equivalent',
          unit: 'J/K',
          scientificMeaningAr: 'السعة الحرارية الكلية للقنبلة و 2000 g ماء المعايرة بحمض البنزويك.',
          scientificMeaningEn: 'Calibrated heat capacity (W ≈ 10450 J/K) via Benzoic acid pellets.',
          impactOnResultAr: 'ثابت معايرة أسبوعي حرج.',
          impactOnResultEn: 'Anchor constant checked via 26.454 MJ/kg Benzoic Acid.',
          isControllable: false,
          defaultValue: 10450,
        },
        {
          id: 'e_corr',
          symbol: '∑e',
          sub: 'corr',
          nameAr: 'تصحيح سلك الإشعال والأحماض',
          nameEn: 'Fuse + Acid Thermochemical Correction',
          unit: 'J',
          scientificMeaningAr: 'الطاقة الحرارية من احتراق السلك وتكوين HNO₃ / H₂SO₄ داخل القنبلة.',
          scientificMeaningEn: 'Sum of firing wire combustion and nitric/sulfuric acid formation heat.',
          impactOnResultAr: 'يُخصم لتصفية الطاقة النقية للعينة فقط.',
          impactOnResultEn: 'Ensures strictly net sample calorific energy.',
          isControllable: true,
          defaultValue: 120,
          min: 40,
          max: 250,
          step: 10,
        },
      ],
      calculator: {
        resultSymbol: 'H',
        resultSub: 'g',
        resultLabelAr: 'القيمة الحرارية الكلية HHV (وقود الهيدروكربون القياسي 40–48 MJ/kg)',
        resultLabelEn: 'Gross Calorific Value HHV (Liquid Fuel Range 40–48 MJ/kg)',
        resultUnit: 'MJ/kg',
        decimals: 2,
        formulaKey: 'bomb_calorimetry_hhv',
        gaugeMin: 15,
        gaugeMax: 55,
        passRule: {
          type: 'range',
          min: 40.0,
          max: 48.0,
          passTextAr: 'قيمة حرارية مثالية للوقود البترولي السائل (40–48 MJ/kg) حسب ASTM D240',
          passTextEn: 'Liquid Hydrocarbon Fuel HHV Spec (40–48 MJ/kg) per ASTM D240',
          failTextAr: 'قيمة حرارية خارج نطاق الوقود السائل (متوقعة للفحم ~25–32 أو للأغذية ~16–38 MJ/kg)',
          failTextEn: 'Outside Liquid Petroleum Band (expected for coal/biomass/foods)',
          standardRef: 'ASTM D240 Heat of Combustion of Liquid Hydrocarbon Fuels',
        },
      },
    },
  ],
  generic_flash_point_tester: [
    {
      id: 'astm_d93_barometric_eq',
      titleAr: 'معادلة تصحيح الضغط الجوي لنقطة الوميض بالكأس المغلق (ASTM D93 / ISO 2719)',
      titleEn: 'ASTM D93 Barometric-Corrected Closed-Cup Flash Point',
      compendialRef: 'ASTM D93 / ISO 2719 / EP 2.2.4',
      summaryAr:
        'تصحح درجة حرارة الوميض المرصودة T_o في الكأس المغلق من الضغط الجوي المحلي للمختبر إلى الضغط البحري القياسي 101.3 kPa لتفادي فروق الارتفاع الجغرافي.',
      summaryEn:
        'Adjusts observed closed-cup ignition temperature T_obs from ambient station barometric pressure to standard sea-level 101.3 kPa per ASTM D93 Section 13.',
      lhs: [v('tc', 'T', 'c')],
      rhs: [v('t_obs', 'T', 'obs'), op('+'), n('0.25'), op('·'), grp([n('101.3'), op('−'), v('p_kpa', 'P', 'atm')])],
      variables: [
        {
          id: 't_obs',
          symbol: 'T',
          sub: 'obs',
          nameAr: 'نقطة الوميض المشاهدة عند الكشف',
          nameEn: 'Observed Flash Temperature',
          unit: '°C',
          scientificMeaningAr: 'أدنى درجة حرارة يلتقط فيها كاشف التأين وميض اشتعال البخار.',
          scientificMeaningEn: 'Uncorrected temperature at first vapor flame-front ionization.',
          impactOnResultAr: 'تلوث الديزل بـ 1% بنزين يهبط بـ T_obs بعنف نحو دون 40 °C.',
          impactOnResultEn: 'Even <1% light-end contamination slashes diesel flash point dangerously.',
          isControllable: true,
          defaultValue: 61.5,
          min: 20.0,
          max: 140.0,
          step: 0.5,
        },
        {
          id: 'p_kpa',
          symbol: 'P',
          sub: 'atm',
          nameAr: 'الضغط الجوي المحيط بالمختبر',
          nameEn: 'Ambient Barometric Pressure',
          unit: 'kPa',
          scientificMeaningAr: 'ضغط المختبر المقاس بالبارومتر المدمج (قياسي 101.3 kPa).',
          scientificMeaningEn: 'Station barometric pressure (standard sea level 101.3 kPa).',
          impactOnResultAr: 'انخفاض الضغط في المرتفعات يخفض نقطة التبخر والوميض المرصودة.',
          impactOnResultEn: 'Lower ambient pressure at altitude artificially lowers raw ignition temp.',
          isControllable: true,
          defaultValue: 96.0,
          min: 80.0,
          max: 104.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'T',
        resultSub: 'c',
        resultLabelAr: 'نقطة الوميض المصححة عند 101.3 kPa (حد أمان الديزل ≥ 55.0 °C)',
        resultLabelEn: 'Corrected Closed-Cup Flash Point (Diesel Spec ≥ 55.0 °C)',
        resultUnit: '°C',
        decimals: 1,
        formulaKey: 'flash_point_pressure_corr',
        gaugeMin: 20,
        gaugeMax: 120,
        passRule: {
          type: 'gte',
          min: 55.0,
          passTextAr: 'نقطة وميض آمنة ومطابقة لوقود الديزل والمذيبات عالية الأمان (≥ 55.0 °C)',
          passTextEn: 'ASTM D93 Safe Flash Point Pass (≥ 55.0 °C) — No Light-End Contamination',
          failTextAr: 'نقطة وميض منخفضة الخطر (< 55.0 °C) — اشتباه بتلوث بمذيبات خفيفة أو بنزين',
          failTextEn: 'Low Flash Point Alert (< 55.0 °C) — Potential Volatile / Gasoline Contamination',
          standardRef: 'ASTM D93 Pensky-Martens Closed-Cup Flash Point',
        },
      },
    },
  ],
  generic_astm_distillation: [
    {
      id: 'astm_d86_sidney_young_eq',
      titleAr: 'معادلة سيدني–يونغ لتصحيح الضغط الجوي في التقطير الجوي (ASTM D86)',
      titleEn: 'ASTM D86 Sidney–Young Barometric Boiling Point Correction',
      compendialRef: 'ASTM D86 / ISO 3405 / IP 123',
      summaryAr:
        'تصحح درجات الغليان المرصودة (IBP، T10، T50، T90، FBP) من الضغط البارومتري المحلي إلى الضغط الجوي القياسي 101.3 kPa لتفادي انزياح نقاط الغليان في المرتفعات.',
      summaryEn:
        'Adjusts observed hydrocarbon distillation vapor temperatures from local atmospheric pressure P_kPa to standard 101.3 kPa sea-level conditions per ASTM D86 Section 12.',
      lhs: [v('tc', 'T', 'c')],
      rhs: [v('t_obs', 'T', 'obs'), op('+'), n('0.0009'), op('·'), grp([n('101.3'), op('−'), v('p_kpa', 'P', 'atm')]), op('·'), grp([n('273.15'), op('+'), v('t_obs', 'T', 'obs')])],
      variables: [
        {
          id: 't_obs',
          symbol: 'T',
          sub: 'obs',
          nameAr: 'درجة حرارة البخار المرصودة',
          nameEn: 'Observed Vapor Temperature',
          unit: '°C',
          scientificMeaningAr: 'درجة الغليان المقروءة بمسبار Pt-100 عند نسبة الاسترداد المحددة.',
          scientificMeaningEn: 'Uncorrected vapor temperature at target recovery fraction.',
          impactOnResultAr: 'تزداد قيمة التصحيح خطياً مع ارتفاع درجة غليان المقطّر الثقيل.',
          impactOnResultEn: 'Correction magnitude scales proportionally with absolute Kelvin boiling temp.',
          isControllable: true,
          defaultValue: 185.0,
          min: 30.0,
          max: 400.0,
          step: 1.0,
        },
        {
          id: 'p_kpa',
          symbol: 'P',
          sub: 'atm',
          nameAr: 'الضغط الجوي المحيط',
          nameEn: 'Ambient Barometric Pressure',
          unit: 'kPa',
          scientificMeaningAr: 'الضغط الجوي المقاس بالبارومتر الداخلي للجهاز (مرجع 101.3 kPa).',
          scientificMeaningEn: 'Local laboratory barometric pressure (sea level = 101.3 kPa).',
          impactOnResultAr: 'انخفاض الضغط عند المرتفعات يخفض درجة الغليان المرصودة ويستوجب زيادة موجبة.',
          impactOnResultEn: 'Reduced station pressure depresses raw boiling points requiring positive offset.',
          isControllable: true,
          defaultValue: 96.5,
          min: 80.0,
          max: 104.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'T',
        resultSub: 'c',
        resultLabelAr: 'درجة الغليان المصححة عند 101.3 kPa (مثال حد T95 الديزل ≤ 360 °C)',
        resultLabelEn: 'Barometrically Corrected Boiling Temp @ 101.3 kPa (Diesel T95 ≤ 360 °C)',
        resultUnit: '°C',
        decimals: 1,
        formulaKey: 'petro_d86_sidney_young',
        gaugeMin: 30,
        gaugeMax: 400,
        passRule: {
          type: 'lte',
          max: 360.0,
          passTextAr: 'درجة غليان مصححة مطابقة لنطاق المقطرات الوسطى والبنزين (≤ 360 °C)',
          passTextEn: 'ASTM D86 / EN 590 Boiling Spec Compliant (≤ 360.0 °C)',
          failTextAr: 'تجاوز حد الغليان الأعلى (> 360 °C) — احتمال تلوث بزيوت ثقيلة أو نهاية جافة مرتفعة',
          failTextEn: 'Exceeds Upper Distillate Cutoff (> 360.0 °C) — Heavy-End Contamination Risk',
          standardRef: 'ASTM D86 Section 12 / EN 590',
        },
      },
    },
  ],
  generic_pour_cloud_point: [
    {
      id: 'astm_d6371_cfpp_margin_eq',
      titleAr: 'معادلة هامش أمان الجريان البارد وانسداد المرشح (CFPP Margin — ASTM D6371)',
      titleEn: 'Winter Fuel CFPP Cold-Flow Operability Safety Margin',
      compendialRef: 'ASTM D6371 / EN 116 / ASTM D2500',
      summaryAr:
        'تحسب الفارق الحراري الآمن بين أدنى درجة حرارة جوية متوقعة للتشغيل ونقطة انسداد المرشح البارد المقاسة CFPP للتحقق من عدم تجمد شمع الديزل في فلاتر المحرك.',
      summaryEn:
        'Quantifies thermal safety margin between lowest ambient operating temperature and measured Cold Filter Plugging Point (CFPP) to guarantee winter diesel filterability.',
      lhs: [v('m_cold', 'ΔT', 'CFPP')],
      rhs: [v('t_amb_min', 'T', 'min'), op('−'), v('cfpp_meas', 'CFPP', '')],
      variables: [
        {
          id: 't_amb_min',
          symbol: 'T',
          sub: 'min',
          nameAr: 'أدنى حرارة تشغيل شتوية متوقعة',
          nameEn: 'Lowest Expected Ambient Temp',
          unit: '°C',
          scientificMeaningAr: 'أبرد درجة حرارة متوقعة لخزان الوقود والمرشح في الميدان.',
          scientificMeaningEn: 'Minimum expected regional winter ambient temperature.',
          impactOnResultAr: 'تقتضي البيئات القطبية ديزل بنقطة انسداد CFPP أدنى بـ 3 °C على الأقل.',
          impactOnResultEn: 'Colder climates demand lower Cloud/CFPP through Cold Flow Improvers.',
          isControllable: true,
          defaultValue: -12.0,
          min: -45.0,
          max: 15.0,
          step: 1.0,
        },
        {
          id: 'cfpp_meas',
          symbol: 'CFPP',
          sub: '',
          nameAr: 'نقطة انسداد المرشح البارد المقاسة',
          nameEn: 'Measured CFPP (45-µm Mesh)',
          unit: '°C',
          scientificMeaningAr: 'الدرجة التي يعجز عندها الديزل عن عبور شبكة 45 µm خلال 60 ثانية.',
          scientificMeaningEn: 'Temperature where wax crystals prevent 20 mL draw through 45-µm mesh in ≤ 60 s.',
          impactOnResultAr: 'كلما انخفضت قيمة CFPP ازداد هامش الأمان الشتوي.',
          impactOnResultEn: 'Lower CFPP yields wider winter operability margin.',
          isControllable: true,
          defaultValue: -18.0,
          min: -55.0,
          max: 10.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'ΔT',
        resultSub: 'CFPP',
        resultLabelAr: 'هامش الأمان البارد قبل انسداد الفلتر (المطلوب ≥ +3.0 °C)',
        resultLabelEn: 'Cold-Flow Safety Margin (Recommended ≥ +3.0 °C)',
        resultUnit: '°C',
        decimals: 1,
        formulaKey: 'petro_cfpp_cold_margin',
        gaugeMin: -10,
        gaugeMax: 30,
        passRule: {
          type: 'gte',
          min: 3.0,
          passTextAr: 'هامش جريان شتوي آمن (≥ +3.0 °C) يمنع انسداد فلاتر الديزل بالشمع',
          passTextEn: 'Safe Winter Operability Margin (≥ +3.0 °C) — Filter Plugging Protected',
          failTextAr: 'خطر تجمد الشمع وانسداد الفلتر (< +3.0 °C) — يلزم جرعة محسّن جريان CFI',
          failTextEn: 'Wax Gelation Risk (< +3.0 °C) — Requires Winter Blending / CFI Additive',
          standardRef: 'ASTM D6371 / EN 116 / EN 590 Arctic Grades',
        },
      },
    },
  ],
  generic_rvp_vapor_pressure: [
    {
      id: 'astm_d5191_dvpe_eq',
      titleAr: 'معادلة ضغط البخار الجاف المكافئ للبنزين (DVPE — ASTM D5191)',
      titleEn: 'ASTM D5191 Dry Vapor Pressure Equivalent (DVPE)',
      compendialRef: 'ASTM D5191 / EN 13016-1 / EPA RFG',
      summaryAr:
        'تحوّل ضغط البخار الكلي المقاس عند 37.8 °C ونسبة تمدد 4:1 إلى ضغط البخار الجاف المكافئ المعتمد في مواصفات البيئة ومحطات الوقود.',
      summaryEn:
        'Converts measured 37.8 °C 4:1 V/L Total Vapor Pressure (P_tot) into regulated Dry Vapor Pressure Equivalent (DVPE) matching traditional ASTM D323 without water error.',
      lhs: [v('dvpe', 'DVPE', '')],
      rhs: [n('0.965'), op('·'), v('p_tot', 'P', 'tot'), op('−'), n('3.78')],
      variables: [
        {
          id: 'p_tot',
          symbol: 'P',
          sub: 'tot',
          nameAr: 'ضغط البخار الكلي المقاس عند 37.8 °C',
          nameEn: 'Measured Total Vapor Pressure (37.8 °C)',
          unit: 'kPa',
          scientificMeaningAr: 'ضغط البخار + الهواء المنحل المقاس بمحول الضغط في غرفة 4:1.',
          scientificMeaningEn: 'Equilibrated total chamber pressure at 4:1 V/L ratio.',
          impactOnResultAr: 'تزيد نسبة البيوتان والمكونات C4–C5 قيمة P_tot مباشرة.',
          impactOnResultEn: 'Higher C4 butane blending raises P_tot and gasoline volatility.',
          isControllable: true,
          defaultValue: 64.5,
          min: 10.0,
          max: 130.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'DVPE',
        resultSub: 'kPa',
        resultLabelAr: 'ضغط البخار الجاف المكافئ DVPE (حد الصيف النموذجي ≤ 62.0 kPa / 9.0 psi)',
        resultLabelEn: 'Dry Vapor Pressure Equivalent DVPE (Summer Limit ≤ 62.0 kPa)',
        resultUnit: 'kPa',
        decimals: 2,
        formulaKey: 'petro_rvp_dvpe_d5191',
        gaugeMin: 10,
        gaugeMax: 120,
        passRule: {
          type: 'lte',
          max: 62.0,
          passTextAr: 'ضغط بخار جاف DVPE مطابق لمواصفة الأمان الصيفية (≤ 62.0 kPa / 9.0 psi)',
          passTextEn: 'ASTM D5191 Summer Volatility Spec Pass (≤ 62.0 kPa)',
          failTextAr: 'ضغط بخار مرتفع (> 62.0 kPa) — خطر قفل البخار وتبخر الخفيفات في الصيف',
          failTextEn: 'Elevated Volatility (> 62.0 kPa) — Summer EPA / Vapor-Lock Exceedance',
          standardRef: 'ASTM D5191 / EPA Volatility Standard',
        },
      },
    },
  ],
  generic_octane_cetane_analyzer: [
    {
      id: 'astm_aki_octane_eq',
      titleAr: 'معادلة مؤشر مقاومة الطرق للبنزين (AKI — ASTM D4814 / D2699 / D2700)',
      titleEn: 'Gasoline Anti-Knock Index (AKI / Road Octane)',
      compendialRef: 'ASTM D2699 / D2700 / D4814',
      summaryAr:
        'تحسب متوسط رقم الأوكتان البحثي RON (التسارع الحضري) والمحركي MON (الحمل العالي والسرعة) لتصنيف مقاومة الوقود للاشتعال المبكر والفرقعة في المحركات.',
      summaryEn:
        'Computes Anti-Knock Index ((RON + MON) / 2) from NIR PLS-predicted Research Octane (D2699) and Motor Octane (D2700) to certify automotive gasoline knock resistance.',
      lhs: [v('aki', 'AKI', '')],
      rhs: [frac([v('ron_val', 'RON', ''), op('+'), v('mon_val', 'MON', '')], [n('2')])],
      variables: [
        {
          id: 'ron_val',
          symbol: 'RON',
          sub: '',
          nameAr: 'رقم الأوكتان البحثي (ASTM D2699)',
          nameEn: 'Research Octane Number (RON)',
          unit: 'Oct',
          scientificMeaningAr: 'أداء مقاومة الطرق تحت ظروف القيادة المعتدلة (600 rpm).',
          scientificMeaningEn: 'Mild-load knock resistance measured at 600 rpm CFR conditions.',
          impactOnResultAr: 'ترتفع قيمته بزيادة الأيزوبارافينات والأكسجينات مثل الإيثانول.',
          impactOnResultEn: 'Boosted by branched iso-paraffins and ethanol/MTBE oxygenates.',
          isControllable: true,
          defaultValue: 95.4,
          min: 70.0,
          max: 110.0,
          step: 0.2,
        },
        {
          id: 'mon_val',
          symbol: 'MON',
          sub: '',
          nameAr: 'رقم الأوكتان المحركي (ASTM D2700)',
          nameEn: 'Motor Octane Number (MON)',
          unit: 'Oct',
          scientificMeaningAr: 'أداء مقاومة الطرق تحت الحمل الحراري والسرعة العالية (900 rpm).',
          scientificMeaningEn: 'High-speed, high-temperature knock resistance at 900 rpm.',
          impactOnResultAr: 'تخفض الأوليفينات والعطريات المتزايدة MON مقارنة بـ RON (زيادة الحساسية).',
          impactOnResultEn: 'Olefins widen sensitivity (RON − MON) lowering MON at heavy loads.',
          isControllable: true,
          defaultValue: 85.2,
          min: 65.0,
          max: 105.0,
          step: 0.2,
        },
      ],
      calculator: {
        resultSymbol: 'AKI',
        resultSub: '(R+M)/2',
        resultLabelAr: 'مؤشر مقاومة الطرق (الحد القياسي لبنزين Premium ≥ 90.0)',
        resultLabelEn: 'Anti-Knock Index (Premium Grade ≥ 90.0 AKI / 95 RON)',
        resultUnit: 'AKI',
        decimals: 1,
        formulaKey: 'petro_aki_octane',
        gaugeMin: 75,
        gaugeMax: 105,
        passRule: {
          type: 'gte',
          min: 90.0,
          passTextAr: 'بنزين ممتاز (Premium ≥ 90.0 AKI / ~95 RON) مقاوم للفرقعة',
          passTextEn: 'Premium Anti-Knock Spec Pass (≥ 90.0 AKI)',
          failTextAr: 'وقود درجة عادية/منخفضة (< 90.0 AKI) — غير مناسب للمحركات عالية الانضغاط',
          failTextEn: 'Below Premium Knock Threshold (< 90.0 AKI)',
          standardRef: 'ASTM D4814 / EN 228',
        },
      },
    },
  ],
  generic_gc_ms: [
    {
      id: 'gcms_istd_quant_eq',
      titleAr: 'معادلة المعايرة بالمعيار الداخلي الديوتيري في GC-MS (SIM Quantitation)',
      titleEn: 'GC-MS Deuterated Internal Standard Quantitation (ASTM D5769 / EPA 8270)',
      compendialRef: 'ASTM D5769 / EPA 8270E / USP <467>',
      summaryAr:
        'تحسب تركيز المركب الهدف (مثل البنزين أو الـ PAHs) بمقارنة مساحة أيون التحديد الكتلي بمساحة المعيار الداخلي الديوتيري ومعامل الاستجابة النسبي RRF لإلغاء أخطاء حجم الحقن والمصفوفة.',
      summaryEn:
        'Calculates analyte concentration from SIM extracted-ion peak area normalized against a co-injected deuterated internal standard (e.g., Benzene-d₆) and Relative Response Factor (RRF).',
      lhs: [v('c_x', 'C', 'x')],
      rhs: [frac([v('a_target', 'A', 'x')], [v('a_istd', 'A', 'IS')]), op('·'), frac([v('c_istd', 'C', 'IS')], [v('rrf_val', 'RRF', '')])],
      variables: [
        {
          id: 'a_target',
          symbol: 'A',
          sub: 'x',
          nameAr: 'مساحة الأيون المميّز للمركب الهدف',
          nameEn: 'Target Quantifier Ion Area',
          unit: 'counts',
          scientificMeaningAr: 'مساحة القمة في قناة الأيون الرئيسي (مثل m/z 78 للبنزين).',
          scientificMeaningEn: 'Integrated SIM peak area of primary target m/z ion.',
          impactOnResultAr: 'تتناسب طردياً مع تركيز الملوث أو الهيدروكربون العطري.',
          impactOnResultEn: 'Scales linearly across 4–5 orders of quadrupole dynamic range.',
          isControllable: true,
          defaultValue: 148500,
          min: 1000,
          max: 500000,
          step: 5000,
        },
        {
          id: 'a_istd',
          symbol: 'A',
          sub: 'IS',
          nameAr: 'مساحة المعيار الداخلي الديوتيري',
          nameEn: 'Deuterated Internal Standard Area',
          unit: 'counts',
          scientificMeaningAr: 'مساحة النظير الثقيل المضاف بتركيز ثابت لتصحيح تباين الحقن.',
          scientificMeaningEn: 'Integrated peak area of matched deuterated ISTD (e.g., Benzene-d₆).',
          impactOnResultAr: 'تعوض تغير نسبة الانقسام أو كفاءة مصدر التأين فوراً.',
          impactOnResultEn: 'Normalizes inlet split drift and EI source sensitivity drift.',
          isControllable: true,
          defaultValue: 120000,
          min: 20000,
          max: 300000,
          step: 5000,
        },
        {
          id: 'c_istd',
          symbol: 'C',
          sub: 'IS',
          nameAr: 'تركيز المعيار الداخلي المضاف',
          nameEn: 'Spiked ISTD Concentration',
          unit: 'mg/L',
          scientificMeaningAr: 'التركيز الدقيق للمعيار الداخلي في قارورة العينة.',
          scientificMeaningEn: 'Exact spiked concentration of deuterated internal standard.',
          impactOnResultAr: 'يُستخدم كمرجع كمي مباشر لتركيز العينة.',
          impactOnResultEn: 'Sets absolute ppm/ppb scaling reference.',
          isControllable: true,
          defaultValue: 10.0,
          min: 1.0,
          max: 100.0,
          step: 1.0,
        },
        {
          id: 'rrf_val',
          symbol: 'RRF',
          sub: '',
          nameAr: 'معامل الاستجابة النسبي',
          nameEn: 'Relative Response Factor',
          unit: '-',
          scientificMeaningAr: 'نسبة كفاءة تأين المركب الهدف مقارنة بالمعيار الداخلي في وضع EI 70 eV.',
          scientificMeaningEn: 'Calibration slope ratio between target analyte and ISTD.',
          impactOnResultAr: 'تلوث مصدر الأيونات أو اختلاف التوليف يغير قيمة RRF.',
          impactOnResultEn: 'Tracked via daily PFTBA tune and midpoint CCV check (%RSD ≤ 15%).',
          isControllable: true,
          defaultValue: 1.05,
          min: 0.5,
          max: 2.0,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'x',
        resultLabelAr: 'التركيز المصحح بالمعيار الداخلي (حد القبول المرجعي المثال ≤ 20.0 mg/L)',
        resultLabelEn: 'ISTD-Corrected Concentration (Example Threshold ≤ 20.0 mg/L)',
        resultUnit: 'mg/L',
        decimals: 2,
        formulaKey: 'petro_gcms_istd_conc',
        gaugeMin: 0,
        gaugeMax: 40,
        passRule: {
          type: 'lte',
          max: 20.0,
          passTextAr: 'تركيز ضمن الحدود القياسية المعتمدة مع تصحيح دقيق بالمعيار الداخلي',
          passTextEn: 'Within Target Threshold (≤ 20.0 mg/L) — ISTD Calibrated',
          failTextAr: 'تجاوز التركيز المسموح (> 20.0 mg/L) — يلزم تأكيد وإيقاف التشغيلة',
          failTextEn: 'Exceeds Regulatory Limit (> 20.0 mg/L)',
          standardRef: 'ASTM D5769 / EPA 8270E Method 8000D',
        },
      },
    },
  ],
  generic_cod_reactor_photometer: [
    {
      id: 'cod_dichromate_net_eq',
      titleAr: 'معادلة حساب الأكسجين المستهلك كيميائياً COD المصحح بالتخفيف والفارغ (EPA 410.4)',
      titleEn: 'Dilution & Blank-Corrected Effluent COD Equation (EPA 410.4 / ISO 15705)',
      compendialRef: 'EPA 410.4 / ISO 15705 / Standard Methods 5220D',
      summaryAr:
        'تحسب تركيز COD الصافي بوحدة mg/L O₂ من القراءة الطيفية لثاني الكرومات (420/620 nm) بعد طرح أنبوب الشاهد Blank والضرب بمعامل التخفيف اللازم لتفادي تداخل الكلوريدات.',
      summaryEn:
        'Computes net effluent Chemical Oxygen Demand (mg/L O₂) from sealed-vial dichromate photometry after subtracting the reagent blank and scaling by chloride-safe dilution factor.',
      lhs: [v('cod_net', 'COD', 'net')],
      rhs: [op('('), v('cod_raw', 'COD', 'raw'), op('−'), v('cod_blank', 'COD', 'blank'), op(')'), op('·'), v('df_cod', 'DF', '')],
      variables: [
        {
          id: 'cod_raw',
          symbol: 'COD',
          sub: 'raw',
          nameAr: 'قراءة العينة المباشرة من المقياس الطيفي',
          nameEn: 'Photometer Vial Reading',
          unit: 'mg/L',
          scientificMeaningAr: 'تركيز COD المقروء عند 420 nm (منخفض) أو 620 nm (عالٍ).',
          scientificMeaningEn: 'Raw dichromate absorbance converted concentration.',
          impactOnResultAr: 'تزيد طردياً مع المواد العضوية القابلة للأكسدة.',
          impactOnResultEn: 'Proportional to oxidizable carbon load.',
          isControllable: true,
          defaultValue: 42.0,
          min: 2.0,
          max: 150.0,
          step: 2.0,
        },
        {
          id: 'cod_blank',
          symbol: 'COD',
          sub: 'blank',
          nameAr: 'قراءة أنبوب الشاهد Blank',
          nameEn: 'DI Water Reagent Blank',
          unit: 'mg/L',
          scientificMeaningAr: 'خلفية الأنبوب والكواشف بعد الهضم على 150 °C لمدة ساعتين.',
          scientificMeaningEn: 'Baseline absorbance offset of digested reagent water blank.',
          impactOnResultAr: 'ارتفاع Blank فوق 5 mg/L يدل على تلوث الماء أو الأنبوب.',
          impactOnResultEn: 'Elevated blank shifts net effluent results downward.',
          isControllable: true,
          defaultValue: 1.5,
          min: 0.0,
          max: 10.0,
          step: 0.5,
        },
        {
          id: 'df_cod',
          symbol: 'DF',
          sub: '',
          nameAr: 'معامل التخفيف لحجب الكلوريدات',
          nameEn: 'Chloride-Control Dilution Factor',
          unit: '×',
          scientificMeaningAr: 'نسبة التخفيف المستخدمة لخفض الكلوريد < 1,500 mg/L أو الدخول ضمن مدى المنحنى.',
          scientificMeaningEn: 'Dilution multiplier keeping Cl⁻ below HgSO₄ capacity.',
          impactOnResultAr: 'يضاعف النتيجة النهائية وهامش الدقة.',
          impactOnResultEn: 'Scales blank-corrected reading proportionally.',
          isControllable: true,
          defaultValue: 2.0,
          min: 1.0,
          max: 10.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'COD',
        resultSub: 'net',
        resultLabelAr: 'الحمل العضوي الصافي COD (حد تصريف الصرف المعالج النموذجي ≤ 125 mg/L)',
        resultLabelEn: 'Net Effluent COD (EU/EPA Secondary Discharge Limit ≤ 125 mg/L O₂)',
        resultUnit: 'mg/L O₂',
        decimals: 1,
        formulaKey: 'env_cod_photometric_calc',
        gaugeMin: 0,
        gaugeMax: 250,
        passRule: {
          type: 'lte',
          max: 125,
          passTextAr: 'مطابق لحدود التصريف البيئي للمياه المعالجة (≤ 125 mg/L O₂)',
          passTextEn: 'Compliant with Secondary Effluent COD Limit (≤ 125 mg/L O₂)',
          failTextAr: 'تجاوز حد التصريف (> 125 mg/L O₂) — يلزم إعادة تهوية ومعالجة',
          failTextEn: 'Exceeds COD Discharge Permit (> 125 mg/L O₂)',
          standardRef: 'EU 91/271/EEC / EPA 410.4',
        },
      },
    },
  ],
  generic_bod_respirometer: [
    {
      id: 'bod5_manometric_eq',
      titleAr: 'معادلة تحويل هبوط الضغط المانومتري إلى BOD₅ عند 20 °C (ISO 5815 / APHA 5210D)',
      titleEn: 'Manometric Headspace Respirometry BOD₅ Equation at 20.0 °C (APHA 5210D)',
      compendialRef: 'ISO 5815-1 / APHA 5210D',
      summaryAr:
        'تحسب قيمة الطلب البيوكيميائي للأكسجين BOD₅ خلال 5 أيام من مقدار هبوط الضغط الجوي داخل الحيز العلوي (ΔP بعد امتصاص CO₂ بـ NaOH) ونسبة حجم الحيز الهوائي إلى حجم العينة.',
      summaryEn:
        'Converts 5-day manometric headspace pressure drop (with evolved CO₂ absorbed by NaOH pellets) and gas-to-liquid volume ratio into mg/L BOD₅ at 20.0 °C.',
      lhs: [v('bod5_res', 'BOD', '5')],
      rhs: [op('1.312 · Δ'), v('delta_p_hpa', 'P', ''), op('·'), frac([v('v_gas_ml', 'V', 'gas')], [v('v_sample_ml', 'V', 's')])],
      variables: [
        {
          id: 'delta_p_hpa',
          symbol: 'ΔP',
          sub: '',
          nameAr: 'انخفاض الضغط المانومتري التراكمي',
          nameEn: 'Cumulative 5-Day Pressure Drop',
          unit: 'hPa',
          scientificMeaningAr: 'هبوط الضغط الصافي المقاس بالرأس البيزوريستيفي خلال 5 أيام عند 20.0 °C.',
          scientificMeaningEn: 'Net closed-headspace O₂ depletion pressure differential.',
          impactOnResultAr: 'يتناسب طردياً مع النشاط الحيوي المستهلك للأكسجين.',
          impactOnResultEn: 'Scales linearly with biodegradable organic load.',
          isControllable: true,
          defaultValue: 85,
          min: 5,
          max: 300,
          step: 5,
        },
        {
          id: 'v_gas_ml',
          symbol: 'V',
          sub: 'gas',
          nameAr: 'حجم الحيز الهوائي فوق السائل',
          nameEn: 'Headspace Air Volume (510 − Vs)',
          unit: 'mL',
          scientificMeaningAr: 'حجم الهواء المتاح كمخزون أكسجين داخل الزجاجة سعة 510 mL.',
          scientificMeaningEn: 'Air reservoir volume above liquid meniscus.',
          impactOnResultAr: 'كلما زاد الحيز الهوائي ارتفع المدى الممكن قياسه بدون تخفيف.',
          impactOnResultEn: 'Larger headspace increases measurable O₂ supply.',
          isControllable: true,
          defaultValue: 260,
          min: 80,
          max: 450,
          step: 10,
        },
        {
          id: 'v_sample_ml',
          symbol: 'V',
          sub: 's',
          nameAr: 'حجم العينة الموضوع بالزجاجة',
          nameEn: 'Sample Aliquot Volume',
          unit: 'mL',
          scientificMeaningAr: 'الحجم القياسي المختار من جدول APHA وفق تركيز BOD المتوقع.',
          scientificMeaningEn: 'Sample volume matched to expected wastewater strength.',
          impactOnResultAr: 'تقليل حجم العينة يرفع مدى القياس حتى 4,000 mg/L.',
          impactOnResultEn: 'Smaller aliquots extend instrument range up to 4,000 mg/L.',
          isControllable: true,
          defaultValue: 250,
          min: 22,
          max: 428,
          step: 10,
        },
      ],
      calculator: {
        resultSymbol: 'BOD',
        resultSub: '5',
        resultLabelAr: 'الطلب البيوكيميائي للأكسجين BOD₅ (قيمة الفحص المعياري GGA = 198 ± 30.5 mg/L)',
        resultLabelEn: '5-Day Biochemical Oxygen Demand BOD₅ (GGA Check Reference: 198 ± 30.5 mg/L)',
        resultUnit: 'mg/L O₂',
        decimals: 1,
        formulaKey: 'env_bod5_manometric_pressure',
        gaugeMin: 0,
        gaugeMax: 350,
        passRule: {
          type: 'range',
          min: 167.5,
          max: 228.5,
          passTextAr: 'ضمن نافذة اعتماد معيار الجلوكوز-جلوتاميك GGA (167.5 – 228.5 mg/L)',
          passTextEn: 'Within APHA 5210D GGA Control Window (167.5 – 228.5 mg/L)',
          failTextAr: 'خارج نطاق ضبط GGA أو يشير إلى حمل بيولوجي غير مطابق — راجع اللقاح والـ CO₂',
          failTextEn: 'Outside GGA Acceptance Window (Check Seed, Seal & CO₂ Trap)',
          standardRef: 'APHA 5210D / ISO 5815',
        },
      },
    },
  ],
  generic_jar_tester: [
    {
      id: 'jar_test_removal_eq',
      titleAr: 'معادلة كفاءة إزالة العكارة في اختبار الترويب والتخثير (ASTM D2035)',
      titleEn: 'Jar Test Turbidity Clarification Efficiency Equation (ASTM D2035 / AWWA)',
      compendialRef: 'ASTM D2035 / US EPA Enhanced Coagulation',
      summaryAr:
        'تحسب النسبة المئوية لإزالة العكارة (%) بعد الخلط السريع والتنديف البطيء والترسيب لتقييم الجرعة المثلى للشبّة أو البوليمرات في محطات المعالجة.',
      summaryEn:
        'Evaluates percent turbidity clarification efficiency achieved after rapid flash mix, slow tapered flocculation, and quiescent settling across six coagulant doses.',
      lhs: [v('rem_eff', 'η', 'NTU')],
      rhs: [frac([v('ntu_raw', 'NTU', '0'), op('−'), v('ntu_settled', 'NTU', 'f')], [v('ntu_raw', 'NTU', '0')]), op('× 100%')],
      variables: [
        {
          id: 'ntu_raw',
          symbol: 'NTU',
          sub: '0',
          nameAr: 'عكارة المياه الخام قبل المعالجة',
          nameEn: 'Raw Influent Turbidity',
          unit: 'NTU',
          scientificMeaningAr: 'القراءة الأولية لعكارة المياه النهرية أو الصناعية قبل إضافة المروّب.',
          scientificMeaningEn: 'Baseline raw water nephelometric turbidity.',
          impactOnResultAr: 'تحدد حمل الجرعة المطلوب من الشبّة أو كلوريد الحديديك.',
          impactOnResultEn: 'Drives required coagulant flash-mix dosage.',
          isControllable: true,
          defaultValue: 48.0,
          min: 5.0,
          max: 300.0,
          step: 2.0,
        },
        {
          id: 'ntu_settled',
          symbol: 'NTU',
          sub: 'f',
          nameAr: 'عكارة الماء الرائق بعد 30 دقيقة ترسيب',
          nameEn: 'Clarified Supernatant Turbidity',
          unit: 'NTU',
          scientificMeaningAr: 'العكارة المسحوبة من عمق 2 cm بعد توقف المجاذيف والترسيب.',
          scientificMeaningEn: 'Residual settled water turbidity after floc sedimentation.',
          impactOnResultAr: 'كلما اقتربت من < 1.0 NTU تحسنت كفاءة المرشحات الرملية.',
          impactOnResultEn: 'Directly governs filter run length and potable compliance.',
          isControllable: true,
          defaultValue: 1.2,
          min: 0.1,
          max: 25.0,
          step: 0.2,
        },
      ],
      calculator: {
        resultSymbol: 'η',
        resultSub: 'NTU',
        resultLabelAr: 'كفاءة إزالة العكارة % (معيار التشغيل المحسن للمحطات ≥ 95%)',
        resultLabelEn: 'Coagulation Clarification Efficiency % (Plant Target ≥ 95.0%)',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'env_jar_test_turbidity_removal',
        gaugeMin: 50,
        gaugeMax: 100,
        passRule: {
          type: 'gte',
          min: 95.0,
          passTextAr: 'ترويب وتخثير مثالي (≥ 95.0% إزالة) — جرعة صالحة لضخ المحطة',
          passTextEn: 'Optimal Coagulation & Settling (≥ 95.0% Removal)',
          failTextAr: 'إزالة غير كافية (< 95.0%) — عدّل الجرعة أو سرعة التنديف البطيء',
          failTextEn: 'Sub-Optimal Clarification (< 95.0%) — Adjust Dose or G-Value',
          standardRef: 'ASTM D2035 / AWWA B200',
        },
      },
    },
  ],
  generic_lc_ms_ms: [
    {
      id: 'lcmsms_isotope_dilution_eq',
      titleAr: 'معادلة التخفيف النظائري بالـ LC-MS/MS لملوثات PFAS (EPA 533 / 537.1)',
      titleEn: 'Isotope-Dilution MRM Quantitation Equation for PFAS & Pesticides (EPA 533)',
      compendialRef: 'EPA Method 533 / EPA Method 537.1',
      summaryAr:
        'تحسب تركيز الملوث الأثري بـ ng/L (ppt) عبر نسبة مساحة القمة الأصلية إلى نظيرها المستقر ¹³C، مع تعويض قمع المصفوفة H-ESI ومعامل تركيز الاستخلاص SPE.',
      summaryEn:
        'Calculates sub-ppt analyte concentrations using extracted MRM peak area normalized by its matched ¹³C isotopologue internal standard to cancel matrix ion suppression and SPE losses.',
      lhs: [v('c_pfas', 'C', 'PFAS')],
      rhs: [frac([v('a_native', 'A', 'n')], [v('a_13c', 'A', '13C')]), op('·'), frac([v('c_13c', 'C', '13C')], [v('rrf_pfas', 'RRF', ''), op('·'), v('spe_conc_factor', 'CF', 'SPE')])],
      variables: [
        {
          id: 'a_native',
          symbol: 'A',
          sub: 'n',
          nameAr: 'مساحة تحول MRM للملوث الهدف (مثلاً PFOA)',
          nameEn: 'Native Analyte MRM Transition Area',
          unit: 'counts',
          scientificMeaningAr: 'مساحة القمة في قناة التحديد الكمي في Q3.',
          scientificMeaningEn: 'Integrated Q1->Q3 MRM transition peak area.',
          impactOnResultAr: 'تتناسب طردياً مع تركيز PFAS في المياه.',
          impactOnResultEn: 'Proportional to target PFAS concentration.',
          isControllable: true,
          defaultValue: 28500,
          min: 500,
          max: 250000,
          step: 1000,
        },
        {
          id: 'a_13c',
          symbol: 'A',
          sub: '13C',
          nameAr: 'مساحة المعيار الداخلي النظائري ¹³C',
          nameEn: '¹³C-Labeled Analog Area',
          unit: 'counts',
          scientificMeaningAr: 'مساحة النظير الثقيل الذي يعاني نفس قمع المصفوفة عند نفس زمن الاحتباس.',
          scientificMeaningEn: 'Co-eluting ¹³C internal standard peak area.',
          impactOnResultAr: 'تصحيح لحظي لتأثيرات أملاح المياه أو ضياع الاستخلاص.',
          impactOnResultEn: 'Dynamically corrects ion suppression and SPE recovery.',
          isControllable: true,
          defaultValue: 32000,
          min: 5000,
          max: 150000,
          step: 1000,
        },
        {
          id: 'c_13c',
          symbol: 'C',
          sub: '13C',
          nameAr: 'تركيز النظير النظري المضاف',
          nameEn: 'Spiked ¹³C Equivalent Conc',
          unit: 'ng/L',
          scientificMeaningAr: 'تركيز النظير ¹³C المكافئ قبل التحضير.',
          scientificMeaningEn: 'Equivalent ¹³C internal standard spike level.',
          impactOnResultAr: 'مرجع التدرج الكمي الدقيق بالنانوغرام/لتر.',
          impactOnResultEn: 'Sets absolute ppt concentration scale.',
          isControllable: true,
          defaultValue: 4.0,
          min: 0.5,
          max: 40.0,
          step: 0.5,
        },
        {
          id: 'rrf_pfas',
          symbol: 'RRF',
          sub: '',
          nameAr: 'معامل الاستجابة النسبي',
          nameEn: 'Relative Response Factor',
          unit: '-',
          scientificMeaningAr: 'ميل منحنى المعايرة القياسي للنظير مقابل الأصل.',
          scientificMeaningEn: 'Multi-point calibration slope ratio.',
          impactOnResultAr: 'يبقى قريباً من 1.00 للنظير المطابق كيميائياً.',
          impactOnResultEn: 'Close to 1.00 for matched isotopologues.',
          isControllable: true,
          defaultValue: 1.02,
          min: 0.5,
          max: 1.5,
          step: 0.02,
        },
        {
          id: 'spe_conc_factor',
          symbol: 'CF',
          sub: 'SPE',
          nameAr: 'معامل التصحيح أو التخفيف الإضافي',
          nameEn: 'Additional Dilution/Scaling Factor',
          unit: '-',
          scientificMeaningAr: 'يُضبط على 1.0 عند التطابق مع حجم الاستخلاص القياسي.',
          scientificMeaningEn: '1.0 when normalized to standard SPE volume.',
          impactOnResultAr: 'يعدّل الحساب عند تخفيف المستخلصات المركزة.',
          impactOnResultEn: 'Normalizes custom dilution steps.',
          isControllable: true,
          defaultValue: 1.0,
          min: 1.0,
          max: 10.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'PFAS',
        resultLabelAr: 'تركيز PFOA/PFOS في مياه الشرب (حد EPA النهائي ≤ 4.0 ng/L)',
        resultLabelEn: 'Drinking Water PFOA/PFOS Conc (US EPA Final MCL ≤ 4.0 ng/L)',
        resultUnit: 'ng/L (ppt)',
        decimals: 2,
        formulaKey: 'env_lcmsms_isotope_dilution',
        gaugeMin: 0,
        gaugeMax: 12,
        passRule: {
          type: 'lte',
          max: 4.0,
          passTextAr: 'مطابق للحد الأقصى الصارم لمياه الشرب EPA MCL (≤ 4.0 ng/L)',
          passTextEn: 'Meets US EPA Drinking Water MCL Limit (≤ 4.0 ng/L / ppt)',
          failTextAr: 'تجاوز حد الـ 4.0 ng/L — يستوجب المعالجة بالفحم المنشط أو الراتنج',
          failTextEn: 'Exceeds 4.0 ng/L EPA PFAS Limit — Mitigation Required',
          standardRef: 'US EPA NPDWR 2024 / EPA 533',
        },
      },
    },
  ],
  generic_mercury_analyzer: [
    {
      id: 'hg_cvafs_matrix_spike_eq',
      titleAr: 'معادلة تحقق استرداد إضافة المصفوفة للزئبق الأثري بالـ CVAFS (EPA 1631E)',
      titleEn: 'Cold-Vapor Fluorescence Mercury Matrix Spike Recovery Equation (EPA 1631E)',
      compendialRef: 'EPA Method 1631E / EPA Method 245.7',
      summaryAr:
        'تحسب نسبة استرداد الزئبق المضاف (Matrix Spike %R) للتحقق من عدم تثبيط تفاعل الاختزال أو تسمم مصيدة الذهب بأملاح العينة أو الهالوجينات.',
      summaryEn:
        'Computes Matrix Spike % Recovery across cold-vapor SnCl₂ reduction and 500 °C gold amalgamation to verify freedom from halogen or moisture signal quenching.',
      lhs: [v('hg_rec', '%R', 'MS')],
      rhs: [frac([v('hg_spiked_ngl', 'C', 'MS'), op('−'), v('hg_raw_ngl', 'C', 'raw')], [v('hg_added_ngl', 'C', 'added')]), op('× 100%')],
      variables: [
        {
          id: 'hg_spiked_ngl',
          symbol: 'C',
          sub: 'MS',
          nameAr: 'تركيز العينة المحقونة بمعيار الزئبق',
          nameEn: 'Spiked Sample Measured Hg',
          unit: 'ng/L',
          scientificMeaningAr: 'القراءة الفلورية للزئبق بعد إضافة كمية معلومة للعينة.',
          scientificMeaningEn: 'CVAFS concentration of fortified water matrix.',
          impactOnResultAr: 'يرتفع بمقدار الإضافة المرجعية عند سلامة المصيدة.',
          impactOnResultEn: 'Reflects additive response inside real matrix.',
          isControllable: true,
          defaultValue: 14.4,
          min: 1.0,
          max: 50.0,
          step: 0.2,
        },
        {
          id: 'hg_raw_ngl',
          symbol: 'C',
          sub: 'raw',
          nameAr: 'تركيز الزئبق الأصلي في العينة',
          nameEn: 'Unspiked Sample Concentration',
          unit: 'ng/L',
          scientificMeaningAr: 'الزئبق الطبيعي المقاس في العينة غير المحقونة.',
          scientificMeaningEn: 'Native background mercury measured prior to spike.',
          impactOnResultAr: 'يُطرح لتحديد الصافي المسترد من الإضافة.',
          impactOnResultEn: 'Subtracted baseline to isolate spike signal.',
          isControllable: true,
          defaultValue: 4.8,
          min: 0.1,
          max: 30.0,
          step: 0.2,
        },
        {
          id: 'hg_added_ngl',
          symbol: 'C',
          sub: 'added',
          nameAr: 'التركيز القياسي المضاف من الزئبق',
          nameEn: 'True Hg Spike Concentration Added',
          unit: 'ng/L',
          scientificMeaningAr: 'الجرعة المرجعية المضافة لـ NIST HgCl₂.',
          scientificMeaningEn: 'Nominal fortified spike level (ng/L).',
          impactOnResultAr: 'مقام الحساب لتحقق القبولية 71–125%.',
          impactOnResultEn: 'Reference denominator for EPA QC window.',
          isControllable: true,
          defaultValue: 10.0,
          min: 1.0,
          max: 30.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: '%R',
        resultSub: 'MS',
        resultLabelAr: 'نسبة استرداد الزئبق % (نافذة القبول الدستورية EPA 1631: 71% – 125%)',
        resultLabelEn: 'Matrix Spike % Recovery (EPA 1631E Control Window: 71 – 125%)',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'env_mercury_cvafs_recovery',
        gaugeMin: 40,
        gaugeMax: 150,
        passRule: {
          type: 'range',
          min: 71,
          max: 125,
          passTextAr: 'استرداد ناجح (71% – 125%) — مصيدة الذهب وخفض SnCl₂ خاليان من التثبيط',
          passTextEn: 'Within EPA 1631E MS Window (71% – 125%) — Matrix Validated',
          failTextAr: 'خارج حدود القبول (< 71% أو > 125%) — تحقق من معادلة BrCl ومجفف Nafion',
          failTextEn: 'Matrix Spike Failure — Check NH₂OH·HCl Neutralization & Gold Trap',
          standardRef: 'EPA Method 1631E Table 2',
        },
      },
    },
  ],

  generic_texture_analyzer: [
    {
      id: 'food_tpa_chewiness_eq',
      titleAr: 'معادلة حساب المضغية في تحليل القوام الثنائي (TPA Chewiness — ISO 11036)',
      titleEn: 'Texture Profile Analysis (TPA) Chewiness Equation (ISO 11036 / AACC 74-09)',
      compendialRef: 'ISO 11036 / AACC Method 74-09',
      summaryAr:
        'تُشتق المضغية (Chewiness) من منحنى الضغط المزدوج كحاصل ضرب الصلابة (Hardness) والتماسك (Cohesiveness = A₂/A₁) والمرونة الارتدادية (Springiness = L₂/L₁) للتعبير عن الطاقة اللازمة لمضغ لقمة صلبة قبل البلع.',
      summaryEn:
        'Computes TPA Chewiness from double-compression curves by multiplying peak Hardness force, Area-ratio Cohesiveness (A₂/A₁), and distance-ratio Springiness (L₂/L₁) to quantify solid mastication energy.',
      lhs: [v('tpa_chew', 'Chew', '')],
      rhs: [v('tpa_hardness', 'H', '1'), op('×'), v('tpa_cohesiveness', 'Coh', 'A₂/A₁'), op('×'), v('tpa_springiness', 'Spr', 'L₂/L₁')],
      variables: [
        {
          id: 'tpa_hardness',
          symbol: 'H',
          sub: '1',
          nameAr: 'صلابة العينة (ذروة الدورة الأولى)',
          nameEn: 'Hardness (Peak Cycle 1 Force)',
          unit: 'N',
          scientificMeaningAr: 'أقصى قوة مطلوبة لإحداث التشوه المستهدف (مثلاً 40% انضغاط).',
          scientificMeaningEn: 'Maximum compressive force registered during first bite.',
          impactOnResultAr: 'تتناسب طردياً مع المضغية وقوة العضّة الأولى.',
          impactOnResultEn: 'Scales chewiness directly with structural firmness.',
          isControllable: true,
          defaultValue: 14.5,
          min: 1.0,
          max: 60.0,
          step: 0.5,
        },
        {
          id: 'tpa_cohesiveness',
          symbol: 'Coh',
          sub: 'A₂/A₁',
          nameAr: 'معامل التماسك الداخلي (A₂/A₁)',
          nameEn: 'Cohesiveness (A₂ / A₁ Ratio)',
          unit: '-',
          scientificMeaningAr: 'نسبة مساحة الشغل الثانية إلى الأولى تعكس مقاومة الروابط الداخلية للتمزق.',
          scientificMeaningEn: 'Ratio of second-bite to first-bite positive force-time area.',
          impactOnResultAr: 'انخفاضها عن 0.45 يشير إلى هشاشة وتفتت العينة.',
          impactOnResultEn: 'Values < 0.45 denote crumbly or brittle internal structure.',
          isControllable: true,
          defaultValue: 0.68,
          min: 0.1,
          max: 1.0,
          step: 0.02,
        },
        {
          id: 'tpa_springiness',
          symbol: 'Spr',
          sub: 'L₂/L₁',
          nameAr: 'معامل المرونة الارتدادية (L₂/L₁)',
          nameEn: 'Springiness (Recovery L₂ / L₁)',
          unit: '-',
          scientificMeaningAr: 'قدرة اللقمة أو الهلام على استعادة ارتفاعها بعد زوال الضغط الأول.',
          scientificMeaningEn: 'Height recovery ratio between bite 1 and bite 2.',
          impactOnResultAr: 'يقترب من 1.00 في المخبوزات الطازجة والأجبان المطاطية.',
          impactOnResultEn: 'Approaches 1.00 in elastic fresh crumb and mozzarella.',
          isControllable: true,
          defaultValue: 0.85,
          min: 0.1,
          max: 1.1,
          step: 0.02,
        },
      ],
      calculator: {
        resultSymbol: 'Chew',
        resultSub: 'TPA',
        resultLabelAr: 'مؤشر المضغية المحسوب (نطاق القوام المتوازن للخبز/الجبن الطازج: 4.5 – 14.0 N)',
        resultLabelEn: 'Calculated TPA Chewiness (Balanced Soft-Solid Window: 4.5 – 14.0 N)',
        resultUnit: 'N',
        decimals: 2,
        formulaKey: 'food_tpa_chewiness',
        gaugeMin: 0,
        gaugeMax: 30,
        passRule: {
          type: 'range',
          min: 4.5,
          max: 14.0,
          passTextAr: 'قوام مثالي متوازن ضمن نافذة الجودة الحسية للمستهلك (4.5 – 14.0 N)',
          passTextEn: 'Optimal Sensory Chewiness Window (4.5 – 14.0 N)',
          failTextAr: 'قوام خارج النطاق (طري متهالك جداً أو قاسٍ متجلد/بائت)',
          failTextEn: 'Out-of-Spec Texture — Either Mushy Under-Baked or Stale/Tough',
          standardRef: 'ISO 11036 / AACC 74-09',
        },
      },
    },
  ],

  generic_rancimat_stability: [
    {
      id: 'food_rancimat_shelf_life_eq',
      titleAr: 'معادلة استقراء العمر التخزيني للزيوت عبر عامل Q10 (AOCS Cd 12b-92 / ISO 6886)',
      titleEn: 'Rancimat Induction Period Q10 Shelf-Life Extrapolation (ISO 6886)',
      compendialRef: 'AOCS Cd 12b-92 / ISO 6886',
      summaryAr:
        'تحوّل زمن الحث المقاس في الحمام الحراري المرتفع (IP عند 110 °C) إلى عمر تخزيني متوقع بالأشهر عند حرارة المستودع (25 °C) باستخدام معامل تسارع التفاعل الكيميائي Q10 (تتضاعف سرعة الأكسدة ~2.15 مرة كل +10 °C).',
      summaryEn:
        'Extrapolates high-temperature Rancimat Induction Period (hours at 110 °C) to ambient warehouse shelf life (months at 25 °C) via kinetic Q10 factor (~2.15× rate per 10 °C).',
      lhs: [v('ranc_sl', 'SL', 'months')],
      rhs: [v('ranc_ip_h', 'IP', 'T'), op('×'), v('ranc_q10', 'Q₁₀', 'ΔT/10'), op('÷ 720')],
      variables: [
        {
          id: 'ranc_ip_h',
          symbol: 'IP',
          sub: 'T',
          nameAr: 'زمن الحث المقاس (Induction Period)',
          nameEn: 'Measured Induction Period (IP)',
          unit: 'h',
          scientificMeaningAr: 'نقطة انعطاف المشتق الثاني للناقلية عند حرارة الاختبار.',
          scientificMeaningEn: 'Automated second-derivative conductivity inflection time.',
          impactOnResultAr: 'تمديده بمضادات الأكسدة يضاعف العمر الرفي للزيت.',
          impactOnResultEn: 'Longer IP proportionally extends ambient shelf stability.',
          isControllable: true,
          defaultValue: 11.2,
          min: 1.0,
          max: 40.0,
          step: 0.4,
        },
        {
          id: 'ranc_t_test',
          symbol: 'T',
          sub: 'test',
          nameAr: 'درجة حرارة التسريع في Rancimat',
          nameEn: 'Rancimat Block Temp',
          unit: '°C',
          scientificMeaningAr: 'عادة 110 °C للزيوت النباتية و 120 °C للدهون المشبعة.',
          scientificMeaningEn: 'Standard heating block setpoint (110 or 120 °C).',
          impactOnResultAr: 'كل رفع بـ 10 °C يسرع الأكسدة ويخفض زمن الاختبار للنصف.',
          impactOnResultEn: 'Higher block temperature compresses assay hours.',
          isControllable: true,
          defaultValue: 110,
          min: 90,
          max: 130,
          step: 5,
        },
        {
          id: 'ranc_t_store',
          symbol: 'T',
          sub: 'store',
          nameAr: 'حرارة التخزين المستهدفة في المستودع',
          nameEn: 'Ambient Storage Temp',
          unit: '°C',
          scientificMeaningAr: 'متوسط درجة حرارة الرف أو المستودع (مثلاً 25 °C).',
          scientificMeaningEn: 'Target distribution/shelf storage temperature.',
          impactOnResultAr: 'التخزين المبرد يرفع العمر التخزيني أسيّاً.',
          impactOnResultEn: 'Cooler warehousing increases shelf life exponentially.',
          isControllable: true,
          defaultValue: 25,
          min: 10,
          max: 40,
          step: 1,
        },
        {
          id: 'ranc_q10',
          symbol: 'Q',
          sub: '10',
          nameAr: 'معامل الحرارة الحركي Q₁₀',
          nameEn: 'Thermal Q₁₀ Factor',
          unit: '-',
          scientificMeaningAr: 'نسبة تضاعف سرعة الأكسدة لكل زيادة قدرها 10 °C (القياسي للزيوت ≈ 2.15).',
          scientificMeaningEn: 'Rate multiplier per 10 °C temperature increment (~2.15 for lipids).',
          impactOnResultAr: 'تقدير هندسي للمخاطر في مناطق التخزين الحارة.',
          impactOnResultEn: 'Calibrates Arrhenius curve slope for specific oil classes.',
          isControllable: true,
          defaultValue: 2.15,
          min: 1.7,
          max: 2.5,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'SL',
        resultSub: '25°C',
        resultLabelAr: 'العمر التخزيني التنبؤي للزيت بالأشهر (هدف الجودة الغذائية ≥ 9.0 أشهر)',
        resultLabelEn: 'Extrapolated Ambient Shelf Life (Food QC Target ≥ 9.0 Months)',
        resultUnit: 'months',
        decimals: 1,
        formulaKey: 'food_rancimat_shelf_life',
        gaugeMin: 0,
        gaugeMax: 36,
        passRule: {
          type: 'gte',
          min: 9.0,
          passTextAr: 'ثبات تأكسدي ممتاز — العمر التنبؤي يتجاوز 9 أشهر على الرف',
          passTextEn: 'Robust Oxidative Stability — Exceeds 9-Month Retail Shelf Target',
          failTextAr: 'خطر تزنخ مبكر (< 9 أشهر) — عزّز مضادات الأكسدة أو قلل التماس مع الهواء',
          failTextEn: 'Low Stability Warning (< 9 Months) — Boost Antioxidant / Nitrogen Blanket',
          standardRef: 'AOCS Cd 12b-92 / ISO 6886',
        },
      },
    },
  ],

  generic_fiber_analyzer: [
    {
      id: 'food_crude_fiber_eq',
      titleAr: 'معادلة الوزن التفاضلي لتعيين الألياف الخام بنسبة مئوية (AOAC 978.10 / ISO 5498)',
      titleEn: 'Weende Gravimetric Crude Fiber % Equation (AOAC 978.10 / ISO 5498)',
      compendialRef: 'AOAC 978.10 / ISO 5498',
      summaryAr:
        'تحسب النسبة المئوية للألياف الخام المتبقية بطرح وزن البوتقة والرماد بعد الحرق عند 550 °C (W₂) وتصحيح البلانك (B) من وزن البوتقة والألياف المجففة عند 130 °C (W₁) بالنسبة لوزن العينة الجافة W₀.',
      summaryEn:
        'Quantifies Crude Fiber % gravimetrically by subtracting 550 °C ashed crucible weight (W₂) and reagent blank loss from 130 °C dried crucible residue (W₁) relative to initial sample mass W₀.',
      lhs: [v('cf_pct', '%CF', '')],
      rhs: [frac([v('fiber_w1_g', 'W', '1'), op('−'), v('fiber_w2_g', 'W', '2'), op('− B')], [v('fiber_w0_g', 'W', '0')]), op('× 100%')],
      variables: [
        {
          id: 'fiber_w1_g',
          symbol: 'W',
          sub: '1',
          nameAr: 'وزن البوتقة + الألياف + الرماد (130 °C)',
          nameEn: 'Crucible + Dried Residue (130 °C)',
          unit: 'g',
          scientificMeaningAr: 'الوزن الثابت للبوتقة بعد الهضم الحمضي والقلوي والتجفيف في الفرن.',
          scientificMeaningEn: 'Constant mass after sequential acid/alkali boil and 130 °C bake.',
          impactOnResultAr: 'ارتفاعه يعكس الألياف العضوية زائداً الرماد غير الذائب.',
          impactOnResultEn: 'Contains organic fiber plus acid-insoluble mineral ash.',
          isControllable: true,
          defaultValue: 28.412,
          min: 20.0,
          max: 45.0,
          step: 0.005,
        },
        {
          id: 'fiber_w2_g',
          symbol: 'W',
          sub: '2',
          nameAr: 'وزن البوتقة + الرماد بعد الترميد (550 °C)',
          nameEn: 'Crucible + Ash Mass (550 °C)',
          unit: 'g',
          scientificMeaningAr: 'الوزن الثابت بعد حرق الجزء العضوي كاملاً في فرن الرماد.',
          scientificMeaningEn: 'Mass after igniting organic fiber completely at 550 °C.',
          impactOnResultAr: 'طرحه يعزل الألياف العضوية الحقيقية عن السيليكا والأملاح.',
          impactOnResultEn: 'Isolates ash-free fiber fraction accurately.',
          isControllable: true,
          defaultValue: 28.328,
          min: 20.0,
          max: 45.0,
          step: 0.005,
        },
        {
          id: 'fiber_blank_g',
          symbol: 'B',
          sub: 'blank',
          nameAr: 'تصحيح البلانك (Blank)',
          nameEn: 'Reagent Blank Loss',
          unit: 'g',
          scientificMeaningAr: 'الفاقد أو الأثر الناتج عن تشغيل بوتقة فارغة بنفس الكواشف ومساعد الترشيح.',
          scientificMeaningEn: 'Blank crucible correction carried through identical digestion.',
          impactOnResultAr: 'يمنع التحيز عند استخدام مساعد الترشيح السيليت.',
          impactOnResultEn: 'Eliminates Celite filter-aid tare shifts.',
          isControllable: true,
          defaultValue: 0.002,
          min: 0.0,
          max: 0.05,
          step: 0.001,
        },
        {
          id: 'fiber_w0_g',
          symbol: 'W',
          sub: '0',
          nameAr: 'الوزن الابتدائي للعينة منزوعة الدهن',
          nameEn: 'Initial Defatted Sample Mass',
          unit: 'g',
          scientificMeaningAr: 'وزن العينة المطحونة (< 1 mm) قبل الهضم (القياسي ≈ 1.000 g).',
          scientificMeaningEn: 'Ground (< 1 mm) analytical sample weight (~1.0 g).',
          impactOnResultAr: 'الدقة عند الميزان التحليلي 0.1 mg حاسمة لنسبة الألياف.',
          impactOnResultEn: 'Requires 0.1 mg analytical balance precision.',
          isControllable: true,
          defaultValue: 1.005,
          min: 0.5,
          max: 3.0,
          step: 0.01,
        },
      ],
      calculator: {
        resultSymbol: '%CF',
        resultSub: 'Dry',
        resultLabelAr: 'نسبة الألياف الخام المحسوبة % (مثال الحبوب الكاملة والقمح ≥ 2.5% – 14%)',
        resultLabelEn: 'Crude Fiber Content % (Whole Cereal / Bran QC Verification)',
        resultUnit: '%',
        decimals: 2,
        formulaKey: 'food_crude_fiber_pct',
        gaugeMin: 0,
        gaugeMax: 20,
        passRule: {
          type: 'range',
          min: 1.5,
          max: 15.0,
          passTextAr: 'ضمن نطاق الألياف الخام القياسي لمكونات الحبوب والمخبوزات (1.5% – 15.0%)',
          passTextEn: 'Within Standard Cereal / Flour Crude Fiber Range (1.5% – 15.0%)',
          failTextAr: 'قيمة شاذة (< 1.5% أو > 15%) — تحقق من إتمام الترميد عند 550 °C ونبض الغسل',
          failTextEn: 'Out-of-Range %CF — Check 550 °C Ashing & Crucible Pore Washing',
          standardRef: 'AOAC 978.10 / ISO 5498',
        },
      },
    },
  ],

  generic_nir_food_analyzer: [
    {
      id: 'food_nir_dry_protein_eq',
      titleAr: 'معادلة تحويل البروتين الطيفي بالـ FT-NIR إلى أساس المادة الجافة (ISO 12099)',
      titleEn: 'FT-NIR Dry-Matter Basis (DMB) Protein Normalization (ISO 12099)',
      compendialRef: 'ISO 12099 / AACC 39-00',
      summaryAr:
        'تحوّل قراءة البروتين الفوري "كما هو" (As-Is) المأخوذة خلال 30 ثانية عبر مطياف FT-NIR إلى نسبة البروتين على أساس المادة الجافة (Dry Matter %) لتوحيد مقارنة شحنات القمح والحبوب وبودرة الألبان بصرف النظر عن تقلب رطوبتها الموسمية.',
      summaryEn:
        'Converts instantaneous As-Is FT-NIR protein and moisture predictions into standardized Dry-Matter Basis (DMB%) to grade incoming grain silos and dairy powders fairly regardless of moisture fluctuations.',
      lhs: [v('nir_pdm', '%P', 'DM')],
      rhs: [frac([v('nir_protein_as_is', '%P', 'as-is'), op('× 100')], [op('100 −'), v('nir_moisture_pct', '%M', '')])],
      variables: [
        {
          id: 'nir_protein_as_is',
          symbol: '%P',
          sub: 'as-is',
          nameAr: 'نسبة البروتين المقروءة بالـ FT-NIR (كما هي)',
          nameEn: 'FT-NIR As-Is Protein %',
          unit: '%',
          scientificMeaningAr: 'التنبؤ الطيفي عبر نطاق امتصاص N–H (2050 – 2180 nm) وفق PLS.',
          scientificMeaningEn: 'PLS prediction across N-H amide overtone bands.',
          impactOnResultAr: 'تزيد النسبة كلما ارتفع البروتين الحقيقي في الجرعة.',
          impactOnResultEn: 'Primary numerator determining baking / nutritional grade.',
          isControllable: true,
          defaultValue: 12.1,
          min: 5.0,
          max: 35.0,
          step: 0.2,
        },
        {
          id: 'nir_moisture_pct',
          symbol: '%M',
          sub: 'H₂O',
          nameAr: 'نسبة الرطوبة المتزامنة (O–H 1940 nm)',
          nameEn: 'Simultaneous NIR Moisture %',
          unit: '%',
          scientificMeaningAr: 'نسبة الماء الحرة والمرتبطة المقاسة لحظياً في نفس دورة المسح.',
          scientificMeaningEn: 'Instantaneous O-H moisture content predicted in same scan.',
          impactOnResultAr: 'ارتفاع الرطوبة يخفف البروتين "كما هو" ويرفع معامل الجفاف.',
          impactOnResultEn: 'Removes moisture dilution bias when trading grains.',
          isControllable: true,
          defaultValue: 13.5,
          min: 2.0,
          max: 25.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: '%P',
        resultSub: 'DM',
        resultLabelAr: 'البروتين على أساس المادة الجافة (رتبة قمح الخبيز الممتاز ≥ 12.5% DM)',
        resultLabelEn: 'Dry-Basis Protein % (Milling Grade Bread Wheat Target ≥ 12.5% DM)',
        resultUnit: '% DM',
        decimals: 2,
        formulaKey: 'food_nir_dry_protein',
        gaugeMin: 6,
        gaugeMax: 22,
        passRule: {
          type: 'gte',
          min: 12.5,
          passTextAr: 'مطابق لرتبة الخبيز عالية الغلوتين (≥ 12.5% DM) — صالح للتوجيه للصوامع الممتازة',
          passTextEn: 'Meets High-Gluten Milling Grade (≥ 12.5% DMB) — Silo A Release',
          failTextAr: 'بروتين منخفض الرتبة (< 12.5% DM) — يُوجّه لخلطات البسكويت أو التعديل بالغلوتين',
          failTextEn: 'Lower Protein Grade (< 12.5% DMB) — Route to Pastry Blending',
          standardRef: 'ISO 12099 / Milling Spec',
        },
      },
    },
  ],

  generic_headspace_gas_analyzer: [
    {
      id: 'food_map_n2_balance_eq',
      titleAr: 'معادلة موازنة غازات التغليف المعدل (MAP %N₂ Balance & %O₂ Cap — ASTM F2714)',
      titleEn: 'MAP Packaging Gas Composition & Residual Nitrogen Balance (ASTM F2714)',
      compendialRef: 'ASTM F2714 / ISO 14422',
      summaryAr:
        'تحسب النسبة المئوية الفعلية للنيتروجين الخامل المالئ (%N₂) انطلاقاً من قراءة حساس الزيركونيا (%O₂) وحساس الأشعة تحت الحمراء (%CO₂) للتأكد من نقاوة خط الضخ وخلو العبوة من تسرب الأوكسجين الجوي.',
      summaryEn:
        'Computes inert protective Nitrogen gas % balance inside a Modified Atmosphere Package by subtracting Zirconia %O₂ and NDIR %CO₂ from 100%, certifying purge purity and seal tightness.',
      lhs: [v('map_n2', '%N', '2')],
      rhs: [op('100 − ('), v('map_o2_pct', '%O', '2'), op('+'), v('map_co2_pct', '%CO', '2'), op(')')],
      variables: [
        {
          id: 'map_o2_pct',
          symbol: '%O',
          sub: '2',
          nameAr: 'نسبة الأوكسجين المتبقي المقاسة (Zirconia)',
          nameEn: 'Residual %O₂ (Zirconia Cell)',
          unit: '%',
          scientificMeaningAr: 'نسبة الأوكسجين الحر داخل الفراغ الرأسي (حد الأغذية المحمصة واللحوم ≤ 1.0%).',
          scientificMeaningEn: 'Residual oxygen inside sealed headspace (MAP QC limit ≤ 1.0%).',
          impactOnResultAr: 'تجاوز 1.5% يكشف تسرب لحام أو ضعف كفاءة ضخ الغاز.',
          impactOnResultEn: 'Rising O₂ indicates heat-seal microleaks or poor gas flush.',
          isControllable: true,
          defaultValue: 0.35,
          min: 0.01,
          max: 20.9,
          step: 0.05,
        },
        {
          id: 'map_co2_pct',
          symbol: '%CO',
          sub: '2',
          nameAr: 'نسبة ثاني أوكسيد الكربون المثبط للميكروبات (NDIR)',
          nameEn: 'Antimicrobial %CO₂ (NDIR)',
          unit: '%',
          scientificMeaningAr: 'الغاز الكابح للبكتيريا الهوائية والأعفان في اللحوم والأجبان (مثلاً 25–35%).',
          scientificMeaningEn: 'Bacteriostatic headspace CO₂ fraction (typically 20–40%).',
          impactOnResultAr: 'انخفاضه المفاجئ يقلل الحماية من الفساد الميكروبي المبرد.',
          impactOnResultEn: 'Too low CO₂ loses antimicrobial shelf extension.',
          isControllable: true,
          defaultValue: 28.0,
          min: 0.0,
          max: 80.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: '%N',
        resultSub: '2 Bal',
        resultLabelAr: 'نسبة النيتروجين الحامي (%N₂ Balance) — يُشترط %O₂ ≤ 1.0% (%N₂+CO₂ ≥ 99%)',
        resultLabelEn: 'Inert Nitrogen Balance % (Pass Requires High Purge ≥ 70% N₂ / Low O₂)',
        resultUnit: '%',
        decimals: 2,
        formulaKey: 'food_map_residual_o2_margin',
        gaugeMin: 0,
        gaugeMax: 100,
        passRule: {
          type: 'gte',
          min: 65.0,
          passTextAr: 'غلاف MAP محكم ونقي — تغطية غازية واقية مثالية تمنع الأكسدة والتزنخ',
          passTextEn: 'MAP Purge Verified — High Protective Gas Balance Prevents Oxidation',
          failTextAr: 'نقص توازن النيتروجين — افحص نسبة الغاز المضخوخ وتأكد من عدم تسرب الأوكسجين',
          failTextEn: 'Low N₂ Cushion — Verify Mixer Gas Ratio & Heat-Sealer Integrity',
          standardRef: 'ASTM F2714 / ISO 14422',
        },
      },
    },
  ],

  generic_ngs_sequencer: [
    {
      id: 'med_ngs_effective_depth_eq',
      titleAr: 'معادلة عمق التغطية الجينومية الفعّال بجودة Q30 (Effective Sequencing Depth X)',
      titleEn: 'NGS Effective Q30 Mapped Sequencing Coverage Depth (Lander-Waterman Basis)',
      compendialRef: 'CLSI MM09 / CAP NGS Molecular',
      summaryAr:
        'تحسب متوسط عمق التغطية الفعال (×) للمنطقة الجينية المستهدفة بناءً على عدد القراءات المارة (%PF)، طول القراءة المزدوجة (bp)، ونسبة القواعد عالية الجودة ≥ Q30 لضمان رصد الطفرات النادرة بثقة سريرية.',
      summaryEn:
        'Computes effective Q30 target coverage depth (×) from passing-filter reads, paired-end length, Q30 quality fraction, and target panel/exome size (Mb) to satisfy clinical variant calling thresholds.',
      lhs: [v('ngs_depth', 'D', 'Q30')],
      rhs: [
        frac(
          [v('ngs_reads_m', 'N', 'reads'), op('·'), v('ngs_read_len_bp', 'L', 'bp'), op('·'), v('ngs_q30_frac', 'f', 'Q30')],
          [v('ngs_target_mb', 'G', 'Mb')]
        ),
      ],
      variables: [
        {
          id: 'ngs_reads_m',
          symbol: 'N',
          sub: 'reads',
          nameAr: 'عدد القراءات المارة للمرشح (%PF)',
          nameEn: 'Passing-Filter Reads (Millions)',
          unit: 'M reads',
          scientificMeaningAr: 'إجمالي العناقيد الصافية الصالحة للاستدعاء بعد تنحية العناقيد المتداخلة.',
          scientificMeaningEn: 'Total Passing-Filter clonal reads produced per flow-cell sample.',
          impactOnResultAr: 'زيادتها ترفع عمق التغطية طردياً وتكشف الطفرات الجسدية منخفضة النسبة.',
          impactOnResultEn: 'Higher %PF read yield linearly increases diagnostic sensitivity.',
          isControllable: true,
          defaultValue: 25.0,
          min: 1.0,
          max: 120.0,
          step: 1.0,
        },
        {
          id: 'ngs_read_len_bp',
          symbol: 'L',
          sub: 'bp',
          nameAr: 'طول القراءة المزدوجة الكلي (2×150 = 300 bp)',
          nameEn: 'Total Paired-End Read Length',
          unit: 'bp',
          scientificMeaningAr: 'مجموع قواعد Read 1 و Read 2 (مثلاً 300 bp في شريحة 2×150).',
          scientificMeaningEn: 'Combined paired-end sequencing cycles across R1 + R2.',
          impactOnResultAr: 'توسيع القراءة يزيد الحصيلة البيانية بالغيغابايت في كل جولة.',
          impactOnResultEn: 'Longer cycle kits produce higher base yield per cluster.',
          isControllable: true,
          defaultValue: 300,
          min: 100,
          max: 600,
          step: 50,
        },
        {
          id: 'ngs_q30_frac',
          symbol: 'f',
          sub: 'Q30',
          nameAr: 'كسر القواعد بجودة Phred ≥ Q30',
          nameEn: 'Fraction of Bases ≥ Q30',
          unit: 'frac',
          scientificMeaningAr: 'معيار جودة الفلورة يعني احتمالية خطأ < 0.001 لكل قاعدة (الهدف ≥ 0.85).',
          scientificMeaningEn: 'Proportion of bases meeting Q30 (<0.1% error); clinical spec ≥ 0.80.',
          impactOnResultAr: 'انخفاضها نتيجة فرط التحميل يسقط القراءات القابلة للاصطفاف.',
          impactOnResultEn: 'Overclustering drops Q30 rapidly and reduces mappable depth.',
          isControllable: true,
          defaultValue: 0.88,
          min: 0.45,
          max: 0.96,
          step: 0.02,
        },
        {
          id: 'ngs_target_mb',
          symbol: 'G',
          sub: 'Mb',
          nameAr: 'حجم اللوحة الوراثية أو الإكسوم المستهدف',
          nameEn: 'Target Panel / Exome Footprint',
          unit: 'Mb',
          scientificMeaningAr: 'إجمالي طول مناطق الكودون المستهدفة بالميغابيس (مثلاً ~45–50 Mb للإكسوم السريري).',
          scientificMeaningEn: 'Captured genomic territory size in megabases (WES ≈ 50 Mb).',
          impactOnResultAr: 'كلما كبرت اللوحة المستهدفة انخفض عمق التغطية ما لم يُزد عدد القراءات.',
          impactOnResultEn: 'Larger target panels require proportionally more reads for 30–100x depth.',
          isControllable: true,
          defaultValue: 50.0,
          min: 2.0,
          max: 150.0,
          step: 2.0,
        },
      ],
      calculator: {
        resultSymbol: 'D',
        resultSub: 'Q30',
        resultLabelAr: 'متوسط عمق التغطية الجيني الفعّال (الحد السريري للإكسوم ≥ 100×)',
        resultLabelEn: 'Effective Q30 Coverage Depth (Clinical Germline Threshold ≥ 100×)',
        resultUnit: '×',
        decimals: 1,
        formulaKey: 'med_ngs_effective_depth',
        gaugeMin: 10,
        gaugeMax: 300,
        passRule: {
          type: 'gte',
          min: 100.0,
          passTextAr: 'عمق تغطية سريري معتمد (≥ 100× Q30) — كافٍ لاكتشاف الطفرات المتخالفة والثابتة بدقة',
          passTextEn: 'Clinical Depth Passed (≥ 100× Q30) — Confident Variant Calling Cleared',
          failTextAr: 'تغطية جينية منخفضة (< 100×) — قلّل عدد العينات المدمجة (Multiplexing) في الشريحة القادمة',
          failTextEn: 'Low Effective Depth (< 100×) — Reduce Sample Multiplexing or Boost Reads',
          standardRef: 'CAP NGS / CLSI MM09',
        },
      },
    },
  ],

  generic_nanodrop_fluorometer: [
    {
      id: 'med_nanodrop_purity_eq',
      titleAr: 'معادلة نسبة نقاوة الحمض النووي المصححة للعكارة (Corrected A260/A280 Ratio)',
      titleEn: 'Turbidity-Corrected Nucleic Acid Purity Ratio (A260 − A320) / (A280 − A320)',
      compendialRef: 'CLSI MM03 / MIQE Spec',
      summaryAr:
        'تحسب نسبة النقاوة الحقيقية للحمض النووي بعد طرح الامتصاص الخلفي غير النوعي عند 320 nm للكشف المبكر عن بقايا البروتين أو الفينول أو الخرز المغناطيسي قبل إدخال العينة في الـ PCR.',
      summaryEn:
        'Computes true DNA purity ratio by subtracting 320 nm scatter baseline from both 260 nm nucleic peak and 280 nm aromatic protein absorbance per CLSI MM03.',
      lhs: [v('purity_ratio', 'R', '260/280')],
      rhs: [
        frac(
          [v('nano_a260', 'A', '260'), op('−'), v('nano_a320', 'A', '320')],
          [v('nano_a280', 'A', '280'), op('−'), v('nano_a320', 'A', '320')]
        ),
      ],
      variables: [
        {
          id: 'nano_a260',
          symbol: 'A',
          sub: '260',
          nameAr: 'الامتصاصية الطيفية عند 260 نانومتر',
          nameEn: 'Absorbance @ 260 nm',
          unit: 'Abs',
          scientificMeaningAr: 'الامتصاص الأعظمي لقواعد البيورين والبريميدين في DNA/RNA.',
          scientificMeaningEn: 'Peak heterocyclic nucleobase absorbance (normalized 10 mm equivalent).',
          impactOnResultAr: 'تتناسب طردياً مع التركيز الكلي للأحماض النووية (×50 ng/µL للـ dsDNA).',
          impactOnResultEn: 'Scales linearly with total nucleotide concentration.',
          isControllable: true,
          defaultValue: 1.48,
          min: 0.1,
          max: 15.0,
          step: 0.05,
        },
        {
          id: 'nano_a280',
          symbol: 'A',
          sub: '280',
          nameAr: 'الامتصاصية الطيفية عند 280 نانومتر',
          nameEn: 'Absorbance @ 280 nm',
          unit: 'Abs',
          scientificMeaningAr: 'ذروة امتصاص الأحماض الأمينية العطرية في البروتينات المتبقية والفينول.',
          scientificMeaningEn: 'Absorbance driven by tyrosine/tryptophan proteins or phenol residues.',
          impactOnResultAr: 'ارتفاعها مقارنة بـ A260 يهبط بالنسبة دون 1.70 ويثبط تفاعل البوليميراز.',
          impactOnResultEn: 'Elevated A280 reveals protein carryover suppressing PCR efficiency.',
          isControllable: true,
          defaultValue: 0.82,
          min: 0.05,
          max: 10.0,
          step: 0.02,
        },
        {
          id: 'nano_a320',
          symbol: 'A',
          sub: '320',
          nameAr: 'الامتصاص المرجعي لتشتت العكارة عند 320 نانومتر',
          nameEn: '320 nm Turbidity Scatter Baseline',
          unit: 'Abs',
          scientificMeaningAr: 'يمثل التشتت الناتج عن الجسيمات الدقيقة أو الخرز المغناطيسي (المثالي ≤ 0.05).',
          scientificMeaningEn: 'Non-nucleic scatter baseline (ideal purified eluate ≤ 0.05 Abs).',
          impactOnResultAr: 'عدم طرحه يضلل نسبة A260/A280 ويضخم قراءة التركيز كاذباً.',
          impactOnResultEn: 'Correcting A320 restores true purity index on lightly turbid lysates.',
          isControllable: true,
          defaultValue: 0.04,
          min: 0.0,
          max: 0.15,
          step: 0.01,
        },
      ],
      calculator: {
        resultSymbol: 'R',
        resultSub: '260/280',
        resultLabelAr: 'نسبة النقاوة المصححة A260/A280 (النطاق النقي للـ dsDNA: 1.75 – 2.00)',
        resultLabelEn: 'Corrected A260/A280 Purity Ratio (Clean dsDNA Window: 1.75 – 2.00)',
        resultUnit: 'ratio',
        decimals: 2,
        formulaKey: 'med_nanodrop_a260_a280_ratio',
        gaugeMin: 1.0,
        gaugeMax: 2.4,
        passRule: {
          type: 'range',
          min: 1.75,
          max: 2.05,
          passTextAr: 'حمض نووي نقي ممتاز (1.75 – 2.05) — خالٍ من تلوث البروتين ومؤهل للـ PCR و NGS',
          passTextEn: 'Clean DNA Purity Window (1.75 – 2.05) — Cleared for PCR & NGS Library Prep',
          failTextAr: 'خارج نطاق النقاوة (< 1.75 تلوث بروتين أو > 2.05 زيادة RNA) — أعد التنقية قبل الاستخدام',
          failTextEn: 'Out of Spec Purity (< 1.75 Protein/Phenol or > 2.05 Residual RNA) — Re-purify',
          standardRef: 'CLSI MM03 / MIQE Spec',
        },
      },
    },
  ],

  generic_sanger_sequencer: [
    {
      id: 'med_sanger_field_strength_eq',
      titleAr: 'معادلة شدة المجال الكهربائي للفصل بالشعيرات (Capillary Field Strength E)',
      titleEn: 'Sanger Capillary Electrophoresis Electric Field Strength (E = V / L)',
      compendialRef: 'CLSI MM01 / ABI POP-7 Spec',
      summaryAr:
        'تحسب شدة المجال الكهربائي (فولت/سم) المطبّقة عبر شعيرة الكوارتز POP-7 للحفاظ على حدة القمم بفارق قاعدة واحدة دون توليد حرارة جول المفرطة داخل الهلام.',
      summaryEn:
        'Computes axial electric field strength (V/cm) across POP-7 fused-silica capillaries to balance single-base electrophoretic resolution against Joule self-heating.',
      lhs: [v('field_e', 'E', 'CE')],
      rhs: [
        frac(
          [v('sanger_kv', 'V', 'kV'), op('·'), n('1000')],
          [v('sanger_len_cm', 'L', 'cm')]
        ),
      ],
      variables: [
        {
          id: 'sanger_kv',
          symbol: 'V',
          sub: 'kV',
          nameAr: 'الجهد الكهربائي المطبّق على المصعد',
          nameEn: 'Applied High Voltage',
          unit: 'kV',
          scientificMeaningAr: 'الجهد العالي الذي يسحب سلاسل الـ DNA سالبة الشحنة عبر هلام POP-7 (عادة 8.5–15.0 kV).',
          scientificMeaningEn: 'Regulated DC voltage driving polyanionic ssDNA amplicons (typ. 8.5–15 kV).',
          impactOnResultAr: 'رفعه يسرع القراءة، لكن تجاوزه يوسع القمم بحرارة جول ويقلص عمر البوليمر.',
          impactOnResultEn: 'Too high kV triggers Joule thermal band broadening; too low slows long reads.',
          isControllable: true,
          defaultValue: 13.5,
          min: 5.0,
          max: 15.0,
          step: 0.5,
        },
        {
          id: 'sanger_len_cm',
          symbol: 'L',
          sub: 'cm',
          nameAr: 'الطول الكلي للشعيرة الكوارتزية',
          nameEn: 'Total Capillary Array Length',
          unit: 'cm',
          scientificMeaningAr: 'أطوال الشعيرات القياسية هي 36 cm (للسرعة) أو 50 cm (لقراءات حتى 950 قاعدة).',
          scientificMeaningEn: 'Standard array lengths: 36 cm (Rapid/STR) vs 50 cm (Long ReadSeq).',
          impactOnResultAr: 'المسافة الأطول ترفع قوة الفصل عند ثبات شدة المجال E ضمن المدى الأمثل.',
          impactOnResultEn: 'Longer capillaries increase theoretical plates cleanly at constant E.',
          isControllable: true,
          defaultValue: 50.0,
          min: 22.0,
          max: 80.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'E',
        resultSub: 'CE',
        resultLabelAr: 'شدة المجال الكهربائي للشعيرة (النطاق المثالي في POP-7: 170 – 320 V/cm)',
        resultLabelEn: 'Capillary Electric Field Strength (Optimal POP-7 Window: 170 – 320 V/cm)',
        resultUnit: 'V/cm',
        decimals: 0,
        formulaKey: 'med_sanger_field_strength',
        gaugeMin: 80,
        gaugeMax: 500,
        passRule: {
          type: 'range',
          min: 170,
          max: 320,
          passTextAr: 'شدة مجال كهربائي مثالية (170–320 V/cm) — فصل حاد قاعدة بقاعدة مع ثبات حراري تام',
          passTextEn: 'Optimal POP-7 Electric Field (170–320 V/cm) — Crisp 1-bp Resolution',
          failTextAr: 'خارج نطاق الفصل الأمثل — اضبط الجهد kV لتجنب تشوه القمم الطويلة أو إطالة الجريان',
          failTextEn: 'Sub-Optimal Field Strength — Adjust kV vs Array Length to Avoid Band Broadening',
          standardRef: 'CLSI MM01 / POP-7 Protocol',
        },
      },
    },
  ],

  generic_urinalysis_analyzer: [
    {
      id: 'med_urinalysis_sediment_eq',
      titleAr: 'معادلة تركيز عناصر الراسب البولي من خلية التدفق (Formed Elements / µL)',
      titleEn: 'Planar Flow-Cell Digital Sediment Concentration (CLSI GP16 / EUCAST)',
      compendialRef: 'CLSI GP16-A3 / ISO 15189',
      summaryAr:
        'تحول عدد الكريات أو الأسطوانات المرصودة في إطارات المجهر الرقمي داخل الحجم المعاير لخلية التدفق (مع التصحيح للتخفيف إن وُجد) إلى تركيز سريري معياري (خلية/ميكرولتر) بديل لعدّ شريحة نويباور اليدوية.',
      summaryEn:
        'Converts automated 40x flow-cell digital particle counts across calibrated sheath volume into quantitative clinical cells/µL per CLSI GP16-A3.',
      lhs: [v('sed_conc', 'C', 'cells')],
      rhs: [
        frac([v('uri_cell_count', 'N', 'counted')], [v('uri_analyzed_ul', 'V', 'µL')]),
        op('·'),
        v('uri_dil_factor', 'DF'),
      ],
      variables: [
        {
          id: 'uri_cell_count',
          symbol: 'N',
          sub: 'counted',
          nameAr: 'عدد الخلايا المصنفة في صور المجهر 40x',
          nameEn: 'Classified Cell Events Captured',
          unit: 'cells',
          scientificMeaningAr: 'إجمالي الكريات الملتقطة عبر مسار التدفق الصفائحي قبل التقسيم الحجمي.',
          scientificMeaningEn: 'Total validated particle frames scored (e.g., WBC or RBC cluster).',
          impactOnResultAr: 'تجاوز الحد المرجعي (مثلاً WBC ≥ 25 /µL) يثبت التهاب المسالك أو البيلة الدموية.',
          impactOnResultEn: 'Directly establishes hematuria or pyuria severity.',
          isControllable: true,
          defaultValue: 12.0,
          min: 0.0,
          max: 500.0,
          step: 2.0,
        },
        {
          id: 'uri_analyzed_ul',
          symbol: 'V',
          sub: 'µL',
          nameAr: 'حجم العينة المصور فعلياً داخل الكيوفيت الصفائحي',
          nameEn: 'Analyzed Optical Flow-Cell Volume',
          unit: 'µL',
          scientificMeaningAr: 'الحجم الدقيق من تيار البول الموجه في مستوٍ بؤري واحد أمام الكاميرا (مثلاً 2.0 µL).',
          scientificMeaningEn: 'Optical ribbon sample volume imaged by 40x microscope (typ. 2.0 µL).',
          impactOnResultAr: 'مسح حجم أكبر يرفع موثوقية الإحصاء في العينات قليلة العناصر.',
          impactOnResultEn: 'Larger imaged volume improves low-count Poisson precision.',
          isControllable: true,
          defaultValue: 2.0,
          min: 0.5,
          max: 5.0,
          step: 0.5,
        },
        {
          id: 'uri_dil_factor',
          symbol: 'DF',
          nameAr: 'معامل التخفيف الأوتوماتيكي (1 للعينة الأصلية)',
          nameEn: 'Dilution Factor (1 = Native)',
          unit: 'x',
          scientificMeaningAr: 'يبقى 1 للعينات الطبيعية، ويرتفع لـ 2–10 في العينات شديدة العكارة القيحية.',
          scientificMeaningEn: '1 for uncentrifuged native urine; 2–10 if auto-diluted.',
          impactOnResultAr: 'يصحح التكدس الرقمي في البيلة القيحية الغزيرة.',
          impactOnResultEn: 'Compensates optical overlap in turbid pyuria samples.',
          isControllable: true,
          defaultValue: 1.0,
          min: 1.0,
          max: 10.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'cells',
        resultLabelAr: 'تركيز الراسب البولي المحسوب (العتبة المرجعية الطبيعية ≤ 25 / µL للكريات)',
        resultLabelEn: 'Urine Sediment Concentration (Normal Threshold ≤ 25 cells/µL)',
        resultUnit: '/µL',
        decimals: 1,
        formulaKey: 'med_urinalysis_sediment_conc',
        gaugeMin: 0,
        gaugeMax: 100,
        passRule: {
          type: 'lte',
          max: 25.0,
          passTextAr: 'نتيجة راسب ضمن الحدود المرجعية الطبيعية (≤ 25 / µL) — انتفاء التهاب أو نزف نشط',
          passTextEn: 'Within Reference Normal Urine Sediment Range (≤ 25 cells/µL)',
          failTextAr: 'ارتفاع مرضي في الخلايا (> 25 / µL) — طابِق صور الكاميرا وأشر لالتهاب أو بيلة دموية في تقرير LIS',
          failTextEn: 'Elevated Abnormal Sediment (> 25 cells/µL) — Review 40x Gallery & Flag LIS Report',
          standardRef: 'CLSI GP16-A3',
        },
      },
    },
  ],

  generic_blood_bank_analyzer: [
    {
      id: 'med_bloodbank_gel_rcf_eq',
      titleAr: 'معادلة قوة الطرد المركزي لبطاقات الجل الديكسترانية (Gel-Card RCF × g)',
      titleEn: 'Blood Bank Dextran-Gel Microtube Centrifugation Force (RCF per AABB)',
      compendialRef: 'AABB / Ortho-BioRad CAT Spec',
      summaryAr:
        'تحسب قوة الطرد النسبي (×g) داخل مثفلة بطاقات الجل الداخلية بدلالة نصف قطر الدوار وسرعة الدوران RPM؛ لضمان فصل الكريات الحرة في القاع (0) وبقاء التجمعات المتراصة أعلى الجل (4+) بدقة.',
      summaryEn:
        'Calculates Relative Centrifugal Force (×g) applied across dextran-gel microtubes to reliably pellet unagglutinated RBCs while retaining true antibody-bridged clumps at the top.',
      lhs: [v('gel_rcf', 'RCF', 'g')],
      rhs: [
        n('1.118×10⁻⁵'),
        op('·'),
        v('bb_rotor_r_cm', 'r', 'cm'),
        op('·'),
        v('bb_rotor_rpm', 'N', 'RPM', '2'),
      ],
      variables: [
        {
          id: 'bb_rotor_r_cm',
          symbol: 'r',
          sub: 'cm',
          nameAr: 'نصف قطر الدوار الفعلي حتى مركز عمود الجل',
          nameEn: 'Effective Card Rotor Radius',
          unit: 'cm',
          scientificMeaningAr: 'المسافة من محور الدوران إلى منتصف أنبوب الجل العمودي (عادة 7.5–9.5 cm).',
          scientificMeaningEn: 'Distance from centrifuge spindle to mid-column of gel card.',
          impactOnResultAr: 'ثابت هندسي يحدد القوة المطبقة مع مربع السرعة.',
          impactOnResultEn: 'Fixed rotor geometry scaling RCF linearly at constant RPM.',
          isControllable: true,
          defaultValue: 8.5,
          min: 5.5,
          max: 12.0,
          step: 0.5,
        },
        {
          id: 'bb_rotor_rpm',
          symbol: 'N',
          sub: 'RPM',
          nameAr: 'سرعة دوران المثفلة المبرمجة',
          nameEn: 'Programmed Spin Speed',
          unit: 'RPM',
          scientificMeaningAr: 'السرعة القياسية لفصل بطاقات الديكستران جل (~950–1,100 RPM تعطي 85–110g).',
          scientificMeaningEn: 'Dual-stage speed calibrated around 950–1,100 RPM for intact agglutinates.',
          impactOnResultAr: 'السرعة الزائدة تمزق التراص الضعيف (False 0)، والمنخفضة لا تنزل الخلايا الحرة للقاع (False 1+).',
          impactOnResultEn: 'Too fast shears weak IgG agglutinates; too slow leaves false-positive bands.',
          isControllable: true,
          defaultValue: 1020,
          min: 600,
          max: 1500,
          step: 20,
        },
      ],
      calculator: {
        resultSymbol: 'RCF',
        resultSub: 'g',
        resultLabelAr: 'قوة الطرد المركزي على عمود الجل (المجال القياسي المعاير: 75 – 120 ×g)',
        resultLabelEn: 'Gel-Column Relative Centrifugal Force (AABB Standard Window: 75 – 120 ×g)',
        resultUnit: '×g',
        decimals: 1,
        formulaKey: 'med_bloodbank_gel_rcf',
        gaugeMin: 30,
        gaugeMax: 200,
        passRule: {
          type: 'range',
          min: 75.0,
          max: 120.0,
          passTextAr: 'قوة تثفيل مثالية لبطاقات الجل (75–120 ×g) — احتجاز تام للتراص دون تمزيق للأضداد الضعيفة',
          passTextEn: 'Calibrated Gel-Card RCF (75–120 ×g) — Optimal Free-Cell Pelleting & 1+ Sensitivity',
          failTextAr: 'خارج نطاق معايرة الجل (< 75g انحباس كاذب | > 120g تمزق التراص الضعيف) — صحّح RPM',
          failTextEn: 'Out-of-Spec Gel Spin (< 75g False Trapping | > 120g Shears Weak Clumps)',
          standardRef: 'AABB / CAT Centrifuge Verification',
        },
      },
    },
  ],

  generic_orbital_shaker: [
    {
      id: 'mb_orbital_kLa',
      titleAr: 'مؤشر التهوية وانتقال الأوكسجين المداري (kLa Index)',
      titleEn: 'Orbital Aeration & Oxygen Transfer Index (kLa)',
      compendialRef: 'USP <61> / ISO 11133',
      summaryAr: 'يقيم كفاءة التبادل الغازي في دوارق الإثراء السائلة بناءً على سرعة الدوران ونسبة امتلاء الدورق.',
      summaryEn: 'Estimates oxygen transfer rate inside shaken broth flasks from orbital RPM and fill volume percentage.',
      lhs: [{ type: 'var', id: 'kla', symbol: 'k', sub: 'L' }],
      rhs: [
        { type: 'num', value: '27' },
        { type: 'op', value: '·' },
        {
          type: 'frac',
          num: [{ type: 'var', id: 'n_rpm', symbol: 'N', sub: 'rpm' }],
          den: [{ type: 'var', id: 'v_fill', symbol: 'V', sub: '%' }],
        },
      ],
      variables: [
        {
          id: 'n_rpm',
          symbol: 'N',
          sub: 'rpm',
          nameAr: 'سرعة الدوران المداري',
          nameEn: 'Orbital Speed',
          unit: 'rpm',
          scientificMeaningAr: 'عدد الدورات في الدقيقة للمنصة اللامركزية (المثالي 150–220 rpm)',
          scientificMeaningEn: 'Eccentric orbital rotations per minute',
          impactOnResultAr: 'زيادتها ترفع التهوية ولكن تتلف سدادات القطن فوق 260 rpm',
          impactOnResultEn: 'Higher RPM boosts aeration but causes splash wetting above 260 rpm',
          isControllable: true,
          defaultValue: 180,
          min: 60,
          max: 350,
          step: 10,
        },
        {
          id: 'v_fill',
          symbol: 'V',
          sub: '%',
          nameAr: 'نسبة امتلاء الدورق بالوسط',
          nameEn: 'Flask Fill Percentage',
          unit: '%',
          scientificMeaningAr: 'نسبة حجم السائل لسعة دورق إرلنماير (الموصى بها <= 25%)',
          scientificMeaningEn: 'Broth volume relative to nominal flask size',
          impactOnResultAr: 'رفع الامتلاء فوق 30% يقلص مساحة التهوية بشدة',
          impactOnResultEn: 'Exceeding 30% fill severely limits oxygen diffusion',
          isControllable: true,
          defaultValue: 20,
          min: 10,
          max: 50,
          step: 5,
        },
      ],
      calculator: {
        resultSymbol: 'k',
        resultSub: 'La',
        resultLabelAr: 'معدل انتقال الأوكسجين المداري (الهدف >= 20 h⁻¹)',
        resultLabelEn: 'Volumetric Oxygen Transfer Rate kLa (Target >= 20 h⁻¹)',
        resultUnit: 'h⁻¹',
        decimals: 1,
        formulaKey: 'mb_orbital_kLa_aeration',
        gaugeMin: 5,
        gaugeMax: 90,
        passRule: {
          type: 'gte',
          min: 20.0,
          passTextAr: 'تهوية هوائية مثالية لدعم نمو البكتيريا الإثرائية دون بلل السدادة',
          passTextEn: 'Optimal aerobic kLa oxygen transfer without closure splash',
          failTextAr: 'تهوية ضعيفة — اخفض نسبة امتلاء الدورق أو ارفع السرعة إلى 180 rpm',
          failTextEn: 'Low kLa aeration — lower flask fill volume or raise speed toward 180 rpm',
          standardRef: 'ISO 11133 Aerobic Broth Enrichment Practice',
        },
      },
    },
  ],

  generic_steam_autoclave: [
    {
      id: 'mb_autoclave_f0',
      titleAr: 'معادلة عامل الفتك الحراري بالبخار (Sterilization Lethality F0)',
      titleEn: 'Saturated Steam Lethality Factor (F0 — USP <1229.1>)',
      compendialRef: 'USP <1229.1> / EN 285',
      summaryAr: 'تحسب الزمن المكافئ للتعقيم عند الدرجة المرجعية 121.1 °C للقضاء على أبواغ Geobacillus stearothermophilus.',
      summaryEn: 'Computes equivalent sterilization hold minutes at 121.1 °C (z = 10 °C) against Geobacillus spores.',
      lhs: [{ type: 'var', id: 'f0', symbol: 'F', sub: '0' }],
      rhs: [
        { type: 'var', id: 'dur_min', symbol: 't', sub: 'min' },
        { type: 'op', value: '·' },
        { type: 'num', value: '10' },
        { type: 'op', value: '^' },
        {
          type: 'frac',
          num: [
            { type: 'var', id: 't_hold', symbol: 'T' },
            { type: 'op', value: '−' },
            { type: 'num', value: '121.1' },
          ],
          den: [{ type: 'var', id: 'z_val', symbol: 'z' }],
        },
      ],
      variables: [
        {
          id: 't_hold',
          symbol: 'T',
          nameAr: 'درجة حرارة مجس الحمل الفعلي',
          nameEn: 'Load Probe Temperature',
          unit: '°C',
          scientificMeaningAr: 'حرارة السائل المقاسة داخل القارورة المرجعية عبر PT100',
          scientificMeaningEn: 'Actual liquid core temperature measured by flexible PT100 probe',
          impactOnResultAr: 'كل زيادة بمقدار 10 °C تضاعف سرعة القتل 10 أضعاف',
          impactOnResultEn: 'Every 10 °C increase multiplies spore kill rate 10-fold',
          isControllable: true,
          defaultValue: 121.1,
          min: 115.0,
          max: 134.0,
          step: 0.5,
        },
        {
          id: 'dur_min',
          symbol: 't',
          sub: 'min',
          nameAr: 'زمن التثبيت الفعلي',
          nameEn: 'Exposure Hold Time',
          unit: 'min',
          scientificMeaningAr: 'مدة الثبات عند درجة التعقيم (القياسي للأوساط 15 دقيقة)',
          scientificMeaningEn: 'Hold duration once coldest bottle reaches sterilization temp',
          impactOnResultAr: 'التطويل المفرط > 25 دقيقة يكرمل سكريات الوسط ويفشل GPT',
          impactOnResultEn: 'Holding > 25 min risks carbohydrate degradation in agar media',
          isControllable: true,
          defaultValue: 15.0,
          min: 5.0,
          max: 45.0,
          step: 1.0,
        },
        {
          id: 'z_val',
          symbol: 'z',
          nameAr: 'ثابت المقاومة الحرارية للأبواغ',
          nameEn: 'Spore z-Value',
          unit: '°C',
          scientificMeaningAr: 'معامل التغير الحراري لأبواغ Geobacillus stearothermophilus (10 °C)',
          scientificMeaningEn: 'Temperature increment yielding a 10-fold D-value shift (10 °C)',
          impactOnResultAr: 'معيار بيولوجي ثابت للتحقق الدستوري',
          impactOnResultEn: 'Compendial reference constant for moist heat',
          isControllable: false,
          defaultValue: 10.0,
          min: 8.0,
          max: 12.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'F',
        resultSub: '0',
        resultLabelAr: 'قيمة الفتك الحراري التراكمية F0 (الحد الدوائي 15–25 دقيقة)',
        resultLabelEn: 'Cumulative Lethality F0 (Safe Sterile Media Window: 15–25 min)',
        resultUnit: 'min',
        decimals: 1,
        formulaKey: 'mb_autoclave_f0_lethality',
        gaugeMin: 0,
        gaugeMax: 60,
        passRule: {
          type: 'range',
          min: 15.0,
          max: 25.0,
          passTextAr: 'تعقيم موثق (F0 >= 15 min) مع حفظ القيمة الغذائية للوسط واجتياز GPT',
          passTextEn: 'Validated sterilization F0 (15–25 min) preserving agar GPT nutrition',
          failTextAr: 'خارج المجال: < 15 min تعقيم ناقص، أو > 25 min احتمال كرملة الأوساط',
          failTextEn: 'Out of window: <15 min under-sterilized or >25 min media caramelization risk',
          standardRef: 'USP <1229.1> Moist Heat Sterilization',
        },
      },
    },
  ],

  generic_dry_heat_oven: [
    {
      id: 'mb_dryheat_depyro',
      titleAr: 'اختزال الذيفانات البكتيرية بالحرارة الجافة (Depyrogenation Log Reduction)',
      titleEn: 'Dry Heat Endotoxin Log10 Reduction (USP <1228.1>)',
      compendialRef: 'USP <1228.1> / <85>',
      summaryAr: 'تحسب قيمة الاختزال اللوغاريتمي للذيفانات الداخلية LPS عند درجات التحميص 220–260 °C.',
      summaryEn: 'Quantifies Log10 endotoxin destruction based on dry heat soak temperature and duration (z = 46.4 °C, D250 = 10 min).',
      lhs: [{ type: 'var', id: 'log_red', symbol: 'Log', sub: 'drop' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 't_min', symbol: 't' },
            { type: 'op', value: '·' },
            { type: 'num', value: '10^((T−250)/46.4)' },
          ],
          den: [{ type: 'num', value: '10' }],
        },
      ],
      variables: [
        {
          id: 't_oven',
          symbol: 'T',
          nameAr: 'درجة حرارة التحميص الجاف',
          nameEn: 'Dry Heat Soak Temp',
          unit: '°C',
          scientificMeaningAr: 'الحرارة الفعلية لأبرد أنبوب زجاجي inside load',
          scientificMeaningEn: 'Cold-spot load temperature inside chamber',
          impactOnResultAr: 'تحت 220 °C ينعدم تكسير Lipid A عملياً',
          impactOnResultEn: 'Below 220 °C endotoxin destruction becomes impractically slow',
          isControllable: true,
          defaultValue: 250.0,
          min: 180.0,
          max: 280.0,
          step: 5.0,
        },
        {
          id: 't_min',
          symbol: 't',
          nameAr: 'مدة الثبات بعد الوصول للدرجة',
          nameEn: 'Soak Time',
          unit: 'min',
          scientificMeaningAr: 'الزمن القياسي لإزالة البايروجينات هو >= 30 دقيقة عند 250 °C',
          scientificMeaningEn: 'Dwell minutes above target soak temperature',
          impactOnResultAr: 'يرفع الاختزال خطياً بمقدار 1-Log كل 10 دقائق عند 250 °C',
          impactOnResultEn: 'Adds 1-Log destruction every 10 min at 250 °C',
          isControllable: true,
          defaultValue: 30.0,
          min: 10.0,
          max: 90.0,
          step: 5.0,
        },
      ],
      calculator: {
        resultSymbol: 'ΔLog',
        resultSub: 'LPS',
        resultLabelAr: 'اختزال الذيفانات البكتيرية (الحد الدوائي >= 3.0 Log)',
        resultLabelEn: 'Endotoxin Log10 Reduction (USP <1228.1> Spec >= 3.0 Log)',
        resultUnit: 'Log',
        decimals: 2,
        formulaKey: 'mb_dryheat_fh_log_drop',
        gaugeMin: 0,
        gaugeMax: 8,
        passRule: {
          type: 'gte',
          min: 3.0,
          passTextAr: 'تحقق ناجح لإزالة البايروجينات (>= 3-Log reduction) لملحقات فحص LAL',
          passTextEn: 'USP <1228.1> Depyrogenation Pass (>= 3-Log LPS Destruction)',
          failTextAr: 'اختزال غير كافٍ (< 3-Log) — ارفع الحرارة إلى 250 °C لمدة 30 دقيقة على الأقل',
          failTextEn: 'Insufficient endotoxin kill (<3-Log) — extend soak or raise to 250 °C',
          standardRef: 'USP <1228.1> Dry Heat Depyrogenation',
        },
      },
    },
  ],

  generic_microbial_incubator: [
    {
      id: 'mb_inc_drift',
      titleAr: 'التحقق من الانحراف الحراري لحواضن التحضين الدوائية (USP <61>/<71>)',
      titleEn: 'Incubator Thermal Deviation Tolerance Check',
      compendialRef: 'USP <61> / <71>',
      summaryAr: 'يتحقق من بقاء حرارة مسبار PT100 ضمن التسامح الدستوري ±2.5 °C حول 32.5 °C للبكتيريا أو 22.5 °C للفطور.',
      summaryEn: 'Verifies continuous PT100 temperature remains strictly within ±2.5 °C of bacterial (32.5 °C) or fungal (22.5 °C) target.',
      lhs: [{ type: 'var', id: 'dt_abs', symbol: '|ΔT|' }],
      rhs: [
        { type: 'var', id: 't_probe', symbol: 'T', sub: 'PT100' },
        { type: 'op', value: '−' },
        { type: 'var', id: 't_target', symbol: 'T', sub: 'set' },
      ],
      variables: [
        {
          id: 't_probe',
          symbol: 'T',
          sub: 'PT100',
          nameAr: 'قراءة مجس PT100 الفعلي',
          nameEn: 'Measured PT100 Temp',
          unit: '°C',
          scientificMeaningAr: 'حرارة القارورة المرجعية داخل الحاضنة',
          scientificMeaningEn: 'Glycol-buffered PT100 probe reading',
          impactOnResultAr: 'أي تجاوز ±2.5 °C يبطل دورة الـ 14 يوماً للعقامة',
          impactOnResultEn: 'Excursion past ±2.5 °C triggers OOS temperature deviation investigation',
          isControllable: true,
          defaultValue: 32.8,
          min: 18.0,
          max: 38.0,
          step: 0.2,
        },
        {
          id: 't_target',
          symbol: 'T',
          sub: 'set',
          nameAr: 'النقطة المرجعية (32.5 بكتيريا / 22.5 فطور)',
          nameEn: 'Regime Target (32.5 or 22.5)',
          unit: '°C',
          scientificMeaningAr: 'مركز النطاق الدستوري للتحضين البكتيري أو الفطري',
          scientificMeaningEn: 'Midpoint of USP <61> bacterial (30–35) or fungal (20–25) window',
          impactOnResultAr: 'تحدد حدود الامتثال الحراري',
          impactOnResultEn: 'Reference midpoint for thermal excursion check',
          isControllable: true,
          defaultValue: 32.5,
          min: 20.0,
          max: 35.0,
          step: 5.0,
        },
      ],
      calculator: {
        resultSymbol: '|ΔT|',
        resultLabelAr: 'مقدار الانحراف الحراري المطلق (الحد <= 2.5 °C)',
        resultLabelEn: 'Absolute Thermal Excursion |ΔT| (USP Limit <= 2.5 °C)',
        resultUnit: '°C',
        decimals: 1,
        formulaKey: 'mb_incubator_temp_dev',
        gaugeMin: 0,
        gaugeMax: 5,
        passRule: {
          type: 'lte',
          max: 2.5,
          passTextAr: 'ثبات حراري مطابق للدستور (30–35 °C للبكتيريا أو 20–25 °C للفطور)',
          passTextEn: 'USP <61>/<71> Incubation Temperature Compliant (<= 2.5 °C drift)',
          failTextAr: 'خروج حراري > 2.5 °C — يوجب فتح تقرير انحراف وتقييم صلاحية الأطباق',
          failTextEn: 'Excursion > 2.5 °C — initiate temperature deviation & plate validity audit',
          standardRef: 'USP <61> / <71> Temperature Control',
        },
      },
    },
  ],

  generic_colony_counter: [
    {
      id: 'mb_colony_cfu_calc',
      titleAr: 'حساب العد الجرثومي النهائي بالوحدة (CFU/mL or CFU/g)',
      titleEn: 'Microbial Enumeration Calculation (CFU/mL)',
      compendialRef: 'USP <61> / ISO 7218',
      summaryAr: 'تحسب التركيز الميكروبي الكلي TAMC أو TYMC انطلاقاً من متوسط عدّ المستعمرات ومعامل التخفيف.',
      summaryEn: 'Calculates final bioburden (CFU/mL or CFU/g) from countable plate tally (25–250 CFU), dilution factor, and plated volume.',
      lhs: [{ type: 'var', id: 'cfu_ml', symbol: 'CFU/mL' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'cfu_avg', symbol: 'N', sub: 'CFU' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'dil_factor', symbol: 'D' },
          ],
          den: [{ type: 'var', id: 'v_plated', symbol: 'V', sub: 'mL' }],
        },
      ],
      variables: [
        {
          id: 'cfu_avg',
          symbol: 'N',
          sub: 'CFU',
          nameAr: 'متوسط عدد المستعمرات بالطبق',
          nameEn: 'Mean Colony Count',
          unit: 'CFU',
          scientificMeaningAr: 'متوسط عد طبقين مكررين في المدى الدقيق (25–250 CFU)',
          scientificMeaningEn: 'Average colonies on duplicate countable plates (25–250 range)',
          impactOnResultAr: 'تحت 25 أو فوق 250 يرتفع خطأ العينة أو التنافس الغذائي',
          impactOnResultEn: 'Outside 25–250 increases statistical or crowding error',
          isControllable: true,
          defaultValue: 84,
          min: 1,
          max: 300,
          step: 5,
        },
        {
          id: 'dil_factor',
          symbol: 'D',
          nameAr: 'معامل التخفيف العكسي (10, 100, 1000)',
          nameEn: 'Reciprocal Dilution Factor',
          unit: 'x',
          scientificMeaningAr: 'مقلوب التخفيف العشري المختار (مثلاً 10² لـ 1:100)',
          scientificMeaningEn: 'Reciprocal of serial dilution (e.g., 100 for 10^-2)',
          impactOnResultAr: 'يضرب النتيجة النهائية مباشرة',
          impactOnResultEn: 'Linear multiplier of final CFU/mL',
          isControllable: true,
          defaultValue: 10,
          min: 1,
          max: 1000,
          step: 10,
        },
        {
          id: 'v_plated',
          symbol: 'V',
          sub: 'mL',
          nameAr: 'حجم اللقاح المزروع في الطبق',
          nameEn: 'Plated Volume',
          unit: 'mL',
          scientificMeaningAr: '1.0 mL بطريقة Pour Plate أو 0.1 mL بطريقة Spread Plate',
          scientificMeaningEn: '1.0 mL pour-plate or 0.1 mL surface-spread aliquot',
          impactOnResultAr: 'تخفيض الحجم لـ 0.1 mL يرفع العامل 10 أضعاف',
          impactOnResultEn: '0.1 mL spread raises multiplier 10-fold',
          isControllable: true,
          defaultValue: 1.0,
          min: 0.1,
          max: 1.0,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: 'Bioburden',
        resultLabelAr: 'النتيجة الميكروبية (حد المستحضرات الفموية غير العقيمة <= 10³ CFU/mL)',
        resultLabelEn: 'Bioburden Concentration (Oral Non-Sterile Spec <= 1000 CFU/mL)',
        resultUnit: 'CFU/mL',
        decimals: 0,
        formulaKey: 'mb_colony_cfu_dilution',
        gaugeMin: 0,
        gaugeMax: 3000,
        passRule: {
          type: 'lte',
          max: 1000,
          passTextAr: 'مطابق لحدود TAMC الدستورية للمستحضرات الفموية (USP <1111> <= 10³)',
          passTextEn: 'Compliant with USP <1111> Non-Sterile Oral TAMC Limit (<= 10³)',
          failTextAr: 'تجاوز حد TAMC الدستوري (> 10³ CFU/mL) — رفض الدفعة وفحص الممرضات <62>',
          failTextEn: 'Exceeds USP <1111> TAMC Limit — quarantine batch and escalate investigation',
          standardRef: 'USP <61> / <1111> Acceptance Criteria',
        },
      },
    },
  ],

  generic_laminar_flow_cabinet: [
    {
      id: 'mb_laf_velocity_dev',
      titleAr: 'انحراف سرعة التدفق الصفائحي Grade A عن المعيار 0.45 m/s',
      titleEn: 'EU GMP Annex 1 Grade A Laminar Velocity Uniformity (%)',
      compendialRef: 'EU GMP Annex 1 / ISO 14644',
      summaryAr: 'تحسب نسبة انحراف سرعة هواء HEPA H14 عن القيمة الاسمية 0.45 m/s (التسامح الأقصى ±20%).',
      summaryEn: 'Computes percentage airflow velocity deviation against the 0.45 m/s EU GMP Grade A nominal setpoint (limit <= 20%).',
      lhs: [{ type: 'var', id: 'dev_pct', symbol: '|Δv|%' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'v_meas', symbol: 'v', sub: 'meas' },
            { type: 'op', value: '−' },
            { type: 'num', value: '0.45' },
          ],
          den: [{ type: 'num', value: '0.45' }],
        },
        { type: 'op', value: '·' },
        { type: 'num', value: '100' },
      ],
      variables: [
        {
          id: 'v_meas',
          symbol: 'v',
          sub: 'meas',
          nameAr: 'سرعة التدفق المقاسة بالمقياس الحراري',
          nameEn: 'Measured Face Velocity',
          unit: 'm/s',
          scientificMeaningAr: 'القراءة عبر مقياس Anemometer على بعد 15–30 سم أسفل فلتر HEPA',
          scientificMeaningEn: 'Hot-wire anemometer reading 15–30 cm downstream of HEPA face',
          impactOnResultAr: 'تحت 0.36 m/s تدخل الملوثات؛ فوق 0.54 m/s تتشكل دوامات مرتدة',
          impactOnResultEn: 'Below 0.36 m/s allows ingress; above 0.54 m/s creates turbulent bounce-back',
          isControllable: true,
          defaultValue: 0.45,
          min: 0.25,
          max: 0.65,
          step: 0.01,
        },
      ],
      calculator: {
        resultSymbol: '|Δv|',
        resultLabelAr: 'الانحراف عن 0.45 m/s (الحد القانوني ±20%)',
        resultLabelEn: 'Grade A Velocity Deviation (Annex 1 Spec <= 20%)',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'mb_laf_hepa_velocity',
        gaugeMin: 0,
        gaugeMax: 45,
        passRule: {
          type: 'lte',
          max: 20.0,
          passTextAr: 'تدفق صفائحي مستقر (0.36 – 0.54 m/s) يحمي منطقة Grade A من الدوامات',
          passTextEn: 'EU GMP Annex 1 Grade A Velocity Pass (0.36–0.54 m/s Laminar)',
          failTextAr: 'خروج عن ±20% — يمنع العمل العقيم حتى تبديل الفلتر الأولي أو ضبط المروحة',
          failTextEn: 'Fail (>20% drift) — halt aseptic assays until HEPA blower/pre-filter serviced',
          standardRef: 'EU GMP Annex 1 (0.45 m/s ± 20%)',
        },
      },
    },
  ],

  generic_membrane_filtration_manifold: [
    {
      id: 'mb_wfi_water_cfu',
      titleAr: 'معادلة تركيز بكتيريا المياه الدوائية بالترشيح الغشائي (CFU / 100 mL)',
      titleEn: 'Water for Injection (WFI) / Purified Water Membrane Count (USP <1231>)',
      compendialRef: 'USP <1231> / EP 0169',
      summaryAr: 'تحوّل عدد المستعمرات على غشاء 0.45 µm إلى التركيز القياسي لكل 100 mL لمراقبة WFI (الحد <= 10 CFU/100 mL).',
      summaryEn: 'Normalizes R2A 0.45 µm filter colony counts to CFU/100 mL for pharmaceutical Water for Injection release (Action Limit <= 10).',
      lhs: [{ type: 'var', id: 'wfi_cfu', symbol: 'CFU', sub: '100mL' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'col_count', symbol: 'N', sub: 'col' },
            { type: 'op', value: '·' },
            { type: 'num', value: '100' },
          ],
          den: [{ type: 'var', id: 'vol_filt', symbol: 'V', sub: 'mL' }],
        },
      ],
      variables: [
        {
          id: 'col_count',
          symbol: 'N',
          sub: 'col',
          nameAr: 'عدد المستعمرات على غشاء 0.45 µm',
          nameEn: 'Colonies on 47 mm Membrane',
          unit: 'CFU',
          scientificMeaningAr: 'المستعمرات النامية على وسط R2A بعد 5 أيام عند 30–35 °C',
          scientificMeaningEn: 'Colonies grown on R2A agar incubated 5 days at 30–35 °C',
          impactOnResultAr: 'تزيد التركيز لكل 100 mL طردياً',
          impactOnResultEn: 'Directly sets bioburden per 100 mL',
          isControllable: true,
          defaultValue: 3,
          min: 0,
          max: 50,
          step: 1,
        },
        {
          id: 'vol_filt',
          symbol: 'V',
          sub: 'mL',
          nameAr: 'حجم عينة الماء المرشّح',
          nameEn: 'Filtered Water Volume',
          unit: 'mL',
          scientificMeaningAr: 'حجم العينة الدستوري (القياسي لماء الحقن WFI هو 100–200 mL)',
          scientificMeaningEn: 'Sample volume drawn across 0.45 µm membrane (standard WFI >= 100 mL)',
          impactOnResultAr: 'ترشيح 200 mL يرفع حساسية الكشف للضعف',
          impactOnResultEn: 'Filtering 200 mL doubles detection sensitivity',
          isControllable: true,
          defaultValue: 100,
          min: 50,
          max: 500,
          step: 50,
        },
      ],
      calculator: {
        resultSymbol: 'WFI',
        resultSub: 'CFU/100mL',
        resultLabelAr: 'الحمل الميكروبي في 100 mL (حد WFI الدستوري <= 10 CFU/100 mL)',
        resultLabelEn: 'Normalized Water Count (WFI Action Limit <= 10 CFU/100 mL)',
        resultUnit: 'CFU/100mL',
        decimals: 1,
        formulaKey: 'mb_membrane_cfu_100ml',
        gaugeMin: 0,
        gaugeMax: 30,
        passRule: {
          type: 'lte',
          max: 10.0,
          passTextAr: 'مياه حقن WFI مطابقة لحد USP/EP (<= 10 CFU/100 mL وخالية من الممرضات)',
          passTextEn: 'WFI Bioburden Pass (<= 10 CFU/100 mL per USP <1231> / EP)',
          failTextAr: 'تجاوز حد الإجراء (> 10 CFU/100 mL) — تعقيم حلقة المياه وفحص البكتيريا الممرضة فوراً',
          failTextEn: 'Action Limit Excursion (> 10 CFU/100 mL) — sanitize WFI loop & identify isolates',
          standardRef: 'USP <1231> / EP Water for Injection',
        },
      },
    },
  ],

  generic_lal_endotoxin_reader: [
    {
      id: 'mb_lal_mvd',
      titleAr: 'معادلة حساب التخفيف الأقصى الصالح للذيفانات (MVD — USP <85>)',
      titleEn: 'Maximum Valid Dilution (MVD) for LAL Endotoxin Assay',
      compendialRef: 'USP <85> / EP 2.6.14',
      summaryAr: 'تحدد أعلى معامل تخفيف مسموح به للعينة للتغلب على تثبيط التفاعل دون فقدان القدرة على كشف حد الذيفان (EL).',
      summaryEn: 'Calculates the maximum dilution factor permitting interference removal while still detecting the compendial Endotoxin Limit at lysate sensitivity λ.',
      lhs: [{ type: 'var', id: 'mvd', symbol: 'MVD' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'el_limit', symbol: 'EL' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'conc_mg', symbol: 'C' },
          ],
          den: [{ type: 'var', id: 'lambda_sens', symbol: 'λ' }],
        },
      ],
      variables: [
        {
          id: 'el_limit',
          symbol: 'EL',
          nameAr: 'الحد الدستوري للذيفان (0.25 لماء WFI)',
          nameEn: 'Endotoxin Limit (EL)',
          unit: 'EU/mL or mg',
          scientificMeaningAr: 'أعلى ذيفان مسموح في الحقنة أو WFI (K/M)',
          scientificMeaningEn: 'Compendial endotoxin threshold (e.g., 0.25 EU/mL for WFI)',
          impactOnResultAr: 'تزيد MVD طردياً كلما ارتفع الحد المسموح',
          impactOnResultEn: 'Larger EL expands permissible dilution range',
          isControllable: true,
          defaultValue: 0.25,
          min: 0.05,
          max: 5.0,
          step: 0.05,
        },
        {
          id: 'conc_mg',
          symbol: 'C',
          nameAr: 'تركيز المحلول الدوائي (1 لـ WFI)',
          nameEn: 'Product Concentration',
          unit: 'mg/mL',
          scientificMeaningAr: 'تركيز المادة الفعالة في العينة الأم قبل التخفيف',
          scientificMeaningEn: 'Active solution concentration (use 1.0 when EL is in EU/mL)',
          impactOnResultAr: 'التركيز الأعلى يمنح مدى تخفيف أوسع لإزالة التثبيط',
          impactOnResultEn: 'Higher API concentration enables greater interference dilution',
          isControllable: true,
          defaultValue: 1.0,
          min: 0.5,
          max: 50.0,
          step: 0.5,
        },
        {
          id: 'lambda_sens',
          symbol: 'λ',
          nameAr: 'حساسية كاشف LAL المستخدم (λ)',
          nameEn: 'Lysate Sensitivity (λ)',
          unit: 'EU/mL',
          scientificMeaningAr: 'أدنى تركيز قياسي على منحنى المعايرة (مثلاً 0.005 أو 0.001)',
          scientificMeaningEn: 'Lowest standard concentration on kinetic CSE curve',
          impactOnResultAr: 'رفع الحساسية (تصغير λ) يضاعف قيمة MVD المتاحة',
          impactOnResultEn: 'Lower λ sharply increases available MVD window',
          isControllable: true,
          defaultValue: 0.005,
          min: 0.001,
          max: 0.05,
          step: 0.001,
        },
      ],
      calculator: {
        resultSymbol: 'MVD',
        resultLabelAr: 'معامل التخفيف الأقصى الصالح (MVD)',
        resultLabelEn: 'Maximum Valid Dilution Factor (Must >= 1x)',
        resultUnit: 'x',
        decimals: 0,
        formulaKey: 'mb_lal_mvd_calc',
        gaugeMin: 1,
        gaugeMax: 200,
        passRule: {
          type: 'gte',
          min: 10,
          passTextAr: 'هامش تخفيف مريح (MVD >= 10x) يكفي لإزالة تثبيط العينة مع حفظ الحساسية',
          passTextEn: 'Robust MVD Window (>= 10x) for PPC Recovery & Interference Elimination',
          failTextAr: 'MVD ضيق (< 10x) — استخدم كاشف LAL/rFC أعلى حساسية (λ = 0.001 EU/mL)',
          failTextEn: 'Tight MVD (< 10x) — switch to higher sensitivity lysate (0.001 EU/mL)',
          standardRef: 'USP <85> Bacterial Endotoxins MVD Rule',
        },
      },
    },
  ],

  generic_steritest_pump: [
    {
      id: 'mb_steri_rinse',
      titleAr: 'نسبة شطف المضادات والمواد الحافظة في نظام Steritest (USP <71>)',
      titleEn: 'Closed Canister Membrane Rinse-to-Sample Ratio (USP <71>)',
      compendialRef: 'USP <71> / EP 2.6.1',
      summaryAr: 'تحسب نسبة الحجم الكلي لمحلول الشطف Fluid A/D إلى حجم العينة المفلتر لضمان غسل بقايا المضادات الحيوية (الحد >= 3x، الأقصى <= 5x100 mL).',
      summaryEn: 'Verifies total sterile rinse volume relative to filtered sample per canister to wash away bacteriostatic residues without stressing trapped spores.',
      lhs: [{ type: 'var', id: 'r_ratio', symbol: 'R', sub: 'wash' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'n_rinses', symbol: 'N', sub: 'wash' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'v_wash', symbol: 'V', sub: 'wash' },
          ],
          den: [{ type: 'var', id: 'v_samp', symbol: 'V', sub: 'samp' }],
        },
      ],
      variables: [
        {
          id: 'n_rinses',
          symbol: 'N',
          sub: 'wash',
          nameAr: 'عدد دورات الشطف بـ Fluid A/D',
          nameEn: 'Rinse Cycles',
          unit: 'cycles',
          scientificMeaningAr: 'عادة 3 إلى 5 دورات شطف لكل عبوة مغلقة (الحد الدستوري الأقصى 5x100 mL)',
          scientificMeaningEn: 'Number of sterile Fluid A/D rinses (USP <71> cap = 5 cycles)',
          impactOnResultAr: 'تزيد كفاءة إزالة المضادات الحيوية والمواد الحافظة',
          impactOnResultEn: 'Elevates removal of residual antibiotics from PVDF filter',
          isControllable: true,
          defaultValue: 3,
          min: 1,
          max: 5,
          step: 1,
        },
        {
          id: 'v_wash',
          symbol: 'V',
          sub: 'wash',
          nameAr: 'حجم الشطفة الواحدة',
          nameEn: 'Volume per Rinse',
          unit: 'mL',
          scientificMeaningAr: 'الحجم القياسي للشطفة الواحدة في Steritest هو 100 mL',
          scientificMeaningEn: 'Standard aliquot volume per rinse (100 mL nominal)',
          impactOnResultAr: 'الشطف الكافي يمنع البكتيريا من الاختباء أو التثبط بالوسط',
          impactOnResultEn: 'Full 100 mL flush cleans canister walls and membrane pores',
          isControllable: true,
          defaultValue: 100,
          min: 50,
          max: 100,
          step: 25,
        },
        {
          id: 'v_samp',
          symbol: 'V',
          sub: 'samp',
          nameAr: 'حجم العينة المرشح لكل عبوة',
          nameEn: 'Sample Volume / Canister',
          unit: 'mL',
          scientificMeaningAr: 'إجمالي حجم الأمبولات المحقونة في العبوة الواحدة',
          scientificMeaningEn: 'Cumulative drug volume filtered across single canister',
          impactOnResultAr: 'العينات الأكبر تتطلب دورات شطف أكثر حتى 5 × 100 mL',
          impactOnResultEn: 'Larger sample volumes require higher wash count (up to 5x100 mL)',
          isControllable: true,
          defaultValue: 100,
          min: 20,
          max: 250,
          step: 20,
        },
      ],
      calculator: {
        resultSymbol: 'R',
        resultSub: 'wash',
        resultLabelAr: 'معامل كفاءة الشطف (الهدف الدستوري >= 3.0x)',
        resultLabelEn: 'Membrane Wash Efficiency Ratio (Target >= 3.0x)',
        resultUnit: 'x',
        decimals: 1,
        formulaKey: 'mb_steritest_rinse_ratio',
        gaugeMin: 0.5,
        gaugeMax: 8,
        passRule: {
          type: 'gte',
          min: 3.0,
          passTextAr: 'شطف كافٍ (3–5x) لتفادي تثبيط النمو واجتياز اختبار Bacteriostasis/Fungistasis',
          passTextEn: 'Sufficient Steritest Rinse Ratio (>= 3.0x) Passing B/F Suitability',
          failTextAr: 'شطف غير كافٍ (< 3.0x) — زِد دورات الشطف بـ Fluid A/D حتى 3–5 دورات',
          failTextEn: 'Insufficient Rinse (<3.0x) — increase Fluid A/D washes (up to 5x100 mL)',
          standardRef: 'USP <71> Sterility Testing Membrane Rinse',
        },
      },
    },
  ],

  generic_airborne_particle_counter: [
    {
      id: 'mb_apc_concentration',
      titleAr: 'التركيز القياسي للجسيمات الهوائية غير الحية (Particles / m³)',
      titleEn: 'Normalized Cleanroom Airborne Particle Count (ISO 14644-1 / Annex 1)',
      compendialRef: 'EU GMP Annex 1 / ISO 14644-1',
      summaryAr: 'يحسب عدد الجسيمات ≥0.5 µm في المتر المكعب الواحد من الهواء؛ الحد الدستوري لمنطقة Grade A هو ≤3,520 particles/m³.',
      summaryEn: 'Normalizes raw laser scattering counts across sampled air volume to particles per cubic meter against Grade A limit (<= 3,520/m³).',
      lhs: [{ type: 'var', id: 'c_p', symbol: 'C', sub: 'm3' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'raw_cnt', symbol: 'N', sub: 'raw' },
            { type: 'op', value: '·' },
            { type: 'num', value: '1000' },
          ],
          den: [{ type: 'var', id: 'v_air_l', symbol: 'V', sub: 'L' }],
        },
      ],
      variables: [
        {
          id: 'raw_cnt',
          symbol: 'N',
          sub: 'raw',
          nameAr: 'العدد الخام للجسيمات ≥0.5 µm',
          nameEn: 'Raw >= 0.5 um Counts',
          unit: 'counts',
          scientificMeaningAr: 'إجمالي النبضات المسجلة أثناء مدة السحب في الغرفة النظيفة',
          scientificMeaningEn: 'Total >= 0.5 um laser scattering pulses accumulated',
          impactOnResultAr: 'يرتفع بتسرب الهواء غير المرشح أو حركة المشغل السريعة',
          impactOnResultEn: 'Rises with HEPA breach or turbulent operator motion',
          isControllable: true,
          defaultValue: 42,
          min: 0,
          max: 5000,
          step: 10,
        },
        {
          id: 'v_air_l',
          symbol: 'V',
          sub: 'L',
          nameAr: 'حجم الهواء المسحوب',
          nameEn: 'Sampled Air Volume',
          unit: 'L',
          scientificMeaningAr: 'الحجم القياسي الكامل لكل موقع Grade A هو 1,000 لتر (1 m³)',
          scientificMeaningEn: 'Annex 1 standard sample volume per location (1,000 L = 1 m³)',
          impactOnResultAr: 'السحب الأقل يرفع حساسية التذبذب الإحصائي',
          impactOnResultEn: 'Larger sample volumes lower statistical variance',
          isControllable: true,
          defaultValue: 1000,
          min: 100,
          max: 1000,
          step: 100,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'm3',
        resultLabelAr: 'تركيز الجسيمات ≥0.5 µm (حد Grade A <= 3,520)',
        resultLabelEn: 'Particle Concentration (Grade A <= 3,520 / m³)',
        resultUnit: '/m³',
        decimals: 0,
        formulaKey: 'mb_apc_particles_m3',
        gaugeMin: 0,
        gaugeMax: 6000,
        passRule: {
          type: 'lte',
          max: 3520,
          passTextAr: 'مطابق لتصنيف Grade A / ISO 5 (<= 3,520 particles/m³)',
          passTextEn: 'Compliant with EU GMP Annex 1 Grade A (<= 3,520/m³)',
          failTextAr: 'تجاوز حد Grade A (> 3,520/m³) — افحص فلتر HEPA وضغط العقامة',
          failTextEn: 'Exceeds Grade A Limit (> 3,520/m³) — Inspect HEPA & Airlock ΔP',
          standardRef: 'EU GMP Annex 1 Grade A Cleanroom Limit',
        },
      },
    },
  ],

  generic_microbial_air_sampler: [
    {
      id: 'mb_mas_feller_cfu',
      titleAr: 'التصحيح الإحصائي للعدّ الهوائي الميكروبي بمعادلة Feller (CFU / m³)',
      titleEn: 'Feller Positive-Hole Corrected Airborne Viable Count (USP <1116>)',
      compendialRef: 'ISO 14698 / USP <1116> / Annex 1',
      summaryAr: 'يصحّح احتمال مرور أكثر من ميكروب عبر نفس الثقب من ثقوب الرأس الـ 300 ثم ينسب النتيجة إلى المتر المكعب (حد Grade B <= 10 CFU/m³).',
      summaryEn: 'Corrects raw colony counts on a 300-hole impaction sieve for coincident multi-hits and normalizes to CFU/m³.',
      lhs: [{ type: 'var', id: 'cfu_m3', symbol: 'CFU', sub: 'm3' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'n_holes', symbol: 'N', sub: 'holes' },
            { type: 'op', value: '·' },
            { type: 'func', name: 'ln', arg: [{ type: 'frac', num: [{ type: 'var', id: 'n_holes', symbol: 'N' }], den: [{ type: 'var', id: 'n_holes', symbol: 'N' }, { type: 'op', value: '−' }, { type: 'var', id: 'r_col', symbol: 'r' }] }] },
            { type: 'op', value: '·' },
            { type: 'num', value: '1000' },
          ],
          den: [{ type: 'var', id: 'v_liters', symbol: 'V', sub: 'L' }],
        },
      ],
      variables: [
        {
          id: 'r_col',
          symbol: 'r',
          nameAr: 'المستعمرات المعدودة على الطبق',
          nameEn: 'Raw Colonies (r)',
          unit: 'CFU',
          scientificMeaningAr: 'عدد المستعمرات النامية على طبق TSA 90 مم بعد التحضين',
          scientificMeaningEn: 'Visible colonies counted on impacted 90 mm TSA agar plate',
          impactOnResultAr: 'تزيد غير خطياً بمعادلة Feller فوق 15 مستعمرة',
          impactOnResultEn: 'Scales supra-linearly via Feller correction above 15 CFU',
          isControllable: true,
          defaultValue: 4,
          min: 0,
          max: 150,
          step: 1,
        },
        {
          id: 'n_holes',
          symbol: 'N',
          sub: 'holes',
          nameAr: 'عدد ثقوب رأس السحب المثقّب',
          nameEn: 'Sieve Holes (N)',
          unit: 'holes',
          scientificMeaningAr: 'العدد التصميمي للثقوب في رأس الفولاذ 316L (عادة 300 ثقب)',
          scientificMeaningEn: 'Total precision apertures in autoclaved 316L head (typically 300)',
          impactOnResultAr: 'رؤوس أكثر ثقوباً تقلل التطابق المتعدد',
          impactOnResultEn: 'More apertures decrease coincidence loss',
          isControllable: true,
          defaultValue: 300,
          min: 200,
          max: 400,
          step: 50,
        },
        {
          id: 'v_liters',
          symbol: 'V',
          sub: 'L',
          nameAr: 'حجم الهواء المسحوب',
          nameEn: 'Air Volume Sampled',
          unit: 'L',
          scientificMeaningAr: '1,000 لتر = 1.0 m³ (10 دقائق بمعدل 100 L/min)',
          scientificMeaningEn: '1,000 L = 1.0 m³ standard Annex 1 sample',
          impactOnResultAr: 'يقسم النتيجة للحصول على التركيز لكل متر مكعب',
          impactOnResultEn: 'Normalizes corrected colonies per cubic meter',
          isControllable: true,
          defaultValue: 1000,
          min: 250,
          max: 2000,
          step: 250,
        },
      ],
      calculator: {
        resultSymbol: 'CFU',
        resultSub: 'm3',
        resultLabelAr: 'الحمل الميكروبي المصحح (حد Grade B <= 10 CFU/m³)',
        resultLabelEn: 'Feller-Corrected Viable Air (Grade B <= 10 CFU/m³)',
        resultUnit: 'CFU/m³',
        decimals: 1,
        formulaKey: 'mb_air_sampler_feller',
        gaugeMin: 0,
        gaugeMax: 50,
        passRule: {
          type: 'lte',
          max: 10.0,
          passTextAr: 'مطابق لحدود الغرفة البيضاء Grade B (<= 10 CFU/m³) — ويجب 0 في Grade A',
          passTextEn: 'Within Grade B Limit (<= 10 CFU/m³); Grade A requires < 1 CFU/m³',
          failTextAr: 'تجاوز حد Grade B (> 10 CFU/m³) — تطهير شامل بمبيد أبواغ وإعادة تحقق',
          failTextEn: 'Exceeds Grade B Limit (> 10 CFU/m³) — Sporicidal Decontamination Required',
          standardRef: 'EU GMP Annex 1 Viable Air Limit',
        },
      },
    },
  ],

  generic_bi_auto_reader: [
    {
      id: 'mb_bi_slr',
      titleAr: 'معدل الاختزال اللوغاريتمي لأبواغ Geobacillus (Spore Log Reduction)',
      titleEn: 'Geobacillus stearothermophilus Spore Log Reduction (USP <1229.5>)',
      compendialRef: 'USP <1229.5> / ISO 11138-3',
      summaryAr: 'يحسب عدد الدورات اللوغاريتمية لقتل الأبواغ الحرارية بنسبة قيمة الفتك F₀ إلى قيمة المقاومة الحرارية D₁₂₁ (الحد الأدنى >= 6.0-Log لقتل 10⁶ بوغ).',
      summaryEn: 'Computes achieved Spore Log Reduction (SLR = F₀ / D₁₂₁) guaranteeing >= 6-log destruction of 10⁶ Geobacillus spores.',
      lhs: [{ type: 'var', id: 'slr', symbol: 'SLR' }],
      rhs: [
        {
          type: 'frac',
          num: [{ type: 'var', id: 'f0_deliv', symbol: 'F', sub: '0' }],
          den: [{ type: 'var', id: 'd_121', symbol: 'D', sub: '121' }],
        },
      ],
      variables: [
        {
          id: 'f0_deliv',
          symbol: 'F',
          sub: '0',
          nameAr: 'قيمة الفتك الحراري المحققة F₀',
          nameEn: 'Delivered Lethality F0',
          unit: 'min',
          scientificMeaningAr: 'مكافئ زمن التعقيم عند 121.1 °C الموثق من مجس الحمل',
          scientificMeaningEn: 'Integrated 121.1 °C equivalent sterilization lethality minutes',
          impactOnResultAr: 'تزيد الاختزال اللوغاريتمي للأبواغ طردياً',
          impactOnResultEn: 'Directly scales spore kill log reduction',
          isControllable: true,
          defaultValue: 15.0,
          min: 5.0,
          max: 30.0,
          step: 1.0,
        },
        {
          id: 'd_121',
          symbol: 'D',
          sub: '121',
          nameAr: 'قيمة المقاومة الحرارية للبوغ D₁₂₁',
          nameEn: 'Spore D121 Value',
          unit: 'min',
          scientificMeaningAr: 'الزمن اللازم لقتل 90% (1-Log) من أبواغ Geobacillus (عادة 1.5–2.2 min)',
          scientificMeaningEn: 'Time at 121.1 °C to reduce G. stearothermophilus population by 90%',
          impactOnResultAr: 'الأبواغ الأعلى مقاومة تتطلب F₀ أكبر',
          impactOnResultEn: 'Higher D-value lots demand longer sterilization hold',
          isControllable: true,
          defaultValue: 1.8,
          min: 1.0,
          max: 3.0,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: 'SLR',
        resultLabelAr: 'الاختزال اللوغاريتمي للأبواغ (الحد الدستوري >= 6.0 Log)',
        resultLabelEn: 'Spore Log Reduction (Target >= 6.0 Log)',
        resultUnit: 'Log10',
        decimals: 1,
        formulaKey: 'mb_bi_spore_log_kill',
        gaugeMin: 0,
        gaugeMax: 15,
        passRule: {
          type: 'gte',
          min: 6.0,
          passTextAr: 'تحقق >= 6.0-Log: قتل كامل لأمبولة Geobacillus (10⁶ CFU) بنجاح',
          passTextEn: '>= 6.0-Log Achieved: Complete G. stearothermophilus BI Kill Verified',
          failTextAr: 'اختزال < 6.0-Log — خطر بقاء أبواغ حية وإعطاء قراءة موجبة في القارئ',
          failTextEn: 'SLR < 6.0-Log — Insufficient Overkill Risking Positive BI Alert',
          standardRef: 'USP <1229.5> Overkill Cycle Requirement',
        },
      },
    },
  ],

  generic_media_preparator_pourer: [
    {
      id: 'mb_mp_agar_depth',
      titleAr: 'حساب سماكة طبقة الآغار داخل طبق بتري القياسي (mm)',
      titleEn: 'Dispensed Petri Dish Agar Bed Thickness (USP <61> / ISO 11133)',
      compendialRef: 'ISO 11133 / USP <61>',
      summaryAr: 'يحسب سمك طبقة الآغار بالمليمتر انطلاقاً من حجم الصب المبرمج وقطر الطبق (المدى الأمثل 2.5 – 4.5 mm لمنع الجفاف وتساوي الانتشار).',
      summaryEn: 'Computes solidified agar depth from dispensed fill volume and Petri dish diameter (target 2.5 – 4.5 mm).',
      lhs: [{ type: 'var', id: 'h_mm', symbol: 'h', sub: 'agar' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'num', value: '4000' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'v_agar', symbol: 'V', sub: 'fill' },
          ],
          den: [
            { type: 'num', value: 'π' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'd_plate', symbol: 'D', sup: '2' },
          ],
        },
      ],
      variables: [
        {
          id: 'v_agar',
          symbol: 'V',
          sub: 'fill',
          nameAr: 'حجم صب الآغار للطبق',
          nameEn: 'Dispensed Volume',
          unit: 'mL',
          scientificMeaningAr: 'الحجم القياسي 15–20 mL لأطباق 90 mm (و 25 mL لسحب الهواء)',
          scientificMeaningEn: 'Standard 15–20 mL fill per 90 mm dish (25 mL for air sampling)',
          impactOnResultAr: 'يرفع سماكة الآغار ومقاومته للجفاف خلال 5–7 أيام تحضين',
          impactOnResultEn: 'Increases moisture reserve across 5–7 day incubations',
          isControllable: true,
          defaultValue: 18.0,
          min: 10.0,
          max: 30.0,
          step: 1.0,
        },
        {
          id: 'd_plate',
          symbol: 'D',
          nameAr: 'القطر الداخلي لطبق بتري',
          nameEn: 'Dish Diameter',
          unit: 'mm',
          scientificMeaningAr: 'القطر الداخلي الفعلي لطبق 90 mm هو غالباً 85–90 mm',
          scientificMeaningEn: 'Internal agar bed diameter (85–90 mm standard)',
          impactOnResultAr: 'الأطباق الأوسع تتطلب حجماً أكبر للحفاظ على نفس السمك',
          impactOnResultEn: 'Wider plates dilute bed thickness by D^2',
          isControllable: true,
          defaultValue: 90,
          min: 55,
          max: 100,
          step: 5,
        },
      ],
      calculator: {
        resultSymbol: 'h',
        resultSub: 'agar',
        resultLabelAr: 'سمك طبقة الآغار (المدى الدستوري 2.5 – 4.5 mm)',
        resultLabelEn: 'Solidified Agar Depth (Optimal 2.5 – 4.5 mm)',
        resultUnit: 'mm',
        decimals: 2,
        formulaKey: 'mb_plate_agar_thickness',
        gaugeMin: 1.0,
        gaugeMax: 6.0,
        passRule: {
          type: 'range',
          min: 2.5,
          max: 4.5,
          passTextAr: 'سماكة قياسية مثالية (2.5–4.5 mm) تمنع تشقق الآغار أثناء التحضين',
          passTextEn: 'Optimal Agar Bed Depth (2.5–4.5 mm) Preventing Desiccation',
          failTextAr: 'خارج السماكة المثالية — عدّل جرعة المضخة التمعجية (16–22 mL لطبق 90 mm)',
          failTextEn: 'Out of Optimal Depth — Adjust Peristaltic Volume (16–22 mL)',
          standardRef: 'ISO 11133 Culture Media Pouring Guide',
        },
      },
    },
  ],

  generic_stomacher_homogenizer: [
    {
      id: 'mb_st_dilution_factor',
      titleAr: 'معامل التخفيف الأولي للمعلق المتجانس في الـ Stomacher (ISO 7218)',
      titleEn: 'Primary Homogenate Dilution Ratio Inside Stomacher Bag (ISO 7218 / USP <61>)',
      compendialRef: 'ISO 7218 / USP <61>',
      summaryAr: 'يحسب معامل التخفيف الأولي D₁ من كتلة العينة الموزونة وحجم المذيب المعادل المضاف (القاعدة القياسية 10.0x أي 1:10).',
      summaryEn: 'Verifies exact 10.0x (1:10) initial microbial suspension dilution inside sterile Stomacher filter bags.',
      lhs: [{ type: 'var', id: 'df_1', symbol: 'DF', sub: '1' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'm_samp', symbol: 'm', sub: 's' },
            { type: 'op', value: '+' },
            { type: 'var', id: 'v_dil', symbol: 'V', sub: 'dil' },
          ],
          den: [{ type: 'var', id: 'm_samp', symbol: 'm', sub: 's' }],
        },
      ],
      variables: [
        {
          id: 'm_samp',
          symbol: 'm',
          sub: 's',
          nameAr: 'كتلة العينة في الكيس المعقم',
          nameEn: 'Sample Mass',
          unit: 'g',
          scientificMeaningAr: '10.0 g للمنتجات الدوائية (USP <61>) أو 25.0 g للأغذية (ISO 7218)',
          scientificMeaningEn: '10.0 g (Pharma USP <61>) or 25.0 g (Food ISO 7218)',
          impactOnResultAr: 'تتناسب طردياً مع حجم المذيب المطلوب للحفاظ على 1:10',
          impactOnResultEn: 'Determines exact sterile diluent mass/volume required',
          isControllable: true,
          defaultValue: 10.0,
          min: 5.0,
          max: 50.0,
          step: 5.0,
        },
        {
          id: 'v_dil',
          symbol: 'V',
          sub: 'dil',
          nameAr: 'حجم محلول الببتون/المعادل المضاف',
          nameEn: 'Sterile Diluent Volume',
          unit: 'mL',
          scientificMeaningAr: '90 mL مقابل 10 g أو 225 mL مقابل 25 g لتحقيق تخفيف عشري 1:10',
          scientificMeaningEn: '90 mL per 10 g or 225 mL per 25 g for decimal 1:10 dilution',
          impactOnResultAr: 'يحدد تركيز الرشاحة النهائية قبل الزرع',
          impactOnResultEn: 'Sets decimal factor for downstream CFU/g calculation',
          isControllable: true,
          defaultValue: 90.0,
          min: 45.0,
          max: 450.0,
          step: 45.0,
        },
      ],
      calculator: {
        resultSymbol: 'DF',
        resultSub: '1',
        resultLabelAr: 'معامل التخفيف الأولي (المعياري = 10.0x)',
        resultLabelEn: 'Initial Suspension Dilution Factor (Standard = 10.0x)',
        resultUnit: 'x',
        decimals: 1,
        formulaKey: 'mb_stomacher_dilution',
        gaugeMin: 5,
        gaugeMax: 20,
        passRule: {
          type: 'range',
          min: 9.5,
          max: 10.5,
          passTextAr: 'تخفيف عشري قياسي دقيق 1:10 (10.0x) مطابق لـ ISO 7218 و USP <61>',
          passTextEn: 'Exact 1:10 Decimal Suspension (10.0x) per ISO 7218 & USP <61>',
          failTextAr: 'خارج نسبة 1:10 القياسية — صحّح حجم المذيب لتحقيق (m_s + V_dil) / m_s = 10',
          failTextEn: 'Off 1:10 Decimal Ratio — Adjust Sterile Diluent Volume',
          standardRef: 'ISO 7218 / USP <61> Initial Suspension Rule',
        },
      },
    },
  ],

  generic_biological_microscope: [
    {
      id: 'mb_mic_abbe_limit',
      titleAr: 'معادلة آبي للحد التحليلي البصري للمجهر (Abbe Diffraction Limit d)',
      titleEn: 'Abbe Optical Resolution Limit for 1000× Oil Immersion (USP <1113>)',
      compendialRef: 'USP <1113> / ISO 7218 Optics',
      summaryAr: 'يحسب أصغر مسافة قابلة للتمييز (µm) بين خليتين بالاعتماد على طول الموجة λ ومجموع الفتحتين العدديتين للعدسة الشيئية والمكثف.',
      summaryEn: 'Computes minimum resolvable lateral detail (µm) from illumination wavelength and objective + condenser Numerical Apertures.',
      lhs: [{ type: 'var', id: 'd_res', symbol: 'd', sub: 'min' }],
      rhs: [
        {
          type: 'frac',
          num: [{ type: 'var', id: 'lambda_nm', symbol: 'λ' }],
          den: [
            { type: 'var', id: 'na_obj', symbol: 'NA', sub: 'obj' },
            { type: 'op', value: '+' },
            { type: 'var', id: 'na_cond', symbol: 'NA', sub: 'cond' },
          ],
        },
      ],
      variables: [
        {
          id: 'lambda_nm',
          symbol: 'λ',
          nameAr: 'طول موجة الإضاءة LED',
          nameEn: 'Illumination Wavelength',
          unit: 'nm',
          scientificMeaningAr: 'منتصف الطيف المرئي (550 nm أخضر-أبيض) يحقق التوازن البصري للعين',
          scientificMeaningEn: 'Visible band center wavelength (550 nm)',
          impactOnResultAr: 'الأطوال الأقصر ترفع الدقة ولكن بحدود الطيف المرئي',
          impactOnResultEn: 'Shorter wavelengths improve diffraction resolution',
          isControllable: true,
          defaultValue: 550,
          min: 450,
          max: 650,
          step: 25,
        },
        {
          id: 'na_obj',
          symbol: 'NA',
          sub: 'obj',
          nameAr: 'الفتحة العددية للعدسة الشيئية',
          nameEn: 'Objective N.A.',
          unit: 'N.A.',
          scientificMeaningAr: '0.65 للعدسة الجافة 40× و 1.25 لعدسة الزيت 100× المغمور',
          scientificMeaningEn: '0.65 dry (40x) vs. 1.25 oil immersion (100x)',
          impactOnResultAr: 'الزيت nD=1.515 هو ما يسمح ببلوغ N.A. > 1.0',
          impactOnResultEn: 'Immersion oil unlocks N.A. > 1.0 to resolve sub-micron cocci',
          isControllable: true,
          defaultValue: 1.25,
          min: 0.25,
          max: 1.40,
          step: 0.05,
        },
        {
          id: 'na_cond',
          symbol: 'NA',
          sub: 'cond',
          nameAr: 'الفتحة العددية لمكثف Abbe',
          nameEn: 'Condenser N.A.',
          unit: 'N.A.',
          scientificMeaningAr: 'أقصى فتحة للمكثف المضبوط على الزيت هي 1.25 (أو 0.90 جاف)',
          scientificMeaningEn: 'Abbe condenser diaphragm setting (0.90 dry / 1.25 oiled)',
          impactOnResultAr: 'تُضبط لمطابقة فتحة العدسة الشيئية دون وهج',
          impactOnResultEn: 'Balances contrast against full numerical diffraction limit',
          isControllable: true,
          defaultValue: 1.25,
          min: 0.40,
          max: 1.25,
          step: 0.05,
        },
      ],
      calculator: {
        resultSymbol: 'd',
        resultSub: 'min',
        resultLabelAr: 'أصغر تفصيل مميز بالعدسة (الهدف للـ 1000× زيت <= 0.30 µm)',
        resultLabelEn: 'Abbe Spatial Resolution Limit (Target <= 0.30 µm)',
        resultUnit: 'µm',
        decimals: 2,
        formulaKey: 'mb_abbe_resolution',
        gaugeMin: 0.15,
        gaugeMax: 0.80,
        passRule: {
          type: 'lte',
          max: 0.30,
          passTextAr: 'وضوح دون الميكرون (<= 0.30 µm) يميز المكورات والعصيات وصبغة غرام بدقة',
          passTextEn: 'Sub-Micron Resolution (<= 0.30 µm) Ideal for Gram Stain Bacterial ID',
          failTextAr: 'دقة منخفضة (> 0.30 µm) — استخدم عدسة 100× مع زيت الغمر nD=1.515',
          failTextEn: 'Insufficient Resolution (> 0.30 µm) — Switch to 100x Oil Objective',
          standardRef: 'USP <1113> Optical Microscopy Criteria',
        },
      },
    },
  ],

  generic_microbial_id_system: [
    {
      id: 'mb_id_mcfarland_density',
      titleAr: 'تحويل قراءة عكورة مكفرلاند إلى تركيز خلايا اللقاح البكتيري (CFU/mL)',
      titleEn: 'McFarland Turbidity to Inoculum Cell Density (USP <1113> / VITEK)',
      compendialRef: 'USP <1113> / CLSI M07',
      summaryAr: 'يحسب التركيز البكتيري التقريبي (× 10⁸ CFU/mL) من قراءة مقياس مكفرلاند؛ المدى المعتمد لبطاقات GN/GP هو 0.50–0.63 McF (1.5–1.9 × 10⁸ CFU/mL).',
      summaryEn: 'Converts optical 580 nm McFarland units into suspended bacterial cell density (target VITEK GN/GP window: 1.50 – 1.89 × 10^8 CFU/mL).',
      lhs: [{ type: 'var', id: 'cfu_e8', symbol: 'C', sub: 'cells' }],
      rhs: [
        { type: 'var', id: 'mcf_val', symbol: 'McF' },
        { type: 'op', value: '·' },
        { type: 'var', id: 'scale_e8', symbol: 'k', sub: 'std' },
      ],
      variables: [
        {
          id: 'mcf_val',
          symbol: 'McF',
          nameAr: 'قراءة مقياس مكفرلاند',
          nameEn: 'Measured McFarland',
          unit: 'McF',
          scientificMeaningAr: 'المدى الدقيق لبطاقات البكتيريا الهوائية 0.50–0.63 McFarland',
          scientificMeaningEn: 'VITEK/AST required suspension range: 0.50–0.63 McF',
          impactOnResultAr: 'يزيد عدد الخلايا المحقونة في الآبار طردياً',
          impactOnResultEn: 'Controls enzymatic reaction speed across card wells',
          isControllable: true,
          defaultValue: 0.55,
          min: 0.20,
          max: 2.00,
          step: 0.05,
        },
        {
          id: 'scale_e8',
          symbol: 'k',
          sub: 'std',
          nameAr: 'معامل 1.0 McFarland المعياري',
          nameEn: 'McFarland Reference Factor',
          unit: '×10⁸/mL',
          scientificMeaningAr: 'كل 1.0 McF يعادل تقريباً 3.0 × 10⁸ CFU/mL للـ E. coli',
          scientificMeaningEn: '1.0 McFarland corresponds to ~3.0 × 10^8 CFU/mL',
          impactOnResultAr: 'ثابت معايرة ضوئية قياسي لعصيات غرام السالبة',
          impactOnResultEn: 'Standard turbidity conversion factor',
          isControllable: true,
          defaultValue: 3.0,
          min: 2.5,
          max: 3.5,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: 'C',
        resultSub: 'cells',
        resultLabelAr: 'كثافة المعلق البكتيري (المدى المعتمد 1.50 – 1.89 ×10⁸)',
        resultLabelEn: 'Inoculum Density (Target 1.50 – 1.89 ×10⁸ CFU/mL)',
        resultUnit: '×10⁸/mL',
        decimals: 2,
        formulaKey: 'mb_mcfarland_cfu',
        gaugeMin: 0.5,
        gaugeMax: 3.5,
        passRule: {
          type: 'range',
          min: 1.45,
          max: 1.95,
          passTextAr: 'عكورة قياسية مثالية (0.50–0.63 McF) تضمن أعلى دقة للتعريف الآلي',
          passTextEn: 'Optimal 0.50–0.63 McFarland Inoculum for Reliable Microbial ID',
          failTextAr: 'خارج نطاق مكفرلاند المثالي — أضف مستعمرة نقية أو خفف بمحلول 0.45% ملحي',
          failTextEn: 'Out of McFarland Spec — Adjust with Pure Colony or 0.45% Saline',
          standardRef: 'USP <1113> / Automated ID Inoculum Rule',
        },
      },
    },
  ],

  generic_anaerobic_chamber: [
    {
      id: 'mb_ana_po2_partial',
      titleAr: 'الضغط الجزئي للأوكسجين المتبقي داخل الحجرة/الوعاء اللاهوائي (pO₂ kPa)',
      titleEn: 'Residual Oxygen Partial Pressure Inside Anaerobic Chamber (USP <62>)',
      compendialRef: 'USP <62> / ISO 15213',
      summaryAr: 'يحسب الضغط الجزئي للأوكسجين pO₂ بالكيلوباسكال؛ لضمان اللاهوائية المطلقة لـ Clostridium يجب ألا يتجاوز O₂ نسبة 0.10% (pO₂ ≤ 0.10 kPa).',
      summaryEn: 'Calculates anoxic chamber O2 partial pressure; strict Clostridium growth requires <= 0.10% O2 (<= 0.10 kPa) so resazurin strips remain colorless.',
      lhs: [{ type: 'var', id: 'p_o2', symbol: 'p', sub: 'O2' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'o2_pct', symbol: '%O₂' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'p_atm', symbol: 'P', sub: 'atm' },
          ],
          den: [{ type: 'num', value: '100' }],
        },
      ],
      variables: [
        {
          id: 'o2_pct',
          symbol: '%O₂',
          nameAr: 'نسبة الأوكسجين المقاسة بالحجرة',
          nameEn: 'Residual % O2',
          unit: '%',
          scientificMeaningAr: 'مستوى الأوكسجين بعد كسح البلاديوم (< 0.10% في الوضع المثالي)',
          scientificMeaningEn: 'Post-catalyst residual oxygen fraction (< 0.10% ideal)',
          impactOnResultAr: 'أي تسرب في الحلقة المطاطية يرفع %O₂ ويقتل اللاهوائيات',
          impactOnResultEn: 'Gasket leaks elevate % O2 above anoxic toxicity threshold',
          isControllable: true,
          defaultValue: 0.05,
          min: 0.0,
          max: 1.0,
          step: 0.05,
        },
        {
          id: 'p_atm',
          symbol: 'P',
          sub: 'atm',
          nameAr: 'الضغط الجوي المحيط',
          nameEn: 'Barometric Pressure',
          unit: 'kPa',
          scientificMeaningAr: 'الضغط الجوي القياسي 101.3 kPa',
          scientificMeaningEn: 'Standard sea-level atmospheric pressure (101.3 kPa)',
          impactOnResultAr: 'يحوّل النسبة المئوية إلى ضغط جزئي فيزيائي',
          impactOnResultEn: 'Converts mole fraction into gas partial pressure',
          isControllable: true,
          defaultValue: 101.3,
          min: 95.0,
          max: 105.0,
          step: 1.0,
        },
      ],
      calculator: {
        resultSymbol: 'p',
        resultSub: 'O2',
        resultLabelAr: 'الضغط الجزئي للأوكسجين (حد اللاهوائية <= 0.10 kPa)',
        resultLabelEn: 'Residual O2 Partial Pressure (Anoxic Limit <= 0.10 kPa)',
        resultUnit: 'kPa',
        decimals: 3,
        formulaKey: 'mb_anaerobic_po2',
        gaugeMin: 0,
        gaugeMax: 0.5,
        passRule: {
          type: 'lte',
          max: 0.105,
          passTextAr: 'جو لاهوائي حقيقي (≤ 0.10% O₂ / شريط ريزازورين أبيض) لنمو Clostridium',
          passTextEn: 'True Anoxia Verified (<= 0.10% O2) — Safe for C. sporogenes Growth',
          failTextAr: 'تسرب أوكسجين (> 0.10 kPa) — افحص O-ring وجدّد محفز البلاديوم',
          failTextEn: 'Oxygen Ingress (> 0.10 kPa) — Inspect O-Ring & Reactivate Catalyst',
          standardRef: 'USP <62> Clostridia Anaerobic Standard',
        },
      },
    },
  ],

  generic_antibiotic_zone_reader: [
    {
      id: 'mb_azr_potency',
      titleAr: 'حساب الفعالية البيولوجية للمضاد الحيوي بطريقة الخطوط المتوازية (USP <81>)',
      titleEn: 'USP <81> Antibiotic Biological % Potency From Inhibition Zone Diameters',
      compendialRef: 'USP <81> / EP 2.7.2',
      summaryAr: 'يحول الفارق الدقيق بالمليمتر بين هالة العينة المجهولة والمرجع القياسي (D_U − D_S) عبر ميل الاستجابة اللوغاريتمي b إلى نسبة الفاعلية الدوائية (90%–115%).',
      summaryEn: 'Converts zone diameter difference (D_U - D_S) and log-dose slope b into relative USP <81> antibiotic potency (%) within 90.0–115.0%.',
      lhs: [{ type: 'var', id: 'pot_pct', symbol: '%P' }],
      rhs: [
        { type: 'num', value: '100' },
        { type: 'op', value: '·' },
        {
          type: 'func',
          name: '10^',
          arg: [
            {
              type: 'frac',
              num: [
                { type: 'var', id: 'd_unk', symbol: 'D', sub: 'U' },
                { type: 'op', value: '−' },
                { type: 'var', id: 'd_std', symbol: 'D', sub: 'S3' },
              ],
              den: [{ type: 'var', id: 'slope_b', symbol: 'b' }],
            },
          ],
        },
      ],
      variables: [
        {
          id: 'd_unk',
          symbol: 'D',
          sub: 'U',
          nameAr: 'متوسط قطر هالة العينة المجهولة',
          nameEn: 'Unknown Zone Diameter',
          unit: 'mm',
          scientificMeaningAr: 'متوسط أقطار التثبيط المقاسة حول أسطوانات الدواء المختبر',
          scientificMeaningEn: 'Mean inhibition diameter across Unknown replicates (mm)',
          impactOnResultAr: 'هالة أكبر من المعيار تعني فاعلية بيولوجية أعلى من 100%',
          impactOnResultEn: 'Larger halo directly yields > 100% potency',
          isControllable: true,
          defaultValue: 18.6,
          min: 14.0,
          max: 24.0,
          step: 0.1,
        },
        {
          id: 'd_std',
          symbol: 'D',
          sub: 'S3',
          nameAr: 'متوسط قطر هالة المعيار الوسطي S3',
          nameEn: 'Standard S3 Diameter',
          unit: 'mm',
          scientificMeaningAr: 'متوسط قطر التثبيط للمحلول المرجعي القياسي على الأطباق نفسها',
          scientificMeaningEn: 'Mean halo diameter of reference S3 concentration (mm)',
          impactOnResultAr: 'المرجع المعاير لإلغاء فروق سماكة الآغار والحاضنة',
          impactOnResultEn: 'Internal plate baseline canceling plate variability',
          isControllable: true,
          defaultValue: 18.4,
          min: 14.0,
          max: 24.0,
          step: 0.1,
        },
        {
          id: 'slope_b',
          symbol: 'b',
          nameAr: 'ميل المنحنى اللوغاريتمي للجرعة',
          nameEn: 'Log-Dose Slope (b)',
          unit: 'mm/log',
          scientificMeaningAr: 'مقدار تغير القطر لكل زيادة عُشرية (10x) في التركيز (عادة 3.5–6.0 mm)',
          scientificMeaningEn: 'Zone change per 10x concentration decade (typically 3.5–6.0 mm)',
          impactOnResultAr: 'الميل المنحدر يقلل حساسية الخطأ عند 0.1 mm قراءة',
          impactOnResultEn: 'Steeper slopes tighten analytical confidence intervals',
          isControllable: true,
          defaultValue: 4.5,
          min: 2.0,
          max: 8.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: '%P',
        resultLabelAr: 'الفعالية البيولوجية النسبية (المدى الدستوري 90.0 – 115.0%)',
        resultLabelEn: 'Relative Antibiotic Potency (USP <81> 90.0 – 115.0%)',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'mb_antibiotic_potency_81',
        gaugeMin: 70,
        gaugeMax: 130,
        passRule: {
          type: 'range',
          min: 90.0,
          max: 115.0,
          passTextAr: 'فعالية بيولوجية مطابقة للدستور USP <81> / EP (90.0% – 115.0%)',
          passTextEn: 'Compendial Biological Potency Compliant (90.0% – 115.0%)',
          failTextAr: 'خارج حدود الفاعلية الدستورية — افحص دقة التخفيف وحادة حافة الهالة',
          failTextEn: 'Out-of-Spec Potency — Audit Dilution Accuracy & ANOVA Parallelism',
          standardRef: 'USP <81> Antibiotic Potency Specification',
        },
      },
    },
  ],

  generic_atp_bioluminometer: [
    {
      id: 'mb_atp_cleanliness',
      titleAr: 'صافي إشارة التلألؤ الحيوي ATP المصحح لنظافة الأسطح والغسيل (RLU_net)',
      titleEn: 'Net Blank-Corrected Surface ATP Bioluminescence (ISO 18593)',
      compendialRef: 'ISO 18593 / GMP Hygiene',
      summaryAr: 'يحسب صافي الوحدات الضوئية النسبية (RLU_net = RLU_meas − RLU_blank)؛ النتيجة <= 30 RLU تُثبت نظافة الزجاجيات والأسطح قبل التعقيم.',
      summaryEn: 'Computes net blank-subtracted Relative Light Units (RLU); cleanroom benches and washed labware require <= 30 RLU before sanitization release.',
      lhs: [{ type: 'var', id: 'rlu_net', symbol: 'RLU', sub: 'net' }],
      rhs: [
        { type: 'var', id: 'rlu_meas', symbol: 'RLU', sub: 'meas' },
        { type: 'op', value: '−' },
        { type: 'var', id: 'rlu_blank', symbol: 'RLU', sub: 'blank' },
      ],
      variables: [
        {
          id: 'rlu_meas',
          symbol: 'RLU',
          sub: 'meas',
          nameAr: 'قراءة مسحة السطح 100 cm²',
          nameEn: 'Measured Sample RLU',
          unit: 'RLU',
          scientificMeaningAr: 'شدة التلألؤ المقاسة عند 560 nm بعد خض المسحة 5 ثوانٍ',
          scientificMeaningEn: 'Integrated 10 s 560 nm bioluminescence flux',
          impactOnResultAr: 'تتصاعد حاداً مع أي فيلم بروتيني أو بكتيري متبقٍ',
          impactOnResultEn: 'Surges sharply with residual broth, food, or microbial ATP',
          isControllable: true,
          defaultValue: 18,
          min: 0,
          max: 200,
          step: 5,
        },
        {
          id: 'rlu_blank',
          symbol: 'RLU',
          sub: 'blank',
          nameAr: 'قراءة الصفر المظلم للغرفة',
          nameEn: 'Dark-Blank Offset',
          unit: 'RLU',
          scientificMeaningAr: 'الضوضاء الأساسية لحجرة الكاشف (يجب < 5 RLU)',
          scientificMeaningEn: 'Empty chamber photodiode dark baseline (< 5 RLU)',
          impactOnResultAr: 'تُطرح لضمان نقاء الإشارة عند التركيزات الفيمتومولية',
          impactOnResultEn: 'Subtracted to eliminate baseline detector drift',
          isControllable: true,
          defaultValue: 2,
          min: 0,
          max: 10,
          step: 1,
        },
      ],
      calculator: {
        resultSymbol: 'RLU',
        resultSub: 'net',
        resultLabelAr: 'صافي بقايا التلوث ATP (حد النظافة المعتمد <= 30 RLU)',
        resultLabelEn: 'Net Surface ATP Soil (GMP Hygiene Pass <= 30 RLU)',
        resultUnit: 'RLU',
        decimals: 0,
        formulaKey: 'mb_atp_net_rlu',
        gaugeMin: 0,
        gaugeMax: 120,
        passRule: {
          type: 'lte',
          max: 30,
          passTextAr: 'سطح/غسيل نظيف ومعتمد (≤ 30 RLU) — خالٍ من الأفلام العضوية',
          passTextEn: 'Clean Surface / CIP Rinse Verified (<= 30 RLU Pass)',
          failTextAr: 'تجاوز حد النظافة (> 30 RLU) — أعد دورة الغسل والشطف بماء PW فوراً',
          failTextEn: 'Hygiene Limit Exceeded (> 30 RLU) — Re-Wash & Re-Swab Immediately',
          standardRef: 'ISO 18593 / HACCP Hygiene Pass Threshold',
        },
      },
    },
  ],

  generic_franz_diffusion_tester: [
    {
      id: 'franz_steady_state_flux',
      titleAr: 'معدل التدفق المستقر للتحرر الدوائي عبر خلايا فرانز (USP <1724> — Steady-State Flux J_ss)',
      titleEn: 'Franz Cell Steady-State Semisolid Permeation Flux (USP <1724> / SUPAC-SS)',
      compendialRef: 'USP <1724> / FDA SUPAC-SS',
      summaryAr: 'يحسب كمية المادة الفعالة المحررة لكل وحدة مساحة في الساعة (J_ss = ΔM / (A · Δt)) عند 32.0 °C بمساحة فوهة فرانز القياسية 1.77 cm².',
      summaryEn: 'Calculates vertical membrane steady-state release flux per unit area per hour (J_ss = ΔM / (A · Δt)) across a 1.77 cm² orifice at 32.0 °C.',
      lhs: [{ type: 'var', id: 'j_ss', symbol: 'J', sub: 'ss' }],
      rhs: [
        {
          type: 'frac',
          num: [{ type: 'var', id: 'dm_ug', symbol: 'ΔM' }],
          den: [
            { type: 'var', id: 'area_cm2', symbol: 'A' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'dt_hr', symbol: 'Δt' },
          ],
        },
      ],
      variables: [
        {
          id: 'dm_ug',
          symbol: 'ΔM',
          nameAr: 'الكتلة التراكمية المتحررة المصححة',
          nameEn: 'Corrected Cumulative Drug Mass',
          unit: 'µg',
          scientificMeaningAr: 'مجموع الكمية المارة إلى وسط الاستقبال مع تصحيح سحب العينات',
          scientificMeaningEn: 'Cumulative drug mass permeated into sink receptor medium (µg)',
          impactOnResultAr: 'تتناسب طردياً مع نفاذية الكريم أو المرهم عبر الغشاء',
          impactOnResultEn: 'Directly proportional to steady-state semisolid flux',
          isControllable: true,
          defaultValue: 485,
          min: 50,
          max: 2500,
          step: 25,
        },
        {
          id: 'area_cm2',
          symbol: 'A',
          nameAr: 'مساحة فتحة خلية فرانز الفعالة',
          nameEn: 'Franz Orifice Area',
          unit: 'cm²',
          scientificMeaningAr: 'مساحة التماس الدائرية للغشاء (قطر 15 mm يساوي 1.77 cm²)',
          scientificMeaningEn: 'Active circular diffusion window (15 mm bore = 1.77 cm²)',
          impactOnResultAr: 'تقل مساحة الانتشار الفعالة فوراً إذا انحبست فقاعة هواء تحت الغشاء',
          impactOnResultEn: 'Sub-membrane air bubbles reduce effective A and depress flux',
          isControllable: true,
          defaultValue: 1.77,
          min: 0.64,
          max: 3.14,
          step: 0.1,
        },
        {
          id: 'dt_hr',
          symbol: 'Δt',
          nameAr: 'الفاصل الزمني للتحرر المستقر',
          nameEn: 'Sampling Interval (Δt)',
          unit: 'h',
          scientificMeaningAr: 'مدة أخذ العينات المتسلسلة (عادة 6 ساعات لاختبار IVRT)',
          scientificMeaningEn: 'Cumulative steady-state run duration (typically 6.0 h)',
          impactOnResultAr: 'يطيل توازن منحنى هيغوتشي (Q مقابل √t)',
          impactOnResultEn: 'Establishes slope linearity across n=5–6 points',
          isControllable: true,
          defaultValue: 6.0,
          min: 1.0,
          max: 24.0,
          step: 0.5,
        },
      ],
      calculator: {
        resultSymbol: 'J',
        resultSub: 'ss',
        resultLabelAr: 'معدل التحرر الموضعي الثابت (µg/(cm²·h) — نطاق مرجعي 25 – 120)',
        resultLabelEn: 'Steady-State IVRT Release Flux (µg/(cm²·h))',
        resultUnit: 'µg/(cm²·h)',
        decimals: 1,
        formulaKey: 'franz_higuchi_flux',
        gaugeMin: 0,
        gaugeMax: 200,
        passRule: {
          type: 'range',
          min: 20,
          max: 150,
          passTextAr: 'معدل تحرر متطابق مع نطاق التكافؤ الحيوي الموضعي SUPAC-SS (R² ≥ 0.97)',
          passTextEn: 'Compliant Semisolid IVRT Steady-State Flux Window',
          failTextAr: 'خارج نطاق التحرر المعتمد — افحص الفقاعات تحت الغشاء وحرارة 32.0 °C',
          failTextEn: 'Out-of-Range IVRT Flux — Inspect Sub-Membrane Bubbles & 32 °C Stirring',
          standardRef: 'USP <1724> / FDA SUPAC-SS IVRT',
        },
      },
    },
  ],

  generic_dsc_thermal_analyzer: [
    {
      id: 'dsc_crystallinity_index',
      titleAr: 'حساب درجة التبلور النسبية للبوليمرات والأدوية بالـ DSC (%Xc — ISO 11357 / USP <891>)',
      titleEn: 'DSC Enthalpy Percent Crystallinity (%Xc — ISO 11357 / ASTM D3418 / USP <891>)',
      compendialRef: 'USP <891> / ISO 11357',
      summaryAr: 'يحسب النسبة المئوية للتبلور من نسبة حرارة الانصهار المقاسة ΔHm إلى الإنثالبي النظري للبلورة الكاملة 100% (ΔHm°، مثل 293 J/g لـ HDPE).',
      summaryEn: 'Computes polymer/API degree of crystallinity from integrated DSC melting endotherm ΔHm normalized against the 100% crystalline reference enthalpy ΔHm°.',
      lhs: [{ type: 'var', id: 'xc_pct', symbol: 'X', sub: 'c' }],
      rhs: [
        {
          type: 'frac',
          num: [{ type: 'var', id: 'dh_meas', symbol: 'ΔH', sub: 'm' }],
          den: [{ type: 'var', id: 'dh_100', symbol: 'ΔH°', sub: 'm' }],
        },
        { type: 'op', value: '·' },
        { type: 'num', value: '100' },
      ],
      variables: [
        {
          id: 'dh_meas',
          symbol: 'ΔH',
          sub: 'm',
          nameAr: 'إنثالبي الانصهار المقاس للعينة',
          nameEn: 'Measured Melting Enthalpy',
          unit: 'J/g',
          scientificMeaningAr: 'المساحة التكاملية لقمة الانصهار الماصة للحرارة مقسومة على كتلة العينة بالـ mg',
          scientificMeaningEn: 'Integrated endothermic melting peak area per unit mass (J/g)',
          impactOnResultAr: 'كلما زاد التبلور زادت صلابة المادة وانخفضت نفاذيتها للرطوبة',
          impactOnResultEn: 'Directly scales with crystalline lamellae fraction in film/tablet excipient',
          isControllable: true,
          defaultValue: 165.4,
          min: 10,
          max: 290,
          step: 5,
        },
        {
          id: 'dh_100',
          symbol: 'ΔH°',
          sub: 'm',
          nameAr: 'الإنثالبي المرجعي للتبلور 100%',
          nameEn: '100% Crystalline Reference ΔH°m',
          unit: 'J/g',
          scientificMeaningAr: 'القيمة القياسية للبلورة النقية (HDPE = 293 J/g، PP = 207 J/g)',
          scientificMeaningEn: 'Theoretical perfect-crystal heat of fusion (293 J/g for HDPE)',
          impactOnResultAr: 'ثابت فيزيائي مرجعي محدد لنوع البوليمر أو الدواء',
          impactOnResultEn: 'Material-specific thermodynamic denominator constant',
          isControllable: true,
          defaultValue: 293.0,
          min: 100,
          max: 320,
          step: 5,
        },
      ],
      calculator: {
        resultSymbol: '%X',
        resultSub: 'c',
        resultLabelAr: 'نسبة التبلور البنيوية (%Xc — نطاق عبوات HDPE الدوائية 45% – 75%)',
        resultLabelEn: 'Degree of Crystallinity (%Xc)',
        resultUnit: '%',
        decimals: 1,
        formulaKey: 'dsc_crystallinity_pct',
        gaugeMin: 0,
        gaugeMax: 100,
        passRule: {
          type: 'range',
          min: 45,
          max: 75,
          passTextAr: 'نسبة تبلور مثالية تضمن متانة ميكانيكية وحاجز رطوبة مطابق للمواصفة',
          passTextEn: 'Optimal Crystalline Morphology for Container Barrier Integrity',
          failTextAr: 'انحراف التبلور — افحص تاريخ التبريد أو تدهور البوليمر / تعدد الأشكال البلورية',
          failTextEn: 'Out-of-Spec Crystallinity — Audit Thermal Cooling History or Polymorph Shift',
          standardRef: 'USP <891> / ISO 11357 Crystallinity Standard',
        },
      },
    },
  ],

  generic_dls_zeta_analyzer: [
    {
      id: 'dls_stokes_einstein_diameter',
      titleAr: 'معادلة ستوكس-أينشتاين لحساب القطر الهيدروديناميكي بالليزر (DLS USP <432>)',
      titleEn: 'Stokes-Einstein Hydrodynamic Nanoparticle Diameter (USP <432> / ISO 22412)',
      compendialRef: 'USP <432> / ISO 22412',
      summaryAr: 'تربط القطر النانومتري للجسيمات الشحمية والبروتينات d_H بدرجة الحرارة المطلقة T ولزوجة المذيب η ومعامل الانتشار البراوني D_t المقاس بمنحنى الارتباط.',
      summaryEn: 'Converts translational Brownian diffusion coefficient D_t measured via 173° DLS autocorrelation into hydrodynamic diameter d_H across 0.3 nm–10 µm.',
      lhs: [{ type: 'var', id: 'd_h_nm', symbol: 'd', sub: 'H' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'var', id: 'kb_const', symbol: 'k', sub: 'B' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'temp_c', symbol: 'T' },
          ],
          den: [
            { type: 'num', value: '3π' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'eta_mpa_s', symbol: 'η' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'dt_um2_s', symbol: 'D', sub: 't' },
          ],
        },
      ],
      variables: [
        {
          id: 'temp_c',
          symbol: 'T',
          nameAr: 'حرارة خلية بيلتيير للقياس',
          nameEn: 'Peltier Cell Temperature',
          unit: '°C',
          scientificMeaningAr: 'حرارة المعلق المضبوطة (25.0 °C قياسياً وتتحكم باللزوجة η)',
          scientificMeaningEn: 'Controlled cuvette temperature (standard 25.0 °C = 298.15 K)',
          impactOnResultAr: 'تزيد الحركة البراونية وتخفض لزوجة الماء عند ارتفاع الحرارة',
          impactOnResultEn: 'Drives thermal energy k_B·T and solvent viscosity correction',
          isControllable: true,
          defaultValue: 25.0,
          min: 4.0,
          max: 65.0,
          step: 1.0,
        },
        {
          id: 'eta_mpa_s',
          symbol: 'η',
          nameAr: 'لزوجة الوسط الحامل الديناميكية',
          nameEn: 'Solvent Dynamic Viscosity (η)',
          unit: 'mPa·s',
          scientificMeaningAr: 'لزوجة الماء النقي عند 25 °C = 0.8904 mPa·s (أو PBS 0.91)',
          scientificMeaningEn: 'Continuous-phase viscosity at test T (water @ 25 °C = 0.8904 mPa·s)',
          impactOnResultAr: 'إدخال لزوجة خاطئة يعطي خطأ طردياً 1:1 في القطر المحسوب',
          impactOnResultEn: 'Directly inversely proportional to calculated particle size',
          isControllable: true,
          defaultValue: 0.89,
          min: 0.5,
          max: 2.5,
          step: 0.05,
        },
        {
          id: 'dt_um2_s',
          symbol: 'D',
          sub: 't',
          nameAr: 'معامل الانتشار البراوني المقاس',
          nameEn: 'Translational Diffusivity D_t',
          unit: 'µm²/s',
          scientificMeaningAr: 'المقاس من معدل تلاشي الارتباط الذاتي Γ = D_t · q² (6.1 µm²/s يقابل ~80 nm LNP)',
          scientificMeaningEn: 'Brownian diffusion rate extracted from correlogram decay (6.1 µm²/s ≈ 80 nm)',
          impactOnResultAr: 'الجسيمات الأصغر تتحرك أسرع فتعطي D_t أعلى وزمن تلاشي أقصر',
          impactOnResultEn: 'Faster decay rate D_t indicates smaller hydrodynamic nanoparticle diameter',
          isControllable: true,
          defaultValue: 6.12,
          min: 1.0,
          max: 30.0,
          step: 0.2,
        },
      ],
      calculator: {
        resultSymbol: 'd',
        resultSub: 'H',
        resultLabelAr: 'القطر الهيدروديناميكي (nm — هدف لقاحات LNP: 50 – 120 nm)',
        resultLabelEn: 'Hydrodynamic Nanoparticle Diameter (nm)',
        resultUnit: 'nm',
        decimals: 1,
        formulaKey: 'dls_stokes_einstein_nm',
        gaugeMin: 10,
        gaugeMax: 250,
        passRule: {
          type: 'range',
          min: 40,
          max: 140,
          passTextAr: 'حجم جسيمات نانوية متجانس ومطابق لمواصفات التوصيل الخلوي LNP/Liposome',
          passTextEn: 'Target Nanoparticle Hydrodynamic Diameter Window Achieved',
          failTextAr: 'تجمع نانوي أو انحراف في اللزوجة — افحص تكتل العينة وترشيح المذيب 0.2 µm',
          failTextEn: 'Size Deviation — Check Aggregation, Sample Dilution & Buffer Viscosity',
          standardRef: 'USP <432> / ISO 22412 DLS Specification',
        },
      },
    },
  ],

  generic_filter_integrity_tester: [
    {
      id: 'filter_young_laplace_pore',
      titleAr: 'معادلة يونغ-لابلاس لحساب أكبر قطر مسام من نقطة الفقاعة (EU GMP Annex 1 PUPSIT)',
      titleEn: 'Young-Laplace Sterilizing Filter Max Pore Diameter from Bubble Point (PDA TR 26)',
      compendialRef: 'EU GMP Annex 1 / PDA TR 26',
      summaryAr: 'تحول ضغط نقطة الفقاعة المقاس (P_bp بالبار) مع الشد السطحي للماء WFI إلى أكبر قطر مسام فعلي بالفلتر، للتحقق من عدم تجاوز حد 0.22 µm.',
      summaryEn: 'Converts measured Bubble Point gas breakthrough pressure (P_bp in bar) and wetting tension γ into maximum membrane pore diameter via Young-Laplace.',
      lhs: [{ type: 'var', id: 'd_pore', symbol: 'd', sub: 'p' }],
      rhs: [
        {
          type: 'frac',
          num: [
            { type: 'num', value: '4' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'gamma_mn_m', symbol: 'γ' },
            { type: 'op', value: '·' },
            { type: 'var', id: 'cos_theta', symbol: 'cosθ' },
          ],
          den: [{ type: 'var', id: 'p_bp_bar', symbol: 'P', sub: 'bp' }],
        },
      ],
      variables: [
        {
          id: 'gamma_mn_m',
          symbol: 'γ',
          nameAr: 'الشد السطحي لسائل الترطيب (WFI)',
          nameEn: 'Wetting Fluid Surface Tension (γ)',
          unit: 'mN/m',
          scientificMeaningAr: 'الشد السطحي للماء النقي عند 20 °C هو 72.8 mN/m (الكحول 60% IPA ≈ 23)',
          scientificMeaningEn: 'Water surface tension at 20 °C = 72.8 mN/m (drops if surfactant remains)',
          impactOnResultAr: 'تلوث المحلول الدوائي يخفض γ ويسقط نقطة الفقاعة كاذباً',
          impactOnResultEn: 'Lower wetting surface tension reduces apparent Bubble Point linearly',
          isControllable: true,
          defaultValue: 72.8,
          min: 20,
          max: 75,
          step: 2,
        },
        {
          id: 'cos_theta',
          symbol: 'cosθ',
          nameAr: 'جيب تمام زاوية ترطيب الغشاء',
          nameEn: 'Membrane Wetting Contact cos(θ)',
          unit: '—',
          scientificMeaningAr: 'للأغشية المحبة للماء PES المبللة بالكامل θ=0° (cosθ = 1.0)',
          scientificMeaningEn: 'Hydrophilic PES/PVDF membrane zero-contact angle equals 1.0',
          impactOnResultAr: 'الجفاف الجزئي للمسام يقلل الترطيب ويفشل الاختبار',
          impactOnResultEn: 'Incomplete flushing leaves hydrophobic air pockets violating cosθ = 1',
          isControllable: true,
          defaultValue: 1.0,
          min: 0.7,
          max: 1.0,
          step: 0.05,
        },
        {
          id: 'p_bp_bar',
          symbol: 'P',
          sub: 'bp',
          nameAr: 'ضغط نقطة الفقاعة المقاس',
          nameEn: 'Measured Bubble Point Pressure',
          unit: 'bar',
          scientificMeaningAr: 'أدنى ضغط يُخرج تدفقاً مستمراً عبر أكبر ثقب في غشاء 0.22 µm (المواصفة ≥ 3.45 bar)',
          scientificMeaningEn: 'Threshold convective gas breakthrough pressure (≥ 3.45 bar for 0.22 µm)',
          impactOnResultAr: 'الضغط الأعلى يعني مساماً أضيق وقدرة حجز بكتيري أعلى',
          impactOnResultEn: 'Higher Bubble Point proves tighter maximum pore size retention',
          isControllable: true,
          defaultValue: 3.65,
          min: 2.0,
          max: 5.5,
          step: 0.1,
        },
      ],
      calculator: {
        resultSymbol: 'd',
        resultSub: 'p',
        resultLabelAr: 'أقصى قطر مسام مكافئ بالفلتر (≤ 0.85 µm نموذج الشد المائي ≈ 0.22 µm اسمياً)',
        resultLabelEn: 'Equivalent Young-Laplace Pore Index (µm — Pass ≤ 0.85)',
        resultUnit: 'µm',
        decimals: 2,
        formulaKey: 'filter_bubble_point_pore_um',
        gaugeMin: 0.3,
        gaugeMax: 1.6,
        passRule: {
          type: 'lte',
          max: 0.85,
          passTextAr: 'سلامة الفلتر المعقم 0.22 µm مؤكدة (نقطة فقاعة ≥ 3.45 bar — PUPSIT Pass)',
          passTextEn: 'Sterilizing 0.22 µm Filter Integrity Verified (PUPSIT Bubble Point Pass)',
          failTextAr: 'فشل نقطة الفقاعة — احتمال ثقب أو ترطيب ناقص، يحظر تصفية التشغيلة!',
          failTextEn: 'Bubble Point Fail — Possible Membrane Defect or Incomplete Wetting; Do Not Filter!',
          standardRef: 'EU GMP Annex 1 PUPSIT / PDA TR 26',
        },
      },
    },
  ],

  generic_vhp_biodecontamination_unit: [
    {
      id: 'vhp_sporicidal_ct_dosage',
      titleAr: 'حساب جرعة القتل البوغي التكاملية Ct لبخار فوق أكسيد الهيدروجين (USP <1229.11>)',
      titleEn: 'VHP Vapor-Phase Sporicidal Ct Concentration-Time Dose (USP <1229.11> / ISO 13408-6)',
      compendialRef: 'USP <1229.11> / ISO 13408-6',
      summaryAr: 'يحسب حاصل ضرب تركيز بخار H₂O₂ الجاف (ppm) في زمن التعريض بالدقائق (Ct = C · t)؛ يتطلب تحقيق خفض 6-log لأبواغ Geobacillus قيمة Ct ≥ 4500 ppm·min.',
      summaryEn: 'Computes integrated vapor concentration-time sporicidal dose (Ct = C_vhp · t_exp); validated 6-log Geobacillus stearothermophilus sterilization requires Ct >= 4,500 ppm·min.',
      lhs: [{ type: 'var', id: 'ct_dose', symbol: 'Ct' }],
      rhs: [
        { type: 'var', id: 'c_vhp', symbol: 'C', sub: 'VHP' },
        { type: 'op', value: '·' },
        { type: 'var', id: 't_exp', symbol: 't', sub: 'dwell' },
      ],
      variables: [
        {
          id: 'c_vhp',
          symbol: 'C',
          sub: 'VHP',
          nameAr: 'تركيز بخار فوق أكسيد الهيدروجين',
          nameEn: 'Vapor-Phase H₂O₂ Concentration',
          unit: 'ppm',
          scientificMeaningAr: 'متوسط تركيز H₂O₂ في طور الثبات (عادة 350–600 ppm دون نقطة الندى)',
          scientificMeaningEn: 'Steady dry-gas H₂O₂ vapor level inside isolator (350–600 ppm)',
          impactOnResultAr: 'رفعه يقلص زمن التعقيم لكنه يتطلب جفاف هواء (< 20% RH) لمنع التكثف',
          impactOnResultEn: 'Higher concentration accelerates spore kill provided RH < 20%',
          isControllable: true,
          defaultValue: 420,
          min: 150,
          max: 800,
          step: 20,
        },
        {
          id: 't_exp',
          symbol: 't',
          sub: 'dwell',
          nameAr: 'زمن طور التعريض والتعقيم (Dwell)',
          nameEn: 'Decontamination Dwell Time',
          unit: 'min',
          scientificMeaningAr: 'مدة الثبات المستمر للبخار بعد بلوغ التركيز المستهدف داخل العازل',
          scientificMeaningEn: 'Hold duration at target ppm prior to catalytic aeration',
          impactOnResultAr: 'تمديد الزمن يضمن وصول الجرعة الكافية للمناطق الأبعد عن الفوهة',
          impactOnResultEn: 'Extended dwell boosts D-value spore log reduction linearly',
          isControllable: true,
          defaultValue: 18,
          min: 5,
          max: 45,
          step: 1,
        },
      ],
      calculator: {
        resultSymbol: 'Ct',
        resultLabelAr: 'الجرعة التراكمية للقتل البوغي (الهدف المعتمد 6-log ≥ 4500 ppm·min)',
        resultLabelEn: 'Integrated VHP Sporicidal Ct Dose (6-Log Target >= 4500 ppm·min)',
        resultUnit: 'ppm·min',
        decimals: 0,
        formulaKey: 'vhp_ct_dosage_ppm_min',
        gaugeMin: 0,
        gaugeMax: 10000,
        passRule: {
          type: 'gte',
          min: 4500,
          passTextAr: 'جرعة تعقيم محققة ≥ 4500 ppm·min (قتل بوغي 6-log مطابق لـ USP <1229.11>)',
          passTextEn: '6-Log Sporicidal Ct Target Achieved (>= 4,500 ppm·min)',
          failTextAr: 'جرعة غير كافية (< 4500) — ارفع التركيز أو مدد زمن التعريض لتجنب فشل BI',
          failTextEn: 'Sub-Lethal VHP Dose (< 4,500) — Increase Concentration or Dwell Time',
          standardRef: 'USP <1229.11> / ISO 13408-6 6-Log Cycle Criterion',
        },
      },
    },
  ],
};

/**
 * Resolves analytical equations for any Instrument:
 * 1) Direct `instrument.analyticalEquations` property (for future/custom instruments)
 * 2) Exact ID match in `INSTRUMENT_EQUATIONS_BY_ID`
 * 3) Technique/keyword fallback so every instrument is always covered
 */
export function getInstrumentEquations(instrument: Instrument): InstrumentEquationSpec[] {
  if (instrument.analyticalEquations && instrument.analyticalEquations.length > 0) {
    return instrument.analyticalEquations;
  }
  const byId = INSTRUMENT_EQUATIONS_BY_ID[instrument.id];
  if (byId && byId.length > 0) {
    return byId;
  }

  const hint = `${instrument.id} ${instrument.techniqueEn} ${instrument.nameEn}`.toLowerCase();
  if (hint.includes('refrigerator') || hint.includes('fridge')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_pharma_refrigerator;
  }
  if (hint.includes('ir_thermometer') || hint.includes('infrared')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_ir_thermometer;
  }
  if (hint.includes('desiccator')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_vacuum_desiccator;
  }
  if (hint.includes('ionizer') || hint.includes('antistatic')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_antistatic_ionizer;
  }
  if (hint.includes('thermo_hygrometer') || hint.includes('hygrometer') || hint.includes('buoyancy')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_thermo_hygrometer;
  }
  if (hint.includes('water_activity') || hint.includes('dew-point')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_water_activity_meter;
  }
  if (hint.includes('capillary_viscometer') || hint.includes('ubbelohde')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_capillary_viscometer;
  }
  if (hint.includes('osmometer') || hint.includes('cryoscop')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_osmometer;
  }
  if (hint.includes('powder_flow') || hint.includes('repose')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_powder_flow_tester;
  }
  if (hint.includes('pycnometer') || hint.includes('helium')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_helium_pycnometer;
  }
  if (hint.includes('subvisible') || hint.includes('hiac') || hint.includes('obscuration')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_subvisible_particle_counter;
  }
  if (hint.includes('torque') || hint.includes('peel')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_torque_seal_tester;
  }
  if (hint.includes('soxhlet') || hint.includes('randall')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_soxhlet_fat_extractor;
  }
  if (hint.includes('turbidity') || hint.includes('nephelom')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_turbidity_meter;
  }
  if (hint.includes('xrf') || hint.includes('x-ray fluorescence')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_xrf_analyzer;
  }
  if (hint.includes('calorimeter') || hint.includes('bomb')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_bomb_calorimeter;
  }
  if (hint.includes('flash_point') || hint.includes('pensky')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_flash_point_tester;
  }
  if (hint.includes('distillation') || hint.includes('d86') || hint.includes('engler')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_astm_distillation;
  }
  if (hint.includes('pour_cloud') || hint.includes('cfpp') || hint.includes('cloud point')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_pour_cloud_point;
  }
  if (hint.includes('rvp') || hint.includes('vapor_pressure') || hint.includes('d5191')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_rvp_vapor_pressure;
  }
  if (hint.includes('octane') || hint.includes('cetane') || hint.includes('ron')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_octane_cetane_analyzer;
  }
  if (hint.includes('gc_ms') || hint.includes('gc-ms') || hint.includes('quadrupole msd')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_gc_ms;
  }
  if (hint.includes('cod') || hint.includes('thermoreactor') || hint.includes('dichromate')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_cod_reactor_photometer;
  }
  if (hint.includes('bod') || hint.includes('respirom')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_bod_respirometer;
  }
  if (hint.includes('jar') || hint.includes('flocculat') || hint.includes('coagulat')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_jar_tester;
  }
  if (hint.includes('lc_ms_ms') || hint.includes('lc-ms/ms') || hint.includes('pfas') || hint.includes('triple quad')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_lc_ms_ms;
  }
  if (hint.includes('mercury') || hint.includes('cvafs') || hint.includes('cvaas')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_mercury_analyzer;
  }
  if (hint.includes('texture') || hint.includes('tpa') || hint.includes('bloom')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_texture_analyzer;
  }
  if (hint.includes('rancimat') || hint.includes('osi') || hint.includes('oxidative')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_rancimat_stability;
  }
  if (hint.includes('fiber') || hint.includes('weende') || hint.includes('van soest')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_fiber_analyzer;
  }
  if (hint.includes('nir_food') || hint.includes('ft-nir') || hint.includes('ftnir')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_nir_food_analyzer;
  }
  if (hint.includes('headspace') || hint.includes('map packaging') || hint.includes('o2/co2')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_headspace_gas_analyzer;
  }
  if (hint.includes('orbital_shaker') || hint.includes('shaker')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_orbital_shaker;
  }
  if (hint.includes('autoclave') || hint.includes('steam')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_steam_autoclave;
  }
  if (hint.includes('dry_heat') || hint.includes('depyrogen')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_dry_heat_oven;
  }
  if (hint.includes('incubator')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_microbial_incubator;
  }
  if (hint.includes('colony_counter') || hint.includes('colony')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_colony_counter;
  }
  if (hint.includes('laminar_flow') || hint.includes('biosafety') || hint.includes('laf')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_laminar_flow_cabinet;
  }
  if (hint.includes('membrane_filtration') || hint.includes('manifold')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_membrane_filtration_manifold;
  }
  if (hint.includes('lal_endotoxin') || hint.includes('endotoxin')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_lal_endotoxin_reader;
  }
  if (hint.includes('steritest') || hint.includes('sterility')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_steritest_pump;
  }
  if (hint.includes('airborne_particle') || hint.includes('particle counter')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_airborne_particle_counter;
  }
  if (hint.includes('air_sampler') || hint.includes('impaction')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_microbial_air_sampler;
  }
  if (hint.includes('bi_auto') || hint.includes('biological indicator')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_bi_auto_reader;
  }
  if (hint.includes('media_preparator') || hint.includes('pourer')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_media_preparator_pourer;
  }
  if (hint.includes('stomacher') || hint.includes('paddle blender')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_stomacher_homogenizer;
  }
  if (hint.includes('biological_microscope') || hint.includes('phase-contrast')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_biological_microscope;
  }
  if (hint.includes('microbial_id') || hint.includes('mcfarland') || hint.includes('vitek')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_microbial_id_system;
  }
  if (hint.includes('anaerobic') || hint.includes('gaspak')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_anaerobic_chamber;
  }
  if (hint.includes('zone_reader') || hint.includes('antibiotic')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_antibiotic_zone_reader;
  }
  if (hint.includes('atp') || hint.includes('biolumin')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_atp_bioluminometer;
  }
  if (hint.includes('franz') || hint.includes('diffusion_tester') || hint.includes('ivrt') || hint.includes('ivpt')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_franz_diffusion_tester;
  }
  if (hint.includes('dsc') || hint.includes('differential scanning') || hint.includes('calorimetry')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_dsc_thermal_analyzer;
  }
  if (hint.includes('dls') || hint.includes('zeta') || hint.includes('dynamic light scattering')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_dls_zeta_analyzer;
  }
  if (hint.includes('filter_integrity') || hint.includes('bubble point') || hint.includes('pupsit')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_filter_integrity_tester;
  }
  if (hint.includes('vhp') || hint.includes('biodecontamination') || hint.includes('hydrogen peroxide')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_vhp_biodecontamination_unit;
  }
  if (hint.includes('gas_generator')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_gas_generator;
  }
  if (hint.includes('weight_variation')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_weight_variation_balance;
  }
  if (hint.includes('degasser')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_media_degasser;
  }
  if (hint.includes('polarimeter')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_polarimeter;
  }
  if (hint.includes('tapped_density') || hint.includes('sieve')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_tapped_density_sieve;
  }
  if (hint.includes('leak_tester')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_vacuum_leak_tester;
  }
  if (hint.includes('cbc') || hint.includes('hematology')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_cbc_hematology;
  }
  if (hint.includes('coagulation')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_coagulation_analyzer;
  }
  if (hint.includes('clinical_chemistry')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_clinical_chemistry;
  }
  if (hint.includes('clia') || hint.includes('elisa')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_clia_elisa_analyzer;
  }
  if (hint.includes('abg') || hint.includes('blood_gas')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_abg_ise_analyzer;
  }
  if (hint.includes('ngs') || hint.includes('next-generation') || hint.includes('sequencing-by-synthesis')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_ngs_sequencer;
  }
  if (hint.includes('nanodrop') || hint.includes('qubit') || hint.includes('microvolume')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_nanodrop_fluorometer;
  }
  if (hint.includes('sanger') || hint.includes('capillary genetic')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_sanger_sequencer;
  }
  if (hint.includes('urinalysis') || hint.includes('urine')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_urinalysis_analyzer;
  }
  if (hint.includes('blood_bank') || hint.includes('gel-card') || hint.includes('immunohematology')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_blood_bank_analyzer;
  }
  if (hint.includes('dna_rna') || hint.includes('extractor')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_dna_rna_extractor;
  }
  if (hint.includes('electrophoresis') || hint.includes('gel')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_electrophoresis_system;
  }
  if (hint.includes('qpcr')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_qpcr_cycler;
  }
  if (hint.includes('pcr') || hint.includes('thermal_cycler')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_pcr_thermal_cycler;
  }
  if (hint.includes('dumas')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_dumas_analyzer;
  }
  if (hint.includes('kjeldahl')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_kjeldahl_system;
  }
  if (hint.includes('muffle') || hint.includes('ashing') || hint.includes('furnace')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_muffle_furnace;
  }
  if (hint.includes('microwave') || hint.includes('digester')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_microwave_digester;
  }
  if (hint.includes('chromat') || hint.includes('hplc') || hint.includes('gc')) {
    return CHROMATOGRAPHY_EQUATIONS;
  }
  if (hint.includes('uv') || hint.includes('spectro') || hint.includes('photo')) {
    return UV_BEER_LAMBERT_EQUATIONS;
  }
  if (hint.includes('balance') || hint.includes('weigh')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_analytical_balance;
  }
  if (hint.includes('ph') || hint.includes('titrat')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_ph_meter;
  }
  if (hint.includes('stabil') || hint.includes('climat') || hint.includes('chamber')) {
    return INSTRUMENT_EQUATIONS_BY_ID.generic_ich_climatic_chamber;
  }
  return UV_BEER_LAMBERT_EQUATIONS;
}
