import { useEffect, useMemo, useRef, useState } from 'react';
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
  TbArrowRight,
  TbAtom,
  TbAxisX,
  TbBolt,
  TbBuildingBridge,
  TbCheck,
  TbChevronDown,
  TbCompass,
  TbCpu,
  TbCube,
  TbDna,
  TbFlask,
  TbMagnet,
  TbMathFunction,
  TbNeedleThread,
  TbPalette,
  TbSearch,
  TbSettings,
  TbSunElectricity,
  TbTool,
  TbWaveSine,
} from 'react-icons/tb';
import starIcon from '../assets/star.png';
import { BRANCHES } from '../constants/branches';

const MotionDiv = motion.div;

const SORTED_BRANCHES = [...BRANCHES].sort((a, b) =>
  a.name.localeCompare(b.name)
);

const BRANCH_BY_NAME = new Map(
  BRANCHES.map((branch) => [branch.name.toLowerCase(), branch])
);

const DEPARTMENT_META = {
  che: { icon: TbFlask, cluster: 'core', tag: 'Process & Reaction' },
  cse: { icon: TbCpu, cluster: 'elec-comp', tag: 'Computing & AI' },
  ee: { icon: TbBolt, cluster: 'elec-comp', tag: 'Electronics & VLSI' },
  ene: { icon: TbSunElectricity, cluster: 'core', tag: 'Clean Energy' },
  bb: { icon: TbDna, cluster: 'science-bio', tag: 'Bioengineering' },
  chem: { icon: TbAtom, cluster: 'science-bio', tag: 'Molecular Science' },
  ce: { icon: TbBuildingBridge, cluster: 'core', tag: 'Infrastructure' },
  des: { icon: TbPalette, cluster: 'elec-comp', tag: 'Human-Centered Design' },
  ee3: { icon: TbWaveSine, cluster: 'elec-comp', tag: 'Power & Automation' },
  ecm: { icon: TbAxisX, cluster: 'core', tag: 'Mechanics & Simulation' },
  ep: { icon: TbMagnet, cluster: 'science-bio', tag: 'Applied Physics' },
  mat: { icon: TbCube, cluster: 'science-bio', tag: 'Advanced Materials' },
  mnc: { icon: TbMathFunction, cluster: 'elec-comp', tag: 'Math & Algorithms' },
  me: { icon: TbSettings, cluster: 'core', tag: 'Thermal & Robotics' },
  pie: { icon: TbTool, cluster: 'core', tag: 'Smart Manufacturing' },
  tt: { icon: TbNeedleThread, cluster: 'core', tag: 'Fibres & Composites' },
};

const DISCIPLINE_CLUSTERS = [
  { id: 'all', label: 'All Departments' },
  { id: 'core', label: 'Core Engineering' },
  { id: 'elec-comp', label: 'Electrical, Computing & Design' },
  { id: 'science-bio', label: 'Sciences, Bio & Materials' },
];

const FLOATING_DISCIPLINES = [
  { id: 'me', Icon: TbSettings, label: 'Mechanical', x: 5, y: 16 },
  { id: 'ee', Icon: TbBolt, label: 'Electrical', x: 93, y: 18 },
  { id: 'ce', Icon: TbBuildingBridge, label: 'Civil', x: 7, y: 38 },
  { id: 'che', Icon: TbFlask, label: 'Chemical', x: 91, y: 41 },
  { id: 'bb', Icon: TbDna, label: 'Biotech', x: 4, y: 60 },
  { id: 'ep', Icon: TbAtom, label: 'Physics & Chem', x: 94, y: 63 },
  { id: 'tt', Icon: TbNeedleThread, label: 'Textile', x: 6, y: 82 },
  { id: 'des', Icon: TbPalette, label: 'Design', x: 92, y: 84 },
];

const GENDER_OPTIONS = [
  { value: 'Gender-Neutral', label: 'Male / Gender-Neutral' },
  {
    value: 'Female-only (including Supernumerary)',
    label: 'Female (including Supernumerary)',
  },
];

const ABU_DHABI_PREFIX = 'Abu Dhabi Campus - ';

const SAMPLE_RANKS = [150, 1200, 3500, 7500];

const SEAT_TYPE_ORDER = [
  'OPEN',
  'EWS',
  'OBC-NCL',
  'SC',
  'ST',
  'OPEN (PwD)',
  'EWS (PwD)',
  'OBC-NCL (PwD)',
  'SC (PwD)',
  'ST (PwD)',
];

function parseClosingRank(rawValue) {
  const trimmed = String(rawValue ?? '').trim();
  const match = trimmed.match(/^(\d+)(P)?$/i);
  if (!match) {
    return null;
  }
  const rank = Number(match[1]);
  const isPreparatory = Boolean(match[2]);
  return {
    rank,
    isPreparatory,
    display: isPreparatory
      ? `${rank.toLocaleString('en-IN')}P (Preparatory)`
      : rank.toLocaleString('en-IN'),
  };
}

function parseProgramName(rawName) {
  const match = rawName.match(/^(.*?)\s*\((\d+\s+Years?,\s*.+)\)$/);
  const baseTitle = (match ? match[1] : rawName).trim();
  const degreeDetails = match ? match[2] : '';

  const isAbuDhabi = baseTitle.startsWith(ABU_DHABI_PREFIX);
  const departmentName = isAbuDhabi
    ? baseTitle.slice(ABU_DHABI_PREFIX.length).trim()
    : baseTitle;

  let degreeLabel = degreeDetails;
  if (degreeDetails.includes('Dual Degree')) {
    degreeLabel = '5-Year Dual Degree';
  } else if (degreeDetails.includes('Bachelor of Science')) {
    degreeLabel = '4-Year B.S.';
  } else if (degreeDetails.includes('Bachelor of Technology')) {
    degreeLabel = '4-Year B.Tech';
  }

  return {
    baseTitle,
    departmentName,
    degreeLabel,
    isAbuDhabi,
  };
}

function MagneticDisciplineEmblem({ item, cursorX, cursorY, pageSize }) {
  const { Icon, x, y, label } = item;

  const dx = useTransform([cursorX, pageSize], ([cx, size]) => {
    if (cx < 0 || !size.width) {
      return 0;
    }
    const anchorX = (x / 100) * size.width;
    const diffX = anchorX - cx;
    const dist = Math.hypot(diffX, ((y / 100) * size.height) - cursorY.get());
    if (dist > 260) {
      return 0;
    }
    const force = (1 - dist / 260) * 26;
    return dist > 1 ? (diffX / dist) * force : 0;
  });

  const dy = useTransform([cursorY, pageSize], ([cy, size]) => {
    if (cy < 0 || !size.height) {
      return 0;
    }
    const anchorY = (y / 100) * size.height;
    const diffY = anchorY - cy;
    const dist = Math.hypot(((x / 100) * size.width) - cursorX.get(), diffY);
    if (dist > 260) {
      return 0;
    }
    const force = (1 - dist / 260) * 26;
    return dist > 1 ? (diffY / dist) * force : 0;
  });

  const rot = useTransform([cursorX, pageSize], ([cx, size]) => {
    if (cx < 0 || !size.width) {
      return 0;
    }
    const anchorX = (x / 100) * size.width;
    const anchorY = (y / 100) * size.height;
    const dist = Math.hypot(anchorX - cx, anchorY - cursorY.get());
    if (dist > 260) {
      return 0;
    }
    return ((cx - anchorX) / 260) * 24;
  });

  const smoothDx = useSpring(dx, { stiffness: 160, damping: 18 });
  const smoothDy = useSpring(dy, { stiffness: 160, damping: 18 });
  const smoothRot = useSpring(rot, { stiffness: 160, damping: 18 });

  return (
    <MotionDiv
      className="eng-floating-emblem"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        x: smoothDx,
        y: smoothDy,
        rotate: smoothRot,
      }}
      title={label}
      aria-hidden="true"
    >
      <Icon size={26} stroke={1.5} />
    </MotionDiv>
  );
}

function EngineeringDraftingBackdrop({
  smoothCursorX,
  smoothCursorY,
  cursorActive,
  pageSize,
}) {
  const reticleAngle = useTransform(
    [smoothCursorX, smoothCursorY],
    ([x, y]) => (x * 0.14 + y * 0.1) % 360
  );
  const reticleScale = useSpring(cursorActive ? 1 : 0.7, {
    stiffness: 220,
    damping: 24,
  });

  const bandBackground = useMotionTemplate`radial-gradient(460px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(72, 174, 177, 0.12), rgba(253, 168, 106, 0.06) 45%, transparent 74%)`;
  const gridReveal = useMotionTemplate`radial-gradient(360px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.14) 55%, transparent 82%)`;

  return (
    <div className="eng-backdrop" aria-hidden="true">
      {/* Subtle architectural blueprint line grid revealed around cursor */}
      <MotionDiv
        className="eng-blueprint-grid"
        style={{
          WebkitMaskImage: gridReveal,
          maskImage: gridReveal,
        }}
      />

      {/* Soft cursor radial field */}
      <MotionDiv
        className="eng-cursor-field"
        style={{ background: bandBackground }}
      />

      {/* CAD Drafting Crosshair & Rotating Protractor Reticle */}
      <MotionDiv
        className="eng-crosshair-x"
        style={{
          y: smoothCursorY,
          opacity: cursorActive ? 1 : 0,
        }}
      />
      <MotionDiv
        className="eng-crosshair-y"
        style={{
          x: smoothCursorX,
          opacity: cursorActive ? 1 : 0,
        }}
      />
      <MotionDiv
        className="eng-compass-reticle"
        style={{
          x: smoothCursorX,
          y: smoothCursorY,
          rotate: reticleAngle,
          scale: reticleScale,
          opacity: cursorActive ? 1 : 0,
        }}
      >
        <span className="eng-reticle-ring" />
        <span className="eng-reticle-ticks" />
      </MotionDiv>

      {/* Floating Multi-Department Engineering Emblems */}
      <div className="eng-emblem-layer">
        {FLOATING_DISCIPLINES.map((item) => (
          <MagneticDisciplineEmblem
            key={item.id}
            item={item}
            cursorX={smoothCursorX}
            cursorY={smoothCursorY}
            pageSize={pageSize}
          />
        ))}
      </div>
    </div>
  );
}

function BlueprintCard({
  children,
  className = '',
  enableTilt = true,
  maxTilt = 4,
  ...motionProps
}) {
  const cardRef = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothRx = useSpring(rx, { stiffness: 250, damping: 24 });
  const smoothRy = useSpring(ry, { stiffness: 250, damping: 24 });
  const sweepAngle = useTransform(spotX, [0, 100], [110, 155]);
  const blueprintSheen = useMotionTemplate`linear-gradient(${sweepAngle}deg, transparent 22%, rgba(72, 174, 177, 0.1) ${spotX}%, rgba(253, 168, 106, 0.08) calc(${spotX}% + 12%), transparent 82%)`;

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

    if (enableTilt) {
      rx.set((0.5 - py) * maxTilt * 2);
      ry.set((px - 0.5) * maxTilt * 2);
    }
  }

  function handlePointerLeave() {
    if (enableTilt) {
      rx.set(0);
      ry.set(0);
    }
  }

  return (
    <MotionDiv
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enableTilt
          ? {
              rotateX: smoothRx,
              rotateY: smoothRy,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`eng-blueprint-card ${className}`}
      {...motionProps}
    >
      <MotionDiv
        className="eng-card-sheen"
        style={{ background: blueprintSheen }}
        aria-hidden="true"
      />
      <span className="eng-corner eng-corner--tl" aria-hidden="true" />
      <span className="eng-corner eng-corner--tr" aria-hidden="true" />
      <span className="eng-corner eng-corner--bl" aria-hidden="true" />
      <span className="eng-corner eng-corner--br" aria-hidden="true" />
      {children}
    </MotionDiv>
  );
}

function EligibleBranchCard({ branch, programs, campusLabel, index = 0 }) {
  const sortedPrograms = [...programs].sort(
    (a, b) =>
      Number(a.isPreparatory) - Number(b.isPreparatory) ||
      a.closingRank - b.closingRank
  );
  const meta = DEPARTMENT_META[branch.shortName] || {
    icon: TbCompass,
    tag: 'Engineering',
  };
  const DeptIcon = meta.icon;

  return (
    <BlueprintCard
      maxTilt={4.5}
      className="eng-card-motion-wrap"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.32), duration: 0.34 }}
    >
      <Link
        to={`/branch-simulator/${branch.shortName}`}
        className="branch-card branch-card--eligible eng-card-inner"
      >
        <div className="branch-card-top">
          <div className="eng-card-badge-group">
            <span className="eng-dept-icon-badge" aria-hidden="true">
              <DeptIcon size={17} />
            </span>
            <span className="branch-code-pill">
              {campusLabel ? `${branch.code} · ${campusLabel}` : branch.code}
            </span>
          </div>
          <span className="branch-eligible-badge">Available</span>
        </div>
        <h4 className="branch-card-title">{branch.name}</h4>
        <div className="branch-cutoff-list">
          {sortedPrograms.map((program) => (
            <span
              key={`${branch.shortName}-${campusLabel || 'delhi'}-${program.degreeLabel}`}
              className="branch-cutoff-item"
            >
              {program.degreeLabel} · Closing Rank:{' '}
              <strong>{program.closingRankDisplay}</strong>
            </span>
          ))}
        </div>
        <span className="branch-card-cta eng-card-cta">
          <span>Explore Branch</span>
          <TbArrowRight size={16} className="eng-card-arrow" />
        </span>
      </Link>
    </BlueprintCard>
  );
}

function RankSelect({ id, labelId, value, options, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handlePointerDown(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const selectedOption =
    options.find((option) => option.value === value) || options[0];

  function handleTriggerKeyDown(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      const currentIndex = options.findIndex((opt) => opt.value === value);
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex =
        (currentIndex + delta + options.length) % options.length;
      onChange(options[nextIndex].value);
    }
  }

  return (
    <div
      className={`rank-select ${isOpen ? 'is-open' : ''}`}
      ref={containerRef}
    >
      <button
        id={id}
        type="button"
        className="rank-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={labelId ? `${labelId} ${id}` : undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="rank-select-value">{selectedOption?.label}</span>
        <TbChevronDown
          size={15}
          className="rank-select-chevron"
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          className="rank-select-menu"
          role="listbox"
          aria-labelledby={labelId}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                className={`rank-select-option ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <span>{option.label}</span>
                {isSelected && <TbCheck size={16} aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function BranchSimulator() {
  const pageRef = useRef(null);

  const [cutoffData, setCutoffData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [rankInput, setRankInput] = useState('');
  const [gender, setGender] = useState(GENDER_OPTIONS[0].value);
  const [seatType, setSeatType] = useState('OPEN');
  const [validationError, setValidationError] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState(null);
  const [activeCluster, setActiveCluster] = useState('all');
  const [cursorActive, setCursorActive] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0, angle: 0 });

  const cursorPxX = useMotionValue(-400);
  const cursorPxY = useMotionValue(-400);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const pageSize = useMotionValue({ width: 1280, height: 1200 });

  const smoothCursorX = useSpring(cursorPxX, { stiffness: 260, damping: 28 });
  const smoothCursorY = useSpring(cursorPxY, { stiffness: 260, damping: 28 });
  const springNormX = useSpring(normX, { stiffness: 120, damping: 22 });
  const springNormY = useSpring(normY, { stiffness: 120, damping: 22 });

  const orbTopX = useTransform(springNormX, [-1, 1], [-34, 34]);
  const orbTopY = useTransform(springNormY, [-1, 1], [-24, 24]);
  const orbSideX = useTransform(springNormX, [-1, 1], [28, -28]);
  const orbSideY = useTransform(springNormY, [-1, 1], [20, -20]);

  useEffect(() => {
    function updateSize() {
      if (pageRef.current) {
        const rect = pageRef.current.getBoundingClientRect();
        pageSize.set({ width: rect.width, height: rect.height });
      }
    }
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [pageSize]);

  function handlePagePointerMove(event) {
    const pageEl = pageRef.current;
    if (!pageEl) {
      return;
    }
    const rect = pageEl.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    pageSize.set({ width: rect.width, height: rect.height });
    cursorPxX.set(x);
    cursorPxY.set(y);

    const nx = (event.clientX / window.innerWidth) * 2 - 1;
    const ny = (event.clientY / window.innerHeight) * 2 - 1;
    normX.set(nx);
    normY.set(ny);

    if (!cursorActive) {
      setCursorActive(true);
    }

    const angleDeg = Math.round(
      ((Math.atan2(ny, nx) * 180) / Math.PI + 360) % 360
    );
    setCoords({
      x: Math.round(x),
      y: Math.round(y),
      angle: angleDeg,
    });
  }

  function handlePagePointerLeave() {
    setCursorActive(false);
    normX.set(0);
    normY.set(0);
  }

  useEffect(() => {
    let isCancelled = false;

    async function loadCutoffs() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}or-cr.json`);
        if (!response.ok) {
          throw new Error('Failed to load closing rank data.');
        }
        const data = await response.json();
        if (!isCancelled && Array.isArray(data)) {
          setCutoffData(data);
          const firstSeatType = data.find((row) => row['Seat Type'])?.[
            'Seat Type'
          ];
          if (firstSeatType) {
            setSeatType(firstSeatType);
          }
        }
      } catch {
        if (!isCancelled) {
          setLoadError('Unable to load closing rank data right now.');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadCutoffs();
    return () => {
      isCancelled = true;
    };
  }, []);

  const seatTypes = useMemo(() => {
    const unique = Array.from(
      new Set(cutoffData.map((row) => row['Seat Type']).filter(Boolean))
    );
    if (unique.length === 0) {
      return ['OPEN'];
    }
    return unique.sort((a, b) => {
      const idxA = SEAT_TYPE_ORDER.indexOf(a);
      const idxB = SEAT_TYPE_ORDER.indexOf(b);
      if (idxA !== -1 && idxB !== -1) {
        return idxA - idxB;
      }
      if (idxA !== -1) {
        return -1;
      }
      if (idxB !== -1) {
        return 1;
      }
      return a.localeCompare(b);
    });
  }, [cutoffData]);

  const { delhiMatches, abuDhabiMatches } = useMemo(() => {
    if (!submittedQuery) {
      return { delhiMatches: [], abuDhabiMatches: [] };
    }

    const groupedDelhi = new Map();
    const groupedAbuDhabi = new Map();

    for (const row of cutoffData) {
      if (
        row['Seat Type'] !== submittedQuery.seatType ||
        row.Gender !== submittedQuery.gender
      ) {
        continue;
      }

      const parsedRank = parseClosingRank(row['Closing Rank']);
      if (!parsedRank || submittedQuery.rank > parsedRank.rank) {
        continue;
      }

      const parsed = parseProgramName(row['Academic Program Name'] || '');
      const branch = BRANCH_BY_NAME.get(parsed.departmentName.toLowerCase());
      if (!branch) {
        continue;
      }

      const targetMap = parsed.isAbuDhabi ? groupedAbuDhabi : groupedDelhi;
      const existing = targetMap.get(branch.shortName);
      const programEntry = {
        degreeLabel: parsed.degreeLabel,
        closingRank: parsedRank.rank,
        closingRankDisplay: parsedRank.display,
        isPreparatory: parsedRank.isPreparatory,
      };

      if (existing) {
        existing.programs.push(programEntry);
        existing.hasRegular = existing.hasRegular || !parsedRank.isPreparatory;
        existing.bestClosingRank = Math.min(
          existing.bestClosingRank,
          parsedRank.rank
        );
      } else {
        targetMap.set(branch.shortName, {
          branch,
          isAbuDhabi: parsed.isAbuDhabi,
          programs: [programEntry],
          hasRegular: !parsedRank.isPreparatory,
          bestClosingRank: parsedRank.rank,
        });
      }
    }

    const sortByClosingRank = (a, b) =>
      Number(b.hasRegular) - Number(a.hasRegular) ||
      a.bestClosingRank - b.bestClosingRank ||
      a.branch.name.localeCompare(b.branch.name);

    return {
      delhiMatches: Array.from(groupedDelhi.values()).sort(sortByClosingRank),
      abuDhabiMatches: Array.from(groupedAbuDhabi.values()).sort(
        sortByClosingRank
      ),
    };
  }, [cutoffData, submittedQuery]);

  const filteredBranches = useMemo(() => {
    if (activeCluster === 'all') {
      return SORTED_BRANCHES;
    }
    return SORTED_BRANCHES.filter(
      (branch) => DEPARTMENT_META[branch.shortName]?.cluster === activeCluster
    );
  }, [activeCluster]);

  function handleRankChange(event) {
    setRankInput(event.target.value);
    if (validationError) {
      setValidationError('');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = rankInput.trim();
    const parsed = Number(trimmed);

    if (!trimmed || !Number.isInteger(parsed) || parsed <= 0) {
      setValidationError('Please enter a valid positive rank (e.g. 1500).');
      setSubmittedQuery(null);
      return;
    }

    setValidationError('');
    setSubmittedQuery({
      rank: parsed,
      gender,
      seatType,
    });
  }

  function handleSampleRank(sampleRank) {
    setRankInput(String(sampleRank));
    setValidationError('');
    if (!isLoading && !loadError) {
      setSubmittedQuery({
        rank: sampleRank,
        gender,
        seatType,
      });
    }
  }

  function handleReset() {
    setRankInput('');
    setSubmittedQuery(null);
    setValidationError('');
  }

  const totalEligible = delhiMatches.length + abuDhabiMatches.length;
  const submittedGenderLabel = submittedQuery
    ? GENDER_OPTIONS.find((item) => item.value === submittedQuery.gender)
        ?.label || submittedQuery.gender
    : '';

  return (
    <section
      ref={pageRef}
      onPointerMove={handlePagePointerMove}
      onPointerLeave={handlePagePointerLeave}
      className="branch-simulator-page eng-simulator-page"
    >
      <EngineeringDraftingBackdrop
        smoothCursorX={smoothCursorX}
        smoothCursorY={smoothCursorY}
        cursorActive={cursorActive}
        pageSize={pageSize}
      />

      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--top"
        style={{ x: orbTopX, y: orbTopY }}
        aria-hidden="true"
      />
      <MotionDiv
        className="branch-ambient-glow branch-ambient-glow--side"
        style={{ x: orbSideX, y: orbSideY }}
        aria-hidden="true"
      />

      <MotionDiv
        className="our-team-hero eng-hero"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="our-team-hero-content eng-hero-content">
          <div className="eng-hero-badges">
            <span className="eng-hero-eyebrow">
              <TbCompass size={15} />
              <span>IIT Delhi · All {SORTED_BRANCHES.length} Departments</span>
            </span>
            <span className="eng-coord-readout" aria-hidden="true">
              X:{String(coords.x).padStart(4, '0')} · Y:
              {String(coords.y).padStart(4, '0')} · θ:{coords.angle}°
            </span>
          </div>
          <h1>
            Branch <span>Simulator</span>
          </h1>
          <p className="branch-simulator-subtitle">
            Explore engineering, sciences, and design across all{' '}
            {SORTED_BRANCHES.length} departments at IIT Delhi and discover which
            programs match your JEE Advanced rank.
          </p>
        </div>
      </MotionDiv>

      <MotionDiv
        className="rank-simulator-shell"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <BlueprintCard
          enableTilt={false}
          className="rank-simulator-card eng-main-card"
        >
          <div className="rank-simulator-header">
            <h2>Check Available Departments by Rank</h2>
            <p className="rank-simulator-disclaimer">
              Note: These results are tentative and based on previous years&apos;
              closing rank data; actual cutoffs may change every year.
            </p>
            <p>
              Enter your JEE Advanced category rank (CRL for OPEN), gender, and
              seat type to see branches whose closing rank is within your rank.
            </p>
          </div>

          <form
            className="rank-simulator-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="rank-form-field">
              <label htmlFor="sim-rank">Rank</label>
              <input
                id="sim-rank"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                placeholder="e.g. 2500"
                value={rankInput}
                onChange={handleRankChange}
              />
            </div>

            <div className="rank-form-field">
              <label id="sim-gender-label" htmlFor="sim-gender">
                Gender
              </label>
              <RankSelect
                id="sim-gender"
                labelId="sim-gender-label"
                value={gender}
                options={GENDER_OPTIONS}
                onChange={setGender}
              />
            </div>

            <div className="rank-form-field">
              <label id="sim-seat-type-label" htmlFor="sim-seat-type">
                Seat Type / Category
              </label>
              <RankSelect
                id="sim-seat-type"
                labelId="sim-seat-type-label"
                value={seatType}
                options={seatTypes.map((type) => ({ value: type, label: type }))}
                onChange={setSeatType}
              />
            </div>

            <div className="rank-form-actions">
              <button
                type="submit"
                className="rank-submit-btn eng-submit-btn"
                disabled={isLoading || Boolean(loadError)}
              >
                <TbSearch size={17} aria-hidden="true" />
                <span>Check Branches</span>
              </button>
              {submittedQuery !== null && (
                <button
                  type="button"
                  className="rank-reset-btn"
                  onClick={handleReset}
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          <div className="eng-sample-row">
            <span className="eng-sample-label">Quick try:</span>
            {SAMPLE_RANKS.map((sample) => (
              <button
                key={sample}
                type="button"
                className={`eng-sample-chip ${
                  submittedQuery?.rank === sample ? 'is-active' : ''
                }`}
                onClick={() => handleSampleRank(sample)}
                disabled={isLoading || Boolean(loadError)}
              >
                Rank {sample.toLocaleString('en-IN')}
              </button>
            ))}
          </div>

          {validationError && (
            <p className="rank-simulator-error" role="alert">
              {validationError}
            </p>
          )}

          {loadError && (
            <p className="rank-simulator-error" role="alert">
              {loadError}
            </p>
          )}

          <AnimatePresence mode="wait">
            {submittedQuery !== null && !isLoading && !loadError && (
              <MotionDiv
                key={`${submittedQuery.rank}-${submittedQuery.gender}-${submittedQuery.seatType}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="rank-results-section"
              >
                <div className="rank-results-header">
                  <h3>
                    Available Departments <span>({totalEligible})</span>
                  </h3>
                  <p>
                    Rank {submittedQuery.rank.toLocaleString('en-IN')} ·{' '}
                    {submittedGenderLabel} · {submittedQuery.seatType}
                  </p>
                </div>

                {totalEligible === 0 ? (
                  <div className="rank-empty-state">
                    No departments matched rank{' '}
                    {submittedQuery.rank.toLocaleString('en-IN')} for{' '}
                    {submittedGenderLabel} ({submittedQuery.seatType}).
                  </div>
                ) : (
                  <>
                    {delhiMatches.length > 0 && (
                      <div className="rank-results-grid">
                        {delhiMatches.map(({ branch, programs }, index) => (
                          <EligibleBranchCard
                            key={branch.shortName}
                            branch={branch}
                            programs={programs}
                            index={index}
                          />
                        ))}
                      </div>
                    )}

                    {abuDhabiMatches.length > 0 && (
                      <div className="rank-campus-subgroup">
                        <h4 className="rank-subgroup-title">
                          IIT Delhi – Abu Dhabi Campus
                        </h4>
                        <div className="rank-results-grid">
                          {abuDhabiMatches.map(({ branch, programs }, index) => (
                            <EligibleBranchCard
                              key={`abudhabi-${branch.shortName}`}
                              branch={branch}
                              programs={programs}
                              campusLabel="Abu Dhabi"
                              index={index}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </MotionDiv>
            )}
          </AnimatePresence>
        </BlueprintCard>
      </MotionDiv>

      <div className="branch-all-section eng-all-section">
        <div className="eng-all-header">
          <MotionDiv
            className="branch-section-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <img src={starIcon} alt="" className="dil-star" />
            <div>
              <h2 className="branch-all-heading">
                Engineering &amp; Science Departments
              </h2>
              <p>
                Filter by discipline or select any department to explore
                curriculum, research, and campus insights
              </p>
            </div>
          </MotionDiv>

          <div
            className="eng-cluster-tabs"
            role="tablist"
            aria-label="Filter departments by discipline"
          >
            {DISCIPLINE_CLUSTERS.map((cluster) => {
              const isActive = activeCluster === cluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCluster(cluster.id)}
                  className={`eng-cluster-tab ${isActive ? 'is-active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="eng-cluster-pill"
                      className="eng-cluster-pill-bg"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="eng-cluster-label">{cluster.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="branch-grid">
          {filteredBranches.map((branch, index) => {
            const meta = DEPARTMENT_META[branch.shortName] || {
              icon: TbCompass,
              tag: 'Engineering',
            };
            const DeptIcon = meta.icon;

            return (
              <BlueprintCard
                key={branch.shortName}
                maxTilt={4.5}
                className="eng-card-motion-wrap"
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: Math.min((index % 4) * 0.05, 0.2),
                  duration: 0.36,
                }}
              >
                <Link
                  to={`/branch-simulator/${branch.shortName}`}
                  className="branch-card eng-card-inner"
                >
                  <div className="branch-card-top">
                    <div className="eng-card-badge-group">
                      <span className="eng-dept-icon-badge" aria-hidden="true">
                        <DeptIcon size={18} />
                      </span>
                      <span className="branch-code-pill">{branch.code}</span>
                    </div>
                    <span className="eng-dept-tag">{meta.tag}</span>
                  </div>
                  <h2 className="branch-card-title">{branch.name}</h2>
                  {branch.description && (
                    <p className="eng-branch-desc">{branch.description}</p>
                  )}
                  <span className="branch-card-cta eng-card-cta">
                    <span>Explore Department</span>
                    <TbArrowRight size={16} className="eng-card-arrow" />
                  </span>
                </Link>
              </BlueprintCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
