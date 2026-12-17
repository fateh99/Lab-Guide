import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Play,
  Pause,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Zap,
  Activity,
  Gauge,
  Sliders,
  Layers,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Workflow,
  Split,
  Boxes,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';
import {
  detectSoftwareWebGL,
  getOptimalPixelRatio,
  isLowEndDevice,
  isMobileDevice,
  optimizeSceneMaterialsForMobile,
  disposeThreeScene,
} from '../utils/performanceHelper';

export type PumpArchitectureMode = 'parallel' | 'serial' | 'quaternary';

interface Component3DMechanismViewerProps {
  visualKey: string;
  theme: CategoryTheme;
  isArabic?: boolean;
  componentNameEn?: string;
  componentNameAr?: string;
}

export const Component3DMechanismViewer: React.FC<Component3DMechanismViewerProps> = ({
  visualKey,
  theme,
  isArabic = false,
  componentNameEn,
  componentNameAr,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);

  // Playback and display states
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [cutawayMode, setCutawayMode] = useState<boolean>(true);
  const [pumpMode, setPumpMode] = useState<PumpArchitectureMode>('parallel');

  const [mechanismPhase, setMechanismPhase] = useState<{ en: string; ar: string }>({
    en: 'Mechanism initialized · Active simulation',
    ar: 'بدء تشغيل المحاكاة الواقعية لآلية العمل',
  });
  const [telemetry, setTelemetry] = useState<{
    param1: { labelEn: string; labelAr: string; value: string; unit: string };
    param2: { labelEn: string; labelAr: string; value: string; unit: string };
    status: { textEn: string; textAr: string; color: string };
  }>({
    param1: { labelEn: 'Pressure', labelAr: 'الضغط الهيدروليكي', value: '215.4', unit: 'bar' },
    param2: { labelEn: 'Flow Rate', labelAr: 'معدل التدفق', value: '1.000', unit: 'mL/min' },
    status: { textEn: 'OPTIMAL OPERATION', textAr: 'تشغيل هيدروليكي مثالي', color: '#10B981' },
  });

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const speedRef = useRef(speed);
  speedRef.current = speed;

  const cutawayModeRef = useRef(cutawayMode);
  cutawayModeRef.current = cutawayMode;

  const pumpModeRef = useRef(pumpMode);
  pumpModeRef.current = pumpMode;

  // Interaction & on-demand render wake trigger
  const isDraggingRef = useRef(false);
  const hasUserInteractedRef = useRef(false);
  const requestRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    requestRenderRef.current?.();
  }, [isPlaying, cutawayMode, speed, pumpMode]);

  const isPump = visualKey === 'pump' || visualKey === 'pump_module';

  const getAdaptiveCameraPose = (viewW: number, viewH: number) => {
    const safeH = Math.max(viewH, 1);
    const aspect = viewW / safeH;
    const isCompact = viewW <= 768 || aspect < 1.05;
    return isCompact ? new THREE.Vector3(0, 1.35, 5.5) : new THREE.Vector3(0, 1.0, 4.2);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    hasUserInteractedRef.current = false;

    // 1. SCENE SETUP WITH HIGH-END AMBIENT & LIGHTING
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0a0f1d);

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 360;

    const camera = new THREE.PerspectiveCamera(40, width / Math.max(height, 1), 0.1, 100);
    camera.position.copy(getAdaptiveCameraPose(width, height));
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobileDevice(),
      alpha: false,
      powerPreference: 'high-performance',
      precision: 'mediump',
    });
    const isSoftwareGl = detectSoftwareWebGL(renderer);
    renderer.setPixelRatio(getOptimalPixelRatio(isSoftwareGl));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    rendererRef.current = renderer;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // Lightweight Floor Grid
    const gridHelper = new THREE.GridHelper(8, 12, 0x1e3a8a, 0x0f172a);
    gridHelper.position.y = -1.25;
    scene.add(gridHelper);

    // STREAMLINED 3-LIGHT STUDIO RIG (Hemisphere + Key + Rim)
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.95);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 1.35);
    rimLight.position.set(-3, 4, -4);
    scene.add(rimLight);

    // ========================================================
    // 2. ULTRA-REALISTIC ENGINEERING MATERIALS (PBR)
    // ========================================================
    const steel316Mat = new THREE.MeshStandardMaterial({
      color: 0xd4d8df,
      metalness: 0.88,
      roughness: 0.22,
    });

    const darkHousingMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.65,
      roughness: 0.35,
    });

    const sapphireMat = new THREE.MeshStandardMaterial({
      color: 0xcfe8ff,
      roughness: 0.12,
      metalness: 0.25,
      transparent: true,
      opacity: 0.72,
    });

    const rubyMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xb91c1c,
      emissiveIntensity: 0.35,
      roughness: 0.1,
      metalness: 0.3,
    });

    const peekMat = new THREE.MeshStandardMaterial({
      color: 0xd8c8ab,
      roughness: 0.45,
      metalness: 0.05,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.28,
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.95,
      roughness: 0.1,
    });

    const solventStreamMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.85,
    });

    const sealPolymerMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.3,
      metalness: 0.15,
    });

    const fritMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.85,
      metalness: 0.4,
    });

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    type UpdateFn = (time: number, delta: number) => void;
    const updaters: UpdateFn[] = [];
    const cutawayMeshes: THREE.Mesh[] = [];

    // Helper: Create Fluid Particle Stream
    const createParticleStream = (count: number, spreadX: number, spreadY: number, spreadZ: number) => {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * spreadX;
        positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        positions[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        color: 0x67e8f9,
        size: 0.035,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geo, mat);
      return { points, positions, count };
    };

    // Helper: Add Hex Bolt Socket detail
    const addHexBolt = (parent: THREE.Group | THREE.Mesh, x: number, y: number, z: number, scale = 0.08) => {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(scale, scale, 0.06, 6), chromeMat);
      bolt.position.set(x, y, z);
      parent.add(bolt);
    };

    // ========================================================
    // 3. MODEL ARCHITECTURES BY visualKey
    // ========================================================
    if (isPump) {
      // ----------------------------------------------------
      // RECIROCATING HPLC PUMP (DUAL PISTONS + QUATERNARY BLOCK)
      // ----------------------------------------------------
      // Base Cast Housing
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.8, 1.5), darkHousingMat);
      chassis.position.set(0, 0, -0.4);
      modelGroup.add(chassis);

      // Dual Machined 316L Pump Heads (Left = Head 1, Right = Head 2)
      const headGeo = new THREE.BoxGeometry(0.9, 1.3, 0.9);
      const head1 = new THREE.Mesh(headGeo, steel316Mat);
      head1.position.set(-0.8, 0, 0.35);
      const head2 = new THREE.Mesh(headGeo, steel316Mat);
      head2.position.set(0.8, 0, 0.35);
      modelGroup.add(head1, head2);
      cutawayMeshes.push(head1, head2);

      // Corner Mounting Allen Bolts
      const boltOffsets = [
        [-0.35, 0.55],
        [0.35, 0.55],
        [-0.35, -0.55],
        [0.35, -0.55],
      ];
      boltOffsets.forEach(([bx, by]) => {
        addHexBolt(head1, bx, by, 0.46);
        addHexBolt(head2, bx, by, 0.46);
      });

      // Internal Pumping Chambers (Glass cutaway view)
      const chamberGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.8, 16);
      const chamber1 = new THREE.Mesh(chamberGeo, glassMat);
      chamber1.rotation.z = Math.PI / 2;
      chamber1.position.set(-0.8, 0, 0.35);
      const chamber2 = new THREE.Mesh(chamberGeo, glassMat);
      chamber2.rotation.z = Math.PI / 2;
      chamber2.position.set(0.8, 0, 0.35);
      modelGroup.add(chamber1, chamber2);

      // Reciprocating Single-Crystal Sapphire Plungers (البسطونات)
      const plungerGeo = new THREE.CylinderGeometry(0.09, 0.09, 1.0, 16);
      const plunger1 = new THREE.Mesh(plungerGeo, sapphireMat);
      plunger1.rotation.z = Math.PI / 2;
      plunger1.position.set(-0.95, 0, 0.35);

      const plunger2 = new THREE.Mesh(plungerGeo, sapphireMat);
      plunger2.rotation.z = Math.PI / 2;
      plunger2.position.set(0.65, 0, 0.35);
      modelGroup.add(plunger1, plunger2);

      // Visual Stroke Direction Indicator Arrows on Pistons
      const arrowGeo = new THREE.ConeGeometry(0.07, 0.15, 16);
      const arrowMat1 = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const arrowMat2 = new THREE.MeshBasicMaterial({ color: 0x10b981 });
      const arrowPiston1 = new THREE.Mesh(arrowGeo, arrowMat1);
      arrowPiston1.rotation.z = -Math.PI / 2;
      arrowPiston1.position.set(-0.8, 0.3, 0.45);

      const arrowPiston2 = new THREE.Mesh(arrowGeo, arrowMat2);
      arrowPiston2.rotation.z = Math.PI / 2;
      arrowPiston2.position.set(0.8, 0.3, 0.45);
      modelGroup.add(arrowPiston1, arrowPiston2);

      // Dynamic High-Pressure Seals (UHMW-PE rings)
      const sealGeo = new THREE.TorusGeometry(0.12, 0.035, 8, 18);
      const seal1 = new THREE.Mesh(sealGeo, sealPolymerMat);
      seal1.rotation.y = Math.PI / 2;
      seal1.position.set(-0.55, 0, 0.35);
      const seal2 = new THREE.Mesh(sealGeo, sealPolymerMat);
      seal2.rotation.y = Math.PI / 2;
      seal2.position.set(0.55, 0, 0.35);
      modelGroup.add(seal1, seal2);

      // Check Valve Cartridges
      const valveCartridgeGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.4, 12);
      const h1InletCartridge = new THREE.Mesh(valveCartridgeGeo, chromeMat);
      h1InletCartridge.position.set(-0.8, -0.75, 0.35);
      const h1OutletCartridge = new THREE.Mesh(valveCartridgeGeo, chromeMat);
      h1OutletCartridge.position.set(-0.8, 0.75, 0.35);

      const h2InletCartridge = new THREE.Mesh(valveCartridgeGeo, chromeMat);
      h2InletCartridge.position.set(0.8, -0.75, 0.35);
      const h2OutletCartridge = new THREE.Mesh(valveCartridgeGeo, chromeMat);
      h2OutletCartridge.position.set(0.8, 0.75, 0.35);
      modelGroup.add(h1InletCartridge, h1OutletCartridge, h2InletCartridge, h2OutletCartridge);

      // Ruby Check Balls
      const rubyBallGeo = new THREE.SphereGeometry(0.065, 14, 12);
      const h1RubyInlet = new THREE.Mesh(rubyBallGeo, rubyMat);
      h1RubyInlet.position.set(-0.8, -0.78, 0.35);
      const h1RubyOutlet = new THREE.Mesh(rubyBallGeo, rubyMat);
      h1RubyOutlet.position.set(-0.8, 0.72, 0.35);

      const h2RubyInlet = new THREE.Mesh(rubyBallGeo, rubyMat);
      h2RubyInlet.position.set(0.8, -0.78, 0.35);
      const h2RubyOutlet = new THREE.Mesh(rubyBallGeo, rubyMat);
      h2RubyOutlet.position.set(0.8, 0.72, 0.35);
      modelGroup.add(h1RubyInlet, h1RubyOutlet, h2RubyInlet, h2RubyOutlet);

      // High-Pressure Interconnecting Bridge Capillary
      const bridgeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.8, 0.95, 0.35),
        new THREE.Vector3(-0.8, 1.15, 0.4),
        new THREE.Vector3(0, 1.25, 0.45),
        new THREE.Vector3(0.8, 1.15, 0.4),
        new THREE.Vector3(0.8, 0.95, 0.35),
      ]);
      const bridgePipe = new THREE.Mesh(new THREE.TubeGeometry(bridgeCurve, 12, 0.035, 6, false), chromeMat);
      modelGroup.add(bridgePipe);

      // Rotating Motor Camshaft with Eccentric Lobes
      const camShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.2, 16), chromeMat);
      camShaft.rotation.x = Math.PI / 2;
      camShaft.position.set(0, 0, -0.35);
      modelGroup.add(camShaft);

      const camLobeGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.22, 16);
      const cam1 = new THREE.Mesh(camLobeGeo, brassMat);
      cam1.position.set(-0.8, 0, -0.35);
      const cam2 = new THREE.Mesh(camLobeGeo, brassMat);
      cam2.position.set(0.8, 0, -0.35);
      modelGroup.add(cam1, cam2);

      // Return Springs
      const createCoilSpring = (xPos: number) => {
        const springGroup = new THREE.Group();
        for (let i = 0; i < 7; i++) {
          const coil = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 8, 18), chromeMat);
          coil.rotation.y = Math.PI / 2;
          coil.position.x = -0.25 + i * 0.08;
          springGroup.add(coil);
        }
        springGroup.position.set(xPos, 0, 0.35);
        return springGroup;
      };
      const spring1 = createCoilSpring(-1.3);
      const spring2 = createCoilSpring(1.3);
      modelGroup.add(spring1, spring2);

      // 4-Channel Quaternary Low-Pressure Proportioning Solenoid Valve Block
      const quatBlock = new THREE.Group();
      const quatBody = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 0.5), steel316Mat);
      quatBody.position.set(-1.8, -0.2, 0.35);
      quatBlock.add(quatBody);

      // 4 Solenoid Valves (A: Blue, B: Orange, C: Purple, D: Green)
      const solMatA = new THREE.MeshStandardMaterial({ color: 0x0284c7 });
      const solMatB = new THREE.MeshStandardMaterial({ color: 0xea580c });
      const solMatC = new THREE.MeshStandardMaterial({ color: 0x9333ea });
      const solMatD = new THREE.MeshStandardMaterial({ color: 0x16a34a });
      const solColors = [solMatA, solMatB, solMatC, solMatD];

      const solMeshes: THREE.Mesh[] = [];
      for (let i = 0; i < 4; i++) {
        const sol = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.25, 16), solColors[i]);
        sol.position.set(-1.8, 0.3 - i * 0.22, 0.62);
        sol.rotation.x = Math.PI / 2;
        quatBlock.add(sol);
        solMeshes.push(sol);
      }

      // Connecting capillary from proportioning block to Head 1 inlet
      const quatTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.9, 16),
        solventStreamMat
      );
      quatTube.rotation.z = Math.PI / 2;
      quatTube.position.set(-1.3, -0.75, 0.35);
      quatBlock.add(quatTube);
      modelGroup.add(quatBlock);

      // Fluid particles
      const fluidStream1 = createParticleStream(40, 0.3, 0.6, 0.3);
      fluidStream1.points.position.set(-0.8, 0, 0.35);
      modelGroup.add(fluidStream1.points);

      // PUMP TICK ANIMATOR
      updaters.push((time) => {
        const currentMode = pumpModeRef.current;
        quatBlock.visible = currentMode === 'quaternary';

        const strokeSpeed = 2.8;
        const phase = time * strokeSpeed;

        let stroke1 = 0;
        let stroke2 = 0;

        if (currentMode === 'parallel') {
          // 180° Out of phase: When Piston 1 retracts, Piston 2 advances
          stroke1 = Math.sin(phase);
          stroke2 = -Math.sin(phase);

          plunger1.position.x = -0.85 + stroke1 * 0.16;
          plunger2.position.x = 0.85 + stroke2 * 0.16;

          spring1.scale.x = 1.0 - stroke1 * 0.22;
          spring2.scale.x = 1.0 - stroke2 * 0.22;

          cam1.rotation.z = phase;
          cam2.rotation.z = phase + Math.PI;

          // Ruby check balls in exact alternation:
          if (stroke1 < 0) {
            // Head 1 Suction, Head 2 Discharge
            h1RubyInlet.position.y = -0.78 + 0.07;
            h1RubyOutlet.position.y = 0.72;
            h2RubyInlet.position.y = -0.78;
            h2RubyOutlet.position.y = 0.72 + 0.07;
            arrowPiston1.rotation.z = Math.PI / 2; // Inward/Suction
            arrowPiston2.rotation.z = Math.PI / 2; // Outward/Discharge
          } else {
            // Head 1 Discharge, Head 2 Suction
            h1RubyInlet.position.y = -0.78;
            h1RubyOutlet.position.y = 0.72 + 0.07;
            h2RubyInlet.position.y = -0.78 + 0.07;
            h2RubyOutlet.position.y = 0.72;
            arrowPiston1.rotation.z = -Math.PI / 2; // Outward/Discharge
            arrowPiston2.rotation.z = -Math.PI / 2; // Inward/Suction
          }

          setTelemetry({
            param1: { labelEn: 'Parallel Line Pressure', labelAr: 'ضغط الخط المتوازي', value: (215.0 + Math.sin(phase * 2) * 1.5).toFixed(1), unit: 'bar' },
            param2: { labelEn: 'Combined Flow Rate', labelAr: 'معدل التدفق المدمج', value: '1.000', unit: 'mL/min' },
            status: { textEn: 'PARALLEL DUAL PISTON (180° OPPOSITION)', textAr: 'مكبس مزدوج متوازي (إزاحة طورية 180°)', color: '#38BDF8' },
          });

          setMechanismPhase({
            en: stroke1 < 0
              ? 'Piston 1: Suction stroke (filling from bottle) · Piston 2: Compression stroke (dispensing to column)'
              : 'Piston 1: Compression stroke (dispensing to column) · Piston 2: Suction stroke (filling from bottle)',
            ar: stroke1 < 0
              ? 'البسطون 1: شوط السحب والملء من الخزان · البسطون 2: شوط الانضغاط والضخ نحو العمود'
              : 'البسطون 1: شوط الانضغاط والضخ نحو العمود · البسطون 2: شوط السحب والملء من الخزان',
          });
        } else if (currentMode === 'serial') {
          // Serial Dual Piston: Primary Head (H1) + Accumulator Head (H2)
          stroke1 = Math.sin(phase);
          // H2 acts as accumulator smoothing pulses
          stroke2 = Math.cos(phase * 0.5) * 0.6;

          plunger1.position.x = -0.85 + stroke1 * 0.18;
          plunger2.position.x = 0.85 + stroke2 * 0.08;

          cam1.rotation.z = phase;
          cam2.rotation.z = phase * 0.5;

          if (stroke1 < 0) {
            h1RubyInlet.position.y = -0.78 + 0.07;
            h1RubyOutlet.position.y = 0.72;
          } else {
            h1RubyInlet.position.y = -0.78;
            h1RubyOutlet.position.y = 0.72 + 0.07;
          }

          setTelemetry({
            param1: { labelEn: 'Accumulator Pressure', labelAr: 'ضغط الرأس التراكمي', value: '216.2', unit: 'bar' },
            param2: { labelEn: 'Pulse Dampening', labelAr: 'كفاءة تخميد النبضات', value: '99.4%', unit: 'Ripple-free' },
            status: { textEn: 'SERIAL DUAL PISTON (ACCUMULATOR)', textAr: 'مكبس مزدوج متسلسل (تراكمي مانع للنبض)', color: '#10B981' },
          });

          setMechanismPhase({
            en: 'Serial Architecture: Primary piston rapidly intakes and pre-compresses; Accumulator delivers pulse-free baseline flow',
            ar: 'المكبس المتسلسل: الرأس الرئيسي يسحب ويضغط مسبقاً، بينما يضخ الرأس التراكمي الثانوي تدفقاً مستمراً خالي من أي نبضات',
          });
        } else {
          // Quaternary Proportioning Mode
          stroke1 = Math.sin(phase);
          stroke2 = -Math.sin(phase);

          plunger1.position.x = -0.85 + stroke1 * 0.16;
          plunger2.position.x = 0.85 + stroke2 * 0.16;

          // Solenoid valve blinking during intake
          const activeVal = Math.floor(time * 3) % 4;
          solMeshes.forEach((s, idx) => {
            s.scale.setScalar(idx === activeVal ? 1.25 : 1.0);
          });

          setTelemetry({
            param1: { labelEn: 'Quaternary Gradient', labelAr: 'نسب تدرج المذيبات', value: '50% A · 30% B · 20% C', unit: 'Low-Pressure' },
            param2: { labelEn: 'Proportioning Accuracy', labelAr: 'دقة فتح الصمامات', value: '±0.05%', unit: 'RSD' },
            status: { textEn: 'QUATERNARY LOW-PRESSURE GRADIENT', textAr: 'مضخة رباعية بصمامات تناسب منخفضة الضغط', color: '#F59E0B' },
          });

          setMechanismPhase({
            en: 'Quaternary Gradient: 4 timed solenoid valves (A, B, C, D) proportion solvents during suction before compression',
            ar: 'المضخة الرباعية: صمامات التناسب الأربعة (A, B, C, D) تفتح بنسب مبرمجة أثناء السحب لمزج المذيبات قبل شوط الضغط العالي',
          });
        }

        // Particle stream update
        const pos = fluidStream1.positions;
        for (let i = 0; i < fluidStream1.count; i++) {
          pos[i * 3 + 1] += 0.015;
          if (pos[i * 3 + 1] > 0.35) pos[i * 3 + 1] = -0.35;
        }
        fluidStream1.points.geometry.attributes.position.needsUpdate = true;
      });
    } else if (visualKey === 'pump_head') {
      // ----------------------------------------------------
      // SINGLE PUMP HEAD CROSS-SECTION DETAIL & CHECK VALVES
      // ----------------------------------------------------
      const blockGeo = new THREE.BoxGeometry(1.8, 2.2, 1.2);
      const headBlock = new THREE.Mesh(blockGeo, steel316Mat);
      modelGroup.add(headBlock);
      cutawayMeshes.push(headBlock);

      const cavity = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.5, 16), glassMat);
      cavity.position.set(0, 0, 0.25);
      modelGroup.add(cavity);

      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.0, 16), sapphireMat);
      rod.rotation.x = Math.PI / 2;
      rod.position.set(0, 0, -0.3);
      modelGroup.add(rod);

      const sealMesh = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 18), sealPolymerMat);
      sealMesh.position.set(0, 0, 0.12);
      modelGroup.add(sealMesh);

      const outValveBody = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.65, 12), chromeMat);
      outValveBody.position.set(0, 1.3, 0.25);
      const outRuby = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 12), rubyMat);
      outRuby.position.set(0, 1.2, 0.25);
      modelGroup.add(outValveBody, outRuby);

      const inValveBody = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.65, 12), chromeMat);
      inValveBody.position.set(0, -1.3, 0.25);
      const inRuby = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 12), rubyMat);
      inRuby.position.set(0, -1.2, 0.25);
      modelGroup.add(inValveBody, inRuby);

      const fluidCol = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.0, 12), solventStreamMat);
      fluidCol.position.set(0, 0, 0.25);
      modelGroup.add(fluidCol);

      updaters.push((time) => {
        const stroke = Math.sin(time * 3);
        rod.position.z = -0.3 + stroke * 0.28;
        fluidCol.scale.y = 1.0 - stroke * 0.18;

        if (stroke > 0) {
          outRuby.position.y = 1.28;
          inRuby.position.y = -1.25;
          setTelemetry({
            param1: { labelEn: 'Chamber Pressure', labelAr: 'ضغط الحجرة', value: '385.2', unit: 'bar' },
            param2: { labelEn: 'Displaced Volume', labelAr: 'الحجم المزاح', value: '50.0', unit: 'µL' },
            status: { textEn: 'OUTLET DISCHARGE', textAr: 'طرد السائل عالي الضغط', color: '#38BDF8' },
          });
          setMechanismPhase({
            en: 'High-pressure ejection: Outlet ruby lifts off optical seat; solvent forced at 385 bar',
            ar: 'شوط الطرد: ارتفاع كرة الياقوت عن مقرها وضخ المذيب عند 385 bar نحو العمود',
          });
        } else {
          outRuby.position.y = 1.2;
          inRuby.position.y = -1.13;
          setTelemetry({
            param1: { labelEn: 'Chamber Pressure', labelAr: 'ضغط الحجرة', value: '-0.3', unit: 'bar (Vacuum)' },
            param2: { labelEn: 'Displaced Volume', labelAr: 'الحجم المزاح', value: '0.0', unit: 'µL' },
            status: { textEn: 'SUCTION INTAKE', textAr: 'سحب المذيب الجديد', color: '#10B981' },
          });
          setMechanismPhase({
            en: 'Intake stroke: Plunger retracts creating vacuum; inlet ball unseats to fill chamber',
            ar: 'شوط السحب: تراجع المكبس يولد ضغطاً سالباً لرفع كرة الدخول وسحب المذيب النقي',
          });
        }
      });
    } else if (visualKey === 'plunger') {
      // ----------------------------------------------------
      // RECIPROCATING SAPPHIRE PLUNGER & CROSSHEAD
      // ----------------------------------------------------
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.6, 16), sapphireMat);
      rod.rotation.z = Math.PI / 2;
      modelGroup.add(rod);

      const crosshead = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), steel316Mat);
      crosshead.position.set(-1.4, 0, 0);
      modelGroup.add(crosshead);

      const guide = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.9, 12), brassMat);
      guide.rotation.z = Math.PI / 2;
      guide.position.set(0.8, 0, 0);
      modelGroup.add(guide);

      const springGroup = new THREE.Group();
      for (let i = 0; i < 9; i++) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.035, 8, 18), chromeMat);
        coil.rotation.y = Math.PI / 2;
        coil.position.x = -1.0 + i * 0.14;
        springGroup.add(coil);
      }
      modelGroup.add(springGroup);

      updaters.push((time) => {
        const stroke = Math.sin(time * 2.8);
        const disp = stroke * 0.3;
        rod.position.x = disp;
        crosshead.position.x = -1.4 + disp;
        springGroup.scale.x = 1 - stroke * 0.25;
        springGroup.position.x = disp / 2;

        setTelemetry({
          param1: { labelEn: 'Stroke Length', labelAr: 'طول الشوط', value: (5.0 + stroke * 5.0).toFixed(1), unit: 'mm' },
          param2: { labelEn: 'Linear Velocity', labelAr: 'السرعة الخطية', value: Math.abs(Math.cos(time * 2.8) * 12).toFixed(1), unit: 'mm/s' },
          status: { textEn: 'RECIPROCATING CYCLE', textAr: 'حركة ترددية متجانسة', color: '#38BDF8' },
        });

        setMechanismPhase({
          en: `Stroke cycle: ${stroke > 0 ? 'Forward displacement (Dispensing)' : 'Return stroke (Filling)'} · Zero run-out precision`,
          ar: `دورة الإزاحة: ${stroke > 0 ? 'شوط التقدم (إزاحة السائل)' : 'شوط العودة (ملء الغرفة)'} · محاذاة ميكرومترية دقيقة`,
        });
      });
    } else if (visualKey === 'pump_seal') {
      // ----------------------------------------------------
      // DYNAMIC PLUNGER SEAL (CUTAWAY)
      // ----------------------------------------------------
      const sealUcup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.85, 0.55, 16, 1, true, 0, Math.PI * 1.5),
        sealPolymerMat
      );
      sealUcup.rotation.z = Math.PI / 2;
      modelGroup.add(sealUcup);

      const springTorus = new THREE.Mesh(
        new THREE.TorusGeometry(0.68, 0.07, 8, 18, Math.PI * 1.5),
        brassMat
      );
      springTorus.rotation.y = Math.PI / 2;
      modelGroup.add(springTorus);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 3.0, 16), sapphireMat);
      shaft.rotation.z = Math.PI / 2;
      modelGroup.add(shaft);

      const pressRing = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.85, 14), solventStreamMat);
      pressRing.rotation.y = Math.PI / 2;
      pressRing.position.x = 0.45;
      modelGroup.add(pressRing);

      updaters.push((time) => {
        const stroke = Math.sin(time * 2.8);
        shaft.position.x = stroke * 0.35;
        pressRing.scale.setScalar(1.0 + Math.sin(time * 5) * 0.06);

        setTelemetry({
          param1: { labelEn: 'Sealing Pressure', labelAr: 'ضغط العزل', value: '400.0', unit: 'bar' },
          param2: { labelEn: 'Lip Radial Force', labelAr: 'قوة شد الشفة', value: '18.4', unit: 'N/cm' },
          status: { textEn: 'DYNAMIC BOUNDARY SEAL', textAr: 'إحكام ديناميكي مانع للتسرب', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Dynamic sealing: Canted-coil spring energizes polymer lips, isolating 40 MPa pressure boundary',
          ar: 'الإحكام الديناميكي: النابض الشعاعي يعزز شفتي مانع التسريب لعزل ضغط هائل يفوق 40 MPa',
        });
      });
    } else if (visualKey === 'column') {
      // ----------------------------------------------------
      // ANALYTICAL COLUMN (C18 CHROMATOGRAPHY SEPARATION)
      // ----------------------------------------------------
      const colBody = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 3.0, 16), steel316Mat);
      colBody.rotation.z = Math.PI / 2;
      modelGroup.add(colBody);
      cutawayMeshes.push(colBody);

      const nutGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.35, 6);
      const inletNut = new THREE.Mesh(nutGeo, chromeMat);
      inletNut.rotation.z = Math.PI / 2;
      inletNut.position.x = -1.55;
      const outletNut = new THREE.Mesh(nutGeo, chromeMat);
      outletNut.rotation.z = Math.PI / 2;
      outletNut.position.x = 1.55;
      modelGroup.add(inletNut, outletNut);

      const fritGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.08, 12);
      const inletFrit = new THREE.Mesh(fritGeo, fritMat);
      inletFrit.rotation.z = Math.PI / 2;
      inletFrit.position.x = -1.35;
      const outletFrit = new THREE.Mesh(fritGeo, fritMat);
      outletFrit.rotation.z = Math.PI / 2;
      outletFrit.position.x = 1.35;
      modelGroup.add(inletFrit, outletFrit);

      const cutawayBed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.42, 0.42), glassMat);
      modelGroup.add(cutawayBed);

      const bed = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 2.4, 12), new THREE.MeshStandardMaterial({
        color: 0xf1f5f9,
        roughness: 0.95,
        transparent: true,
        opacity: 0.35,
      }));
      bed.rotation.z = Math.PI / 2;
      modelGroup.add(bed);

      // Chromatographic Analyte Bands
      const band1Mat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.8 });
      const band1 = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.12, 12), band1Mat);
      band1.rotation.z = Math.PI / 2;

      const band2Mat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.8 });
      const band2 = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.16, 12), band2Mat);
      band2.rotation.z = Math.PI / 2;

      const band3Mat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.8 });
      const band3 = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.22, 12), band3Mat);
      band3.rotation.z = Math.PI / 2;

      modelGroup.add(band1, band2, band3);

      updaters.push((time) => {
        const cycle = (time % 6.5) / 6.5;
        const p1 = (cycle * 1.5) % 1.0;
        band1.position.x = -1.2 + p1 * 2.4;
        const p2 = (cycle * 1.0) % 1.0;
        band2.position.x = -1.2 + p2 * 2.4;
        const p3 = (cycle * 0.65) % 1.0;
        band3.position.x = -1.2 + p3 * 2.4;

        setTelemetry({
          param1: { labelEn: 'Column Backpressure', labelAr: 'الضغط العكسي للعمود', value: '184.2', unit: 'bar' },
          param2: { labelEn: 'Resolution (Rs)', labelAr: 'عامل الفصل الكروماتوغرافي', value: '2.48', unit: '(Baseline resolved)' },
          status: { textEn: 'C18 PARTITION SEPARATION', textAr: 'فصل تفاضلي عبر أطوار C18', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Separation mechanism: Analytes partition differential affinity on C18 alkyl stationary phase',
          ar: 'آلية الفصل الكروماتوغرافي: توزع تفاضلي للجزيئات حسب القطبية والكراهية للماء على روابط C18',
        });
      });
    } else if (visualKey === 'detector') {
      // ----------------------------------------------------
      // OPTICAL BENCH UV/VIS PDA DETECTOR
      // ----------------------------------------------------
      const baseplate = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 2.0), darkHousingMat);
      baseplate.position.y = -0.65;
      modelGroup.add(baseplate);

      const d2Housing = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 12), chromeMat);
      d2Housing.position.set(-1.2, 0, 0);
      const plasmaArc = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), new THREE.MeshBasicMaterial({ color: 0x93c5fd }));
      plasmaArc.position.set(-1.2, 0, 0);
      modelGroup.add(d2Housing, plasmaArc);

      const cellBlock = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.85, 0.65), steel316Mat);
      cellBlock.position.set(0, 0, 0);
      const cellBore = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.7, 16), glassMat);
      cellBore.rotation.z = Math.PI / 2;
      cellBlock.add(cellBore);
      modelGroup.add(cellBlock);

      const beamIn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 1.1, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
      );
      beamIn.rotation.z = Math.PI / 2;
      beamIn.position.set(-0.6, 0, 0);
      modelGroup.add(beamIn);

      const spectrumCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.7, 1.3, 32),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
      );
      spectrumCone.rotation.z = -Math.PI / 2;
      spectrumCone.position.set(0.7, 0, 0);
      modelGroup.add(spectrumCone);

      const pdaSensor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.3, 0.45), new THREE.MeshStandardMaterial({
        color: 0x059669,
        emissive: 0x10b981,
        emissiveIntensity: 0.45,
      }));
      pdaSensor.position.set(1.35, 0, 0);
      modelGroup.add(pdaSensor);

      updaters.push((time) => {
        const peakCycle = (Math.sin(time * 2.2) + 1) / 2;
        plasmaArc.scale.setScalar(0.95 + Math.sin(time * 8) * 0.05);
        const absorbance = (peakCycle * 1.642).toFixed(3);

        setTelemetry({
          param1: { labelEn: 'UV Absorbance', labelAr: 'الامتصاص الضوئي', value: absorbance, unit: 'AU (254 nm)' },
          param2: { labelEn: 'Lamp Energy', labelAr: 'طاقة المصباح', value: '42,850', unit: 'Counts' },
          status: { textEn: 'SPECTROPHOTOMETRIC DETECTION', textAr: 'قياس طيفي وفق قانون بير-لامبرت', color: '#38BDF8' },
        });

        setMechanismPhase({
          en: `Spectrophotometric detection: Eluting peak absorbs 254 nm UV light (Absorbance = ${absorbance} AU)`,
          ar: `القياس الطيفي: المركب المتدفق يمتص الحزمة الضوئية (الامتصاصية = ${absorbance} AU) حسب بير-لامبرت`,
        });
      });
    } else if (visualKey === 'autosampler') {
      // ----------------------------------------------------
      // RHEODYNE 6-PORT INJECTION VALVE & NEEDLE
      // ----------------------------------------------------
      const stator = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.55, 16), steel316Mat);
      stator.rotation.x = Math.PI / 2;
      modelGroup.add(stator);

      const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.6, 12), darkHousingMat);
      rotor.rotation.x = Math.PI / 2;
      stator.add(rotor);

      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const portFitting = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.15, 6), peekMat);
        portFitting.position.set(Math.cos(angle) * 0.6, Math.sin(angle) * 0.6, 0.32);
        stator.add(portFitting);
      }

      const sampleLoop = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 8, 18, Math.PI * 1.5), chromeMat);
      sampleLoop.position.set(0.4, 0.4, 0.35);
      modelGroup.add(sampleLoop);

      const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.65, 12), glassMat);
      vial.position.set(-1.25, -0.45, 0);
      const septumCap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 12), peekMat);
      septumCap.position.set(-1.25, -0.1, 0);
      modelGroup.add(vial, septumCap);

      const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.1, 16), chromeMat);
      needle.position.set(-1.25, 0.5, 0);
      modelGroup.add(needle);

      updaters.push((time) => {
        const step = Math.floor(time / 2.5) % 2;
        const targetRot = step === 0 ? 0 : Math.PI / 3;
        rotor.rotation.z += (targetRot - rotor.rotation.z) * 0.15;

        if (step === 0) {
          needle.position.y = 0.15 + Math.sin(time * 3) * 0.1;
          setTelemetry({
            param1: { labelEn: 'Valve Position', labelAr: 'موضع الصمام', value: 'LOAD (Port 1-2, 3-4, 5-6)', unit: '' },
            param2: { labelEn: 'Metered Aliquot', labelAr: 'حجم العينة المسحوبة', value: '20.0', unit: 'µL' },
            status: { textEn: 'LOAD MODE (FILLING LOOP)', textAr: 'وضع التعبئة (سحب العينة)', color: '#10B981' },
          });
          setMechanismPhase({
            en: 'LOAD Mode: Needle aspirates sample from vial into 20 µL loop at atmospheric pressure',
            ar: 'وضع التعبئة (LOAD): الإبرة تسحب العينة من القارورة وتملأ حلقة الحقن عند الضغط الجوي',
          });
        } else {
          needle.position.y = 0.55;
          setTelemetry({
            param1: { labelEn: 'Valve Position', labelAr: 'موضع الصمام', value: 'INJECT (Port 2-3, 4-5, 6-1)', unit: '' },
            param2: { labelEn: 'Loop Backpressure', labelAr: 'ضغط تيار الحقن', value: '385.0', unit: 'bar' },
            status: { textEn: 'INJECT MODE (SWEEP TO COLUMN)', textAr: 'وضع الحقن (دفع العينة للعمود)', color: '#38BDF8' },
          });
          setMechanismPhase({
            en: 'INJECT Mode: 60° valve rotation inserts loop directly into 40 MPa mobile phase stream to column',
            ar: 'وضع الحقن (INJECT): دوران الصمام 60° يوجه تيار الضغط العالي لطرد العينة إلى عمود الفصل',
          });
        }
      });
    } else if (visualKey === 'degasser') {
      // ----------------------------------------------------
      // VACUUM DEGASSER
      // ----------------------------------------------------
      const chamber = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 1.5, 16), glassMat);
      modelGroup.add(chamber);

      const baseLid = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.15, 16), steel316Mat);
      baseLid.position.y = -0.75;
      const topLid = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.15, 16), steel316Mat);
      topLid.position.y = 0.75;
      modelGroup.add(baseLid, topLid);

      const coilGroup = new THREE.Group();
      for (let i = 0; i < 7; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.055, 8, 18), solventStreamMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = -0.5 + i * 0.17;
        coilGroup.add(ring);
      }
      modelGroup.add(coilGroup);

      const bubbles: THREE.Mesh[] = [];
      const bubbleGeo = new THREE.SphereGeometry(0.045, 12, 12);
      const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
      for (let i = 0; i < 20; i++) {
        const b = new THREE.Mesh(bubbleGeo, bubbleMat);
        b.position.set((Math.random() - 0.5) * 1.3, (Math.random() - 0.5) * 1.1, (Math.random() - 0.5) * 1.3);
        bubbles.push(b);
        modelGroup.add(b);
      }

      updaters.push((_, delta) => {
        bubbles.forEach((b) => {
          b.position.y += delta * 0.9;
          if (b.position.y > 0.65) {
            b.position.y = -0.65;
            b.position.x = (Math.random() - 0.5) * 1.3;
            b.position.z = (Math.random() - 0.5) * 1.3;
          }
        });

        setTelemetry({
          param1: { labelEn: 'Chamber Vacuum', labelAr: 'مستوى التفريغ', value: '-88.5', unit: 'kPa' },
          param2: { labelEn: 'Dissolved O2', labelAr: 'الأكسجين المذاب المتبقي', value: '<0.4', unit: 'ppm' },
          status: { textEn: 'ONLINE VACUUM DEGASSING', textAr: 'إزالة الغازات المفرغة المستمرة', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Vacuum degassing: Dissolved O2 & N2 gases permeate amorphous Teflon AF membrane out to vacuum pump',
          ar: 'طرد الغازات: انتشار جزيئات الأكسجين والنيتروجين الذائبة عبر مسام الغشاء إلى مضخة التفريغ',
        });
      });
    } else if (visualKey === 'column_oven') {
      // ----------------------------------------------------
      // THERMOSTATTED COLUMN OVEN
      // ----------------------------------------------------
      const ovenBox = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.9, 1.3), darkHousingMat);
      modelGroup.add(ovenBox);
      cutawayMeshes.push(ovenBox);

      const interior = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.5, 0.9), new THREE.MeshStandardMaterial({
        color: 0x451a03,
        emissive: 0x78350f,
        emissiveIntensity: 0.55,
      }));
      interior.position.z = 0.22;
      modelGroup.add(interior);

      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.7, 12), steel316Mat);
      col.rotation.z = Math.PI / 2;
      col.position.z = 0.25;
      modelGroup.add(col);

      const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.06, 6), chromeMat);
      fan.position.set(-0.75, 0, 0.25);
      fan.rotation.x = Math.PI / 2;
      modelGroup.add(fan);

      updaters.push((time) => {
        fan.rotation.z = time * 14;
        const temp = (40.0 + Math.sin(time * 0.4) * 0.04).toFixed(2);

        setTelemetry({
          param1: { labelEn: 'Current Temp', labelAr: 'درجة الحرارة الحالية', value: temp, unit: '°C' },
          param2: { labelEn: 'Set Point', labelAr: 'درجة الضبط المطلوبة', value: '40.00', unit: '°C' },
          status: { textEn: 'PELTIER ISOTHERMAL STABLE', textAr: 'استقرار حراري متجانس فائق الدقة', color: '#10B981' },
        });

        setMechanismPhase({
          en: `Isothermal regulation: Forced air convection maintains column at strictly uniform ${temp}°C`,
          ar: `الضبط الحراري المتجانس: تدوير الهواء القسري يثبت حرارة العمود بدقة عند ${temp}°C لتثبيت أزمنة الاستبقاء`,
        });
      });
    } else if (visualKey === 'flow_cell') {
      // ----------------------------------------------------
      // OPTICAL FLOW CELL (Z-CHANNEL)
      // ----------------------------------------------------
      const quartzBlock = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.3, 0.9), glassMat);
      modelGroup.add(quartzBlock);

      const zChannel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.5, 16), solventStreamMat);
      zChannel.rotation.z = Math.PI / 2;
      modelGroup.add(zChannel);

      const uvBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 16), new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.85,
      }));
      uvBeam.rotation.z = Math.PI / 2;
      modelGroup.add(uvBeam);

      updaters.push((time) => {
        const pulse = (Math.sin(time * 3) + 1) / 2;
        uvBeam.scale.y = 1.0 + pulse * 0.3;

        setTelemetry({
          param1: { labelEn: 'Optical Path Length', labelAr: 'طول المسار الضوئي', value: '10.0', unit: 'mm' },
          param2: { labelEn: 'Internal Cell Volume', labelAr: 'حجم الخلية الداخلي', value: '8.4', unit: 'µL' },
          status: { textEn: 'Z-CHANNEL OPTICAL PATH', textAr: 'مسار ضوئي Z منخفض التشتت', color: '#38BDF8' },
        });

        setMechanismPhase({
          en: '10 mm Optical path length: Flowing analyte attenuates UV beam with ultra-low dispersion',
          ar: 'المسار الضوئي 10 mm: العينة المتدفقة تمتص الحزمة الضوئية بأقل تشتت حجمي ممكن',
        });
      });
    } else if (visualKey === 'mixer') {
      // ----------------------------------------------------
      // STATIC GRADIENT MIXER
      // ----------------------------------------------------
      const mixerBody = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 2.2, 16), steel316Mat);
      mixerBody.rotation.z = Math.PI / 2;
      modelGroup.add(mixerBody);
      cutawayMeshes.push(mixerBody);

      const baffle = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.08, 8, 18, Math.PI * 2), brassMat);
      baffle.rotation.y = Math.PI / 2;
      modelGroup.add(baffle);

      const mixedFluid = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 1.9, 12), solventStreamMat);
      mixedFluid.rotation.z = Math.PI / 2;
      modelGroup.add(mixedFluid);

      updaters.push((time) => {
        baffle.rotation.x = time * 4.5;
        mixedFluid.rotation.x = time * 2.5;

        setTelemetry({
          param1: { labelEn: 'Mixing Volume', labelAr: 'حجم حجرة الخلط', value: '150.0', unit: 'µL' },
          param2: { labelEn: 'Gradient Ripple', labelAr: 'تموج خط الأساس', value: '<0.05', unit: 'mAU' },
          status: { textEn: 'HOMOGENEOUS TURBULENT BLENDING', textAr: 'مزج متجانس فائق الكفاءة', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Gradient homogenization: Helical shearing eliminates refractive index baseline ripples',
          ar: 'تجانس تدرج المذيبات: التداخل الحلزوني يمنع تموجات معامل الانكسار في خط الأساس',
        });
      });
    } else if (visualKey === 'mobile_phase') {
      // ----------------------------------------------------
      // MOBILE PHASE RESERVOIR & SINKER FRIT
      // ----------------------------------------------------
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.7, 16), glassMat);
      modelGroup.add(bottle);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.35, 12), new THREE.MeshStandardMaterial({
        color: 0x1d4ed8,
      }));
      cap.position.y = 1.0;
      modelGroup.add(cap);

      const solvent = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.2, 12), solventStreamMat);
      solvent.position.y = -0.2;
      modelGroup.add(solvent);

      const frit = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 12), fritMat);
      frit.position.y = -0.68;
      modelGroup.add(frit);

      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.9, 16), glassMat);
      tube.position.y = 0.2;
      modelGroup.add(tube);

      updaters.push((time) => {
        solvent.position.y = -0.2 + Math.sin(time * 2) * 0.02;

        setTelemetry({
          param1: { labelEn: 'Solvent Grade', labelAr: 'رتبة نقاوة المذيب', value: 'HPLC / LC-MS Grade', unit: '' },
          param2: { labelEn: 'Frit Porosity', labelAr: 'مسامية الفلتر الغاطس', value: '10.0', unit: 'µm' },
          status: { textEn: 'PARTICULATE-FREE DELIVERY', textAr: 'إمداد نقي خالٍ من الشوائب والترسبات', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Suction assembly: 10 µm sintered frit prevents particulate ingress into pump check valves',
          ar: 'أنبوب السحب: الفلتر الغاطس المسامي 10 µm يمنع دخول أي جسيمات عالقة إلى صمامات المضخة',
        });
      });
    } else if (visualKey === 'carrier_gas') {
      // ----------------------------------------------------
      // GC CARRIER GAS CYLINDER & DUAL-STAGE REGULATOR
      // ----------------------------------------------------
      const cylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.55, 2.4, 16),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.35 })
      );
      modelGroup.add(cylinder);

      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 14, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 })
      );
      cap.position.y = 1.2;
      modelGroup.add(cap);

      const brassRegMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.3 });
      const regBlock = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), brassRegMat);
      regBlock.position.set(0, 1.6, 0);
      modelGroup.add(regBlock);

      const dial1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 12), chromeMat);
      dial1.rotation.x = Math.PI / 2;
      dial1.position.set(0.25, 1.8, 0);
      modelGroup.add(dial1);

      const dial2 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 12), chromeMat);
      dial2.rotation.x = Math.PI / 2;
      dial2.position.set(-0.25, 1.8, 0);
      modelGroup.add(dial2);

      const gasStream = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.9, 16),
        solventStreamMat
      );
      gasStream.rotation.z = Math.PI / 2;
      gasStream.position.set(0.65, 1.6, 0);
      modelGroup.add(gasStream);

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Delivery Pressure', labelAr: 'ضغط المرحلة الثانية', value: '65.0', unit: 'psi' },
          param2: { labelEn: 'Gas Purity', labelAr: 'درجة نقاوة الهيليوم', value: '99.9999', unit: '%' },
          status: { textEn: 'HIGH-PURITY CARRIER FLOW', textAr: 'إمداد غاز فائق النقاوة مستقر', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Inert Helium supply: Dual-stage diaphragm regulator steps down 2000 psi cylinder pressure to 65 psi stable feed',
          ar: 'إمداد الهيليوم الخامل: منظم الضغط ثنائي المراحل يخفض ضغط الاسطوانة من 2000 psi إلى 65 psi تغذية مستقرة',
        });
      });
    } else if (visualKey === 'epc_controller') {
      // ----------------------------------------------------
      // ELECTRONIC PNEUMATICS CONTROL (EPC) MANIFOLD
      // ----------------------------------------------------
      const manifold = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 1.0, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
      );
      modelGroup.add(manifold);

      const valve1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.6, 12), chromeMat);
      valve1.position.set(-0.45, 0.65, 0);
      modelGroup.add(valve1);

      const valve2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.6, 12), chromeMat);
      valve2.position.set(0.45, 0.65, 0);
      modelGroup.add(valve2);

      const sensorDisplay = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.4, 0.05),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.6 })
      );
      sensorDisplay.position.set(0, 0, 0.42);
      modelGroup.add(sensorDisplay);

      updaters.push((time) => {
        const pulse = 24.5 + Math.sin(time * 3) * 0.05;
        setTelemetry({
          param1: { labelEn: 'Inlet Pressure', labelAr: 'ضغط مدخل العمود', value: pulse.toFixed(2), unit: 'psi' },
          param2: { labelEn: 'Total Flow', labelAr: 'التدفق الكلي للغاز', value: '54.2', unit: 'mL/min' },
          status: { textEn: 'DIGITAL CLOSED-LOOP REGULATION', textAr: 'تنظيم إلكتروني رقمي مغلق الحلقة', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Electronic feedback: Proportional micro-solenoid dynamically counters temperature viscosity changes',
          ar: 'تغذية راجعة رقمية: الصمامات التناسبية تعوض تغيرات لزوجة الغاز الحامل الناتجة عن تسخين الفرن',
        });
      });
    } else if (visualKey === 'gc_injector') {
      // ----------------------------------------------------
      // SPLIT / SPLITLESS VAPORIZING INJECTOR
      // ----------------------------------------------------
      const inletBlock = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.65, 1.8, 16),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.25 })
      );
      modelGroup.add(inletBlock);

      const septumNut = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.3, 12), chromeMat);
      septumNut.position.y = 1.0;
      modelGroup.add(septumNut);

      const linerCutaway = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, 1.2, 14),
        new THREE.MeshStandardMaterial({ color: 0x67e8f9, roughness: 0.14, metalness: 0.15, transparent: true, opacity: 0.52 })
      );
      linerCutaway.position.y = 0.1;
      modelGroup.add(linerCutaway);

      const splitVentLine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.8, 16),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8 })
      );
      splitVentLine.rotation.z = Math.PI / 3;
      splitVentLine.position.set(0.6, 0.2, 0);
      modelGroup.add(splitVentLine);

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Inlet Temperature', labelAr: 'حرارة التبخير الوميضي', value: '250.0', unit: '°C' },
          param2: { labelEn: 'Split Ratio', labelAr: 'نسبة التقسيم المبرمجة', value: '1:50', unit: '' },
          status: { textEn: 'FLASH VAPORIZATION HOMOGENEITY', textAr: 'تبخير وميضي متجانس بدون تمييز', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Split mode active: 98% of sample vapor exits split vent to prevent column overload; 2% enters column',
          ar: 'نمط التقسيم نشط: 98% من بخار العينة يخرج من مخرج التقسيم لمنع إشباع العمود، و2% يدخل للعمود الشعري',
        });
      });
    } else if (visualKey === 'gc_autosampler') {
      // ----------------------------------------------------
      // ROBOTIC TOWER AUTOSAMPLER & MICRO-SYRINGE
      // ----------------------------------------------------
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 2.2, 0.5),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
      );
      modelGroup.add(tower);

      const turret = new THREE.Mesh(
        new THREE.CylinderGeometry(0.6, 0.6, 0.15, 12),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6 })
      );
      turret.position.set(0, -0.7, 0.4);
      modelGroup.add(turret);

      const syringeCarriage = new THREE.Mesh(
        new THREE.BoxGeometry(0.25, 0.7, 0.2),
        chromeMat
      );
      syringeCarriage.position.set(0, 0.4, 0.3);
      modelGroup.add(syringeCarriage);

      const needle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.8, 12),
        chromeMat
      );
      needle.position.set(0, -0.2, 0.3);
      modelGroup.add(needle);

      updaters.push((time) => {
        const plungerY = 0.4 + Math.sin(time * 3) * 0.15;
        syringeCarriage.position.y = plungerY;
        turret.rotation.y = time * 0.8;

        setTelemetry({
          param1: { labelEn: 'Plunge Duration', labelAr: 'سرعة اختراق الإبرة', value: '<80', unit: 'ms' },
          param2: { labelEn: 'Injection Volume', labelAr: 'حجم الحقن الميكروي', value: '1.00', unit: 'µL' },
          status: { textEn: 'ZERO NEEDLE DISCRIMINATION', textAr: 'حقن فائق السرعة مانع للتبخر الإبري', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'High-speed robotic injection: Sub-100ms penetration delivers liquid plug directly into liner sweet spot',
          ar: 'حقن روبوتي فائق السرعة: اختراق بأقل من 100 ميلي ثانية يضمن وصول العينة لمركز التبخير المثالي',
        });
      });
    } else if (visualKey === 'capillary_column') {
      // ----------------------------------------------------
      // FUSED SILICA CAPILLARY COLUMN COILS & PARTITION
      // ----------------------------------------------------
      const columnCage = new THREE.Mesh(
        new THREE.TorusGeometry(0.9, 0.04, 8, 18),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85 })
      );
      modelGroup.add(columnCage);

      const goldCoilMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        metalness: 0.85,
        roughness: 0.25,
      });

      for (let t = 0; t < 6; t++) {
        const turn = new THREE.Mesh(
          new THREE.TorusGeometry(0.85 + t * 0.02, 0.018, 8, 18),
          goldCoilMat
        );
        turn.position.z = (t - 3) * 0.05;
        modelGroup.add(turn);
      }

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Column Length', labelAr: 'طول وأبعاد العمود', value: '30m × 0.25mm', unit: '' },
          param2: { labelEn: 'Theoretical Plates', labelAr: 'عدد الصفائح النظرية', value: '125,000', unit: 'N' },
          status: { textEn: 'HIGH-RESOLUTION PARTITIONING', textAr: 'فصل فائق الدقة بين الطورين', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Capillary separation: Gas phase partitioning separates volatile isomers along 30 meters of WCOT film',
          ar: 'الفصل الشعري: التوزع التفاضلي يفصل المتماكبات الكيميائية بدقة على طول 30 متراً من الطور الساكن',
        });
      });
    } else if (visualKey === 'fid_detector') {
      // ----------------------------------------------------
      // FLAME IONIZATION DETECTOR (FID) CHIMNEY & MICRO-FLAME
      // ----------------------------------------------------
      const fidBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.7, 0.7, 1.6, 16),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.25 })
      );
      modelGroup.add(fidBody);

      const collectorElectrode = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 0.6, 12),
        new THREE.MeshStandardMaterial({ color: 0x6366f1, metalness: 0.9, roughness: 0.2, wireframe: true })
      );
      collectorElectrode.position.y = 0.3;
      modelGroup.add(collectorElectrode);

      const flameCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 0.45, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 })
      );
      flameCone.position.y = -0.15;
      modelGroup.add(flameCone);

      updaters.push((time) => {
        flameCone.scale.y = 1.0 + Math.sin(time * 12) * 0.15;
        flameCone.scale.x = 1.0 + Math.cos(time * 10) * 0.1;

        setTelemetry({
          param1: { labelEn: 'FID Temperature', labelAr: 'درجة حرارة الكاشف', value: '300.0', unit: '°C' },
          param2: { labelEn: 'Electrometer Baseline', labelAr: 'إشارة خط الأساس', value: '18.4', unit: 'pA' },
          status: { textEn: 'HYDROGEN FLAME IONIZING CARBONS', textAr: 'لهب هيدروجيني متقد يؤين الكربون', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Chemi-ionization in flame: Hydrocarbons crack into CHO+ ions; collector ring gathers picoampere signal',
          ar: 'تأين كيميائي باللهب: احتراق الهيدروكربونات يولد أيونات CHO+ يلتقطها القطب الجامع كتيار بالبيكو أمبير',
        });
      });
    } else if (visualKey === 'tcd_ms_detector') {
      // ----------------------------------------------------
      // QUADRUPOLE MASS SPECTROMETER (GC-MS) INTERFACE
      // ----------------------------------------------------
      const chamber = new THREE.Mesh(
        new THREE.CylinderGeometry(0.8, 0.8, 1.8, 16),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.2 })
      );
      chamber.rotation.z = Math.PI / 2;
      modelGroup.add(chamber);

      // 4 Quadrupole Rods
      const rodGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.4, 12);
      const rodMat = chromeMat;
      [
        [-0.2, 0.2],
        [0.2, 0.2],
        [-0.2, -0.2],
        [0.2, -0.2],
      ].forEach(([x, y]) => {
        const rod = new THREE.Mesh(rodGeo, rodMat);
        rod.rotation.z = Math.PI / 2;
        rod.position.set(0, y, x);
        modelGroup.add(rod);
      });

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'High Vacuum', labelAr: 'مستوى التفريغ الفائق', value: '1.2 × 10⁻⁵', unit: 'Torr' },
          param2: { labelEn: 'Ionization Energy', labelAr: 'طاقة التأيين الإلكتروني', value: '70', unit: 'eV' },
          status: { textEn: 'QUADRUPOLE RF/DC MASS FILTER', textAr: 'فلترة الكتل بالمجال الترددي الرباعي', color: '#6366F1' },
        });

        setMechanismPhase({
          en: 'Mass deconvolution: Electron ionization at 70 eV fragments molecules into diagnostic spectral fingerprints',
          ar: 'تحليل الكتل الطيفي: التأيين الإلكتروني 70 eV يفتت الجزيئات إلى بصمات طيفية تطابق مكتبة NIST',
        });
      });
    } else if (visualKey === 'ic_suppressor') {
      // ----------------------------------------------------
      // CONTINUOUS ELECTROLYTIC MEMBRANE SUPPRESSOR (ERS)
      // ----------------------------------------------------
      const suppressorBlock = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 1.8, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.4, roughness: 0.3 })
      );
      modelGroup.add(suppressorBlock);
      cutawayMeshes.push(suppressorBlock);

      // Central Eluent Channel
      const channel = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.5, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
      );
      modelGroup.add(channel);

      // Cation-Exchange Membranes (Pink/Magenta)
      const memLeft = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 1.5, 0.6),
        new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xec4899, emissiveIntensity: 0.4 })
      );
      memLeft.position.x = -0.12;
      modelGroup.add(memLeft);

      const memRight = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 1.5, 0.6),
        new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xec4899, emissiveIntensity: 0.4 })
      );
      memRight.position.x = 0.12;
      modelGroup.add(memRight);

      // Platinum Anode & Cathode Plates
      const anode = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.4, 0.55),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.1 })
      );
      anode.position.x = -0.45;
      modelGroup.add(anode);

      const cathode = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.4, 0.55),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.1 })
      );
      cathode.position.x = 0.45;
      modelGroup.add(cathode);

      updaters.push((time) => {
        const pulse = 0.65 + Math.sin(time * 3) * 0.05;
        setTelemetry({
          param1: { labelEn: 'Electrolysis Current', labelAr: 'تيار التخميد الكهربائي', value: '43.0', unit: 'mA' },
          param2: { labelEn: 'Suppressed Baseline', labelAr: 'ناقلية خط الأساس المخمدة', value: pulse.toFixed(3), unit: 'µS/cm' },
          status: { textEn: 'ELECTROLYTIC AUTO-SUPPRESSION ACTIVE', textAr: 'تخميد غشائي إلكتروليتي مستمر نشط', color: '#06B6D4' },
        });

        setMechanismPhase({
          en: 'Electrolytic suppression: Water splitting generates H+ to neutralize KOH eluent into H2O while boosting analyte SNR',
          ar: 'تخميد إلكتروليتي: شطر الماء يولد H+ لمعادلة KOH إلى ماء متعادل ومضاعفة إشارة العينة 10 أضعاف',
        });
      });
    } else if (visualKey === 'peek_pump') {
      // ----------------------------------------------------
      // METAL-FREE PEEK DUAL-PISTON HIGH-PRESSURE PUMP
      // ----------------------------------------------------
      const peekMat = new THREE.MeshStandardMaterial({ color: 0xd9b36c, roughness: 0.35, metalness: 0.05 });
      const pumpBlock = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 1.0), peekMat);
      modelGroup.add(pumpBlock);
      cutawayMeshes.push(pumpBlock);

      // Dual Sapphire Plungers
      const sapphireMat = new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.72,
        roughness: 0.12,
        metalness: 0.25,
      });
      const rod1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2, 12), sapphireMat);
      rod1.rotation.z = Math.PI / 2;
      rod1.position.set(0, 0.25, 0.2);
      modelGroup.add(rod1);

      const rod2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2, 12), sapphireMat);
      rod2.rotation.z = Math.PI / 2;
      rod2.position.set(0, -0.25, -0.2);
      modelGroup.add(rod2);

      updaters.push((time) => {
        const stroke1 = Math.sin(time * 3) * 0.25;
        const stroke2 = -stroke1;
        rod1.position.x = stroke1;
        rod2.position.x = stroke2;

        setTelemetry({
          param1: { labelEn: 'Hydraulic Pressure', labelAr: 'الضغط الهيدروليكي', value: (15.2 + stroke1 * 0.4).toFixed(1), unit: 'MPa' },
          param2: { labelEn: 'Flow Rate', labelAr: 'معدل السريان', value: '1.00', unit: 'mL/min' },
          status: { textEn: 'METAL-FREE PEEK DUAL RECIPROCATION', textAr: 'ضخ مكبسي مزدوج خالٍ من المعادن', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Inert PEEK displacement: 180° anti-phase sapphire pistons deliver pulse-free 15 MPa flow with zero metal leaching',
          ar: 'ضخ مكبسي متناوب 180° بمكابس ياقوت أحادية البلورة ورؤوس PEEK خاملة كلياً دون أي ارتشاح معدني',
        });
      });
    } else if (visualKey === 'eluent_generator') {
      // ----------------------------------------------------
      // REAGENT-FREE ELUENT GENERATION (RFIC) CARTRIDGE
      // ----------------------------------------------------
      const rficBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.65, 1.8, 16),
        new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.3, metalness: 0.2 })
      );
      modelGroup.add(rficBody);
      cutawayMeshes.push(rficBody);

      const innerElectrolyte = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.48, 1.4, 12),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.5 })
      );
      modelGroup.add(innerElectrolyte);

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Current Applied', labelAr: 'التيار المطبق', value: '38.4', unit: 'mA' },
          param2: { labelEn: 'Eluent Concentration', labelAr: 'تركيز المحلول الشاردي', value: '25.0', unit: 'mM KOH' },
          status: { textEn: 'ELECTROLYTIC KOH SYNTHESIS ACTIVE', textAr: 'توليد إلكتروليتي آلي لمحلول KOH', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Reagent-free generation: Faraday water electrolysis synthesizes precise KOH concentration on-demand from pure water',
          ar: 'توليد خالٍ من الكواشف: التحليل الكهربائي للماء وفق قانون فاراداي يولد تركيز KOH المطلوب فورياً',
        });
      });
    } else if (visualKey === 'conductivity_detector') {
      // ----------------------------------------------------
      // THERMOSTATTED DIGITAL CONDUCTIVITY DETECTOR
      // ----------------------------------------------------
      const blockMat = new THREE.MeshStandardMaterial({ color: 0x0e7490, metalness: 0.7, roughness: 0.25 });
      const cellBlock = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.4, 0.9), blockMat);
      modelGroup.add(cellBlock);
      cutawayMeshes.push(cellBlock);

      // Platinum Electrodes
      const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 12), chromeMat);
      p1.position.set(-0.25, 0, 0);
      modelGroup.add(p1);

      const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 12), chromeMat);
      p2.position.set(0.25, 0, 0);
      modelGroup.add(p2);

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Specific Conductivity', labelAr: 'الناقلية الكهربائية النوعية', value: (0.68 + Math.sin(time * 2) * 0.02).toFixed(3), unit: 'µS/cm' },
          param2: { labelEn: 'Cell Temperature', labelAr: 'حرارة خلية الكاشف', value: '35.00', unit: '°C' },
          status: { textEn: '10 kHz AC CONDUCTOMETRIC EXCITATION', textAr: 'قياس الناقلية بتيار متناوب 10 kHz', color: '#06B6D4' },
        });

        setMechanismPhase({
          en: 'Conductometric detection: 10 kHz AC excitation measures solution conductance across platinum electrodes normalized to 25°C',
          ar: 'كشف الناقلية: تيار متناوب 10 كيلوهرتز يقيس توصيل المحلول بين قطبي البلاتين مع تعويض حراري دقيق',
        });
      });
    } else if (visualKey === 'ic_column' || visualKey === 'guard_column') {
      // ----------------------------------------------------
      // ION-EXCHANGE SEPARATION COLUMN
      // ----------------------------------------------------
      const colTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.4, 0.4, 2.0, 16),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.3, roughness: 0.3 })
      );
      modelGroup.add(colTube);
      cutawayMeshes.push(colTube);

      // Resin core with separated ion bands
      const resinCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 1.8, 12),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.7 })
      );
      modelGroup.add(resinCore);

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Oven Temperature', labelAr: 'حرارة الفرن', value: '35.0', unit: '°C' },
          param2: { labelEn: 'Theoretical Plates', labelAr: 'عدد الصفائح النظرية', value: '11,400', unit: 'N' },
          status: { textEn: 'ANION-EXCHANGE CHROMATOGRAPHY', textAr: 'فصل تبادلي أنيوني فائق الكفاءة', color: '#0284C7' },
        });

        setMechanismPhase({
          en: 'Ion-exchange separation: Quaternary ammonium resin groups electrostatically resolve 7 standard inorganic anions',
          ar: 'فصل التبادل الأيوني: مجموعات الأمونيوم الرباعية تفصل الأنيونات السبعة القياسية بدقة إلكتروستاتيكية فائقة',
        });
      });
    } else if (visualKey === 'plasma_torch') {
      // ----------------------------------------------------
      // ICP QUARTZ TORCH & 10,000 K ARGON PLASMA DISCHARGE
      // ----------------------------------------------------
      const outerQuartz = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.55, 2.4, 16),
        new THREE.MeshStandardMaterial({
          color: 0xe0f2fe,
          transparent: true,
          opacity: 0.34,
          roughness: 0.12,
          metalness: 0.15,
          depthWrite: false,
        })
      );
      modelGroup.add(outerQuartz);
      cutawayMeshes.push(outerQuartz);

      const midQuartz = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38, 0.38, 2.0, 14),
        new THREE.MeshStandardMaterial({
          color: 0x99f6e4,
          transparent: true,
          opacity: 0.3,
          roughness: 0.14,
          metalness: 0.15,
          depthWrite: false,
        })
      );
      midQuartz.position.y = -0.2;
      modelGroup.add(midQuartz);

      const injectorTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 1.8, 16),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })
      );
      injectorTube.position.y = -0.4;
      modelGroup.add(injectorTube);

      // Water-cooled copper RF load coil
      for (let i = 0; i < 4; i++) {
        const coilTurn = new THREE.Mesh(
          new THREE.TorusGeometry(0.68, 0.065, 8, 18),
          brassMat
        );
        coilTurn.rotation.x = Math.PI / 2;
        coilTurn.position.y = 0.2 + i * 0.24;
        modelGroup.add(coilTurn);
      }

      // Glowing toroidal plasma core
      const plasmaCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 14, 12),
        new THREE.MeshStandardMaterial({
          color: 0xffa62b,
          emissive: 0xff4500,
          emissiveIntensity: 2.5,
          roughness: 0.1,
          transparent: true,
          opacity: 0.9,
        })
      );
      plasmaCore.scale.set(1, 1.8, 1);
      plasmaCore.position.y = 0.55;
      modelGroup.add(plasmaCore);

      updaters.push((time) => {
        const pulse = 1.0 + Math.sin(time * 6) * 0.08;
        plasmaCore.scale.set(pulse, 1.8 * pulse, pulse);

        setTelemetry({
          param1: { labelEn: 'Forward RF Power', labelAr: 'طاقة RF المتقدمة', value: '1350', unit: 'W' },
          param2: { labelEn: 'Plasma Core Temp', labelAr: 'حرارة قلب البلازما', value: `${(9800 + Math.sin(time * 3) * 120).toFixed(0)}`, unit: 'K' },
          status: { textEn: 'TOROIDAL ARGON PLASMA ACTIVE', textAr: 'شعلة بلازما الآرغون الحلقية نشطة', color: '#F59E0B' },
        });

        setMechanismPhase({
          en: 'Toroidal RF induction: 27.12 MHz field strips argon valence electrons; sample aerosol desolvates and atomizes at 10,000 K',
          ar: 'الحث الراديوي الحلقي: حقل 27.12 MHz يؤين غاز الآرغون لتذرير وإثارة رذاذ العينة في حرارة 10,000 كلفن',
        });
      });
    } else if (visualKey === 'sample_intro') {
      // ----------------------------------------------------
      // PERISTALTIC PUMP & PELTIER CYCLONIC SPRAY CHAMBER
      // ----------------------------------------------------
      const chamberBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.3, 1.8, 16),
        glassMat
      );
      modelGroup.add(chamberBody);
      cutawayMeshes.push(chamberBody);

      const nebNozzle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.08, 0.8, 16),
        chromeMat
      );
      nebNozzle.rotation.z = Math.PI / 2;
      nebNozzle.position.set(-0.6, -0.4, 0);
      modelGroup.add(nebNozzle);

      // Swirling mist particles
      const mistGroup = new THREE.Group();
      for (let p = 0; p < 12; p++) {
        const drop = new THREE.Mesh(
          new THREE.SphereGeometry(0.04, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 })
        );
        mistGroup.add(drop);
      }
      modelGroup.add(mistGroup);

      updaters.push((time) => {
        mistGroup.rotation.y = time * 4;
        mistGroup.children.forEach((child, idx) => {
          const ang = (idx / 12) * Math.PI * 2 + time * 3;
          child.position.set(Math.cos(ang) * 0.25, -0.4 + (idx / 12) * 1.0, Math.sin(ang) * 0.25);
        });

        setTelemetry({
          param1: { labelEn: 'Peristaltic Flow', labelAr: 'تدفق المضخة التمعجية', value: '1.000', unit: 'mL/min' },
          param2: { labelEn: 'Chamber Temperature', labelAr: 'حرارة حجرة بلتييه', value: '2.0', unit: '°C' },
          status: { textEn: 'CYCLONIC DROPLET SORTING (<10 µm)', textAr: 'تصنيف الرذاذ الإعصاري (< 10 ميكرومتر)', color: '#10B981' },
        });

        setMechanismPhase({
          en: 'Aerosol sorting: High-velocity argon shears sample; cyclonic vortex drains droplets >10 µm and sends respirable mist to torch',
          ar: 'فرز الرذاذ: الآرغون السريع يفتت السائل، وتطرد الدوامة الإعصارية القطرات الكبيرة ليمر ضباب ناعم فقط إلى الشعلة',
        });
      });
    } else if (visualKey === 'optical_spectrometer') {
      // ----------------------------------------------------
      // ECHELLE POLYCHROMATOR & DUAL-VIEW OPTICAL SYSTEM
      // ----------------------------------------------------
      const polyTank = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 1.4, 1.6),
        steel316Mat
      );
      modelGroup.add(polyTank);
      cutawayMeshes.push(polyTank);

      // Echelle Grating block inside
      const grating = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.6, 0.12),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.1 })
      );
      grating.rotation.y = 0.5;
      grating.position.set(-0.3, 0.1, 0);
      modelGroup.add(grating);

      // Cross-dispersion prism
      const prism = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.3, 0.6, 3),
        new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.1, metalness: 0.25, transparent: true, opacity: 0.65 })
      );
      prism.position.set(0.4, 0.1, 0);
      modelGroup.add(prism);

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Optical Resolution', labelAr: 'التمايز الطيفي', value: '0.0058', unit: 'nm' },
          param2: { labelEn: 'Tank Temperature', labelAr: 'حرارة الحجرة البصرية', value: '35.00', unit: '°C' },
          status: { textEn: '2D ECHELLE CROSS-DISPERSION ACTIVE', textAr: 'تشتيت إيشيل ثنائي الأبعاد نشط (165-850 nm)', color: '#38BDF8' },
        });

        setMechanismPhase({
          en: '2D Echelle dispersion: High-order blazed grating and quartz prism disperse emission photons into 2D echellogram onto CCD/CID',
          ar: 'تشتيت إيشيل ثنائي الأبعاد: محزوز عالي الرتب وموشور كوارتزي يفرقان الفوتونات إلى مخطط إيشيل متزامن على كاشف CCD/CID',
        });
      });
    } else if (visualKey === 'icp_ms_interface') {
      // ----------------------------------------------------
      // MS VACUUM INTERFACE CONES (SAMPLER & SKIMMER CONES)
      // ----------------------------------------------------
      const coneFlange = new THREE.Mesh(
        new THREE.CylinderGeometry(0.8, 0.8, 0.4, 16),
        chromeMat
      );
      coneFlange.rotation.x = Math.PI / 2;
      modelGroup.add(coneFlange);
      cutawayMeshes.push(coneFlange);

      // Nickel Sampler Cone
      const samplerCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.4, 0.45, 32),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
      );
      samplerCone.rotation.x = Math.PI / 2;
      samplerCone.position.z = 0.35;
      modelGroup.add(samplerCone);

      // Skimmer Cone inside
      const skimmerCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.3, 32),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.15 })
      );
      skimmerCone.rotation.x = Math.PI / 2;
      skimmerCone.position.z = -0.15;
      modelGroup.add(skimmerCone);

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Interface Vacuum', labelAr: 'فراغ واجهة التخلية', value: '1.82', unit: 'mbar' },
          param2: { labelEn: 'Sampler Orifice', labelAr: 'قطر فوهة السحب', value: '1.00', unit: 'mm' },
          status: { textEn: 'SUPERSONIC JET ION EXTRACTION', textAr: 'استخلاص الأيونات بنفث فوق صوتي', color: '#A855F7' },
        });

        setMechanismPhase({
          en: 'Supersonic jet extraction: Nickel/Platinum cones transfer plasma cations from 1 bar into vacuum, extracting collimated ion beam',
          ar: 'الاستخلاص فوق الصوتي: مخاريط النيكل/البلاتين تنقل الأيونات الموجبة من الضغط الجوي إلى الفراغ لتشكيل حزمة أيونية نقية',
        });
      });
    } else if (visualKey === 'collision_reaction_cell') {
      // ----------------------------------------------------
      // OCTAPOLE COLLISION/REACTION CELL (CRC / KED)
      // ----------------------------------------------------
      const cellHousing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.55, 1.6, 16),
        new THREE.MeshStandardMaterial({ color: 0x581c87, metalness: 0.7, roughness: 0.3 })
      );
      cellHousing.rotation.z = Math.PI / 2;
      modelGroup.add(cellHousing);
      cutawayMeshes.push(cellHousing);

      // Octapole 8 rods
      for (let r = 0; r < 8; r++) {
        const ang = (r / 8) * Math.PI * 2;
        const rod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.04, 1.4, 16),
          chromeMat
        );
        rod.rotation.z = Math.PI / 2;
        rod.position.set(0, Math.cos(ang) * 0.28, Math.sin(ang) * 0.28);
        modelGroup.add(rod);
      }

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'He Collision Flow', labelAr: 'تدفق غاز الهيليوم للتصادم', value: '4.50', unit: 'mL/min' },
          param2: { labelEn: 'KED Energy Barrier', labelAr: 'حاجز التمييز بالطاقة KED', value: '3.0', unit: 'V' },
          status: { textEn: 'HELIUM KED POLYATOMIC SUPPRESSION', textAr: 'إزالة التداخلات الكتلية بالهيليوم KED', color: '#C084FC' },
        });

        setMechanismPhase({
          en: 'Kinetic energy discrimination (KED): Polyatomic isobars (ArO+, ArCl+) collide with He, lose speed, and are rejected by potential barrier',
          ar: 'التمييز بالطاقة الحركية: تصطدم الأيونات المتداخلة الكبيرة (ArO+, ArCl+) بالهيليوم فتفقد طاقتها ويصدها حاجز الجهد الكامن',
        });
      });
    } else if (visualKey === 'quadrupole_detector') {
      // ----------------------------------------------------
      // HYPERBOLIC QUADRUPOLE MASS FILTER & ELECTRON MULTIPLIER
      // ----------------------------------------------------
      // 4 hyperbolic rods
      const quadGroup = new THREE.Group();
      const pos = [
        { x: -0.22, y: 0.22 },
        { x: 0.22, y: 0.22 },
        { x: -0.22, y: -0.22 },
        { x: 0.22, y: -0.22 },
      ];
      pos.forEach((p) => {
        const qRod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 2.0, 12),
          chromeMat
        );
        qRod.rotation.x = Math.PI / 2;
        qRod.position.set(p.x, p.y, 0);
        quadGroup.add(qRod);
      });
      modelGroup.add(quadGroup);

      // Electron Multiplier Dynode Horn
      const emHorn = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 0.6, 24),
        new THREE.MeshStandardMaterial({ color: 0x9333ea, metalness: 0.8, roughness: 0.2 })
      );
      emHorn.rotation.x = -Math.PI / 2;
      emHorn.position.set(0, 0, 1.25);
      modelGroup.add(emHorn);

      updaters.push((time) => {
        const massScan = (20 + (Math.sin(time * 2) + 1) * 105).toFixed(1);
        setTelemetry({
          param1: { labelEn: 'Mass Filter Scan', labelAr: 'مسح مرشح الكتلة', value: massScan, unit: 'm/z' },
          param2: { labelEn: 'Turbo High Vacuum', labelAr: 'فراغ التوربو العالي', value: '1.4×10⁻⁶', unit: 'mbar' },
          status: { textEn: 'UNIT MASS RESOLUTION & DUAL DETECTION', textAr: 'فصل الكتلة بدقة 0.7 amu وعد إلكتروني', color: '#E879F9' },
        });

        setMechanismPhase({
          en: 'Resonant m/z filtration: Oscillating RF/DC electric fields stabilize only target ions, cascading into 10^7 electron pulse gain',
          ar: 'الترشيح الكتلي الطنيني: حقول RF/DC تمرر فقط نسبة m/z المطلوبة نحو الكاشف ليولد الأيون المفرد ملايين الإلكترونات',
        });
      });
    } else if (visualKey === 'rf_generator') {
      // ----------------------------------------------------
      // SOLID-STATE RF GENERATOR BLOCK
      // ----------------------------------------------------
      const rfChassis = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 1.2, 1.2),
        darkHousingMat
      );
      modelGroup.add(rfChassis);
      cutawayMeshes.push(rfChassis);

      updaters.push((time) => {
        setTelemetry({
          param1: { labelEn: 'Forward RF Power', labelAr: 'طاقة التردد الراديوي', value: '1350', unit: 'W' },
          param2: { labelEn: 'Reflected Power', labelAr: 'الطاقة المنعكسة', value: '1.8', unit: 'W' },
          status: { textEn: 'DYNAMIC AUTO-MATCHING (50 OHM)', textAr: 'مواءمة المعاوقة التلقائية (50 أوم)', color: '#D97706' },
        });

        setMechanismPhase({
          en: 'RF power generation: 27.12 MHz solid-state oscillator delivers 1350 W with automated matching network compensating matrix load',
          ar: 'توليد طاقة RF: مذبذب حالة صلبة 27.12 MHz بقدرة 1350 واط مع شبكة مواءمة تلائم تغيرات لزوجة ومصفوفة العينات',
        });
      });
    }

    // Set isometric viewing angle
    modelGroup.position.set(0, 0, 0);
    modelGroup.rotation.set(0.25, -0.4, 0);

    // Mark cutaway meshes as dynamic before material pooling
    cutawayMeshes.forEach((mesh) => {
      mesh.userData.dynamicMaterial = true;
    });

    // Mobile material optimization (disables expensive transmission pass on mobile GPUs)
    optimizeSceneMaterialsForMobile(scene, { isSoftwareGl });

    // ========================================================
    // 4. ORBIT CONTROLS (DESKTOP MOUSE + MOBILE SINGLE/PINCH TOUCH)
    // ========================================================
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = true;
    controls.minDistance = 2.0;
    controls.maxDistance = 8.5;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 0.9;
    controls.panSpeed = 0.75;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    controls.update();
    controlsRef.current = controls;

    let isDisposed = false;
    let isPageVisible = typeof document !== 'undefined' ? !document.hidden : true;
    let isInViewport = true;
    let animId: number | null = null;
    let paceTimeoutId: number | null = null;
    let dampingUntil = 0;
    const shouldPaceFrames = isSoftwareGl || isMobileDevice() || isLowEndDevice();

    let lastTime = performance.now();
    let simTime = 0;
    let lastCutawayMode: boolean | null = null;

    const pauseLoop = () => {
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      if (paceTimeoutId !== null) {
        clearTimeout(paceTimeoutId);
        paceTimeoutId = null;
      }
    };

    const scheduleRender = () => {
      if (isDisposed || !isPageVisible || !isInViewport) return;
      if (paceTimeoutId !== null) {
        clearTimeout(paceTimeoutId);
        paceTimeoutId = null;
      }
      if (animId === null) {
        lastTime = performance.now();
        animId = requestAnimationFrame(animate);
      }
    };

    const onControlStart = () => {
      isDraggingRef.current = true;
      hasUserInteractedRef.current = true;
      dampingUntil = performance.now() + 450;
      scheduleRender();
    };
    const onControlEnd = () => {
      isDraggingRef.current = false;
      dampingUntil = performance.now() + 380;
      scheduleRender();
    };
    const onControlChange = () => {
      dampingUntil = performance.now() + 320;
      scheduleRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);
    controls.addEventListener('change', onControlChange);

    // ========================================================
    // 5. DEMAND-DRIVEN & VISIBILITY-AWARE ANIMATION LOOP
    // ========================================================
    function animate(currentTime: number) {
      animId = null;
      if (isDisposed || !isPageVisible || !isInViewport) return;

      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      // Only update cutaway materials when toggle state actually changes
      if (lastCutawayMode !== cutawayModeRef.current) {
        lastCutawayMode = cutawayModeRef.current;
        cutawayMeshes.forEach((mesh) => {
          if (mesh.material instanceof THREE.MeshStandardMaterial) {
            if (lastCutawayMode) {
              mesh.material.transparent = true;
              mesh.material.opacity = 0.35;
            } else {
              mesh.material.transparent = false;
              mesh.material.opacity = 1.0;
            }
          }
        });
      }

      if (isPlayingRef.current) {
        simTime += delta * speedRef.current;
        updaters.forEach((fn) => fn(simTime, delta));
      }

      controls.autoRotate = isPlayingRef.current && !isDraggingRef.current;
      controls.autoRotateSpeed = 0.85;
      controls.update();

      renderer.render(scene, camera);

      const isDamping = controls.enableDamping && performance.now() < dampingUntil;
      if (isPlayingRef.current || isDraggingRef.current || isDamping) {
        if (shouldPaceFrames && !isDraggingRef.current) {
          paceTimeoutId = window.setTimeout(() => {
            paceTimeoutId = null;
            if (!isDisposed && isPageVisible && isInViewport && animId === null) {
              animId = requestAnimationFrame(animate);
            }
          }, 33);
        } else {
          animId = requestAnimationFrame(animate);
        }
      }
    }

    requestRenderRef.current = scheduleRender;
    scheduleRender();

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (!isPageVisible) {
        pauseLoop();
      } else {
        scheduleRender();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          isInViewport = visible;
          if (!visible) {
            pauseLoop();
          } else {
            scheduleRender();
          }
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(container);
    }

    // ========================================================
    // 6. DYNAMIC RESIZE, DPR SCALING & ORIENTATION HANDLERS
    // ========================================================
    const dom = renderer.domElement;

    const applyResize = () => {
      if (isDisposed || !container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 360;
      if (w <= 0 || h <= 0) return;

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();

      rendererRef.current.setPixelRatio(getOptimalPixelRatio(isSoftwareGl));
      rendererRef.current.setSize(w, h, false);

      if (!hasUserInteractedRef.current) {
        cameraRef.current.position.copy(getAdaptiveCameraPose(w, h));
        controls.target.set(0, 0, 0);
      }
      controls.update();
      scheduleRender();
    };

    const resizeObserver = new ResizeObserver(applyResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', applyResize);
    window.addEventListener('orientationchange', applyResize);

    return () => {
      isDisposed = true;
      requestRenderRef.current = null;
      pauseLoop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      intersectionObserver?.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', applyResize);
      window.removeEventListener('orientationchange', applyResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      controlsRef.current = null;
      disposeThreeScene(scene);
      if (container.contains(dom)) {
        container.removeChild(dom);
      }
      renderer.dispose();
    };
  }, [visualKey]);

  const handleZoom = (delta: number) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    hasUserInteractedRef.current = true;
    const dir = camera.position.clone().sub(controls.target);
    const currentDist = Math.max(dir.length(), 0.001);
    const nextDist = Math.max(2.0, Math.min(8.5, currentDist + delta));
    dir.normalize().multiplyScalar(nextDist);
    camera.position.copy(controls.target).add(dir);
    controls.update();
    requestRenderRef.current?.();
  };

  const handleResetCamera = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const modelGroup = modelGroupRef.current;
    const container = mountRef.current;
    if (!camera || !controls || !modelGroup) return;
    hasUserInteractedRef.current = false;
    const w = container?.clientWidth || window.innerWidth;
    const h = container?.clientHeight || 360;
    camera.position.copy(getAdaptiveCameraPose(w, h));
    controls.target.set(0, 0, 0);
    modelGroup.rotation.set(0.25, -0.4, 0);
    controls.update();
    requestRenderRef.current?.();
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center select-none overflow-hidden rounded-2xl bg-[#0A0F1D] border-2 border-[#1E293B] shadow-2xl">
      {/* 1. THREE.JS CANVAS */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title={isArabic ? 'اسحب لتدوير النموذج ثلاثي الأبعاد والآلية الهندسية' : 'Drag to rotate 3D engineering mechanism'}
      />

      {/* 2. TOP BANNER: COMPONENT TITLE & CUTAWAY TOGGLE */}
      <div
        className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10 pointer-events-none"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="glass-hud-dark px-3 py-1.5 rounded-xl border border-[#38BDF8]/40 shadow-lg flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] shrink-0" />
          <span className="text-[11px] font-mono font-bold tracking-wider text-[#38BDF8]">
            {isArabic
              ? `${componentNameAr ? `${componentNameAr} · ` : ''}محاكاة 3D واقعية لآلية العمل`
              : `${componentNameEn ? `${componentNameEn} · ` : ''}REALISTIC 3D WORKING MECHANISM`}
          </span>
        </div>

        {/* CUTAWAY VIEW TOGGLE */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={() => setCutawayMode((prev) => !prev)}
            className={`adaptive-hover-btn px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md ${
              cutawayMode
                ? 'bg-[#0284C7] text-white border border-cyan-300/40'
                : 'bg-slate-800 text-slate-300 border border-slate-700 hover:text-white'
            }`}
            title={isArabic ? 'التبديل بين العرض المقطعي الداخلي والهيكل الخارجي' : 'Toggle Cutaway / Internal Mechanics'}
          >
            <Layers className="w-3 h-3" />
            <span>{isArabic ? (cutawayMode ? 'مقطع داخلي' : 'هيكل مصمت') : cutawayMode ? 'CUTAWAY' : 'SOLID'}</span>
          </button>
        </div>
      </div>

      {/* 3. PUMP ARCHITECTURE MODE SELECTOR (ONLY FOR HPLC PUMP) */}
      {isPump && (
        <div
          className="absolute top-12 left-2.5 right-2.5 z-10 flex items-center justify-center gap-1.5 pointer-events-auto"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <div className="glass-hud-dark p-1 rounded-xl border border-cyan-500/30 shadow-xl flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full">
            <span className="text-[10px] font-mono font-bold text-slate-400 px-1.5 shrink-0">
              {isArabic ? 'نمط عمل المضخة:' : 'Pump Type:'}
            </span>
            <button
              onClick={() => setPumpMode('parallel')}
              className={`adaptive-hover-btn px-2 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer flex items-center gap-1 shrink-0 ${
                pumpMode === 'parallel'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title={isArabic ? 'المكبس المزدوج المتوازي (180° إزاحة طورية)' : 'Parallel Dual-Piston (180° Out of Phase)'}
            >
              <Split className="w-3 h-3" />
              <span>{isArabic ? 'ثنائية متوازية (180°)' : 'Parallel Dual-Piston'}</span>
            </button>

            <button
              onClick={() => setPumpMode('serial')}
              className={`adaptive-hover-btn px-2 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer flex items-center gap-1 shrink-0 ${
                pumpMode === 'serial'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title={isArabic ? 'المكبس المزدوج المتسلسل (الرأس الأولي + التراكمي)' : 'Serial Dual-Piston (Primary + Accumulator)'}
            >
              <Workflow className="w-3 h-3" />
              <span>{isArabic ? 'ثنائية متسلسلة (تراكمية)' : 'Serial Dual-Piston'}</span>
            </button>

            <button
              onClick={() => setPumpMode('quaternary')}
              className={`adaptive-hover-btn px-2 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer flex items-center gap-1 shrink-0 ${
                pumpMode === 'quaternary'
                  ? 'bg-[#D97706] text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title={isArabic ? 'المضخة الرباعية بصمامات تناسب 4 مذيبات' : 'Quaternary Pump (4-Solvent Proportioning)'}
            >
              <Boxes className="w-3 h-3" />
              <span>{isArabic ? 'رباعية التناسب (A,B,C,D)' : 'Quaternary (4-Ch)'}</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. SCIENTIFIC TELEMETRY HUD (METRICS) */}
      <div
        className={`absolute ${isPump ? 'top-22' : 'top-12'} left-2.5 z-10 flex flex-col gap-1.5 pointer-events-none`}
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="glass-hud-dark px-2.5 py-1 rounded-lg border border-slate-700/80 shadow-md flex items-center gap-2">
          <Gauge className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <div className="text-[10px] font-mono">
            <span className="text-slate-400">{isArabic ? telemetry.param1.labelAr : telemetry.param1.labelEn}: </span>
            <span className="font-bold text-cyan-300">{telemetry.param1.value}</span>{' '}
            <span className="text-slate-400">{telemetry.param1.unit}</span>
          </div>
        </div>

        <div className="glass-hud-dark px-2.5 py-1 rounded-lg border border-slate-700/80 shadow-md flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <div className="text-[10px] font-mono">
            <span className="text-slate-400">{isArabic ? telemetry.param2.labelAr : telemetry.param2.labelEn}: </span>
            <span className="font-bold text-emerald-300">{telemetry.param2.value}</span>{' '}
            <span className="text-slate-400">{telemetry.param2.unit}</span>
          </div>
        </div>
      </div>

      {/* 5. FLOATING REAL-TIME WORKING MECHANISM PHASE BADGE */}
      <div
        className="glass-hud-dark absolute bottom-14 left-2.5 right-2.5 z-10 px-3.5 py-2 rounded-xl border border-[#0284C7]/40 shadow-xl flex items-center gap-2.5 pointer-events-none"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <Zap className="w-4 h-4 text-[#38BDF8] shrink-0 animate-pulse" />
        <span className="text-xs font-semibold text-slate-100 break-words leading-tight">
          {isArabic ? mechanismPhase.ar : mechanismPhase.en}
        </span>
      </div>

      {/* 6. BOTTOM CONTROLS TOOLBAR */}
      <div className="glass-hud-dark absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 p-1.5 rounded-xl border border-slate-700 shadow-xl pointer-events-auto">
        <button
          onClick={() => setIsPlaying((prev) => !prev)}
          className={`adaptive-hover-btn p-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
            isPlaying ? 'bg-[#0284C7] text-white shadow-xs' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
          }`}
          title={isArabic ? (isPlaying ? 'إيقاف مؤقت' : 'تشغيل') : isPlaying ? 'Pause Simulation' : 'Resume Simulation'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={() => setSpeed((prev) => (prev === 0.5 ? 1 : prev === 1 ? 2 : 0.5))}
          className="adaptive-hover-btn px-2 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg text-[11px] font-mono font-bold transition cursor-pointer"
          title={isArabic ? 'تغيير سرعة الحركة' : 'Cycle speed (0.5x, 1x, 2x)'}
        >
          {speed}x
        </button>

        <div className="w-px h-4 bg-slate-700 mx-0.5" />

        <button
          onClick={() => handleZoom(-0.5)}
          className="adaptive-hover-btn p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
          title={isArabic ? 'تكبير (+)' : 'Zoom In (+)'}
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => handleZoom(0.5)}
          className="adaptive-hover-btn p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
          title={isArabic ? 'تصغير (-)' : 'Zoom Out (-)'}
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={handleResetCamera}
          className="adaptive-hover-btn p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
          title={isArabic ? 'إعادة ضبط الكاميرا' : 'Reset View'}
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
