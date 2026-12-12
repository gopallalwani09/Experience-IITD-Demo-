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
  TbBrain,
  TbChartDots3,
  TbCode,
  TbCompass,
  TbCpu,
  TbExternalLink,
  TbRocket,
  TbSchool,
  TbShieldLock,
  TbSparkles,
  TbTerminal2,
  TbWorld,
} from 'react-icons/tb';
import starIcon from '../assets/star.png';

const CSE_TRACKS = [
  {
    id: 'ai',
    label: 'AI, ML & Vision',
    badge: 'Intelligence',
    icon: TbBrain,
    title: 'Artificial Intelligence, NLP & Computer Vision',
    summary:
      'Explore deep learning, open information extraction, neuro-symbolic reasoning, and trustworthy medical & mobility vision with pioneering faculty groups.',
    highlights: [
      'Neuro-symbolic AI & statistical relational learning',
      'Open Information Extraction & human-AI collaboration',
      'Trustworthy healthcare & autonomous mobility vision',
    ],
    filename: 'intelligence_lab.py',
    snippet: [
      { type: 'comment', text: '# IITD CSE // Intelligence & Vision Track' },
      { type: 'code', text: 'from iitd_cse import NeuroSymbolic, OpenIE, VisionAI' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'pipeline = NeuroSymbolic.compose(' },
      { type: 'code', text: '    reasoning="symbolic-constraints",' },
      { type: 'code', text: '    perception=VisionAI.trustworthy(),' },
      { type: 'code', text: '    knowledge=OpenIE.extract(web_scale=True),' },
      { type: 'code', text: ')' },
      { type: 'accent', text: '>> Ready for real-world impact' },
    ],
  },
  {
    id: 'security',
    label: 'Systems & Security',
    badge: 'Infrastructure',
    icon: TbShieldLock,
    title: 'Distributed Systems, Networks & Post-Quantum Security',
    summary:
      'Build resilient operating systems, high-performance architectures, and next-gen defenses against adversarial ML and quantum threats.',
    highlights: [
      'Post-quantum cryptography for core network infrastructure',
      'Adversarial ML defense for cyber-physical & IoT systems',
      'Logical synchrony & scalable distributed computing',
    ],
    filename: 'post_quantum_guard.rs',
    snippet: [
      { type: 'comment', text: '// IITD CSE // Systems & Cybersecurity Track' },
      { type: 'code', text: 'use iitd_spring::{IoTShield, PostQuantumKey};' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'pub fn secure_network(node: &CyberNode) -> Verified {' },
      { type: 'code', text: '    let pq_session = PostQuantumKey::negotiate(node);' },
      { type: 'code', text: '    IoTShield::defend_adversarial_ml(pq_session)' },
      { type: 'code', text: '}' },
      { type: 'accent', text: '>> Latency: sub-ms | Quantum-safe: true' },
    ],
  },
  {
    id: 'theory',
    label: 'Algorithms & Theory',
    badge: 'Foundations',
    icon: TbChartDots3,
    title: 'Algorithms, Complexity & Formal Methods',
    summary:
      'Master the mathematical backbone of computing—from combinatorial optimization and parameterized complexity to formal hardware & software verification.',
    highlights: [
      'Graph theory & parameterized algorithms',
      'Formal methods & automated program synthesis',
      'Cryptographic proofs & computational complexity',
    ],
    filename: 'complexity_proof.ts',
    snippet: [
      { type: 'comment', text: '// IITD CSE // Algorithms & Formal Theory' },
      { type: 'code', text: 'type Invariant<T> = { verified: true; proof: T };' },
      { type: 'blank', text: '' },
      { type: 'code', text: 'function synthesize<G>(graph: G): Invariant<Optimal> {' },
      { type: 'code', text: '  const model = FormalVerifier.prove(graph);' },
      { type: 'code', text: '  return Optimizer.tightBound(model);' },
      { type: 'code', text: '}' },
      { type: 'accent', text: '>> Q.E.D. Optimal complexity achieved' },
    ],
  },
  {
    id: 'culture',
    label: 'Project-First Culture',
    badge: 'Student Life',
    icon: TbRocket,
    title: 'Build, Ship & Innovate from Day One',
    summary:
      'Thrive in a vibrant peer community driven by hands-on course projects, open-source engineering, hackathons, competitive coding, and early undergraduate research.',
    highlights: [
      'Project-heavy curriculum turning theory into working systems',
      'Interdisciplinary societal impact like ASSISTECH & SmartCane',
      'Direct mentorship from faculty & collaborative peer labs',
    ],
    filename: 'student_build.sh',
    snippet: [
      { type: 'comment', text: '# IITD CSE // Project-First Student Culture' },
      { type: 'code', text: '$ git clone https://homecse.iitd.ac.in/innovation' },
      { type: 'code', text: '$ ./build --team="first-years" --track=open-source' },
      { type: 'blank', text: '' },
      { type: 'code', text: '[ok] Prototype compiled with zero warnings' },
      { type: 'code', text: '[ok] Peer review + faculty mentorship active' },
      { type: 'accent', text: '>> Deployed: bold idea -> real-world impact' },
    ],
  },
];

const CSE_PROGRAMS = [
  {
    degree: '4-Year B.Tech',
    campus: 'IIT Delhi Campus',
    icon: TbCode,
    detail:
      'Core computer science foundations paired with flexible electives across AI, systems, theory, and interdisciplinary minors.',
  },
  {
    degree: '5-Year Dual Degree',
    campus: 'B.Tech + M.Tech · IIT Delhi',
    icon: TbSchool,
    detail:
      'Integrated undergraduate and master’s pathway culminating in an intensive research thesis alongside CSE faculty.',
  },
  {
    degree: '4-Year B.Tech',
    campus: 'IIT Delhi – Abu Dhabi Campus',
    icon: TbCpu,
    detail:
      'Global IIT Delhi CSE curriculum delivered at the Abu Dhabi campus with strong emphasis on computing and innovation.',
  },
];

const HERO_PILLS = [
  'Est. 1982',
  '4-Yr B.Tech & 5-Yr Dual',
  'AI · Cybersecurity · Theory',
  'Project-First Culture',
];

function CseNeuralCanvas({ pointerRef }) {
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
    const pulses = [];

    const NODE_COUNT = 54;
    const nodes = Array.from({ length: NODE_COUNT }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045,
      radius: 1.8 + (idx % 3) * 0.9,
      isWarm: idx % 5 === 0,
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

    function handleWindowClick(event) {
      if (reducedMotion) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      if (px >= 0 && px <= rect.width && py >= 0 && py <= rect.height) {
        pulses.push({ x: px, y: py, radius: 8, alpha: 0.55 });
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', handleWindowClick);

    let tick = 0;

    function draw() {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark';
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const warmRgb = isDark ? '251, 146, 60' : '249, 115, 22';

      const pointer = pointerRef.current;
      const hasPointer = pointer.active && width > 0 && height > 0;
      const maxLinkDist = 148;
      const pointerLinkDist = 205;

      // Subtle cursor energy halo on canvas
      if (hasPointer) {
        const halo = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          240
        );
        halo.addColorStop(0, 'rgba(73, 213, 219, 0.14)');
        halo.addColorStop(0.5, 'rgba(251, 146, 60, 0.05)');
        halo.addColorStop(1, 'rgba(73, 213, 219, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update node positions
      for (const node of nodes) {
        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0.02 || node.x > 0.98) {
            node.vx *= -1;
            node.x = Math.max(0.02, Math.min(0.98, node.x));
          }
          if (node.y < 0.02 || node.y > 0.98) {
            node.vy *= -1;
            node.y = Math.max(0.02, Math.min(0.98, node.y));
          }

          if (hasPointer) {
            const nx = node.x * width;
            const ny = node.y * height;
            const dx = pointer.x - nx;
            const dy = pointer.y - ny;
            const dist = Math.hypot(dx, dy);

            if (dist > 32 && dist < pointerLinkDist) {
              const pull = (1 - dist / pointerLinkDist) * 0.00028;
              node.x += (dx / dist) * pull;
              node.y += (dy / dist) * pull;
            }
          }
        }
      }

      // Draw node-to-node connections
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        const ax = a.x * width;
        const ay = a.y * height;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const bx = b.x * width;
          const by = b.y * height;
          const dist = Math.hypot(ax - bx, ay - by);

          if (dist < maxLinkDist) {
            let alpha = (1 - dist / maxLinkDist) * 0.16;
            if (hasPointer) {
              const midDist = Math.hypot(
                (ax + bx) * 0.5 - pointer.x,
                (ay + by) * 0.5 - pointer.y
              );
              if (midDist < pointerLinkDist) {
                alpha += (1 - midDist / pointerLinkDist) * 0.24;
              }
            }
            ctx.strokeStyle =
              a.isWarm || b.isWarm
                ? `rgba(${warmRgb}, ${alpha * 0.78})`
                : `rgba(${tealRgb}, ${alpha * (isDark ? 1.25 : 1)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Draw cursor-to-node active neural links + nodes
      for (const node of nodes) {
        const nx = node.x * width;
        const ny = node.y * height;
        let boost = 0;

        if (hasPointer) {
          const dist = Math.hypot(nx - pointer.x, ny - pointer.y);
          if (dist < pointerLinkDist) {
            boost = 1 - dist / pointerLinkDist;
            ctx.strokeStyle = node.isWarm
              ? `rgba(${warmRgb}, ${boost * 0.55})`
              : `rgba(${tealRgb}, ${boost * 0.6})`;
            ctx.lineWidth = 0.8 + boost * 1.1;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(nx, ny);
            ctx.stroke();
          }
        }

        const pulseScale = 1 + Math.sin(tick * 1.6 + node.phase) * 0.18;
        const r = node.radius * pulseScale + boost * 2.2;
        const baseAlpha = (isDark ? 0.42 : 0.34) + boost * 0.58;

        ctx.fillStyle = node.isWarm
          ? `rgba(${warmRgb}, ${baseAlpha})`
          : `rgba(${tealRgb}, ${baseAlpha})`;
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click ripple pulses
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        p.radius += 5.5;
        p.alpha *= 0.94;
        if (p.alpha <= 0.02) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(72, 174, 177, ${p.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handleWindowClick);
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [pointerRef]);

  return <canvas ref={canvasRef} className="cse-neural-canvas" aria-hidden="true" />;
}

function SpotlightTiltCard({
  children,
  className = '',
  maxTilt = 6,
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
  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, rgba(73, 213, 219, 0.16), rgba(251, 146, 60, 0.06) 45%, transparent 72%)`;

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

  const MotionTag = motion[as] || motion.div;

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
      className={`cse-tilt-card ${className}`}
      {...motionProps}
    >
      <motion.div
        className="cse-card-spotlight"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />
      {children}
    </MotionTag>
  );
}

export default function CseExperience({
  branch,
  displayTitle,
  lead,
  accent,
  prevBranch,
  nextBranch,
}) {
  const pageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [activeTrackId, setActiveTrackId] = useState(CSE_TRACKS[0].id);

  // Smooth spring cursor coordinates for parallax & page-wide reactive aura
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const cursorPxX = useMotionValue(-400);
  const cursorPxY = useMotionValue(-400);

  const springNormX = useSpring(normX, { stiffness: 120, damping: 22 });
  const springNormY = useSpring(normY, { stiffness: 120, damping: 22 });
  const smoothCursorX = useSpring(cursorPxX, { stiffness: 220, damping: 28 });
  const smoothCursorY = useSpring(cursorPxY, { stiffness: 220, damping: 28 });

  const orbTopX = useTransform(springNormX, [-1, 1], [-38, 38]);
  const orbTopY = useTransform(springNormY, [-1, 1], [-28, 28]);
  const orbSideX = useTransform(springNormX, [-1, 1], [32, -32]);
  const orbSideY = useTransform(springNormY, [-1, 1], [24, -24]);

  const gridMask = useMotionTemplate`radial-gradient(420px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(0, 0, 0, 0.92), rgba(0, 0, 0, 0.14) 55%, transparent 80%)`;
  const pageSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(73, 213, 219, 0.11), rgba(251, 146, 60, 0.04) 42%, transparent 72%)`;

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

    const nx = (event.clientX / window.innerWidth) * 2 - 1;
    const ny = (event.clientY / window.innerHeight) * 2 - 1;
    normX.set(nx);
    normY.set(ny);
  }

  function handlePagePointerLeave() {
    pointerRef.current.active = false;
    normX.set(0);
    normY.set(0);
  }

  const activeTrack =
    CSE_TRACKS.find((track) => track.id === activeTrackId) || CSE_TRACKS[0];

  return (
    <div
      ref={pageRef}
      onPointerMove={handlePagePointerMove}
      onPointerLeave={handlePagePointerLeave}
      className="branch-detail-page cse-experience-page"
    >
      {/* Interactive cursor-reactive neural network & illuminated circuit grid */}
      <CseNeuralCanvas pointerRef={pointerRef} />
      <motion.div
        className="cse-reactive-grid"
        style={{
          WebkitMaskImage: gridMask,
          maskImage: gridMask,
        }}
        aria-hidden="true"
      />
      <motion.div
        className="cse-cursor-aura"
        style={{ background: pageSpotlight }}
        aria-hidden="true"
      />

      <motion.div
        className="branch-ambient-glow branch-ambient-glow--top cse-orb-teal"
        style={{ x: orbTopX, y: orbTopY }}
        aria-hidden="true"
      />
      <motion.div
        className="branch-ambient-glow branch-ambient-glow--side cse-orb-amber"
        style={{ x: orbSideX, y: orbSideY }}
        aria-hidden="true"
      />

      <div className="branch-detail-shell cse-shell">
        <motion.div
          className="branch-topbar"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Link to="/branch-simulator" className="branch-pill-btn">
            <TbArrowLeft size={18} />
            <span>All Departments</span>
          </Link>

          <div className="branch-meta-chip cse-live-chip">
            <span className="cse-pulse-dot" aria-hidden="true" />
            <span>Move cursor to interact · Est. 1982</span>
          </div>
        </motion.div>

        {/* Hero Section */}
        <SpotlightTiltCard
          as="section"
          maxTilt={2.2}
          className="branch-hero cse-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="branch-hero-text cse-hero-text">
            <motion.div
              className="branch-eyebrow"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <TbSparkles size={15} />
              <span>IIT Delhi Department · Since 1982</span>
            </motion.div>

            <motion.h1
              className="branch-hero-title cse-hero-title"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.55 }}
            >
              {lead && <>{lead} </>}
              <span>{accent}</span>
            </motion.h1>

            <motion.p
              className="branch-hero-lead"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.55 }}
            >
              {branch.heroDescription || branch.description}
            </motion.p>

            <motion.div
              className="cse-hero-pills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.5 }}
            >
              {HERO_PILLS.map((pill) => (
                <motion.span
                  key={pill}
                  className="cse-hero-pill"
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {pill}
                </motion.span>
              ))}
            </motion.div>
          </div>

          <div className="branch-hero-visual">
            <SpotlightTiltCard
              maxTilt={8}
              className="branch-emblem-card cse-emblem-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.22, duration: 0.6 }}
            >
              <div className="cse-terminal-bar">
                <div className="cse-terminal-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="cse-terminal-cmd">
                  <TbTerminal2 size={14} />
                  <span>iitd://cse/home</span>
                </span>
              </div>

              <div className="branch-emblem-frame cse-emblem-frame">
                <img
                  src={branch.logo}
                  alt={`${displayTitle} Logo`}
                  className="branch-emblem-img"
                />
              </div>

              <div className="branch-emblem-footer">
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Founded</span>
                  <span className="branch-emblem-stat-value">1982</span>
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
            </SpotlightTiltCard>
          </div>
        </SpotlightTiltCard>

        {/* Interactive Tracks & Student Culture Explorer */}
        <motion.section
          className="cse-explorer-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55 }}
        >
          <div className="branch-section-heading">
            <img src={starIcon} alt="" className="dil-star" />
            <div>
              <h2>Inside IITD CSE</h2>
              <p>
                Hover or click a domain to preview what you will learn and build
              </p>
            </div>
          </div>

          <div className="cse-explorer-grid">
            <div className="cse-track-list" role="tablist" aria-label="CSE domains">
              {CSE_TRACKS.map((track) => {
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
                    className={`cse-track-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cse-active-track-bg"
                        className="cse-track-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span className="cse-track-tab-icon">
                      <Icon size={20} />
                    </span>
                    <span className="cse-track-tab-content">
                      <span className="cse-track-tab-badge">{track.badge}</span>
                      <span className="cse-track-tab-label">{track.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <SpotlightTiltCard maxTilt={3.5} className="cse-track-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.26, ease: 'easeOut' }}
                  className="cse-track-stage-inner"
                >
                  <div className="cse-track-stage-copy">
                    <span className="cse-stage-kicker">{activeTrack.badge}</span>
                    <h3>{activeTrack.title}</h3>
                    <p>{activeTrack.summary}</p>
                    <ul className="cse-stage-points">
                      {activeTrack.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="cse-code-preview">
                    <div className="cse-code-header">
                      <div className="cse-terminal-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="cse-code-filename">
                        {activeTrack.filename}
                      </span>
                    </div>
                    <pre className="cse-code-body">
                      {activeTrack.snippet.map((line, index) => (
                        <div
                          key={`${activeTrack.id}-${index}`}
                          className={`cse-code-line cse-code-line--${line.type}`}
                        >
                          <span className="cse-code-ln">{index + 1}</span>
                          <span>{line.text || '\u00A0'}</span>
                        </div>
                      ))}
                    </pre>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightTiltCard>
          </div>
        </motion.section>

        {/* Research Areas Section */}
        {branch.highlights?.length > 0 && (
          <section className="branch-pillars-section">
            <motion.div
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
            </motion.div>

            <div className="branch-pillars-grid">
              {branch.highlights.map((item, idx) => {
                const isObject = typeof item === 'object' && item !== null;
                const title = isObject ? item.title : item;
                const summary = isObject ? item.summary : null;
                const faculty = isObject ? item.faculty : null;

                return (
                  <SpotlightTiltCard
                    key={title}
                    maxTilt={5.5}
                    className="branch-pillar-card cse-research-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: idx * 0.1,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="branch-pillar-icon">
                      <TbCompass size={22} />
                    </div>
                    <span className="branch-pillar-step">0{idx + 1}</span>
                    <h3>{title}</h3>
                    {summary && <p>{summary}</p>}
                    {faculty && (
                      <div className="branch-pillar-faculty">
                        <span>Faculty:</span> {faculty}
                      </div>
                    )}
                  </SpotlightTiltCard>
                );
              })}
            </div>
          </section>
        )}

        {/* Degree Pathways for Prospective Students */}
        <section className="cse-programs-section">
          <motion.div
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
                Degree programs offered in Computer Science and Engineering via
                JEE Advanced
              </p>
            </div>
          </motion.div>

          <div className="cse-programs-grid">
            {CSE_PROGRAMS.map((prog, idx) => {
              const Icon = prog.icon;
              return (
                <SpotlightTiltCard
                  key={`${prog.degree}-${prog.campus}`}
                  maxTilt={5}
                  className="cse-program-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.09, duration: 0.45 }}
                >
                  <div className="cse-program-top">
                    <span className="cse-program-icon">
                      <Icon size={20} />
                    </span>
                    <span className="cse-program-campus">{prog.campus}</span>
                  </div>
                  <h3>{prog.degree}</h3>
                  <p>{prog.detail}</p>
                </SpotlightTiltCard>
              );
            })}
          </div>
        </section>

        {/* Official Website Link */}
        {branch.website && (
          <SpotlightTiltCard
            as="section"
            maxTilt={2}
            className="branch-website-card cse-website-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="branch-website-info">
              <div className="branch-website-icon">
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
            <div className="cse-website-actions">
              <Link to="/branch-simulator" className="cse-rank-cta">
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
          </SpotlightTiltCard>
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
