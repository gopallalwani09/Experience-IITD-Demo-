import { useCallback, useMemo, useRef } from 'react';
import {
  drawCursorAura,
  drawRipplePulses,
  useDeptCanvas,
} from '../useDeptCanvas';

/* =========================================================
   1. Textile & Fibre Engineering — Woven Yarns, Loom & Spools
   ========================================================= */
export function TextileLoomCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const spools = useMemo(
    () => [
      { rx: 0.06, ry: 0.2, r: 24, dir: 1, tone: 0 },
      { rx: 0.94, ry: 0.24, r: 26, dir: -1, tone: 1 },
      { rx: 0.05, ry: 0.56, r: 22, dir: -1, tone: 2 },
      { rx: 0.94, ry: 0.62, r: 25, dir: 1, tone: 0 },
      { rx: 0.07, ry: 0.85, r: 20, dir: 1, tone: 1 },
    ],
    []
  );

  const fibres = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        x: 0.05 + ((i * 0.19) % 0.9),
        y: 0.08 + ((i * 0.13) % 0.84),
        len: 28 + (i % 4) * 9,
        angle: (i * 0.7) % Math.PI,
        phase: i * 0.9,
        tone: i % 3,
      })),
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const warmRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const indigoRgb = isDark ? '129, 140, 248' : '79, 70, 229';
      const interactR = 230;

      drawCursorAura(ctx, pointer, hasPointer, tealRgb, warmRgb, isDark);

      // Horizontal undulating spun weft yarn strands with ply twist texture
      const weftCount = 10;
      for (let w = 0; w < weftCount; w += 1) {
        const baseY = ((w + 0.6) / (weftCount + 0.2)) * height;
        const rgb = w % 3 === 0 ? warmRgb : w % 2 === 0 ? tealRgb : indigoRgb;

        ctx.save();
        ctx.beginPath();
        for (let x = 0; x <= width; x += 18) {
          let pullY = 0;
          if (hasPointer) {
            const d = Math.hypot(x - pointer.x, baseY - pointer.y);
            if (d < interactR) {
              const str = 1 - d / interactR;
              pullY =
                Math.sin(str * Math.PI) *
                ((pointer.y - baseY) * 0.22) +
                Math.sin(x * 0.04 - tick * 3) * str * 6;
            }
          }
          const y =
            baseY +
            Math.sin(x * 0.008 + tick * 1.1 + w * 0.9) * 11 +
            Math.cos(x * 0.02 - tick * 0.7 + w) * 4 +
            pullY;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = `rgba(${rgb}, ${isDark ? 0.17 : 0.14})`;
        ctx.lineWidth = w % 2 === 0 ? 1.8 : 1.3;
        ctx.stroke();

        // Twisted yarn-ply dashed highlight filament along the same yarn path
        ctx.setLineDash([5, 7]);
        ctx.lineDashOffset = -tick * 24 * (w % 2 === 0 ? 1 : -1);
        ctx.strokeStyle = `rgba(${rgb}, ${isDark ? 0.26 : 0.22})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }

      // Vertical warp yarn threads along left & right weaving margins
      const warpCols = [0.04, 0.075, 0.11, 0.89, 0.925, 0.96];
      for (let c = 0; c < warpCols.length; c += 1) {
        const baseX = warpCols[c] * width;
        const rgb = c % 2 === 0 ? tealRgb : warmRgb;
        ctx.save();
        ctx.beginPath();
        for (let y = 0; y <= height; y += 22) {
          let deflectX = 0;
          if (hasPointer) {
            const d = Math.hypot(baseX - pointer.x, y - pointer.y);
            if (d < interactR) {
              const str = 1 - d / interactR;
              deflectX = ((baseX - pointer.x) / Math.max(20, d)) * str * 18;
            }
          }
          const x =
            baseX +
            Math.sin(y * 0.014 + tick * 0.9 + c * 1.2) * 7 +
            deflectX;
          if (y === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = `rgba(${rgb}, ${isDark ? 0.18 : 0.15})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      // Rotating yarn spools / bobbins in outer margins
      if (width >= 900) {
        for (const sp of spools) {
          const sx = sp.rx * width;
          const sy = sp.ry * height;
          let boost = 0;
          if (hasPointer) {
            const d = Math.hypot(sx - pointer.x, sy - pointer.y);
            if (d < interactR) {
              boost = 1 - d / interactR;
            }
          }
          const rgb = sp.tone === 0 ? tealRgb : sp.tone === 1 ? warmRgb : indigoRgb;
          const alpha = (isDark ? 0.24 : 0.2) + boost * 0.45;
          const spin = tick * sp.dir * (0.9 + boost * 2.2);

          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(spin);

          // Concentric wound yarn rings
          for (let ring = 0.45; ring <= 1; ring += 0.27) {
            ctx.strokeStyle = `rgba(${rgb}, ${alpha * ring})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(0, 0, (sp.r + boost * 4) * ring, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Cross-wound bobbin spokes
          for (let a = 0; a < 4; a += 1) {
            const ang = (Math.PI / 2) * a;
            ctx.strokeStyle = `rgba(${rgb}, ${alpha * 0.7})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * 5, Math.sin(ang) * 5);
            ctx.lineTo(
              Math.cos(ang) * (sp.r + boost * 4),
              Math.sin(ang) * (sp.r + boost * 4)
            );
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Floating twisted yarn fibre filaments that orient near cursor
      for (const f of fibres) {
        const fx = f.x * width + Math.sin(tick * 0.6 + f.phase) * 12;
        const fy = f.y * height + Math.cos(tick * 0.5 + f.phase) * 10;
        let boost = 0;
        let ang = f.angle + Math.sin(tick + f.phase) * 0.25;
        if (hasPointer) {
          const d = Math.hypot(fx - pointer.x, fy - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
            ang = Math.atan2(pointer.y - fy, pointer.x - fx);
          }
        }
        const rgb = f.tone === 0 ? tealRgb : f.tone === 1 ? warmRgb : indigoRgb;
        const alpha = (isDark ? 0.2 : 0.17) + boost * 0.48;
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(ang);
        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.lineWidth = 1.4 + boost * 0.8;
        ctx.beginPath();
        ctx.moveTo(-f.len * 0.5, 0);
        ctx.bezierCurveTo(
          -f.len * 0.18,
          -6 - boost * 4,
          f.len * 0.18,
          6 + boost * 4,
          f.len * 0.5,
          0
        );
        ctx.stroke();
        ctx.restore();
      }

      drawRipplePulses(ctx, pulses, tealRgb, warmRgb);
    },
    [fibres, spools]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   2. Civil & Environmental Engineering — Bridges, Trusses & Seismic Contours
   ========================================================= */
export function CivilStructuralCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const trussNodes = useMemo(() => {
    const pts = [];
    const cols = 7;
    for (let i = 0; i < cols; i += 1) {
      const rx = 0.08 + (i / (cols - 1)) * 0.84;
      pts.push({ rx, ry: 0.14 + (i % 2) * 0.04, phase: i * 0.8 });
      pts.push({ rx, ry: 0.86 - (i % 2) * 0.04, phase: i * 1.1 });
    }
    return pts;
  }, []);

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const steelRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const stressRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const greenRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const interactR = 235;

      drawCursorAura(ctx, pointer, hasPointer, steelRgb, stressRgb, isDark);

      // Suspension bridge silhouette across lower band with parabolic cable + vertical hangers
      const deckY = Math.min(height - 70, Math.max(height * 0.84, 540));
      const tower1X = width * 0.24;
      const tower2X = width * 0.76;
      const towerTopY = deckY - 125;

      ctx.save();
      const baseAlpha = isDark ? 0.16 : 0.14;
      ctx.strokeStyle = `rgba(${steelRgb}, ${baseAlpha})`;
      ctx.lineWidth = 1.4;

      // Bridge deck & Warren truss diagonals below deck
      ctx.beginPath();
      ctx.moveTo(0, deckY);
      ctx.lineTo(width, deckY);
      ctx.moveTo(0, deckY + 18);
      ctx.lineTo(width, deckY + 18);
      const step = 36;
      for (let tx = 0; tx < width; tx += step) {
        ctx.moveTo(tx, deckY);
        ctx.lineTo(tx + step * 0.5, deckY + 18);
        ctx.lineTo(tx + step, deckY);
      }
      ctx.stroke();

      // Twin bridge towers
      for (const tx of [tower1X, tower2X]) {
        ctx.strokeStyle = `rgba(${steelRgb}, ${baseAlpha + 0.08})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(tx - 8, deckY + 26);
        ctx.lineTo(tx - 4, towerTopY);
        ctx.lineTo(tx + 4, towerTopY);
        ctx.lineTo(tx + 8, deckY + 26);
        ctx.moveTo(tx - 6, towerTopY + 34);
        ctx.lineTo(tx + 6, towerTopY + 34);
        ctx.moveTo(tx - 7, towerTopY + 72);
        ctx.lineTo(tx + 7, towerTopY + 72);
        ctx.stroke();
      }

      // Parabolic main suspension cables + vertical suspender cables with cursor load deflection
      const cableSections = [
        [0, tower1X, towerTopY, deckY],
        [tower1X, tower2X, towerTopY, towerTopY],
        [tower2X, width, towerTopY, deckY],
      ];

      ctx.beginPath();
      for (let s = 0; s < cableSections.length; s += 1) {
        const [x0, x1, y0, y1] = cableSections[s];
        const span = x1 - x0;
        for (let px = x0; px <= x1; px += 12) {
          const t = (px - x0) / Math.max(1, span);
          let sag =
            s === 1
              ? 4 * t * (1 - t) * 96
              : (1 - t) * (y0 - y1) + t * 0;
          let cy = s === 1 ? y0 + sag : y0 + t * (y1 - y0) + Math.sin(t * Math.PI) * 18;
          if (hasPointer) {
            const d = Math.hypot(px - pointer.x, cy - pointer.y);
            if (d < interactR) {
              cy += (1 - d / interactR) * 14;
            }
          }
          if (px === x0) {
            ctx.moveTo(px, cy);
          } else {
            ctx.lineTo(px, cy);
          }

          if (Math.round((px - x0) / 12) % 2 === 0) {
            ctx.moveTo(px, cy);
            ctx.lineTo(px, deckY);
            ctx.moveTo(px, cy);
          }
        }
      }
      ctx.strokeStyle = `rgba(${steelRgb}, ${baseAlpha + 0.06})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      // Dynamic structural truss joints & Finite-Element stress highlights
      const computed = trussNodes.map((n) => {
        const nx = n.rx * width;
        const ny = n.ry * height + Math.sin(tick * 1.1 + n.phase) * 5;
        let boost = 0;
        let dx = 0;
        let dy = 0;
        if (hasPointer) {
          const d = Math.hypot(nx - pointer.x, ny - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
            dx = ((nx - pointer.x) / Math.max(20, d)) * boost * 10;
            dy = ((ny - pointer.y) / Math.max(20, d)) * boost * 10;
          }
        }
        return { x: nx + dx, y: ny + dy, boost };
      });

      for (let i = 0; i < computed.length; i += 1) {
        const a = computed[i];
        for (let j = i + 1; j < computed.length; j += 1) {
          const b = computed[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 220) {
            const stress = Math.max(a.boost, b.boost);
            const alpha = (isDark ? 0.14 : 0.11) + stress * 0.38;
            ctx.strokeStyle =
              stress > 0.35
                ? `rgba(${stressRgb}, ${alpha})`
                : `rgba(${steelRgb}, ${alpha})`;
            ctx.lineWidth = 1 + stress * 1.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const node of computed) {
        const r = 2.6 + node.boost * 3;
        const alpha = (isDark ? 0.32 : 0.25) + node.boost * 0.55;
        ctx.fillStyle =
          node.boost > 0.35
            ? `rgba(${stressRgb}, ${alpha})`
            : `rgba(${steelRgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Environmental hydrology / contour wave line across upper sky band
      if (width > 640) {
        ctx.beginPath();
        const waveY = Math.min(height * 0.16, 210);
        for (let wx = 0; wx <= width; wx += 16) {
          const wy =
            waveY +
            Math.sin(wx * 0.012 + tick * 0.9) * 8 +
            Math.cos(wx * 0.028 - tick * 0.7) * 4;
          if (wx === 0) {
            ctx.moveTo(wx, wy);
          } else {
            ctx.lineTo(wx, wy);
          }
        }
        ctx.strokeStyle = `rgba(${greenRgb}, ${isDark ? 0.13 : 0.11})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      drawRipplePulses(ctx, pulses, steelRgb, stressRgb);
    },
    [trussNodes]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   3. Electrical Engineering (EE1) — PCB Traces, ICs & Oscilloscope Waves
   ========================================================= */
export function ElectricalCircuitCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const buses = useMemo(
    () => [
      { pts: [[0.04, 0.14], [0.16, 0.14], [0.2, 0.22], [0.34, 0.22]], speed: 0.22, tone: 0 },
      { pts: [[0.96, 0.18], [0.82, 0.18], [0.76, 0.27], [0.64, 0.27]], speed: 0.19, tone: 1 },
      { pts: [[0.03, 0.48], [0.12, 0.48], [0.16, 0.4], [0.16, 0.3]], speed: 0.25, tone: 2 },
      { pts: [[0.97, 0.52], [0.86, 0.52], [0.82, 0.62], [0.7, 0.62]], speed: 0.21, tone: 0 },
      { pts: [[0.05, 0.82], [0.18, 0.82], [0.24, 0.74], [0.38, 0.74]], speed: 0.18, tone: 1 },
      { pts: [[0.95, 0.84], [0.84, 0.84], [0.78, 0.74], [0.68, 0.74]], speed: 0.24, tone: 2 },
    ],
    []
  );

  const chips = useMemo(
    () => [
      { rx: 0.06, ry: 0.3, size: 32 },
      { rx: 0.94, ry: 0.36, size: 34 },
      { rx: 0.07, ry: 0.68, size: 30 },
      { rx: 0.93, ry: 0.7, size: 32 },
    ],
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const cyanRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const skyRgb = isDark ? '56, 189, 248' : '2, 132, 199';
      const amberRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const interactR = 230;

      drawCursorAura(ctx, pointer, hasPointer, cyanRgb, skyRgb, isDark);

      // Manhattan-routed PCB circuit traces + moving glowing electron pulses
      for (let b = 0; b < buses.length; b += 1) {
        const bus = buses[b];
        const rgb = bus.tone === 0 ? cyanRgb : bus.tone === 1 ? skyRgb : amberRgb;
        const pts = bus.pts.map(([rx, ry]) => [rx * width, ry * height]);

        let boost = 0;
        if (hasPointer) {
          for (const [px, py] of pts) {
            const d = Math.hypot(px - pointer.x, py - pointer.y);
            if (d < interactR) {
              boost = Math.max(boost, 1 - d / interactR);
            }
          }
        }

        const alpha = (isDark ? 0.22 : 0.18) + boost * 0.44;
        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.lineWidth = 1.4 + boost * 0.9;
        ctx.beginPath();
        pts.forEach(([px, py], idx) => {
          if (idx === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        });
        ctx.stroke();

        // Solder-pad vias at endpoints
        for (const [px, py] of [pts[0], pts[pts.length - 1]]) {
          ctx.fillStyle = `rgba(${rgb}, ${alpha + 0.14})`;
          ctx.beginPath();
          ctx.arc(px, py, 3 + boost * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Animated electron packet along segments
        const tRaw = (tick * bus.speed + b * 0.31) % 1;
        const segCount = pts.length - 1;
        const segFloat = tRaw * segCount;
        const segIdx = Math.min(segCount - 1, Math.floor(segFloat));
        const localT = segFloat - segIdx;
        const [x0, y0] = pts[segIdx];
        const [x1, y1] = pts[segIdx + 1];
        const ex = x0 + (x1 - x0) * localT;
        const ey = y0 + (y1 - y0) * localT;

        ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, alpha + 0.4)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, 3.3 + boost * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Flanking VLSI microchip packages with glowing pins
      if (width >= 900) {
        for (const chip of chips) {
          const cx = chip.rx * width;
          const cy = chip.ry * height;
          let boost = 0;
          if (hasPointer) {
            const d = Math.hypot(cx - pointer.x, cy - pointer.y);
            if (d < interactR) {
              boost = 1 - d / interactR;
            }
          }
          const s = chip.size + boost * 4;
          const alpha = (isDark ? 0.24 : 0.2) + boost * 0.45;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.strokeStyle = `rgba(${cyanRgb}, ${alpha})`;
          ctx.lineWidth = 1.4;
          ctx.strokeRect(-s / 2, -s / 2, s, s);
          ctx.strokeRect(-s * 0.26, -s * 0.26, s * 0.52, s * 0.52);

          for (let p = -1; p <= 1; p += 1) {
            const off = p * (s * 0.28);
            ctx.beginPath();
            ctx.moveTo(-s / 2, off);
            ctx.lineTo(-s / 2 - 7, off);
            ctx.moveTo(s / 2, off);
            ctx.lineTo(s / 2 + 7, off);
            ctx.moveTo(off, -s / 2);
            ctx.lineTo(off, -s / 2 - 7);
            ctx.moveTo(off, s / 2);
            ctx.lineTo(off, s / 2 + 7);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Live dual-channel oscilloscope carrier waveform
      if (width > 640) {
        const waveY = Math.min(height * 0.22, 290);
        ctx.beginPath();
        for (let wx = 0; wx <= width; wx += 10) {
          let ampBoost = 0;
          if (hasPointer) {
            const dw = Math.abs(wx - pointer.x);
            if (dw < 210) {
              ampBoost = (1 - dw / 210) * 18;
            }
          }
          const wy =
            waveY +
            Math.sin(wx * 0.025 - tick * 2.2) * (10 + ampBoost) *
              Math.cos(wx * 0.005 + tick * 0.6);
          if (wx === 0) {
            ctx.moveTo(wx, wy);
          } else {
            ctx.lineTo(wx, wy);
          }
        }
        ctx.strokeStyle = `rgba(${skyRgb}, ${isDark ? 0.14 : 0.12})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      drawRipplePulses(ctx, pulses, cyanRgb, amberRgb);
    },
    [buses, chips]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   4. Electrical Engineering (Power & Automation, EE3) — 3-Phase Rotors & Grid
   ========================================================= */
export function PowerAutomationCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const rotors = useMemo(
    () => [
      { rx: 0.07, ry: 0.19, r: 30, speed: 0.9 },
      { rx: 0.93, ry: 0.22, r: 34, speed: -1.05 },
      { rx: 0.06, ry: 0.62, r: 28, speed: -0.85 },
      { rx: 0.94, ry: 0.68, r: 32, speed: 1.1 },
    ],
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const amberRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const interactR = 235;

      drawCursorAura(ctx, pointer, hasPointer, amberRgb, tealRgb, isDark);

      // 3-Phase Synchronized Sine Waveforms (120° apart) across canvas
      if (width > 640) {
        const phases = [
          { offset: 0, rgb: tealRgb },
          { offset: (Math.PI * 2) / 3, rgb: emeraldRgb },
          { offset: (Math.PI * 4) / 3, rgb: amberRgb },
        ];
        const baseWaveY = Math.min(height * 0.23, 300);

        for (const ph of phases) {
          ctx.beginPath();
          for (let wx = 0; wx <= width; wx += 14) {
            let boost = 0;
            if (hasPointer) {
              const dw = Math.abs(wx - pointer.x);
              if (dw < 200) {
                boost = (1 - dw / 200) * 14;
              }
            }
            const wy =
              baseWaveY +
              Math.sin(wx * 0.014 - tick * 1.9 + ph.offset) * (12 + boost);
            if (wx === 0) {
              ctx.moveTo(wx, wy);
            } else {
              ctx.lineTo(wx, wy);
            }
          }
          ctx.strokeStyle = `rgba(${ph.rgb}, ${isDark ? 0.14 : 0.12})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      // Rotating 3-Phase Synchronous Generator Rotors + Phasor Vectors in flanks
      for (const rotor of rotors) {
        const rx = rotor.rx * width;
        const ry = rotor.ry * height;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(rx - pointer.x, ry - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
          }
        }
        const r = rotor.r + boost * 5;
        const alpha = (isDark ? 0.22 : 0.18) + boost * 0.48;
        const angle = tick * rotor.speed * (1 + boost * 2.1);

        ctx.save();
        ctx.translate(rx, ry);

        // Stator outer circle
        ctx.strokeStyle = `rgba(${tealRgb}, ${alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();

        // Dashed magnetic air-gap ring
        ctx.save();
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = `rgba(${amberRgb}, ${alpha * 0.75})`;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Rotating 3-phase phasor arrows (0°, 120°, 240°)
        const phaseColors = [tealRgb, emeraldRgb, amberRgb];
        for (let k = 0; k < 3; k += 1) {
          const a = angle + (Math.PI * 2 * k) / 3;
          const px = Math.cos(a) * (r * 0.86);
          const py = Math.sin(a) * (r * 0.86);
          ctx.strokeStyle = `rgba(${phaseColors[k]}, ${alpha + 0.15})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = `rgba(${phaseColors[k]}, ${alpha + 0.2})`;
          ctx.beginPath();
          ctx.arc(px, py, 2.5 + boost, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      drawRipplePulses(ctx, pulses, amberRgb, tealRgb);
    },
    [rotors]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   5. Energy Science & Engineering (DESE) — Wind Turbines, Solar Cells & Photons
   ========================================================= */
export function EnergyGridCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const turbines = useMemo(
    () => [
      { rx: 0.06, ry: 0.25, r: 30, speed: 0.9 },
      { rx: 0.94, ry: 0.28, r: 34, speed: 1.05 },
      { rx: 0.07, ry: 0.72, r: 28, speed: 0.8 },
    ],
    []
  );

  const solarHexes = useMemo(
    () => [
      { rx: 0.92, ry: 0.64, r: 24 },
      { rx: 0.88, ry: 0.72, r: 24 },
      { rx: 0.95, ry: 0.74, r: 24 },
      { rx: 0.09, ry: 0.48, r: 22 },
      { rx: 0.13, ry: 0.54, r: 22 },
    ],
    []
  );

  const photons = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        x0: (i * 0.137) % 0.96 + 0.02,
        y0: (i * 0.211) % 1,
        speed: 0.024 + (i % 5) * 0.007,
        r: 2 + (i % 3) * 1.1,
        tone: i % 3,
      })),
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const solarRgb = isDark ? '251, 191, 36' : '217, 119, 6';
      const interactR = 235;

      drawCursorAura(ctx, pointer, hasPointer, emeraldRgb, solarRgb, isDark);

      // Rising clean-energy solar photon particles
      for (let i = 0; i < photons.length; i += 1) {
        const p = photons[i];
        const yNorm = 1.02 - (((1 - p.y0) + tick * p.speed) % 1.04);
        const xNorm = p.x0 + Math.sin(tick * 0.8 + i) * 0.012;
        const px = xNorm * width;
        const py = yNorm * height;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(px - pointer.x, py - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
          }
        }
        const rgb = p.tone === 0 ? emeraldRgb : p.tone === 1 ? solarRgb : tealRgb;
        const alpha = (isDark ? 0.25 : 0.2) + boost * 0.55;
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r + boost * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Hexagonal Solar Photovoltaic Cells
      if (width >= 900) {
        for (const h of solarHexes) {
          const hx = h.rx * width;
          const hy = h.ry * height;
          let boost = 0;
          if (hasPointer) {
            const d = Math.hypot(hx - pointer.x, hy - pointer.y);
            if (d < interactR) {
              boost = 1 - d / interactR;
            }
          }
          const alpha = (isDark ? 0.22 : 0.18) + boost * 0.45;
          ctx.save();
          ctx.translate(hx, hy);
          ctx.beginPath();
          for (let i = 0; i < 6; i += 1) {
            const a = (Math.PI / 3) * i + Math.PI / 6;
            const vx = Math.cos(a) * (h.r + boost * 3);
            const vy = Math.sin(a) * (h.r + boost * 3);
            if (i === 0) {
              ctx.moveTo(vx, vy);
            } else {
              ctx.lineTo(vx, vy);
            }
          }
          ctx.closePath();
          ctx.fillStyle = `rgba(${tealRgb}, ${boost * 0.14})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${emeraldRgb}, ${alpha})`;
          ctx.lineWidth = 1.3;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Spinning 3-blade Wind Turbines
      for (const tb of turbines) {
        const tx = tb.rx * width;
        const ty = tb.ry * height;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(tx - pointer.x, ty - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
          }
        }
        const alpha = (isDark ? 0.24 : 0.2) + boost * 0.48;
        const rot = tick * tb.speed * (1 + boost * 2.5);

        // Tower mast
        ctx.strokeStyle = `rgba(${tealRgb}, ${alpha * 0.7})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx, ty + tb.r * 1.45);
        ctx.stroke();

        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(rot);
        for (let b = 0; b < 3; b += 1) {
          ctx.rotate((Math.PI * 2) / 3);
          ctx.strokeStyle = `rgba(${emeraldRgb}, ${alpha})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(5, -tb.r * 0.55, 0, -(tb.r + boost * 5));
          ctx.quadraticCurveTo(-4, -tb.r * 0.55, 0, 0);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${solarRgb}, ${alpha + 0.15})`;
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawRipplePulses(ctx, pulses, emeraldRgb, solarRgb);
    },
    [photons, solarHexes, turbines]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   6. Department of Design (DoD) — Bezier Pen Curves, Golden Ratio & Wireframes
   ========================================================= */
export function DesignStudioCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const wireframes = useMemo(
    () => [
      { rx: 0.06, ry: 0.22, r: 22, phase: 0.4, tone: 0 },
      { rx: 0.94, ry: 0.25, r: 24, phase: 1.5, tone: 1 },
      { rx: 0.07, ry: 0.68, r: 20, phase: 2.3, tone: 2 },
      { rx: 0.93, ry: 0.72, r: 22, phase: 3.1, tone: 0 },
    ],
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const roseRgb = isDark ? '244, 114, 182' : '219, 39, 119';
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const amberRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const interactR = 240;

      drawCursorAura(ctx, pointer, hasPointer, roseRgb, tealRgb, isDark);

      // Expressive Interactive Bezier Vector Curves with tangent handles
      const curves = [
        { yOff: 0.18, amp: 55, rgb: roseRgb },
        { yOff: 0.86, amp: -48, rgb: tealRgb },
      ];

      for (let c = 0; c < curves.length; c += 1) {
        const cv = curves[c];
        const yBase = height * cv.yOff;
        const p0x = width * 0.04;
        const p3x = width * 0.96;
        let c1x = width * 0.34;
        let c1y = yBase + Math.sin(tick * 0.9 + c) * cv.amp;
        let c2x = width * 0.66;
        let c2y = yBase - Math.cos(tick * 0.8 + c) * cv.amp;

        if (hasPointer) {
          const d1 = Math.hypot(c1x - pointer.x, c1y - pointer.y);
          const d2 = Math.hypot(c2x - pointer.x, c2y - pointer.y);
          if (d1 < 300) {
            c1y += (pointer.y - c1y) * (1 - d1 / 300) * 0.35;
          }
          if (d2 < 300) {
            c2y += (pointer.y - c2y) * (1 - d2 / 300) * 0.35;
          }
        }

        const alpha = isDark ? 0.2 : 0.16;
        ctx.strokeStyle = `rgba(${cv.rgb}, ${alpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p0x, yBase);
        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, p3x, yBase);
        ctx.stroke();

        // Bezier tangent handles & anchor squares
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = `rgba(${amberRgb}, ${alpha * 0.9})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p0x, yBase);
        ctx.lineTo(c1x, c1y);
        ctx.moveTo(p3x, yBase);
        ctx.lineTo(c2x, c2y);
        ctx.stroke();
        ctx.restore();

        for (const [hx, hy] of [
          [c1x, c1y],
          [c2x, c2y],
        ]) {
          ctx.fillStyle = `rgba(${cv.rgb}, ${alpha + 0.22})`;
          ctx.beginPath();
          ctx.arc(hx, hy, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Floating Golden-Ratio Swatch Rings & Isometric Product Prisms in flanks
      for (const wf of wireframes) {
        const wx = wf.rx * width + Math.cos(tick * 0.6 + wf.phase) * 6;
        const wy = wf.ry * height + Math.sin(tick * 0.7 + wf.phase) * 8;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(wx - pointer.x, wy - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
          }
        }
        const rgb = wf.tone === 0 ? roseRgb : wf.tone === 1 ? tealRgb : amberRgb;
        const alpha = (isDark ? 0.22 : 0.18) + boost * 0.45;
        const r = wf.r + boost * 5;

        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(tick * 0.35 + wf.phase + boost * 0.6);

        // Isometric hexagon prism
        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.lineWidth = 1.3;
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
        ctx.stroke();

        // Inner isometric Y-edges
        for (let i = 0; i < 6; i += 2) {
          const a = (Math.PI / 3) * i;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawRipplePulses(ctx, pulses, roseRgb, tealRgb);
    },
    [wireframes]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}
