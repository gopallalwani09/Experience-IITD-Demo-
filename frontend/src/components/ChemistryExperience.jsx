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
  TbAtom2,
  TbCompass,
  TbCpu,
  TbDiamond,
  TbExternalLink,
  TbFlask,
  TbHexagon,
  TbMicroscope,
  TbSparkles,
  TbWaveSine,
  TbWorld,
} from 'react-icons/tb';
import starIcon from '../assets/star.png';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;
const MotionP = motion.p;
const MotionSection = motion.section;
const MotionSpan = motion.span;

const CHEM_TRACKS = [
  {
    id: 'organic',
    label: 'Organic & Synthesis',
    badge: 'Synthesis',
    icon: TbHexagon,
    title: 'Asymmetric Catalysis, Photoredox & Bioactive Synthesis',
    summary:
      'Master modern organic reactivity—from C–H functionalization and transition-metal-free catalysis to total synthesis of natural products and peptide supramolecules.',
    highlights: [
      'Photoredox & radical C–C bond-forming methodologies',
      'Asymmetric synthesis, C–F activation & medicinal scaffolds',
      'Supramolecular self-assembly & carbohydrate chemistry',
    ],
    filename: 'organic_synthesis.chem',
    formulaTag: 'Reaction',
    formula: 'Ar–H + R–X  ──[Photocat / hν]──▶  Ar–R + HX',
    telemetry: ['450 nm Blue LED', '94% Yield · 98% ee'],
    snippet: [
      { type: 'comment', text: '# IITD CHEM // Synthetic & Mechanistic Organic' },
      { type: 'code', text: 'reaction = PhotoredoxCrossCoupling(' },
      { type: 'code', text: '    substrate="Heteroarene_C_H",' },
      { type: 'code', text: '    catalyst="OrganoPhotocatalyst_450nm",' },
      { type: 'code', text: ')' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'product = reaction.irradiate(solvent="MeCN", hrs=12)' },
      { type: 'accent', text: '>> Yield: 94% | Enantioselectivity: 98% ee' },
    ],
  },
  {
    id: 'inorganic',
    label: 'Inorganic & Materials',
    badge: 'Crystals & MOFs',
    icon: TbDiamond,
    title: 'Organometallics, MOFs & Nanostructured Solids',
    summary:
      'Design porous Metal-Organic Frameworks, main-group catalysts, polyoxometalates, and solid-state crystalline materials for photovoltaics and electrocatalysis.',
    highlights: [
      'Low-valent main-group & organometallic catalysis',
      'Metal-Organic Frameworks (MOFs) & crystal engineering',
      'Luminescent nanomaterials & photovoltaic semiconductors',
    ],
    filename: 'crystal_lattice.cif',
    formulaTag: 'Framework',
    formula: '[M₆O₄(OH)₄] + OrganicLinker  ──▶  Porous MOF',
    telemetry: ['Single-Crystal XRD', 'BET 2,840 m²/g'],
    snippet: [
      { type: 'comment', text: '// IITD CHEM // Inorganic & Solid-State Materials' },
      { type: 'code', text: 'cluster = MetalOxoNode(metal="Zr4+", coord=12)' },
      { type: 'code', text: 'framework = MOFAssembly.reticulate(cluster, "BDC")' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'bandgap = XRayCrystallography.solve_structure(' },
      { type: 'code', text: '    framework, target="Photocatalytic_H2",' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Surface Area: 2,840 m²/g | Lattice verified' },
    ],
  },
  {
    id: 'physical',
    label: 'Physical & Spectroscopy',
    badge: 'Quantum & NMR',
    icon: TbWaveSine,
    title: 'Spectroscopy, Biophysical Chemistry & Electrochemistry',
    summary:
      'Probe molecular dynamics at femtosecond-to-millisecond timescales using NMR, fluorescence spectroscopy, soft-matter physics, and nano-electrocatalysis.',
    highlights: [
      'Multidimensional NMR & fluorescence solvation dynamics',
      'Protein folding, aggregation & biophysical spectroscopy',
      'Nano-electrocatalysis & electrochemical energy interfaces',
    ],
    filename: 'nmr_spectrum.spec',
    formulaTag: 'Resonance',
    formula: 'ΔE = hν = γℏB₀   |   T₁, T₂ Relaxation',
    telemetry: ['700 MHz Cryo-NMR', 'fs–ms Dynamics'],
    snippet: [
      { type: 'comment', text: '# IITD CHEM // Experimental Physical & Spectroscopy' },
      { type: 'code', text: 'pulse_seq = NMR2D_HSQC(field_MHz=700, probe="Cryo")' },
      { type: 'code', text: 'spectrum = pulse_seq.acquire(sample="Folded_Peptide")' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'dynamics = FluorescenceLifetime.fit_decay(' },
      { type: 'code', text: '    spectrum, medium="Ionic_Liquid",' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Conformational states resolved at atomic scale' },
    ],
  },
  {
    id: 'computational',
    label: 'Computational & AI',
    badge: 'Simulations',
    icon: TbCpu,
    title: 'Quantum Chemistry, Molecular Dynamics & ML Potentials',
    summary:
      'Simulate complex liquids, deep eutectic solvents, and biological assemblies using DFT, enhanced sampling molecular dynamics, and graph neural networks.',
    highlights: [
      'Ab-initio DFT & quantum mechanical potential surfaces',
      'Molecular dynamics of ionic liquids & deep eutectic solvents',
      'Machine-learning interatomic potentials & GNN property prediction',
    ],
    filename: 'ml_potential.py',
    formulaTag: 'Hamiltonian',
    formula: 'ĤΨ = EΨ  +  GNN(Graph_Mol)  ──▶  ΔG_solv',
    telemetry: ['DFT + ML Forcefield', '5M MD Steps'],
    snippet: [
      { type: 'comment', text: '# IITD CHEM // Computational & AI-Driven Chemistry' },
      { type: 'code', text: 'system = DeepEutecticSolvent(T_K=298, boxes=4000)' },
      { type: 'code', text: 'potential = MLInteratomicPotential.load("DFT_Train")' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'free_energy = EnhancedSampling.metadynamics(' },
      { type: 'code', text: '    system, forcefield=potential, steps=5_000_000,' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Quantum accuracy at molecular-dynamics speed' },
    ],
  },
];

const CHEM_HIGHLIGHTS_STRIP = [
  {
    value: '1963',
    label: 'Established',
    detail: 'Six decades of molecular science & research',
    icon: TbAtom,
  },
  {
    value: '4-Yr B.S.',
    label: 'Flagship UG Degree',
    detail: 'Admitted via JEE Advanced · IIT Delhi',
    icon: TbAtom2,
  },
  {
    value: '~30%',
    label: 'Lab & Project Work',
    detail: 'Hands-on synthesis, catalysis & spectroscopy',
    icon: TbMicroscope,
  },
  {
    value: '4 Divisions',
    label: 'Research Frontiers',
    detail: 'Organic, Inorganic, Physical & AI-Theory',
    icon: TbFlask,
  },
];

const CHEM_PROGRAMS = [
  {
    degree: '4-Year B.S. in Chemistry',
    campus: 'IIT Delhi Campus · JEE Advanced',
    icon: TbAtom2,
    detail:
      'Bridges engineering fundamentals in Year 1 with deep Physical, Organic, Inorganic, and Analytical Chemistry—including ~30% hands-on lab and project work.',
  },
];

const RESEARCH_ICONS = [TbHexagon, TbDiamond, TbWaveSine];

const HERO_PILLS = [
  'Est. Sept 1963 · IIT Delhi',
  '4-Yr B.S. (JEE Adv)',
  '~30% Lab & Research',
  'Organic · Inorganic · Physical · AI',
];

const PERIODIC_ELEMENTS = [
  { num: 6, sym: 'C', mass: '12.011', rx: 0.045, ry: 0.2 },
  { num: 7, sym: 'N', mass: '14.007', rx: 0.955, ry: 0.18 },
  { num: 8, sym: 'O', mass: '15.999', rx: 0.045, ry: 0.54 },
  { num: 22, sym: 'Ti', mass: '47.867', rx: 0.955, ry: 0.5 },
  { num: 14, sym: 'Si', mass: '28.085', rx: 0.045, ry: 0.84 },
  { num: 78, sym: 'Pt', mass: '195.08', rx: 0.955, ry: 0.82 },
];

function traceRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawQuantumAtom(ctx, atom, tick, boost, tealRgb, emeraldRgb, cyanRgb, isDark) {
  const { x, y, radius, tilt, speed, phase, shells } = atom;

  ctx.save();
  ctx.translate(x, y);

  const ringAlpha = (isDark ? 0.2 : 0.16) + boost * 0.42;
  const elecAlpha = (isDark ? 0.56 : 0.46) + boost * 0.4;

  // Nucleus glow
  const nucGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 12 + boost * 8);
  nucGrad.addColorStop(0, `rgba(${tealRgb}, ${0.5 + boost * 0.4})`);
  nucGrad.addColorStop(1, `rgba(${tealRgb}, 0)`);
  ctx.fillStyle = nucGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 12 + boost * 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = `rgba(${tealRgb}, ${0.65 + boost * 0.35})`;
  ctx.beginPath();
  ctx.arc(0, 0, 3 + boost * 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Intersecting elliptical electron orbitals
  for (let s = 0; s < shells; s += 1) {
    const shellAngle = tilt + (Math.PI / shells) * s;
    const rx = radius * (1 + boost * 0.14);
    const ry = radius * 0.42 * (1 + boost * 0.14);

    ctx.save();
    ctx.rotate(shellAngle);

    const shellRgb = s === 0 ? tealRgb : s === 1 ? emeraldRgb : cyanRgb;
    ctx.strokeStyle = `rgba(${shellRgb}, ${ringAlpha})`;
    ctx.lineWidth = 1.15 + boost * 0.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Orbiting electron along ellipse
    const theta = tick * speed * (1 + boost * 1.4) + phase + s * 2.1;
    const ex = Math.cos(theta) * rx;
    const ey = Math.sin(theta) * ry;

    // Short electron motion tail
    ctx.strokeStyle = `rgba(${shellRgb}, ${elecAlpha * 0.52})`;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    for (let t = 0; t <= 4; t += 1) {
      const tt = theta - t * 0.14;
      const tx = Math.cos(tt) * rx;
      const ty = Math.sin(tt) * ry;
      if (t === 0) {
        ctx.moveTo(tx, ty);
      } else {
        ctx.lineTo(tx, ty);
      }
    }
    ctx.stroke();

    // Electron particle
    ctx.fillStyle = `rgba(${shellRgb}, ${elecAlpha})`;
    ctx.beginPath();
    ctx.arc(ex, ey, 2.6 + boost * 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  ctx.restore();
}

function drawPeriodicTile(ctx, tile, x, y, boost, tealRgb, isDark) {
  const size = 46;
  const alpha = (isDark ? 0.22 : 0.18) + boost * 0.48;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(boost * 0.1);

  ctx.fillStyle = isDark
    ? `rgba(15, 23, 42, ${0.42 + boost * 0.32})`
    : `rgba(255, 255, 255, ${0.52 + boost * 0.34})`;
  ctx.strokeStyle = `rgba(${tealRgb}, ${alpha})`;
  ctx.lineWidth = 1.2;

  traceRoundedRect(ctx, -size / 2, -size / 2, size, size, 9);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = `rgba(${tealRgb}, ${Math.min(1, alpha + 0.22)})`;
  ctx.font = '600 9px ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(String(tile.num), -size / 2 + 5, -size / 2 + 12);

  ctx.font = '700 16px "Kumbh Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(tile.sym, 0, 5);

  ctx.font = '500 8px ui-monospace, monospace';
  ctx.fillText(tile.mass, 0, size / 2 - 6);

  ctx.restore();
}

function ChemistryOrbitalCanvas({ pointerRef }) {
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
    const shellPulses = [];

    const ATOM_LAYOUT = [
      { rx: 0.08, ry: 0.13, radius: 38, tilt: 0.35, speed: 1.1, shells: 3 },
      { rx: 0.92, ry: 0.16, radius: 44, tilt: -0.45, speed: 0.95, shells: 3 },
      { rx: 0.07, ry: 0.44, radius: 36, tilt: 0.6, speed: 1.25, shells: 2 },
      { rx: 0.93, ry: 0.42, radius: 42, tilt: -0.25, speed: 1.05, shells: 3 },
      { rx: 0.08, ry: 0.74, radius: 34, tilt: 0.2, speed: 1.2, shells: 2 },
      { rx: 0.92, ry: 0.76, radius: 40, tilt: -0.5, speed: 1.1, shells: 3 },
    ];

    const atoms = ATOM_LAYOUT.map((item, idx) => ({
      ...item,
      phase: idx * 1.3,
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
        shellPulses.push({ x: px, y: py, radius: 10, alpha: 0.5 });
      }
    }

    resize();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas.parentElement);
    }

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
      const exciteRadius = 240;

      // Soft spectroscopy / orbital field under cursor
      if (hasPointer) {
        const halo = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          240
        );
        halo.addColorStop(
          0,
          isDark ? 'rgba(73, 213, 219, 0.14)' : 'rgba(72, 174, 177, 0.13)'
        );
        halo.addColorStop(
          0.55,
          isDark ? 'rgba(56, 189, 248, 0.06)' : 'rgba(16, 185, 129, 0.06)'
        );
        halo.addColorStop(1, 'rgba(73, 213, 219, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle quantum spectroscopy wavefunction across upper ambient band
      if (width > 640) {
        ctx.save();
        ctx.beginPath();
        const baseWaveY = Math.min(height * 0.24, 340);
        for (let wx = 0; wx <= width; wx += 14) {
          let cursorAmp = 0;
          if (hasPointer) {
            const dw = Math.abs(wx - pointer.x);
            if (dw < 220) {
              cursorAmp = (1 - dw / 220) * 16;
            }
          }
          const wy =
            baseWaveY +
            Math.sin(wx * 0.015 + tick * 1.4) * (9 + cursorAmp) +
            Math.cos(wx * 0.035 - tick * 1.1) * 4;
          if (wx === 0) {
            ctx.moveTo(wx, wy);
          } else {
            ctx.lineTo(wx, wy);
          }
        }
        ctx.strokeStyle = `rgba(${cyanRgb}, ${isDark ? 0.1 : 0.08})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // Floating Periodic Table Element Tiles in wide outer margins
      if (width >= 1280) {
        for (let i = 0; i < PERIODIC_ELEMENTS.length; i += 1) {
          const tile = PERIODIC_ELEMENTS[i];
          const tx =
            tile.rx * width +
            (reducedMotion ? 0 : Math.cos(tick * 0.7 + i) * 5);
          const ty =
            tile.ry * height +
            (reducedMotion ? 0 : Math.sin(tick * 0.9 + i * 1.3) * 7);
          let boost = 0;
          if (hasPointer) {
            const dist = Math.hypot(tx - pointer.x, ty - pointer.y);
            if (dist < exciteRadius) {
              boost = 1 - dist / exciteRadius;
            }
          }
          drawPeriodicTile(ctx, tile, tx, ty, boost, tealRgb, isDark);
        }
      }

      // Quantum Bohr Electron Orbitals in flank zones
      for (const atom of atoms) {
        const ax =
          atom.rx * width +
          (reducedMotion ? 0 : Math.sin(tick * 0.6 + atom.phase) * 7);
        const ay =
          atom.ry * height +
          (reducedMotion ? 0 : Math.cos(tick * 0.7 + atom.phase) * 7);

        let boost = 0;
        if (hasPointer) {
          const dist = Math.hypot(ax - pointer.x, ay - pointer.y);
          if (dist < exciteRadius) {
            boost = 1 - dist / exciteRadius;
          }
        }

        drawQuantumAtom(
          ctx,
          { ...atom, x: ax, y: ay },
          reducedMotion ? 0 : tick,
          boost,
          tealRgb,
          emeraldRgb,
          cyanRgb,
          isDark
        );
      }

      // Concentric quantum shell transition pulses on click
      for (let i = shellPulses.length - 1; i >= 0; i -= 1) {
        const p = shellPulses[i];
        p.radius += 5.2;
        p.alpha *= 0.94;
        if (p.alpha <= 0.02) {
          shellPulses.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${tealRgb}, ${p.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (p.radius > 24) {
          ctx.strokeStyle = `rgba(${emeraldRgb}, ${p.alpha * 0.6})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 0.65, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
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
      className="chem-orbital-canvas"
      aria-hidden="true"
    />
  );
}

function ChemistryCrestEmblem() {
  return (
    <div className="chem-crest-frame">
      <div className="chem-crest-visual" aria-hidden="true">
        <svg
          viewBox="0 0 120 120"
          className="chem-crest-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="chemOrbGrad" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#49d5db" />
              <stop offset="55%" stopColor="#13878c" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>

          {/* Aromatic benzene core */}
          <polygon
            points="60,38 79,49 79,71 60,82 41,71 41,49"
            stroke="url(#chemOrbGrad)"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="rgba(73, 213, 219, 0.08)"
          />
          <circle
            cx="60"
            cy="60"
            r="12"
            stroke="url(#chemOrbGrad)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Three tilted quantum electron orbitals */}
          <g className="chem-orbit-spin">
            <ellipse
              cx="60"
              cy="60"
              rx="48"
              ry="19"
              transform="rotate(24 60 60)"
              stroke="url(#chemOrbGrad)"
              strokeWidth="1.5"
              strokeOpacity="0.8"
            />
            <circle cx="104" cy="79" r="3.4" fill="#49d5db" />
          </g>

          <g className="chem-orbit-spin chem-orbit-spin--reverse">
            <ellipse
              cx="60"
              cy="60"
              rx="48"
              ry="19"
              transform="rotate(-36 60 60)"
              stroke="url(#chemOrbGrad)"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            <circle cx="21" cy="88" r="3.2" fill="#10b981" />
          </g>

          <ellipse
            cx="60"
            cy="60"
            rx="46"
            ry="17"
            transform="rotate(84 60 60)"
            stroke="url(#chemOrbGrad)"
            strokeWidth="1.35"
            strokeOpacity="0.5"
          />

          {/* Glowing nucleus */}
          <circle cx="60" cy="60" r="4.5" fill="url(#chemOrbGrad)" />
        </svg>
      </div>

      <div className="chem-crest-text">
        <span className="chem-crest-kicker">IITD Molecular Sciences</span>
        <strong>Department of Chemistry</strong>
        <span>Indian Institute of Technology Delhi</span>
        <div className="chem-crest-tags">
          <span>B.S. Chemistry</span>
          <span>NMR · XRD · AI</span>
        </div>
      </div>
    </div>
  );
}

function ChemSpotlightTiltCard({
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
  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, rgba(73, 213, 219, 0.16), rgba(56, 189, 248, 0.08) 46%, transparent 74%)`;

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
      className={`chem-tilt-card ${className}`}
      {...motionProps}
    >
      <MotionDiv
        className="chem-card-spotlight"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />
      {children}
    </MotionTag>
  );
}

export default function ChemistryExperience({
  branch,
  displayTitle,
  lead,
  accent,
  prevBranch,
  nextBranch,
}) {
  const pageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [activeTrackId, setActiveTrackId] = useState(CHEM_TRACKS[0].id);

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
  const pageSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(73, 213, 219, 0.11), rgba(56, 189, 248, 0.05) 45%, transparent 74%)`;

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
    CHEM_TRACKS.find((track) => track.id === activeTrackId) || CHEM_TRACKS[0];

  return (
    <div
      ref={pageRef}
      onPointerMove={handlePagePointerMove}
      onPointerLeave={handlePagePointerLeave}
      className="branch-detail-page chem-experience-page"
    >
      {/* Quantum electron orbitals, periodic tiles & spectroscopy wavefunction canvas */}
      <ChemistryOrbitalCanvas pointerRef={pointerRef} />
      <MotionDiv
        className="chem-crystal-grid"
        style={{
          WebkitMaskImage: gridMask,
          maskImage: gridMask,
        }}
        aria-hidden="true"
      />
      <MotionDiv
        className="chem-cursor-aura"
        style={{ background: pageSpotlight }}
        aria-hidden="true"
      />

      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--top chem-orb-teal"
        style={{ x: orbTopX, y: orbTopY }}
        aria-hidden="true"
      />
      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--side chem-orb-cyan"
        style={{ x: orbSideX, y: orbSideY }}
        aria-hidden="true"
      />

      <div className="branch-detail-shell chem-shell">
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

          <div className="branch-meta-chip chem-live-chip">
            <span className="chem-pulse-dot" aria-hidden="true" />
            <span>Move cursor to excite orbitals · Est. 1963</span>
          </div>
        </MotionDiv>

        {/* Hero Section */}
        <ChemSpotlightTiltCard
          as="section"
          maxTilt={2.2}
          className="branch-hero chem-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="branch-hero-text">
            <MotionDiv
              className="branch-eyebrow chem-eyebrow"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <TbSparkles size={15} />
              <span>IIT Delhi Department · Since 1963</span>
            </MotionDiv>

            <MotionH1
              className="branch-hero-title chem-hero-title"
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
              className="chem-hero-pills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.5 }}
            >
              {HERO_PILLS.map((pill) => (
                <MotionSpan
                  key={pill}
                  className="chem-hero-pill"
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {pill}
                </MotionSpan>
              ))}
            </MotionDiv>
          </div>

          <div className="branch-hero-visual">
            <ChemSpotlightTiltCard
              maxTilt={7.5}
              className="branch-emblem-card chem-emblem-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.22, duration: 0.6 }}
            >
              <div className="chem-header-bar">
                <div className="chem-header-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="chem-header-cmd">
                  <TbAtom size={14} />
                  <span>chem://chemistry.iitd.ac.in</span>
                </span>
              </div>

              {branch.logo ? (
                <div className="branch-emblem-frame chem-emblem-frame">
                  <img
                    src={branch.logo}
                    alt={`${displayTitle} Logo`}
                    className="branch-emblem-img chem-emblem-img"
                  />
                </div>
              ) : (
                <ChemistryCrestEmblem />
              )}

              <div className="branch-emblem-footer">
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Founded</span>
                  <span className="branch-emblem-stat-value">1963</span>
                </div>
                <div className="branch-emblem-divider" />
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Program</span>
                  <span className="branch-emblem-stat-value">4-Yr B.S.</span>
                </div>
                <div className="branch-emblem-divider" />
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Code</span>
                  <span className="branch-emblem-stat-value">{branch.code}</span>
                </div>
              </div>
            </ChemSpotlightTiltCard>
          </div>
        </ChemSpotlightTiltCard>

        {/* Department at a Glance Strip */}
        <MotionSection
          className="chem-stats-strip"
          aria-label="Chemistry department overview"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          {CHEM_HIGHLIGHTS_STRIP.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <ChemSpotlightTiltCard
                key={stat.label}
                maxTilt={4.5}
                className="chem-stat-card"
              >
                <div className="chem-stat-head">
                  <span className="chem-stat-icon">
                    <StatIcon size={19} />
                  </span>
                  <span className="chem-stat-label">{stat.label}</span>
                </div>
                <div className="chem-stat-value">{stat.value}</div>
                <p className="chem-stat-detail">{stat.detail}</p>
              </ChemSpotlightTiltCard>
            );
          })}
        </MotionSection>

        {/* Inside IITD Chemistry Explorer */}
        <MotionSection
          className="chem-explorer-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55 }}
        >
          <div className="branch-section-heading">
            <img src={starIcon} alt="" className="dil-star" />
            <div>
              <h2>Inside IITD Chemistry</h2>
              <p>
                Hover or click a branch of chemistry to explore molecular design,
                spectroscopy, and quantum simulation
              </p>
            </div>
          </div>

          <div className="chem-explorer-grid">
            <div
              className="chem-track-list"
              role="tablist"
              aria-label="Chemistry domains"
            >
              {CHEM_TRACKS.map((track) => {
                const Icon = track.icon;
                const isActive = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    id={`chem-tab-${track.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`chem-panel-${track.id}`}
                    onClick={() => setActiveTrackId(track.id)}
                    onMouseEnter={() => setActiveTrackId(track.id)}
                    className={`chem-track-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive && (
                      <MotionSpan
                        layoutId="chem-active-track-bg"
                        className="chem-track-tab-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 28,
                        }}
                      />
                    )}
                    <span className="chem-track-tab-icon">
                      <Icon size={20} />
                    </span>
                    <span className="chem-track-tab-content">
                      <span className="chem-track-tab-badge">{track.badge}</span>
                      <span className="chem-track-tab-label">{track.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <ChemSpotlightTiltCard
              maxTilt={3.5}
              className="chem-track-stage"
              role="tabpanel"
              id={`chem-panel-${activeTrack.id}`}
              aria-labelledby={`chem-tab-${activeTrack.id}`}
            >
              <AnimatePresence mode="wait">
                <MotionDiv
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.26, ease: 'easeOut' }}
                  className="chem-track-stage-inner"
                >
                  <div className="chem-track-stage-copy">
                    <span className="chem-stage-kicker">
                      {activeTrack.badge}
                    </span>
                    <h3>{activeTrack.title}</h3>
                    <p>{activeTrack.summary}</p>
                    <ul className="chem-stage-points">
                      {activeTrack.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="chem-lab-preview">
                    <div className="chem-lab-header">
                      <div className="chem-header-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="chem-lab-filename">
                        {activeTrack.filename}
                      </span>
                    </div>
                    <div className="chem-formula-bar">
                      <span className="chem-formula-tag">
                        {activeTrack.formulaTag}
                      </span>
                      <span className="chem-formula-text">
                        {activeTrack.formula}
                      </span>
                    </div>
                    <pre className="chem-lab-body">
                      {activeTrack.snippet.map((line, index) => (
                        <div
                          key={`${activeTrack.id}-${index}`}
                          className={`chem-lab-line chem-lab-line--${line.type}`}
                        >
                          <span className="chem-lab-ln">{index + 1}</span>
                          <span>{line.text || '\u00A0'}</span>
                        </div>
                      ))}
                    </pre>
                    <div className="chem-lab-footer">
                      {activeTrack.telemetry.map((item) => (
                        <span key={item} className="chem-lab-metric">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </MotionDiv>
              </AnimatePresence>
            </ChemSpotlightTiltCard>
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
                const ResearchIcon = RESEARCH_ICONS[idx] || TbCompass;

                return (
                  <ChemSpotlightTiltCard
                    key={title}
                    maxTilt={5.5}
                    className="branch-pillar-card chem-research-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: idx * 0.1,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="branch-pillar-icon chem-pillar-icon">
                      <ResearchIcon size={22} />
                    </div>
                    <span className="branch-pillar-step">0{idx + 1}</span>
                    <h3>{title}</h3>
                    {summary && <p>{summary}</p>}
                    {faculty && (
                      <div className="branch-pillar-faculty chem-pillar-faculty">
                        <span>Faculty:</span> {faculty}
                      </div>
                    )}
                  </ChemSpotlightTiltCard>
                );
              })}
            </div>
          </section>
        )}

        {/* Undergraduate Pathways */}
        <section className="chem-programs-section">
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
                Degree structure and research opportunities in the B.S.
                Chemistry program
              </p>
            </div>
          </MotionDiv>

          <div className="chem-programs-grid chem-programs-grid--single">
            {CHEM_PROGRAMS.map((prog, idx) => {
              const Icon = prog.icon;
              return (
                <ChemSpotlightTiltCard
                  key={`${prog.degree}-${prog.campus}`}
                  maxTilt={5}
                  className="chem-program-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.09, duration: 0.45 }}
                >
                  <div className="chem-program-top">
                    <span className="chem-program-icon">
                      <Icon size={20} />
                    </span>
                    <span className="chem-program-campus">{prog.campus}</span>
                  </div>
                  <h3>{prog.degree}</h3>
                  <p>{prog.detail}</p>
                </ChemSpotlightTiltCard>
              );
            })}
          </div>
        </section>

        {/* Official Department Website Link */}
        {branch.website && (
          <ChemSpotlightTiltCard
            as="section"
            maxTilt={2}
            className="branch-website-card chem-website-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="branch-website-info">
              <div className="branch-website-icon chem-website-icon">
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
            <div className="chem-website-actions">
              <Link to="/branch-simulator" className="chem-rank-cta">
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
          </ChemSpotlightTiltCard>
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
