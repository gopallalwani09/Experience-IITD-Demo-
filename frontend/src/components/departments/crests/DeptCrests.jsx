/* Custom animated SVG emblem crests for each IIT Delhi department */

export function CivilCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ceCrestGrad" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49d5db" />
          <stop offset="55%" stopColor="#13878c" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Bridge deck */}
      <line x1="14" y1="82" x2="106" y2="82" stroke="url(#ceCrestGrad)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="18" y1="88" x2="102" y2="88" stroke="url(#ceCrestGrad)" strokeWidth="1.4" strokeOpacity="0.6" />
      {/* Twin suspension towers */}
      <path d="M36 94V32M84 94V32" stroke="url(#ceCrestGrad)" strokeWidth="3" strokeLinecap="round" />
      <line x1="32" y1="48" x2="40" y2="48" stroke="url(#ceCrestGrad)" strokeWidth="2" />
      <line x1="80" y1="48" x2="88" y2="48" stroke="url(#ceCrestGrad)" strokeWidth="2" />
      {/* Parabolic main cable & hangers */}
      <path d="M14 68 Q26 52 36 32 Q60 66 84 32 Q94 52 106 68" stroke="url(#ceCrestGrad)" strokeWidth="2.2" fill="none" />
      <line x1="48" y1="46" x2="48" y2="82" stroke="#49d5db" strokeWidth="1.3" strokeOpacity="0.8" />
      <line x1="60" y1="50" x2="60" y2="82" stroke="#f97316" strokeWidth="1.5" />
      <line x1="72" y1="46" x2="72" y2="82" stroke="#49d5db" strokeWidth="1.3" strokeOpacity="0.8" />
      <circle cx="60" cy="50" r="3" fill="#f97316" className="dept-crest-float" />
    </svg>
  );
}

export function ElectricalCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="eeCrestGrad" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49d5db" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Silicon IC package */}
      <rect x="34" y="34" width="52" height="52" rx="10" stroke="url(#eeCrestGrad)" strokeWidth="2.2" fill="rgba(73, 213, 219, 0.08)" />
      <rect x="46" y="46" width="28" height="28" rx="5" stroke="url(#eeCrestGrad)" strokeWidth="1.6" />
      {/* IC leads */}
      <path d="M46 22V34M60 22V34M74 22V34M46 86V98M60 86V98M74 86V98" stroke="url(#eeCrestGrad)" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 46H34M22 60H34M22 74H34M86 46H98M86 60H98M86 74H98" stroke="url(#eeCrestGrad)" strokeWidth="2" strokeLinecap="round" />
      {/* Signal sine wave inside die */}
      <path d="M49 60 Q54.5 50 60 60 T71 60" stroke="#49d5db" strokeWidth="2" strokeLinecap="round" fill="none" className="dept-crest-float" />
      <circle cx="60" cy="60" r="2.5" fill="#f97316" />
    </svg>
  );
}

export function PowerCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ee3CrestGrad" x1="14" y1="14" x2="106" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49d5db" />
          <stop offset="50%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Outer stator ring */}
      <circle cx="60" cy="60" r="42" stroke="url(#ee3CrestGrad)" strokeWidth="2" strokeDasharray="8 5" className="dept-crest-spin" />
      <circle cx="60" cy="60" r="30" stroke="url(#ee3CrestGrad)" strokeWidth="1.8" fill="rgba(73, 213, 219, 0.06)" />
      {/* 3-phase phasors */}
      <line x1="60" y1="60" x2="60" y2="33" stroke="#49d5db" strokeWidth="2" strokeLinecap="round" />
      <line x1="60" y1="60" x2="83" y2="74" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
      <line x1="60" y1="60" x2="37" y2="74" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      {/* Central bolt */}
      <polygon points="62,48 53,61 60,61 57,73 67,59 60,59" fill="url(#ee3CrestGrad)" />
    </svg>
  );
}

export function EnergyCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="eneCrestGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="55%" stopColor="#49d5db" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
      {/* Solar hexagonal frame */}
      <polygon points="60,16 98,38 98,82 60,104 22,82 22,38" stroke="url(#eneCrestGrad)" strokeWidth="2" fill="rgba(16, 185, 129, 0.07)" />
      {/* Spinning turbine blades */}
      <g className="dept-crest-spin">
        <path d="M60 60 C66 44 63 32 60 28 C57 32 54 44 60 60 Z" fill="#34d399" fillOpacity="0.85" />
        <path d="M60 60 C75 68 85 73 88 76 C84 78 71 75 60 60 Z" fill="#49d5db" fillOpacity="0.85" />
        <path d="M60 60 C45 68 35 73 32 76 C36 78 49 75 60 60 Z" fill="#fbbf24" fillOpacity="0.85" />
      </g>
      <circle cx="60" cy="60" r="5" fill="#ffffff" stroke="url(#eneCrestGrad)" strokeWidth="2" />
    </svg>
  );
}

export function DesignCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="desCrestGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="50%" stopColor="#49d5db" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Golden ratio construction circles */}
      <circle cx="52" cy="58" r="34" stroke="url(#desCrestGrad)" strokeWidth="1.5" strokeOpacity="0.7" />
      <circle cx="72" cy="58" r="21" stroke="#49d5db" strokeWidth="1.4" strokeDasharray="4 3" />
      {/* Bezier pen curve & tangent handles */}
      <path d="M24 84 C42 24 78 24 96 84" stroke="url(#desCrestGrad)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <line x1="42" y1="24" x2="78" y2="24" stroke="#f97316" strokeWidth="1.4" strokeDasharray="3 3" />
      <rect x="39" y="21" width="6" height="6" rx="1.5" fill="#f472b6" />
      <rect x="75" y="21" width="6" height="6" rx="1.5" fill="#49d5db" />
      <circle cx="60" cy="39" r="4" fill="#f97316" className="dept-crest-float" />
    </svg>
  );
}

export function MechanicsCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ecmCrestGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49d5db" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* FEM triangulated geodesic diamond */}
      <polygon points="60,18 98,60 60,102 22,60" stroke="url(#ecmCrestGrad)" strokeWidth="2" fill="rgba(73, 213, 219, 0.08)" />
      <line x1="60" y1="18" x2="60" y2="102" stroke="url(#ecmCrestGrad)" strokeWidth="1.3" />
      <line x1="22" y1="60" x2="98" y2="60" stroke="url(#ecmCrestGrad)" strokeWidth="1.3" />
      <polygon points="60,36 80,60 60,84 40,60" stroke="#f97316" strokeWidth="1.5" fill="rgba(249, 115, 22, 0.08)" />
      {/* Fluid streamlines */}
      <path d="M16 42 Q60 32 104 42" stroke="#38bdf8" strokeWidth="1.4" strokeOpacity="0.8" fill="none" className="dept-crest-float" />
      <path d="M16 78 Q60 88 104 78" stroke="#49d5db" strokeWidth="1.4" strokeOpacity="0.8" fill="none" className="dept-crest-float" />
      <circle cx="60" cy="60" r="3.5" fill="#49d5db" />
    </svg>
  );
}

export function PhysicsCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="epCrestGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="50%" stopColor="#49d5db" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Incoming laser beam */}
      <line x1="14" y1="68" x2="46" y2="56" stroke="#49d5db" strokeWidth="2.4" strokeLinecap="round" />
      {/* Optical glass prism */}
      <polygon points="60,24 88,84 32,84" stroke="url(#epCrestGrad)" strokeWidth="2.2" fill="rgba(129, 140, 248, 0.12)" strokeLinejoin="round" />
      {/* Dispersed spectral rays */}
      <line x1="72" y1="54" x2="106" y2="44" stroke="#49d5db" strokeWidth="2" strokeLinecap="round" />
      <line x1="75" y1="60" x2="106" y2="60" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
      <line x1="78" y1="66" x2="106" y2="76" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      {/* Quantum orbital wave ring */}
      <ellipse cx="60" cy="62" rx="44" ry="14" stroke="#818cf8" strokeWidth="1.2" strokeOpacity="0.55" transform="rotate(-14 60 62)" className="dept-crest-spin" />
    </svg>
  );
}

export function MaterialsCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="matCrestGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49d5db" />
          <stop offset="50%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
      {/* Isometric crystal lattice cube */}
      <polygon points="60,20 94,40 94,80 60,100 26,80 26,40" stroke="url(#matCrestGrad)" strokeWidth="2" fill="rgba(73, 213, 219, 0.08)" />
      <path d="M60 20V60M60 60L94 80M60 60L26 80M26 40L60 60L94 40" stroke="url(#matCrestGrad)" strokeWidth="1.4" strokeOpacity="0.78" />
      {/* Crystal lattice atom vertices & central dopant */}
      <circle cx="60" cy="20" r="3.6" fill="#49d5db" />
      <circle cx="94" cy="40" r="3.6" fill="#10b981" />
      <circle cx="26" cy="40" r="3.6" fill="#10b981" />
      <circle cx="94" cy="80" r="3.6" fill="#49d5db" />
      <circle cx="26" cy="80" r="3.6" fill="#49d5db" />
      <circle cx="60" cy="100" r="3.6" fill="#49d5db" />
      <circle cx="60" cy="60" r="5" fill="#fbbf24" className="dept-crest-float" />
    </svg>
  );
}

export function MathCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mncCrestGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="50%" stopColor="#49d5db" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Harmonic Lissajous curve / infinity manifold */}
      <path d="M24 60 C24 32 54 32 60 60 C66 88 96 88 96 60 C96 32 66 32 60 60 C54 88 24 88 24 60 Z" stroke="url(#mncCrestGrad)" strokeWidth="2.4" fill="rgba(167, 139, 250, 0.08)" />
      {/* Orbiting topological nodes */}
      <g className="dept-crest-spin">
        <circle cx="60" cy="60" r="44" stroke="#49d5db" strokeWidth="1.2" strokeDasharray="4 6" strokeOpacity="0.65" />
        <circle cx="104" cy="60" r="3.5" fill="#49d5db" />
        <circle cx="16" cy="60" r="3.5" fill="#a78bfa" />
      </g>
      <circle cx="60" cy="60" r="4" fill="#f97316" />
    </svg>
  );
}

export function MechanicalCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="meCrestGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49d5db" />
          <stop offset="55%" stopColor="#13878c" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Precision meshing gear */}
      <g className="dept-crest-spin">
        <circle cx="60" cy="60" r="32" stroke="url(#meCrestGrad)" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="14" stroke="#f97316" strokeWidth="2" />
        <path d="M60 18V28M60 92V102M18 60H28M92 60H102M30 30L37 37M83 83L90 90M90 30L83 37M37 83L30 90" stroke="url(#meCrestGrad)" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <circle cx="60" cy="60" r="5" fill="#49d5db" />
    </svg>
  );
}

export function PieCrestSvg() {
  return (
    <svg viewBox="0 0 120 120" className="dept-crest-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pieCrestGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49d5db" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Concentric CNC toolpath squares & additive nozzle */}
      <rect x="24" y="24" width="72" height="72" rx="14" stroke="url(#pieCrestGrad)" strokeWidth="1.8" strokeDasharray="8 4" />
      <rect x="38" y="38" width="44" height="44" rx="9" stroke="#49d5db" strokeWidth="1.6" />
      {/* Extruder / laser head */}
      <polygon points="48,28 72,28 65,48 55,48" stroke="#f97316" strokeWidth="1.8" fill="rgba(249, 115, 22, 0.14)" className="dept-crest-float" />
      {/* Supply network nodes */}
      <circle cx="46" cy="68" r="4" fill="#49d5db" />
      <circle cx="74" cy="68" r="4" fill="#10b981" />
      <line x1="50" y1="68" x2="70" y2="68" stroke="url(#pieCrestGrad)" strokeWidth="2" />
    </svg>
  );
}
