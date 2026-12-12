import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  TbArrowLeft,
  TbArrowRight,
  TbAtom,
  TbBatteryCharging2,
  TbCompass,
  TbCpu,
  TbDroplet,
  TbExternalLink,
  TbFlame,
  TbFlask,
  TbFlask2,
  TbRecycle,
  TbSchool,
  TbSparkles,
  TbWorld,
} from 'react-icons/tb';
import starIcon from '../assets/star.png';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;
const MotionP = motion.p;
const MotionSection = motion.section;
const MotionSpan = motion.span;

const CHE_TRACKS = [
  {
    id: 'catalysis',
    label: 'Catalysis & Reaction Engg',
    badge: 'Reactors',
    icon: TbFlame,
    title: 'Catalysis, Reactor Design & Green Chemical Processes',
    summary:
      'Design high-selectivity catalysts, packed-bed and fluidized reactors, and integrated biorefineries that convert biomass and industrial streams into clean fuels and chemicals.',
    highlights: [
      'Heterogeneous catalysis & reaction kinetics modeling',
      'Biomass pyrolysis & zero-waste biorefinery design',
      'Green hydrogen via catalytic methane decomposition',
    ],
    filename: 'reactor_kinetics.che',
    equation: 'CH4(g) + Cat(Ni) → C(CNT) + 2 H2(g)',
    snippet: [
      { type: 'comment', text: '# IITD CHE // Catalysis & Reaction Engineering' },
      { type: 'code', text: 'reactor = PackedBedReactor(T_kelvin=873, P_bar=2.5)' },
      { type: 'code', text: 'reactor.load_catalyst("Bimetallic_NiFe_Al2O3")' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'conversion = reactor.simulate_kinetics(' },
      { type: 'code', text: '    feed="Biogas_Methane", space_vel=12000' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> H2 Selectivity: 96.8% | Zero-COx pathway' },
    ],
  },
  {
    id: 'energy',
    label: 'Electrochemical Energy',
    badge: 'Clean Tech',
    icon: TbBatteryCharging2,
    title: 'Flow Batteries, Fuel Cells & CO₂ Electro-Conversion',
    summary:
      'Engineer next-generation energy storage—from Vanadium Redox Flow Batteries and PEM fuel cells to electrochemical CO₂ reduction and spent battery recycling.',
    highlights: [
      'Vanadium & polymer-based aqueous redox flow batteries',
      'Polymer electrolyte membrane (PEM) fuel cell stacks',
      'Electrochemical & photocatalytic CO₂ valorization',
    ],
    filename: 'vrfb_cell_stack.che',
    equation: 'VO2+ + V2+ + 2H+ ⇌ VO2+ + V3+ + H2O',
    snippet: [
      { type: 'comment', text: '// IITD CHE // Electrochemical Energy Storage' },
      { type: 'code', text: 'stack = RedoxFlowBattery(electrolyte="V4+/V5+")' },
      { type: 'code', text: 'stack.set_membrane("Sulfonated_PEEK", thick_um=45)' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'efficiency = stack.run_cycle(' },
      { type: 'code', text: '    current_density_mA=120, temp_C=30' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Round-trip efficiency: 84.5% | Grid-ready' },
    ],
  },
  {
    id: 'process',
    label: 'Process Systems & AI',
    badge: 'Simulation',
    icon: TbCpu,
    title: 'Multiscale Modeling, Transport & Process Optimization',
    summary:
      'Combine fluid mechanics, thermodynamics, and machine learning to model multiphase reactors, optimize plant-wide distillation networks, and automate industrial control.',
    highlights: [
      'Computational fluid dynamics (CFD) of multiphase flows',
      'Process intensification & energy-efficient separations',
      'Data-driven soft sensors & model predictive control',
    ],
    filename: 'process_optimizer.sys',
    equation: 'min Σ(Energy_Duty) s.t. Purity >= 99.5%',
    snippet: [
      { type: 'comment', text: '# IITD CHE // Process Systems & Transport' },
      { type: 'code', text: 'column = DistillationTrain(stages=42, reflux=1.8)' },
      { type: 'code', text: 'cfd_mesh = MultiphaseSolver.discretize(column)' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'optimal = ProcessMPC.minimize_reboiler_duty(' },
      { type: 'code', text: '    cfd_mesh, purity_target=0.995' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Energy saved: 28.4% | Steady-state locked' },
    ],
  },
  {
    id: 'materials',
    label: 'Polymers & Biopharma',
    badge: 'Materials',
    icon: TbRecycle,
    title: 'Smart Fluids, Membranes & Biopharma Separations',
    summary:
      'Formulate shear-thickening fluids for defense armor, high-barrier polymer nanocomposites, water purification membranes, and continuous monoclonal antibody processing.',
    highlights: [
      'Shear-thickening fluids (STFs) & polymer nanocomposites',
      'Membrane separations for water & gas purification',
      'Continuous biopharma manufacturing & PAT analytics',
    ],
    filename: 'polymer_membrane.mat',
    equation: 'Flux(J) = Permeability(P) · ΔP / Δx',
    snippet: [
      { type: 'comment', text: '// IITD CHE // Advanced Materials & Separations' },
      { type: 'code', text: 'matrix = PolymerNanocomposite(filler="Silica_NP")' },
      { type: 'code', text: 'membrane = ThinFilmComposite.cast(matrix)' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'result = membrane.test_separation(' },
      { type: 'code', text: '    stream="Industrial_Brine", pressure_bar=18' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Salt rejection: 99.1% | High-flux active' },
    ],
  },
];

const CHE_PROGRAMS = [
  {
    degree: '4-Year B.Tech',
    campus: 'IIT Delhi Campus',
    icon: TbFlask,
    detail:
      'Strong core in thermodynamics, fluid mechanics, heat & mass transfer, and reaction engineering with electives across energy, AI, and materials.',
  },
  {
    degree: '5-Year Dual Degree',
    campus: 'B.Tech + M.Tech · IIT Delhi',
    icon: TbSchool,
    detail:
      'Integrated five-year track pairing undergraduate chemical engineering fundamentals with an intensive M.Tech research thesis in specialized labs.',
  },
  {
    degree: '4-Year B.Tech',
    campus: 'IIT Delhi – Abu Dhabi Campus',
    icon: TbAtom,
    detail:
      'Delivered at the IIT Delhi – Abu Dhabi campus with focus on sustainable process engineering, clean energy, and global chemical industries.',
  },
];

const HERO_PILLS = [
  'Est. 1961 · IIT Delhi',
  '4-Yr B.Tech & 5-Yr Dual',
  'B.Tech · Abu Dhabi',
];

function drawGraduatedBeaker(ctx, vessel, tick, pointer, hasPointer, isDark) {
  const { x, y, w, h, fillRatio, type, tone, tilt, stirBoost } = vessel;

  const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
  const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
  const cyanRgb = isDark ? '56, 189, 248' : '2, 132, 199';
  const rgb = tone === 0 ? tealRgb : tone === 1 ? emeraldRgb : cyanRgb;

  const glassAlpha = (isDark ? 0.28 : 0.24) + stirBoost * 0.45;
  const liquidAlpha = (isDark ? 0.16 : 0.14) + stirBoost * 0.24;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  const halfW = w * 0.5;
  const halfH = h * 0.5;
  const topY = -halfH;
  const botY = halfH;
  const liquidTopY = botY - h * fillRatio;

  // Define vessel silhouette path
  ctx.beginPath();
  if (type === 'beaker') {
    // Classic cylindrical beaker with flared pouring lip
    ctx.moveTo(-halfW * 1.08, topY);
    ctx.lineTo(-halfW, topY + h * 0.08);
    ctx.lineTo(-halfW, botY - 8);
    ctx.quadraticCurveTo(-halfW, botY, -halfW + 8, botY);
    ctx.lineTo(halfW - 8, botY);
    ctx.quadraticCurveTo(halfW, botY, halfW, botY - 8);
    ctx.lineTo(halfW, topY + h * 0.08);
    ctx.lineTo(halfW * 1.08, topY);
  } else {
    // Erlenmeyer conical flask
    const neckW = halfW * 0.34;
    const neckY = topY + h * 0.28;
    ctx.moveTo(-neckW * 1.2, topY);
    ctx.lineTo(-neckW, topY + h * 0.06);
    ctx.lineTo(-neckW, neckY);
    ctx.lineTo(-halfW, botY - 10);
    ctx.quadraticCurveTo(-halfW * 1.02, botY, -halfW + 10, botY);
    ctx.lineTo(halfW - 10, botY);
    ctx.quadraticCurveTo(halfW * 1.02, botY, halfW, botY - 10);
    ctx.lineTo(neckW, neckY);
    ctx.lineTo(neckW, topY + h * 0.06);
    ctx.lineTo(neckW * 1.2, topY);
  }

  // Clip & render sloshing liquid inside the glassware
  ctx.save();
  ctx.clip();

  const waveAmp = 2.5 + stirBoost * 6.5;
  const waveFreq = 0.09;
  const pointerTilt =
    hasPointer && stirBoost > 0.05
      ? Math.max(-0.18, Math.min(0.18, ((pointer.x - x) / 220) * 0.14))
      : 0;

  ctx.beginPath();
  ctx.moveTo(-halfW * 1.2, botY + 4);
  for (let lx = -halfW * 1.2; lx <= halfW * 1.2; lx += 4) {
    const ly =
      liquidTopY +
      lx * pointerTilt +
      Math.sin(lx * waveFreq + tick * (2.2 + stirBoost * 3)) * waveAmp;
    ctx.lineTo(lx, ly);
  }
  ctx.lineTo(halfW * 1.2, botY + 4);
  ctx.closePath();

  const liqGrad = ctx.createLinearGradient(0, liquidTopY, 0, botY);
  liqGrad.addColorStop(0, `rgba(${rgb}, ${liquidAlpha + 0.08})`);
  liqGrad.addColorStop(1, `rgba(${rgb}, ${liquidAlpha * 0.55})`);
  ctx.fillStyle = liqGrad;
  ctx.fill();

  // Bright liquid meniscus highlight
  ctx.beginPath();
  for (let lx = -halfW * 1.2; lx <= halfW * 1.2; lx += 4) {
    const ly =
      liquidTopY +
      lx * pointerTilt +
      Math.sin(lx * waveFreq + tick * (2.2 + stirBoost * 3)) * waveAmp;
    if (lx === -halfW * 1.2) {
      ctx.moveTo(lx, ly);
    } else {
      ctx.lineTo(lx, ly);
    }
  }
  ctx.strokeStyle = `rgba(${rgb}, ${glassAlpha + 0.15})`;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Micro-bubbles inside liquid
  for (let b = 0; b < 4; b += 1) {
    const bx = ((b - 1.5) * halfW * 0.36) + Math.sin(tick * 2 + b * 2) * 3;
    const progress = ((tick * (0.45 + stirBoost * 0.6) + b * 0.27) % 1);
    const by = botY - 6 - progress * (h * fillRatio - 8);
    ctx.fillStyle = `rgba(${rgb}, ${glassAlpha + 0.2})`;
    ctx.beginPath();
    ctx.arc(bx, by, 1.6 + (b % 2) * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // Draw outer glassware outline
  ctx.strokeStyle = `rgba(${rgb}, ${glassAlpha})`;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Graduated measurement ticks on the side
  ctx.beginPath();
  for (let t = 1; t <= 4; t += 1) {
    const ty = botY - (h * 0.68 * t) / 4.5;
    const tickLen = t % 2 === 0 ? 9 : 5;
    const edgeX =
      type === 'beaker'
        ? -halfW + 3
        : -halfW * (1 - (botY - ty) / (h * 1.25)) + 5;
    ctx.moveTo(edgeX, ty);
    ctx.lineTo(edgeX + tickLen, ty);
  }
  ctx.strokeStyle = `rgba(${rgb}, ${glassAlpha * 0.85})`;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.restore();
}

function ChemicalBeakerCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return undefined;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let animationId = 0;
    const vaporRings = [];

    // Beakers & Erlenmeyer flasks positioned artfully across background
    const VESSEL_LAYOUT = [
      { rx: 0.08, ry: 0.17, w: 54, h: 68, fill: 0.56, type: 'beaker', tone: 0 },
      { rx: 0.91, ry: 0.2, w: 60, h: 74, fill: 0.52, type: 'flask', tone: 1 },
      { rx: 0.14, ry: 0.43, w: 58, h: 72, fill: 0.62, type: 'flask', tone: 2 },
      { rx: 0.88, ry: 0.48, w: 52, h: 64, fill: 0.58, type: 'beaker', tone: 0 },
      { rx: 0.07, ry: 0.72, w: 56, h: 70, fill: 0.6, type: 'beaker', tone: 1 },
      { rx: 0.92, ry: 0.76, w: 62, h: 76, fill: 0.54, type: 'flask', tone: 2 },
      { rx: 0.52, ry: 0.13, w: 46, h: 58, fill: 0.5, type: 'beaker', tone: 2 },
      { rx: 0.48, ry: 0.88, w: 54, h: 66, fill: 0.55, type: 'flask', tone: 0 },
    ];

    const vessels = VESSEL_LAYOUT.map((item, idx) => ({
      ...item,
      phase: idx * 1.15,
      driftX: (Math.random() - 0.5) * 0.00018,
      driftY: (Math.random() - 0.5) * 0.00018,
    }));

    // Rising effervescent bubbles across the whole canvas
    const BUBBLE_COUNT = 38;
    const bubbles = Array.from({ length: BUBBLE_COUNT }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vy: -0.00045 - Math.random() * 0.00055,
      vx: (Math.random() - 0.5) * 0.00025,
      r: 2.2 + (idx % 4) * 1.4,
      tone: idx % 3,
      wobble: Math.random() * Math.PI * 2,
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function handlePointerDown(event) {
      if (reducedMotion) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      if (px >= 0 && px <= rect.width && py >= 0 && py <= rect.height) {
        vaporRings.push({ x: px, y: py, radius: 10, alpha: 0.5 });
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', handlePointerDown);

    let tick = 0;

    function draw() {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark';
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const cyanRgb = isDark ? '56, 189, 248' : '2, 132, 199';

      const pointer = pointerRef.current;
      const hasPointer = pointer.active && width > 0 && height > 0;
      const stirRadius = 240;

      // Soft catalytic aura under cursor
      if (hasPointer) {
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          240
        );
        aura.addColorStop(
          0,
          isDark ? 'rgba(73, 213, 219, 0.14)' : 'rgba(72, 174, 177, 0.13)'
        );
        aura.addColorStop(
          0.5,
          isDark ? 'rgba(52, 211, 153, 0.07)' : 'rgba(16, 185, 129, 0.06)'
        );
        aura.addColorStop(1, 'rgba(73, 213, 219, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw rising effervescent bubbles
      for (const b of bubbles) {
        if (!reducedMotion) {
          b.y += b.vy;
          b.x += b.vx + Math.sin(tick * 1.4 + b.wobble) * 0.00018;

          if (b.y < -0.03) {
            b.y = 1.03;
            b.x = Math.random();
          }
          if (b.x < 0.02 || b.x > 0.98) {
            b.vx *= -1;
          }

          if (hasPointer) {
            const bx = b.x * width;
            const by = b.y * height;
            const dx = pointer.x - bx;
            const dy = pointer.y - by;
            const dist = Math.hypot(dx, dy);
            if (dist > 22 && dist < stirRadius) {
              const pull = (1 - dist / stirRadius) * 0.00035;
              b.x += (dx / dist) * pull;
              b.y -= pull * 0.8;
            }
          }
        }

        const bx = b.x * width;
        const by = b.y * height;
        let boost = 0;
        if (hasPointer) {
          const dist = Math.hypot(bx - pointer.x, by - pointer.y);
          if (dist < stirRadius) {
            boost = 1 - dist / stirRadius;
          }
        }

        const rgb = b.tone === 0 ? tealRgb : b.tone === 1 ? emeraldRgb : cyanRgb;
        const alpha = (isDark ? 0.22 : 0.18) + boost * 0.45;
        const radius = b.r + boost * 2.4;

        ctx.strokeStyle = `rgba(${rgb}, ${alpha + 0.12})`;
        ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.35})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(bx, by, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Tiny specular dot on bubble rim
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(bx - radius * 0.32, by - radius * 0.32, Math.max(0.8, radius * 0.22), 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw graduated beakers & conical flasks
      for (const v of vessels) {
        const floatY = reducedMotion ? 0 : Math.sin(tick * 0.9 + v.phase) * 7;
        const floatX = reducedMotion ? 0 : Math.cos(tick * 0.7 + v.phase) * 4;
        const vx = v.rx * width + floatX;
        const vy = v.ry * height + floatY;

        let stirBoost = 0;
        let tilt = reducedMotion ? 0 : Math.sin(tick * 0.8 + v.phase) * 0.04;

        if (hasPointer) {
          const dx = pointer.x - vx;
          const dy = pointer.y - vy;
          const dist = Math.hypot(dx, dy);
          if (dist < stirRadius) {
            stirBoost = 1 - dist / stirRadius;
            tilt += Math.max(-0.16, Math.min(0.16, (dx / stirRadius) * 0.16));
          }
        }

        drawGraduatedBeaker(
          ctx,
          {
            x: vx,
            y: vy,
            w: v.w,
            h: v.h,
            fillRatio: v.fill,
            type: v.type,
            tone: v.tone,
            tilt,
            stirBoost,
          },
          tick,
          pointer,
          hasPointer,
          isDark
        );
      }

      // Click vapor reaction rings
      for (let i = vaporRings.length - 1; i >= 0; i -= 1) {
        const r = vaporRings[i];
        r.radius += 5.4;
        r.alpha *= 0.94;
        if (r.alpha <= 0.02) {
          vaporRings.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${tealRgb}, ${r.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="che-beaker-canvas"
      aria-hidden="true"
    />
  );
}

function CheSpotlightTiltCard({
  children,
  className = '',
  maxTilt = 5.5,
  as = 'div',
  ...motionProps
}) {
  const cardRef = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothRx = useSpring(rx, { stiffness: 260, damping: 24 });
  const smoothRy = useSpring(ry, { stiffness: 260, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, rgba(73, 213, 219, 0.16), rgba(52, 211, 153, 0.08) 46%, transparent 74%)`;

  function handlePointerMove(event) {
    const el = cardRef.current;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    spotX.set(Math.max(0, Math.min(100, px * 100)));
    spotY.set(Math.max(0, Math.min(100, py * 100)));
    rx.set((0.5 - py) * maxTilt * 2);
    ry.set((px - 0.5) * maxTilt * 2);
  }

  function handlePointerLeave() {
    rx.set(0);
    ry.set(0);
  }

  const MotionTag = motion[as] || MotionDiv;

  return (
    <MotionTag
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX: smoothRx,
        rotateY: smoothRy,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={`che-tilt-card ${className}`}
      {...motionProps}
    >
      <MotionDiv
        className="che-card-spotlight"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />
      {children}
    </MotionTag>
  );
}

export default function ChemicalExperience({
  branch,
  displayTitle,
  lead,
  accent,
  prevBranch,
  nextBranch,
}) {
  const pageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [activeTrackId, setActiveTrackId] = useState(CHE_TRACKS[0].id);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const cursorPxX = useMotionValue(-400);
  const cursorPxY = useMotionValue(-400);

  const springNormX = useSpring(normX, { stiffness: 120, damping: 22 });
  const springNormY = useSpring(normY, { stiffness: 120, damping: 22 });
  const smoothCursorX = useSpring(cursorPxX, { stiffness: 220, damping: 28 });
  const smoothCursorY = useSpring(cursorPxY, { stiffness: 220, damping: 28 });

  const orbTopX = useTransform(springNormX, [-1, 1], [-36, 36]);
  const orbTopY = useTransform(springNormY, [-1, 1], [-26, 26]);
  const orbSideX = useTransform(springNormX, [-1, 1], [30, -30]);
  const orbSideY = useTransform(springNormY, [-1, 1], [22, -22]);

  const gridMask = useMotionTemplate`radial-gradient(410px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.14) 55%, transparent 82%)`;
  const pageSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(73, 213, 219, 0.11), rgba(52, 211, 153, 0.05) 45%, transparent 74%)`;

  function handlePagePointerMove(event) {
    const pageEl = pageRef.current;
    if (!pageEl) {
      return;
    }
    const rect = pageEl.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    pointerRef.current = { x, y, active: true };
    cursorPxX.set(x);
    cursorPxY.set(y);

    normX.set((event.clientX / window.innerWidth) * 2 - 1);
    normY.set((event.clientY / window.innerHeight) * 2 - 1);
  }

  function handlePagePointerLeave() {
    pointerRef.current.active = false;
    normX.set(0);
    normY.set(0);
  }

  const activeTrack =
    CHE_TRACKS.find((track) => track.id === activeTrackId) || CHE_TRACKS[0];

  return (
    <div
      ref={pageRef}
      onPointerMove={handlePagePointerMove}
      onPointerLeave={handlePagePointerLeave}
      className="branch-detail-page che-experience-page"
    >
      {/* Interactive bubbling beakers, conical flasks & thermal aura */}
      <ChemicalBeakerCanvas pointerRef={pointerRef} />
      <MotionDiv
        className="che-reactor-grid"
        style={{
          WebkitMaskImage: gridMask,
          maskImage: gridMask,
        }}
        aria-hidden="true"
      />
      <MotionDiv
        className="che-cursor-aura"
        style={{ background: pageSpotlight }}
        aria-hidden="true"
      />

      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--top che-orb-teal"
        style={{ x: orbTopX, y: orbTopY }}
        aria-hidden="true"
      />
      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--side che-orb-amber"
        style={{ x: orbSideX, y: orbSideY }}
        aria-hidden="true"
      />

      <div className="branch-detail-shell che-shell">
        <MotionDiv
          className="branch-topbar"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Link to="/branch-simulator" className="branch-pill-btn">
            <TbArrowLeft size={18} />
            <span>All Departments</span>
          </Link>
        </MotionDiv>

        {/* Hero Section */}
        <CheSpotlightTiltCard
          as="section"
          maxTilt={2.2}
          className="branch-hero che-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="branch-hero-text">
            <MotionDiv
              className="branch-eyebrow che-eyebrow"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <TbSparkles size={15} />
              <span>IIT Delhi Department · Since 1961</span>
            </MotionDiv>

            <MotionH1
              className="branch-hero-title che-hero-title"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.55 }}
            >
              {lead && <>{lead} </>}
              <span>{accent}</span>
            </MotionH1>

            <MotionP
              className="branch-hero-lead"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.55 }}
            >
              {branch.heroDescription || branch.description}
            </MotionP>

            <MotionDiv
              className="che-hero-pills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.5 }}
            >
              {HERO_PILLS.map((pill) => (
                <MotionSpan
                  key={pill}
                  className="che-hero-pill"
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {pill}
                </MotionSpan>
              ))}
            </MotionDiv>
          </div>

          <div className="branch-hero-visual">
            <CheSpotlightTiltCard
              maxTilt={7.5}
              className="branch-emblem-card che-emblem-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.22, duration: 0.6 }}
            >
              <div className="che-reactor-bar">
                <div className="che-reactor-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="che-reactor-cmd">
                  <TbFlask2 size={14} />
                  <span>chem://chemical.iitd.ac.in</span>
                </span>
              </div>

              {branch.logo ? (
                <div className="branch-emblem-frame">
                  <img
                    src={branch.logo}
                    alt={`${displayTitle} Logo`}
                    className="branch-emblem-img"
                  />
                </div>
              ) : (
                <div className="che-crest-frame">
                  <div className="che-crest-badge" aria-hidden="true">
                    <TbFlask size={36} />
                    <TbDroplet size={18} className="che-crest-drop" />
                  </div>
                  <div className="che-crest-text">
                    <strong>Department of Chemical Engineering</strong>
                    <span>Indian Institute of Technology Delhi</span>
                  </div>
                </div>
              )}

              <div className="branch-emblem-footer">
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Programs</span>
                  <span className="branch-emblem-stat-value">B.Tech / Dual</span>
                </div>
                <div className="branch-emblem-divider" />
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Institute</span>
                  <span className="branch-emblem-stat-value">IIT Delhi</span>
                </div>
                <div className="branch-emblem-divider" />
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Code</span>
                  <span className="branch-emblem-stat-value">{branch.code}</span>
                </div>
              </div>
            </CheSpotlightTiltCard>
          </div>
        </CheSpotlightTiltCard>

        {/* Inside IITD Chemical Engineering Explorer */}
        <MotionSection
          className="che-explorer-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55 }}
        >
          <div className="branch-section-heading">
            <img src={starIcon} alt="" className="dil-star" />
            <div>
              <h2>Inside IITD Chemical Engineering</h2>
              <p>
                Hover or click a domain to preview how molecular science scales
                into industrial processes
              </p>
            </div>
          </div>

          <div className="che-explorer-grid">
            <div
              className="che-track-list"
              role="tablist"
              aria-label="Chemical Engineering domains"
            >
              {CHE_TRACKS.map((track) => {
                const Icon = track.icon;
                const isActive = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTrackId(track.id)}
                    onMouseEnter={() => setActiveTrackId(track.id)}
                    className={`che-track-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive && (
                      <MotionSpan
                        layoutId="che-active-track-bg"
                        className="che-track-tab-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 28,
                        }}
                      />
                    )}
                    <span className="che-track-tab-icon">
                      <Icon size={20} />
                    </span>
                    <span className="che-track-tab-content">
                      <span className="che-track-tab-badge">{track.badge}</span>
                      <span className="che-track-tab-label">{track.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <CheSpotlightTiltCard maxTilt={3.5} className="che-track-stage">
              <AnimatePresence mode="wait">
                <MotionDiv
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.26, ease: 'easeOut' }}
                  className="che-track-stage-inner"
                >
                  <div className="che-track-stage-copy">
                    <span className="che-stage-kicker">{activeTrack.badge}</span>
                    <h3>{activeTrack.title}</h3>
                    <p>{activeTrack.summary}</p>
                    <ul className="che-stage-points">
                      {activeTrack.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="che-sim-preview">
                    <div className="che-sim-header">
                      <div className="che-reactor-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="che-sim-filename">
                        {activeTrack.filename}
                      </span>
                    </div>
                    <div className="che-eq-bar">
                      <span>{activeTrack.equation}</span>
                    </div>
                    <pre className="che-sim-body">
                      {activeTrack.snippet.map((line, index) => (
                        <div
                          key={`${activeTrack.id}-${index}`}
                          className={`che-sim-line che-sim-line--${line.type}`}
                        >
                          <span className="che-sim-ln">{index + 1}</span>
                          <span>{line.text || '\u00A0'}</span>
                        </div>
                      ))}
                    </pre>
                  </div>
                </MotionDiv>
              </AnimatePresence>
            </CheSpotlightTiltCard>
          </div>
        </MotionSection>

        {/* Research Areas Section */}
        {branch.highlights?.length > 0 && (
          <section className="branch-pillars-section">
            <MotionDiv
              className="branch-section-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
            >
              <img src={starIcon} alt="" className="dil-star" />
              <div>
                <h2>Research Areas</h2>
                <p>Featured research projects and innovations in {branch.name}</p>
              </div>
            </MotionDiv>

            <div className="branch-pillars-grid">
              {branch.highlights.map((item, idx) => {
                const isObject = typeof item === 'object' && item !== null;
                const title = isObject ? item.title : item;
                const summary = isObject ? item.summary : null;
                const faculty = isObject ? item.faculty : null;

                return (
                  <CheSpotlightTiltCard
                    key={title}
                    maxTilt={5.5}
                    className="branch-pillar-card che-research-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: idx * 0.1,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="branch-pillar-icon che-pillar-icon">
                      <TbCompass size={22} />
                    </div>
                    <span className="branch-pillar-step">0{idx + 1}</span>
                    <h3>{title}</h3>
                    {summary && <p>{summary}</p>}
                    {faculty && (
                      <div className="branch-pillar-faculty che-pillar-faculty">
                        <span>Faculty:</span> {faculty}
                      </div>
                    )}
                  </CheSpotlightTiltCard>
                );
              })}
            </div>
          </section>
        )}

        {/* Undergraduate Pathways */}
        <section className="che-programs-section">
          <MotionDiv
            className="branch-section-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <img src={starIcon} alt="" className="dil-star" />
            <div>
              <h2>Undergraduate Pathways</h2>
              <p>
                Degree programs offered in Chemical Engineering via JEE Advanced
              </p>
            </div>
          </MotionDiv>

          <div className="che-programs-grid">
            {CHE_PROGRAMS.map((prog, idx) => {
              const Icon = prog.icon;
              return (
                <CheSpotlightTiltCard
                  key={`${prog.degree}-${prog.campus}`}
                  maxTilt={5}
                  className="che-program-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.09, duration: 0.45 }}
                >
                  <div className="che-program-top">
                    <span className="che-program-icon">
                      <Icon size={20} />
                    </span>
                    <span className="che-program-campus">{prog.campus}</span>
                  </div>
                  <h3>{prog.degree}</h3>
                  <p>{prog.detail}</p>
                </CheSpotlightTiltCard>
              );
            })}
          </div>
        </section>

        {/* Official Department Website Link */}
        {branch.website && (
          <CheSpotlightTiltCard
            as="section"
            maxTilt={2}
            className="branch-website-card che-website-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="branch-website-info">
              <div className="branch-website-icon che-website-icon">
                <TbWorld size={24} />
              </div>
              <div>
                <h2>Official Department Website</h2>
                <p>
                  Visit the official portal for faculty, curriculum, and latest
                  updates from {displayTitle}.
                </p>
              </div>
            </div>
            <div className="che-website-actions">
              <Link to="/branch-simulator" className="che-rank-cta">
                Check Rank Cutoff
              </Link>
              <a
                href={branch.website}
                target="_blank"
                rel="noopener noreferrer"
                className="branch-website-btn"
              >
                <span>{branch.websiteLabel || branch.website}</span>
                <TbExternalLink size={18} />
              </a>
            </div>
          </CheSpotlightTiltCard>
        )}

        {/* Bottom Prev / Next Department Switcher */}
        <nav className="branch-pager" aria-label="Department navigation">
          <Link
            to={`/branch-simulator/${prevBranch.shortName}`}
            className="branch-pager-card"
          >
            <span className="branch-pager-label">
              <TbArrowLeft size={16} /> Previous Department
            </span>
            <span className="branch-pager-name">{prevBranch.name}</span>
          </Link>

          <Link
            to={`/branch-simulator/${nextBranch.shortName}`}
            className="branch-pager-card branch-pager-card--next"
          >
            <span className="branch-pager-label">
              Next Department <TbArrowRight size={16} />
            </span>
            <span className="branch-pager-name">{nextBranch.name}</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
