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
  TbCompass,
  TbDna,
  TbExternalLink,
  TbFlask,
  TbLeaf,
  TbMicroscope,
  TbPill,
  TbReportAnalytics,
  TbSchool,
  TbSparkles,
  TbTestPipe,
  TbWorld,
} from 'react-icons/tb';
import starIcon from '../assets/star.png';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;
const MotionP = motion.p;
const MotionSection = motion.section;
const MotionSpan = motion.span;

const BIO_TRACKS = [
  {
    id: 'bioprocess',
    label: 'Bioprocess & Bioreactors',
    badge: 'Scale-Up',
    icon: TbFlask,
    title: 'Bioprocess Engineering & Industrial Scale-Up',
    summary:
      'Bridge biology and chemical engineering to design fermenters, downstream bioseparations, and metabolic hosts that manufacture therapeutics, enzymes, and biofuels at scale.',
    highlights: [
      'Bioreactor kinetics, mass transfer & fermentation control',
      'Metabolic engineering for recombinant proteins & metabolites',
      'Downstream purification & membrane bioseparations',
    ],
    filename: 'bioreactor_scaleup.bio',
    formula: 'C6H12O6 + O2 → Biomass + BioProduct',
    snippet: [
      { type: 'comment', text: '# IITD DBEB // Bioprocess & Fermentation Lab' },
      { type: 'code', text: 'reactor = FedBatchBioreactor(volume_L=250)' },
      { type: 'code', text: 'reactor.control(temp_C=37.0, pH=6.8, DO="35%")' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'yield_g_L = reactor.optimize_feed(' },
      { type: 'code', text: '    strain="Engineered_Host_v4",' },
      { type: 'code', text: '    purification="Affinity_HPLC"' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Purity: 99.4% | Scale-up validated' },
    ],
  },
  {
    id: 'drugs',
    label: 'Drugs & Nanotherapeutics',
    badge: 'Therapeutics',
    icon: TbPill,
    title: 'Drug Delivery, Protein Engineering & Lab-on-a-Chip',
    summary:
      'Engineer nanoparticle carriers, non-aqueous enzymes, and microfluidic vessel-on-a-chip models to accelerate targeted cancer therapy and cardiovascular drug discovery.',
    highlights: [
      'Targeted nanoparticle & liposome drug delivery platforms',
      'Vessel-on-a-chip microfluidics for antibody & drug screening',
      'AI-guided biomaterials & nanoengineered tissue scaffolds',
    ],
    filename: 'drug_docking_assay.mol',
    formula: 'Ligand(C18H21NO4) ⇌ TargetReceptor',
    snippet: [
      { type: 'comment', text: '// IITD DBEB // Nanotherapeutics & Drug Screening' },
      { type: 'code', text: 'carrier = NanoparticleCarrier(size_nm=85, PEG=True)' },
      { type: 'code', text: 'chip = VesselOnChip(shear_stress="12 dyn/cm2")' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'binding = dock_ligand(carrier.load("Therapeutic_X"),' },
      { type: 'code', text: '                      target="Endothelial_Receptor")' },
      { type: 'code', text: 'viability = chip.perfuse(binding, hours=48)' },
      { type: 'accent', text: '>> Targeted release achieved | Off-target < 2%' },
    ],
  },
  {
    id: 'genomics',
    label: 'Genomics & Diagnostics',
    badge: 'Precision Health',
    icon: TbMicroscope,
    title: 'Functional Genomics, Biophysics & Point-of-Care Diagnostics',
    summary:
      'Decode single-cell transcriptomes, molecular motors, and pathogen genomes to build rapid nanopore diagnostics and combat antimicrobial resistance.',
    highlights: [
      'Single-cell & spatial transcriptomics in disease models',
      'Nanopore sequencing for rapid clinical & cancer fusion detection',
      'Single-molecule biophysics & fluorescence spectroscopy',
    ],
    filename: 'genomic_pipeline.seq',
    formula: '5′-ATGGCTAGC… → RNA-Seq → Biomarker',
    snippet: [
      { type: 'comment', text: '# IITD DBEB // Translational Genomics & AMR' },
      { type: 'code', text: 'reads = NanoporeStream.capture(sample="clinical_swab")' },
      { type: 'code', text: 'fusions = RNAFusionDetector.scan(reads, min_q=20)' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'amr_panel = PathogenClassifier.identify(' },
      { type: 'code', text: '    reads, markers=["resistance_loci", "hypoxia_miRNA"]' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Rapid diagnostic profile ready in 18 min' },
    ],
  },
  {
    id: 'sustainability',
    label: 'Bioenergy & Environment',
    badge: 'Sustainability',
    icon: TbLeaf,
    title: 'Bioenergy, Bioremediation & Clean Environment Tech',
    summary:
      'Build on DBEB’s legacy as India’s bioethanol pioneer—creating anaerobic wastewater systems, biodesulfurization microbes, and plant-microbiome bio-formulations.',
    highlights: [
      'Biofuels, biopolymers & circular bioeconomy processes',
      'Anaerobic wastewater treatment & emerging pollutant removal',
      'Electrochemically active microbes & rhizosphere engineering',
    ],
    filename: 'bio_sustainability.eco',
    formula: 'Lignocellulose → Enzymes → Bioethanol',
    snippet: [
      { type: 'comment', text: '# IITD DBEB // Clean Energy & Bioremediation' },
      { type: 'code', text: 'consortium = MicrobialConsortium(["Methanogen", "Azoto"])' },
      { type: 'code', text: 'effluent = AnaerobicDigester.treat(wastestream)' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'metrics = BioEnergyMonitor.evaluate(' },
      { type: 'code', text: '    effluent, target="COD_reduction > 92%"' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Clean effluent + biogas recovery active' },
    ],
  },
];

const BIO_PROGRAMS = [
  {
    degree: '4-Year B.Tech',
    campus: 'IIT Delhi Campus · JEE Advanced',
    icon: TbTestPipe,
    detail:
      'Core foundations uniting molecular biology, genetics, and biochemistry with chemical engineering thermodynamics, transport phenomena, and bioprocess design.',
  },
  {
    degree: 'Honours & Minor Pathways',
    campus: 'Flexible Curriculum · IIT Delhi',
    icon: TbReportAnalytics,
    detail:
      'Customize your B.Tech with Honours in Biochemical Engineering or an interdisciplinary Minor in Computer Science, Artificial Intelligence, or Biological Sciences.',
  },
  {
    degree: 'Undergraduate Research & Labs',
    campus: 'DBEB Wet & Dry Labs',
    icon: TbSchool,
    detail:
      'Engage early through SURA and B.Tech Projects across microfluidics, drug delivery, structural biology, and environmental biotechnology.',
  },
];

const HERO_PILLS = [
  'BERC 1974 · Dept 1993',
  '4-Yr B.Tech (JEE Adv)',
  'Drugs · Genomics · Bioprocess',
  'Lab-to-Clinic Translation',
];

function drawHexRing(ctx, cx, cy, r, angle, strokeColor, fillAlpha, isBicyclic) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  // Outer hexagon
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const a = (Math.PI / 3) * i;
    const vx = Math.cos(a) * r;
    const vy = Math.sin(a) * r;
    if (i === 0) {
      ctx.moveTo(vx, vy);
    } else {
      ctx.lineTo(vx, vy);
    }
  }
  ctx.closePath();
  if (fillAlpha > 0) {
    ctx.fillStyle = strokeColor.replace(/[\d.]+\)$/, `${fillAlpha})`);
    ctx.fill();
  }
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Aromatic inner double-bond segments
  ctx.beginPath();
  for (let i = 0; i < 6; i += 2) {
    const a1 = (Math.PI / 3) * i;
    const a2 = (Math.PI / 3) * (i + 1);
    ctx.moveTo(Math.cos(a1) * r * 0.72, Math.sin(a1) * r * 0.72);
    ctx.lineTo(Math.cos(a2) * r * 0.72, Math.sin(a2) * r * 0.72);
  }
  ctx.stroke();

  // Optional fused 5-membered ring (purine / indole drug-like scaffold)
  if (isBicyclic) {
    const fuseOffset = r * 1.18;
    ctx.beginPath();
    ctx.moveTo(Math.cos(0) * r, Math.sin(0) * r);
    ctx.lineTo(fuseOffset + r * 0.55, -r * 0.52);
    ctx.lineTo(fuseOffset + r * 0.92, 0);
    ctx.lineTo(fuseOffset + r * 0.55, r * 0.52);
    ctx.lineTo(Math.cos(Math.PI / 3) * r, Math.sin(Math.PI / 3) * r);
    ctx.stroke();
  }

  // Substituent side-chain + terminal atom node
  const branchAngle = (Math.PI / 3) * 4;
  const bx1 = Math.cos(branchAngle) * r;
  const by1 = Math.sin(branchAngle) * r;
  const bx2 = Math.cos(branchAngle) * (r * 1.52);
  const by2 = Math.sin(branchAngle) * (r * 1.52);
  ctx.beginPath();
  ctx.moveTo(bx1, by1);
  ctx.lineTo(bx2, by2);
  ctx.stroke();

  ctx.fillStyle = strokeColor;
  ctx.beginPath();
  ctx.arc(bx2, by2, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function BiotechMolecularCanvas({ pointerRef }) {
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
    const ripples = [];

    // Drug-like aromatic molecules & bicyclic scaffolds
    const MOLECULE_COUNT = 16;
    const molecules = Array.from({ length: MOLECULE_COUNT }, (_, idx) => ({
      x: 0.06 + ((idx * 0.173) % 0.88),
      y: 0.08 + ((idx * 0.237) % 0.84),
      vx: (Math.random() - 0.5) * 0.00022,
      vy: (Math.random() - 0.5) * 0.00022,
      radius: 16 + (idx % 4) * 5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.0045,
      isBicyclic: idx % 2 === 0,
      tone: idx % 3, // 0: emerald, 1: cyan, 2: amber/coral
    }));

    // Floating cellular/liposome vesicles
    const VESICLE_COUNT = 22;
    const vesicles = Array.from({ length: VESICLE_COUNT }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: -0.00012 - Math.random() * 0.0002,
      r: 3 + (idx % 4) * 2.1,
      phase: Math.random() * Math.PI * 2,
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
        ripples.push({ x: px, y: py, radius: 10, alpha: 0.5 });
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', handlePointerDown);

    let tick = 0;

    function drawHelix(centerX, phaseOffset, emeraldRgb, cyanRgb, isDark) {
      if (width < 900) {
        return;
      }
      const amplitude = 24;
      const stepY = 18;
      const alphaBase = isDark ? 0.16 : 0.14;

      ctx.save();
      for (let y = 40; y < height - 40; y += stepY) {
        const wave = Math.sin(y * 0.022 + tick * 1.1 + phaseOffset);
        const x1 = centerX + wave * amplitude;
        const x2 = centerX - wave * amplitude;

        // Base-pair rung
        ctx.strokeStyle =
          Math.floor(y / stepY) % 2 === 0
            ? `rgba(${emeraldRgb}, ${alphaBase})`
            : `rgba(${cyanRgb}, ${alphaBase})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        // Backbone nucleotide beads
        ctx.fillStyle = `rgba(${emeraldRgb}, ${alphaBase + 0.12})`;
        ctx.beginPath();
        ctx.arc(x1, y, 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${cyanRgb}, ${alphaBase + 0.12})`;
        ctx.beginPath();
        ctx.arc(x2, y, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function draw() {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark';
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const cyanRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const coralRgb = isDark ? '251, 146, 60' : '234, 88, 12';

      const pointer = pointerRef.current;
      const hasPointer = pointer.active && width > 0 && height > 0;
      const interactionDist = 230;

      // Soft bioluminescent cursor aura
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
          isDark ? 'rgba(52, 211, 153, 0.13)' : 'rgba(16, 185, 129, 0.12)'
        );
        halo.addColorStop(
          0.5,
          isDark ? 'rgba(73, 213, 219, 0.06)' : 'rgba(72, 174, 177, 0.05)'
        );
        halo.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      // Flanking animated DNA double-helix strands
      drawHelix(width * 0.045, 0, emeraldRgb, cyanRgb, isDark);
      drawHelix(width * 0.955, Math.PI * 0.7, emeraldRgb, cyanRgb, isDark);

      // Update & render floating cellular vesicles
      for (const v of vesicles) {
        if (!reducedMotion) {
          v.x += v.vx;
          v.y += v.vy;
          if (v.y < -0.02) {
            v.y = 1.02;
            v.x = Math.random();
          }
          if (v.x < 0.02 || v.x > 0.98) {
            v.vx *= -1;
          }
        }
        const vx = v.x * width;
        const vy = v.y * height;
        const pulse = 1 + Math.sin(tick * 1.4 + v.phase) * 0.15;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(vx - pointer.x, vy - pointer.y);
          if (d < interactionDist) {
            boost = 1 - d / interactionDist;
          }
        }
        const alpha = (isDark ? 0.16 : 0.14) + boost * 0.32;
        ctx.strokeStyle = `rgba(${emeraldRgb}, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(vx, vy, v.r * pulse + boost * 2.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Update & render drug / aromatic molecular structures
      for (const mol of molecules) {
        if (!reducedMotion) {
          mol.x += mol.vx;
          mol.y += mol.vy;
          mol.angle += mol.spin;

          if (mol.x < 0.04 || mol.x > 0.96) {
            mol.vx *= -1;
            mol.x = Math.max(0.04, Math.min(0.96, mol.x));
          }
          if (mol.y < 0.04 || mol.y > 0.96) {
            mol.vy *= -1;
            mol.y = Math.max(0.04, Math.min(0.96, mol.y));
          }
        }

        const mx = mol.x * width;
        const my = mol.y * height;
        let boost = 0;

        if (hasPointer) {
          const dx = pointer.x - mx;
          const dy = pointer.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < interactionDist) {
            boost = 1 - dist / interactionDist;
            if (!reducedMotion) {
              mol.angle += boost * 0.022;
            }
            // Hydrogen-bond / ligand-docking dashed link to cursor
            ctx.save();
            ctx.setLineDash([4, 5]);
            ctx.strokeStyle = `rgba(${emeraldRgb}, ${boost * 0.42})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
            ctx.restore();
          }
        }

        const rgb =
          mol.tone === 0 ? emeraldRgb : mol.tone === 1 ? cyanRgb : coralRgb;
        const strokeAlpha = (isDark ? 0.24 : 0.2) + boost * 0.56;
        const fillAlpha = boost * (isDark ? 0.12 : 0.09);

        drawHexRing(
          ctx,
          mx,
          my,
          mol.radius + boost * 3,
          mol.angle,
          `rgba(${rgb}, ${strokeAlpha})`,
          fillAlpha,
          mol.isBicyclic
        );
      }

      // Cellular membrane ripple pulses on click
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += 5.2;
        r.alpha *= 0.94;
        if (r.alpha <= 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${emeraldRgb}, ${r.alpha})`;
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
      className="bio-molecular-canvas"
      aria-hidden="true"
    />
  );
}

function BioSpotlightTiltCard({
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
  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, rgba(52, 211, 153, 0.16), rgba(73, 213, 219, 0.08) 45%, transparent 74%)`;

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
      className={`bio-tilt-card ${className}`}
      {...motionProps}
    >
      <MotionDiv
        className="bio-card-spotlight"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />
      {children}
    </MotionTag>
  );
}

export default function BiotechExperience({
  branch,
  displayTitle,
  lead,
  accent,
  prevBranch,
  nextBranch,
}) {
  const pageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [activeTrackId, setActiveTrackId] = useState(BIO_TRACKS[0].id);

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

  const hexMask = useMotionTemplate`radial-gradient(410px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.14) 55%, transparent 82%)`;
  const pageSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(52, 211, 153, 0.11), rgba(73, 213, 219, 0.05) 45%, transparent 74%)`;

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
    BIO_TRACKS.find((track) => track.id === activeTrackId) || BIO_TRACKS[0];

  return (
    <div
      ref={pageRef}
      onPointerMove={handlePagePointerMove}
      onPointerLeave={handlePagePointerLeave}
      className="branch-detail-page bio-experience-page"
    >
      {/* Molecular structures, drug scaffolds & DNA cursor-reactive canvas */}
      <BiotechMolecularCanvas pointerRef={pointerRef} />
      <MotionDiv
        className="bio-hex-lattice"
        style={{
          WebkitMaskImage: hexMask,
          maskImage: hexMask,
        }}
        aria-hidden="true"
      />
      <MotionDiv
        className="bio-cursor-aura"
        style={{ background: pageSpotlight }}
        aria-hidden="true"
      />

      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--top bio-orb-emerald"
        style={{ x: orbTopX, y: orbTopY }}
        aria-hidden="true"
      />
      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--side bio-orb-teal"
        style={{ x: orbSideX, y: orbSideY }}
        aria-hidden="true"
      />

      <div className="branch-detail-shell bio-shell">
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

          <div className="branch-meta-chip bio-live-chip">
            <span className="bio-pulse-dot" aria-hidden="true" />
            <span>Move cursor to dock molecules · DBEB</span>
          </div>
        </MotionDiv>

        {/* Hero Section */}
        <BioSpotlightTiltCard
          as="section"
          maxTilt={2.2}
          className="branch-hero bio-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="branch-hero-text">
            <MotionDiv
              className="branch-eyebrow bio-eyebrow"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <TbSparkles size={15} />
              <span>IIT Delhi Department · BERC 1974 → Dept 1993</span>
            </MotionDiv>

            <MotionH1
              className="branch-hero-title bio-hero-title"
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
              className="bio-hero-pills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.5 }}
            >
              {HERO_PILLS.map((pill) => (
                <MotionSpan
                  key={pill}
                  className="bio-hero-pill"
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {pill}
                </MotionSpan>
              ))}
            </MotionDiv>
          </div>

          <div className="branch-hero-visual">
            <BioSpotlightTiltCard
              maxTilt={7.5}
              className="branch-emblem-card bio-emblem-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.22, duration: 0.6 }}
            >
              <div className="bio-assay-bar">
                <div className="bio-assay-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="bio-assay-cmd">
                  <TbDna size={14} />
                  <span>bio://dbeb.iitd.ac.in</span>
                </span>
              </div>

              <div className="branch-emblem-frame bio-emblem-frame">
                <img
                  src={branch.logo}
                  alt={`${displayTitle} Logo`}
                  className="branch-emblem-img bio-emblem-img"
                />
              </div>

              <div className="branch-emblem-footer">
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">BERC Est.</span>
                  <span className="branch-emblem-stat-value">1974</span>
                </div>
                <div className="branch-emblem-divider" />
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Dept.</span>
                  <span className="branch-emblem-stat-value">1993</span>
                </div>
                <div className="branch-emblem-divider" />
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Code</span>
                  <span className="branch-emblem-stat-value">{branch.code}</span>
                </div>
              </div>
            </BioSpotlightTiltCard>
          </div>
        </BioSpotlightTiltCard>

        {/* Inside IITD DBEB Interactive Explorer */}
        <MotionSection
          className="bio-explorer-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55 }}
        >
          <div className="branch-section-heading">
            <img src={starIcon} alt="" className="dil-star" />
            <div>
              <h2>Inside IITD DBEB</h2>
              <p>
                Hover or click a domain to explore what you will engineer from
                molecules to bioreactors
              </p>
            </div>
          </div>

          <div className="bio-explorer-grid">
            <div
              className="bio-track-list"
              role="tablist"
              aria-label="Biotechnology domains"
            >
              {BIO_TRACKS.map((track) => {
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
                    className={`bio-track-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive && (
                      <MotionSpan
                        layoutId="bio-active-track-bg"
                        className="bio-track-tab-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 28,
                        }}
                      />
                    )}
                    <span className="bio-track-tab-icon">
                      <Icon size={20} />
                    </span>
                    <span className="bio-track-tab-content">
                      <span className="bio-track-tab-badge">{track.badge}</span>
                      <span className="bio-track-tab-label">{track.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <BioSpotlightTiltCard maxTilt={3.5} className="bio-track-stage">
              <AnimatePresence mode="wait">
                <MotionDiv
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.26, ease: 'easeOut' }}
                  className="bio-track-stage-inner"
                >
                  <div className="bio-track-stage-copy">
                    <span className="bio-stage-kicker">{activeTrack.badge}</span>
                    <h3>{activeTrack.title}</h3>
                    <p>{activeTrack.summary}</p>
                    <ul className="bio-stage-points">
                      {activeTrack.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bio-lab-preview">
                    <div className="bio-lab-header">
                      <div className="bio-assay-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="bio-lab-filename">
                        {activeTrack.filename}
                      </span>
                    </div>
                    <div className="bio-formula-bar">
                      <span>{activeTrack.formula}</span>
                    </div>
                    <pre className="bio-lab-body">
                      {activeTrack.snippet.map((line, index) => (
                        <div
                          key={`${activeTrack.id}-${index}`}
                          className={`bio-lab-line bio-lab-line--${line.type}`}
                        >
                          <span className="bio-lab-ln">{index + 1}</span>
                          <span>{line.text || '\u00A0'}</span>
                        </div>
                      ))}
                    </pre>
                  </div>
                </MotionDiv>
              </AnimatePresence>
            </BioSpotlightTiltCard>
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
                  <BioSpotlightTiltCard
                    key={title}
                    maxTilt={5.5}
                    className="branch-pillar-card bio-research-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: idx * 0.1,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="branch-pillar-icon bio-pillar-icon">
                      <TbCompass size={22} />
                    </div>
                    <span className="branch-pillar-step">0{idx + 1}</span>
                    <h3>{title}</h3>
                    {summary && <p>{summary}</p>}
                    {faculty && (
                      <div className="branch-pillar-faculty bio-pillar-faculty">
                        <span>Faculty:</span> {faculty}
                      </div>
                    )}
                  </BioSpotlightTiltCard>
                );
              })}
            </div>
          </section>
        )}

        {/* Undergraduate Pathways */}
        <section className="bio-programs-section">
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
                Academic programs and research opportunities in Biochemical
                Engineering and Biotechnology
              </p>
            </div>
          </MotionDiv>

          <div className="bio-programs-grid">
            {BIO_PROGRAMS.map((prog, idx) => {
              const Icon = prog.icon;
              return (
                <BioSpotlightTiltCard
                  key={`${prog.degree}-${prog.campus}`}
                  maxTilt={5}
                  className="bio-program-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.09, duration: 0.45 }}
                >
                  <div className="bio-program-top">
                    <span className="bio-program-icon">
                      <Icon size={20} />
                    </span>
                    <span className="bio-program-campus">{prog.campus}</span>
                  </div>
                  <h3>{prog.degree}</h3>
                  <p>{prog.detail}</p>
                </BioSpotlightTiltCard>
              );
            })}
          </div>
        </section>

        {/* Official Department Website Link */}
        {branch.website && (
          <BioSpotlightTiltCard
            as="section"
            maxTilt={2}
            className="branch-website-card bio-website-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="branch-website-info">
              <div className="branch-website-icon bio-website-icon">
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
            <div className="bio-website-actions">
              <Link to="/branch-simulator" className="bio-rank-cta">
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
          </BioSpotlightTiltCard>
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
