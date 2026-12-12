import { useRef, useState } from 'react';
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
  TbExternalLink,
  TbSparkles,
  TbWorld,
} from 'react-icons/tb';
import starIcon from '../../assets/star.png';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;
const MotionP = motion.p;
const MotionSection = motion.section;
const MotionSpan = motion.span;

function DeptSpotlightTiltCard({
  children,
  className = '',
  maxTilt = 5.5,
  as = 'div',
  spotlightColor1 = 'rgba(73, 213, 219, 0.16)',
  spotlightColor2 = 'rgba(251, 146, 60, 0.08)',
  ...motionProps
}) {
  const cardRef = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothRx = useSpring(rx, { stiffness: 260, damping: 24 });
  const smoothRy = useSpring(ry, { stiffness: 260, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, ${spotlightColor1}, ${spotlightColor2} 46%, transparent 74%)`;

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

  const CardContent = (
    <>
      <MotionDiv
        className="dept-card-spotlight"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />
      {children}
    </>
  );

  const sharedProps = {
    ref: cardRef,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    style: {
      rotateX: smoothRx,
      rotateY: smoothRy,
      transformPerspective: 1000,
      transformStyle: 'preserve-3d',
    },
    className: `dept-tilt-card ${className}`,
    ...motionProps,
  };

  if (as === 'section') {
    return <MotionSection {...sharedProps}>{CardContent}</MotionSection>;
  }

  return <MotionDiv {...sharedProps}>{CardContent}</MotionDiv>;
}

export default function DepartmentExperienceShell({
  branch,
  displayTitle,
  lead,
  accent,
  prevBranch,
  nextBranch,
  config,
  CanvasComponent,
  CrestSvgComponent,
}) {
  const pageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [activeTrackId, setActiveTrackId] = useState(config.tracks[0].id);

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

  const themeColors = config.theme || {};
  const auraColor1 = themeColors.aura1 || 'rgba(73, 213, 219, 0.12)';
  const auraColor2 = themeColors.aura2 || 'rgba(251, 146, 60, 0.05)';
  const spotlight1 = themeColors.spotlight1 || 'rgba(73, 213, 219, 0.16)';
  const spotlight2 = themeColors.spotlight2 || 'rgba(251, 146, 60, 0.08)';

  const gridMask = useMotionTemplate`radial-gradient(410px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.14) 55%, transparent 82%)`;
  const pageSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothCursorX}px ${smoothCursorY}px, ${auraColor1}, ${auraColor2} 45%, transparent 74%)`;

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
    config.tracks.find((track) => track.id === activeTrackId) ||
    config.tracks[0];

  const TerminalIcon = config.terminalIcon;
  const resolvedLead = config.titleLead !== undefined ? config.titleLead : lead;
  const resolvedAccent =
    config.titleAccent !== undefined ? config.titleAccent : accent;

  const pageStyleVars = {
    '--dept-primary': themeColors.primary || '#13878c',
    '--dept-primary-bright': themeColors.primaryBright || '#49d5db',
    '--dept-secondary': themeColors.secondary || '#f97316',
    '--dept-orb-top': themeColors.orbTop || 'rgba(73, 213, 219, 0.16)',
    '--dept-orb-side': themeColors.orbSide || 'rgba(251, 146, 60, 0.13)',
    '--dept-title-grad':
      themeColors.titleGrad ||
      'linear-gradient(120deg, #49d5db 0%, #13878c 50%, #f97316 100%)',
  };

  const programCountClass =
    config.programs.length === 1
      ? 'dept-programs-grid--single'
      : config.programs.length === 2
        ? 'dept-programs-grid--double'
        : '';

  return (
    <div
      ref={pageRef}
      onPointerMove={handlePagePointerMove}
      onPointerLeave={handlePagePointerLeave}
      style={pageStyleVars}
      className="branch-detail-page dept-experience-page"
    >
      {/* Department-specific cursor-reactive animation canvas */}
      {CanvasComponent && <CanvasComponent pointerRef={pointerRef} />}

      <MotionDiv
        className={`dept-reactive-grid dept-grid--${config.gridVariant || 'blueprint'}`}
        style={{
          WebkitMaskImage: gridMask,
          maskImage: gridMask,
        }}
        aria-hidden="true"
      />
      <MotionDiv
        className="dept-cursor-aura"
        style={{ background: pageSpotlight }}
        aria-hidden="true"
      />

      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--top dept-orb-top"
        style={{ x: orbTopX, y: orbTopY }}
        aria-hidden="true"
      />
      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--side dept-orb-side"
        style={{ x: orbSideX, y: orbSideY }}
        aria-hidden="true"
      />

      <div className="branch-detail-shell dept-shell">
        {/* Topbar */}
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

          <div className="branch-meta-chip dept-live-chip">
            <span className="dept-pulse-dot" aria-hidden="true" />
            <span>{config.liveHint}</span>
          </div>
        </MotionDiv>

        {/* Hero Section */}
        <DeptSpotlightTiltCard
          as="section"
          maxTilt={2.2}
          spotlightColor1={spotlight1}
          spotlightColor2={spotlight2}
          className="branch-hero dept-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="branch-hero-text">
            <MotionDiv
              className="branch-eyebrow dept-eyebrow"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <TbSparkles size={15} />
              <span>{config.eyebrowText}</span>
            </MotionDiv>

            <MotionH1
              className="branch-hero-title dept-hero-title"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.55 }}
            >
              {resolvedLead && <>{resolvedLead} </>}
              <span>{resolvedAccent}</span>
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
              className="dept-hero-pills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.5 }}
            >
              {config.heroPills.map((pill) => (
                <MotionSpan
                  key={pill}
                  className="dept-hero-pill"
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {pill}
                </MotionSpan>
              ))}
            </MotionDiv>
          </div>

          <div className="branch-hero-visual">
            <DeptSpotlightTiltCard
              maxTilt={7.5}
              spotlightColor1={spotlight1}
              spotlightColor2={spotlight2}
              className="branch-emblem-card dept-emblem-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.22, duration: 0.6 }}
            >
              <div className="dept-header-bar">
                <div className="dept-header-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="dept-header-cmd">
                  {TerminalIcon && <TerminalIcon size={14} />}
                  <span>{config.terminalCmd}</span>
                </span>
              </div>

              {branch.logo ? (
                <div className="branch-emblem-frame dept-emblem-frame">
                  <img
                    src={branch.logo}
                    alt={`${displayTitle} Logo`}
                    className="branch-emblem-img"
                  />
                </div>
              ) : (
                <div className="dept-crest-frame">
                  {CrestSvgComponent && (
                    <div className="dept-crest-visual" aria-hidden="true">
                      <CrestSvgComponent />
                    </div>
                  )}
                  <div className="dept-crest-text">
                    <span className="dept-crest-kicker">
                      {config.crest.kicker}
                    </span>
                    <strong>{config.crest.title}</strong>
                    <span>{config.crest.subtitle}</span>
                    <div className="dept-crest-tags">
                      {config.crest.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="branch-emblem-footer">
                {config.emblemStats.map((stat, idx) => (
                  <div key={stat.label} className="dept-emblem-stat-wrap">
                    {idx > 0 && <div className="branch-emblem-divider" />}
                    <div className="branch-emblem-stat">
                      <span className="branch-emblem-stat-label">
                        {stat.label}
                      </span>
                      <span className="branch-emblem-stat-value">
                        {stat.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </DeptSpotlightTiltCard>
          </div>
        </DeptSpotlightTiltCard>

        {/* Department at a Glance Strip */}
        {config.statsStrip?.length > 0 && (
          <MotionSection
            className="dept-stats-strip"
            aria-label={`${branch.name} department overview`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            {config.statsStrip.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <DeptSpotlightTiltCard
                  key={stat.label}
                  maxTilt={4.5}
                  spotlightColor1={spotlight1}
                  spotlightColor2={spotlight2}
                  className="dept-stat-card"
                >
                  <div className="dept-stat-head">
                    <span className="dept-stat-icon">
                      <StatIcon size={19} />
                    </span>
                    <span className="dept-stat-label">{stat.label}</span>
                  </div>
                  <div className="dept-stat-value">{stat.value}</div>
                  <p className="dept-stat-detail">{stat.detail}</p>
                </DeptSpotlightTiltCard>
              );
            })}
          </MotionSection>
        )}

        {/* Interactive Track Explorer */}
        <MotionSection
          className="dept-explorer-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55 }}
        >
          <div className="branch-section-heading">
            <img src={starIcon} alt="" className="dil-star" />
            <div>
              <h2>{config.explorerTitle}</h2>
              <p>{config.explorerSubtitle}</p>
            </div>
          </div>

          <div className="dept-explorer-grid">
            <div
              className="dept-track-list"
              role="tablist"
              aria-label={`${branch.name} domains`}
            >
              {config.tracks.map((track) => {
                const Icon = track.icon;
                const isActive = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    id={`dept-tab-${branch.shortName}-${track.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`dept-panel-${branch.shortName}-${track.id}`}
                    onClick={() => setActiveTrackId(track.id)}
                    onMouseEnter={() => setActiveTrackId(track.id)}
                    className={`dept-track-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive && (
                      <MotionSpan
                        layoutId={`dept-active-track-bg-${branch.shortName}`}
                        className="dept-track-tab-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 28,
                        }}
                      />
                    )}
                    <span className="dept-track-tab-icon">
                      <Icon size={20} />
                    </span>
                    <span className="dept-track-tab-content">
                      <span className="dept-track-tab-badge">
                        {track.badge}
                      </span>
                      <span className="dept-track-tab-label">
                        {track.label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <DeptSpotlightTiltCard
              maxTilt={3.5}
              spotlightColor1={spotlight1}
              spotlightColor2={spotlight2}
              className="dept-track-stage"
              role="tabpanel"
              id={`dept-panel-${branch.shortName}-${activeTrack.id}`}
              aria-labelledby={`dept-tab-${branch.shortName}-${activeTrack.id}`}
            >
              <AnimatePresence mode="wait">
                <MotionDiv
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.26, ease: 'easeOut' }}
                  className="dept-track-stage-inner"
                >
                  <div className="dept-track-stage-copy">
                    <span className="dept-stage-kicker">
                      {activeTrack.badge}
                    </span>
                    <h3>{activeTrack.title}</h3>
                    <p>{activeTrack.summary}</p>
                    <ul className="dept-stage-points">
                      {activeTrack.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="dept-lab-preview">
                    <div className="dept-lab-header">
                      <div className="dept-header-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="dept-lab-filename">
                        {activeTrack.filename}
                      </span>
                    </div>
                    <div className="dept-formula-bar">
                      <span className="dept-formula-tag">
                        {activeTrack.formulaTag}
                      </span>
                      <span className="dept-formula-text">
                        {activeTrack.formula}
                      </span>
                    </div>
                    <pre className="dept-lab-body">
                      {activeTrack.snippet.map((line, index) => (
                        <div
                          key={`${activeTrack.id}-${index}`}
                          className={`dept-lab-line dept-lab-line--${line.type}`}
                        >
                          <span className="dept-lab-ln">{index + 1}</span>
                          <span>{line.text || '\u00A0'}</span>
                        </div>
                      ))}
                    </pre>
                    {activeTrack.telemetry?.length > 0 && (
                      <div className="dept-lab-footer">
                        {activeTrack.telemetry.map((item) => (
                          <span key={item} className="dept-lab-metric">
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </MotionDiv>
              </AnimatePresence>
            </DeptSpotlightTiltCard>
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
                const ResearchIcon = config.researchIcons?.[idx] || TbCompass;

                return (
                  <DeptSpotlightTiltCard
                    key={title}
                    maxTilt={5.5}
                    spotlightColor1={spotlight1}
                    spotlightColor2={spotlight2}
                    className="branch-pillar-card dept-research-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: idx * 0.1,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="branch-pillar-icon dept-pillar-icon">
                      <ResearchIcon size={22} />
                    </div>
                    <span className="branch-pillar-step">0{idx + 1}</span>
                    <h3>{title}</h3>
                    {summary && <p>{summary}</p>}
                    {faculty && (
                      <div className="branch-pillar-faculty dept-pillar-faculty">
                        <span>Faculty:</span> {faculty}
                      </div>
                    )}
                  </DeptSpotlightTiltCard>
                );
              })}
            </div>
          </section>
        )}

        {/* Photos Section (e.g., Textile Technology Lab & Research Gallery) */}
        {branch.photos?.length > 0 && (
          <section className="branch-photos-section">
            <MotionDiv
              className="branch-section-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
            >
              <img src={starIcon} alt="" className="dil-star" />
              <div>
                <h2>Lab &amp; Research Gallery</h2>
                <p>Prototypes, testing facilities, and innovations from {branch.name}</p>
              </div>
            </MotionDiv>

            <div className="branch-photos-grid">
              {branch.photos.map((photo, idx) => (
                <DeptSpotlightTiltCard
                  key={photo.caption}
                  maxTilt={4.5}
                  spotlightColor1={spotlight1}
                  spotlightColor2={spotlight2}
                  className="branch-photo-card dept-photo-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: (idx % 3) * 0.08, duration: 0.45 }}
                >
                  <div className="branch-photo-frame">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="branch-photo-img"
                    />
                  </div>
                  <p className="branch-photo-caption">{photo.caption}</p>
                </DeptSpotlightTiltCard>
              ))}
            </div>
          </section>
        )}

        {/* Undergraduate Pathways */}
        <section className="dept-programs-section">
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
              <p>{config.programsSubtitle}</p>
            </div>
          </MotionDiv>

          <div className={`dept-programs-grid ${programCountClass}`}>
            {config.programs.map((prog, idx) => {
              const Icon = prog.icon;
              return (
                <DeptSpotlightTiltCard
                  key={`${prog.degree}-${prog.campus}`}
                  maxTilt={5}
                  spotlightColor1={spotlight1}
                  spotlightColor2={spotlight2}
                  className="dept-program-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.09, duration: 0.45 }}
                >
                  <div className="dept-program-top">
                    <span className="dept-program-icon">
                      <Icon size={20} />
                    </span>
                    <span className="dept-program-campus">{prog.campus}</span>
                  </div>
                  <h3>{prog.degree}</h3>
                  <p>{prog.detail}</p>
                </DeptSpotlightTiltCard>
              );
            })}
          </div>
        </section>

        {/* Official Department Website Link */}
        {branch.website && (
          <DeptSpotlightTiltCard
            as="section"
            maxTilt={2}
            spotlightColor1={spotlight1}
            spotlightColor2={spotlight2}
            className="branch-website-card dept-website-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="branch-website-info">
              <div className="branch-website-icon dept-website-icon">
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
            <div className="dept-website-actions">
              <Link to="/branch-simulator" className="dept-rank-cta">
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
          </DeptSpotlightTiltCard>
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
