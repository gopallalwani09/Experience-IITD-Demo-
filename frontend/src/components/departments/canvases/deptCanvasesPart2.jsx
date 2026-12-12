import { useCallback, useMemo, useRef } from 'react';
import {
  drawCursorAura,
  drawRipplePulses,
  useDeptCanvas,
} from '../useDeptCanvas';

/* =========================================================
   7. Engineering & Computational Mechanics (ECM) — Deformable FEM Mesh & CFD Streamlines
   ========================================================= */
export function MechanicsMeshCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const meshNodes = useMemo(() => {
    const nodes = [];
    const cols = 6;
    const rows = 5;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        if (c >= 1 && c <= 4 && r >= 1 && r <= 3) {
          continue;
        }
        nodes.push({
          rx: 0.05 + (c / (cols - 1)) * 0.9,
          ry: 0.08 + (r / (rows - 1)) * 0.84,
          phase: r * 1.4 + c * 0.9,
        });
      }
    }
    return nodes;
  }, []);

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const stressRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const skyRgb = isDark ? '56, 189, 248' : '2, 132, 199';
      const interactR = 240;

      drawCursorAura(ctx, pointer, hasPointer, tealRgb, stressRgb, isDark);

      // Laminar-to-vortex CFD fluid streamlines curving smoothly around cursor
      for (let s = 0; s < 8; s += 1) {
        const baseY = ((s + 0.5) / 8) * height;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 20) {
          let deflect = 0;
          if (hasPointer) {
            const dx = x - pointer.x;
            const dy = baseY - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d < 210 && d > 4) {
              deflect = (dy / d) * (1 - d / 210) * 34;
            }
          }
          const y =
            baseY +
            Math.sin(x * 0.01 - tick * 1.6 + s * 0.8) * 10 +
            deflect;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = `rgba(${skyRgb}, ${isDark ? 0.13 : 0.1})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // Elastic FEM mesh nodes that deform under cursor stress field
      const pts = meshNodes.map((n) => {
        const bx = n.rx * width;
        const by = n.ry * height;
        let dx = Math.sin(tick + n.phase) * 5;
        let dy = Math.cos(tick * 0.8 + n.phase) * 5;
        let strain = 0;
        if (hasPointer) {
          const d = Math.hypot(bx - pointer.x, by - pointer.y);
          if (d < interactR) {
            strain = 1 - d / interactR;
            const dirX = (bx - pointer.x) / Math.max(18, d);
            const dirY = (by - pointer.y) / Math.max(18, d);
            dx += dirX * strain * 22;
            dy += dirY * strain * 22;
          }
        }
        return { x: bx + dx, y: by + dy, strain };
      });

      const maxEdge = Math.min(width, height) * 0.36;
      for (let i = 0; i < pts.length; i += 1) {
        for (let j = i + 1; j < pts.length; j += 1) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < maxEdge) {
            const stress = Math.max(pts[i].strain, pts[j].strain);
            const alpha = (isDark ? 0.15 : 0.12) + stress * 0.42;
            ctx.strokeStyle =
              stress > 0.32
                ? `rgba(${stressRgb}, ${alpha})`
                : `rgba(${tealRgb}, ${alpha})`;
            ctx.lineWidth = 1 + stress * 1.1;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of pts) {
        const alpha = (isDark ? 0.32 : 0.24) + p.strain * 0.55;
        ctx.fillStyle =
          p.strain > 0.32
            ? `rgba(${stressRgb}, ${alpha})`
            : `rgba(${tealRgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5 + p.strain * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      drawRipplePulses(ctx, pulses, tealRgb, stressRgb);
    },
    [meshNodes]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   8. Engineering Physics (EP) — Optical Prisms, Laser Spectra & Spin Dipoles
   ========================================================= */
export function PhysicsQuantumCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const prisms = useMemo(
    () => [
      { rx: 0.08, ry: 0.25, size: 30, dir: 1 },
      { rx: 0.92, ry: 0.32, size: 32, dir: -1 },
      { rx: 0.07, ry: 0.72, size: 28, dir: 1 },
    ],
    []
  );

  const dipoles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        rx: i % 2 === 0 ? 0.04 + ((i * 0.03) % 0.08) : 0.88 + ((i * 0.03) % 0.08),
        ry: 0.1 + ((i * 0.11) % 0.82),
        phase: i * 0.8,
      })),
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const cyanRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const indigoRgb = isDark ? '129, 140, 248' : '79, 70, 229';
      const amberRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const interactR = 240;

      drawCursorAura(ctx, pointer, hasPointer, indigoRgb, cyanRgb, isDark);

      // Coherent quantum wave interference curves across upper band
      if (width > 640) {
        const y0 = Math.min(height * 0.2, 260);
        for (let k = 0; k < 2; k += 1) {
          ctx.beginPath();
          for (let wx = 0; wx <= width; wx += 12) {
            let amp = 10;
            if (hasPointer) {
              const dw = Math.abs(wx - pointer.x);
              if (dw < 210) {
                amp += (1 - dw / 210) * 14;
              }
            }
            const wy =
              y0 +
              Math.sin(wx * 0.018 - tick * 1.8 + k * 1.4) *
                Math.cos(wx * 0.006 + tick * 0.5) *
                amp;
            if (wx === 0) {
              ctx.moveTo(wx, wy);
            } else {
              ctx.lineTo(wx, wy);
            }
          }
          ctx.strokeStyle =
            k === 0
              ? `rgba(${cyanRgb}, ${isDark ? 0.14 : 0.12})`
              : `rgba(${indigoRgb}, ${isDark ? 0.12 : 0.1})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // Optical prisms dispersing laser rays into spectral cyan / emerald / amber beams
      for (const pr of prisms) {
        const px = pr.rx * width;
        const py = pr.ry * height;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(px - pointer.x, py - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
          }
        }
        const s = pr.size + boost * 5;
        const alpha = (isDark ? 0.24 : 0.2) + boost * 0.45;

        // Incoming coherent beam
        ctx.strokeStyle = `rgba(${cyanRgb}, ${alpha * 0.75})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(px - pr.dir * 75, py + 12);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Refracted spectral fan
        const spectra = [cyanRgb, emeraldRgb, amberRgb];
        for (let sp = 0; sp < spectra.length; sp += 1) {
          ctx.strokeStyle = `rgba(${spectra[sp]}, ${alpha * 0.7})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + pr.dir * 82, py - 14 + sp * 14 + Math.sin(tick + sp) * 3);
          ctx.stroke();
        }

        // Equilateral glass prism triangle
        ctx.save();
        ctx.translate(px, py);
        ctx.fillStyle = `rgba(${indigoRgb}, ${boost * 0.14 + 0.04})`;
        ctx.strokeStyle = `rgba(${indigoRgb}, ${alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.62);
        ctx.lineTo(s * 0.56, s * 0.42);
        ctx.lineTo(-s * 0.56, s * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Magnetic spin dipoles orienting toward cursor field
      if (width >= 900) {
        for (const dp of dipoles) {
          const dx = dp.rx * width;
          const dy = dp.ry * height;
          let angle = Math.sin(tick * 0.8 + dp.phase) * 0.6;
          let boost = 0;
          if (hasPointer) {
            const dist = Math.hypot(dx - pointer.x, dy - pointer.y);
            if (dist < interactR) {
              boost = 1 - dist / interactR;
              angle = Math.atan2(pointer.y - dy, pointer.x - dx);
            }
          }
          const alpha = (isDark ? 0.22 : 0.18) + boost * 0.48;
          ctx.save();
          ctx.translate(dx, dy);
          ctx.rotate(angle);
          ctx.strokeStyle = `rgba(${cyanRgb}, ${alpha})`;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(-10, 0);
          ctx.lineTo(10, 0);
          ctx.stroke();
          ctx.fillStyle = `rgba(${amberRgb}, ${alpha + 0.15})`;
          ctx.beginPath();
          ctx.arc(10, 0, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      drawRipplePulses(ctx, pulses, indigoRgb, cyanRgb);
    },
    [dipoles, prisms]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   9. Materials Science & Engineering (MAT) — Crystal Lattice, Dopants & Polymers
   ========================================================= */
export function MaterialsLatticeCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const latticeClusters = useMemo(
    () => [
      { rx: 0.08, ry: 0.22, cols: 3, rows: 3, step: 28, dopant: 4 },
      { rx: 0.87, ry: 0.25, cols: 3, rows: 3, step: 28, dopant: 3 },
      { rx: 0.08, ry: 0.72, cols: 3, rows: 3, step: 26, dopant: 5 },
      { rx: 0.88, ry: 0.74, cols: 3, rows: 3, step: 26, dopant: 2 },
    ],
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const alloyRgb = isDark ? '251, 191, 36' : '217, 119, 6';
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const interactR = 235;

      drawCursorAura(ctx, pointer, hasPointer, tealRgb, alloyRgb, isDark);

      // Polymer macromolecular chains gently meandering across ambient bands
      if (width > 640) {
        const chains = [0.16, 0.86];
        for (let c = 0; c < chains.length; c += 1) {
          const baseY = height * chains[c];
          ctx.beginPath();
          for (let wx = 0; wx <= width; wx += 24) {
            const wy =
              baseY +
              Math.sin(wx * 0.015 + tick * 0.9 + c * 2) * 14;
            if (wx === 0) {
              ctx.moveTo(wx, wy);
            } else {
              ctx.lineTo(wx, wy);
            }
          }
          ctx.strokeStyle = `rgba(${emeraldRgb}, ${isDark ? 0.14 : 0.11})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          for (let wx = 24; wx < width; wx += 48) {
            const wy =
              baseY +
              Math.sin(wx * 0.015 + tick * 0.9 + c * 2) * 14;
            ctx.fillStyle = `rgba(${tealRgb}, ${isDark ? 0.22 : 0.18})`;
            ctx.beginPath();
            ctx.arc(wx, wy, 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Bravais crystal lattice clusters with thermal phonon vibrations + dopant atoms
      if (width >= 900) {
        for (const cl of latticeClusters) {
          const ox = cl.rx * width;
          const oy = cl.ry * height;
          const atoms = [];

          for (let r = 0; r < cl.rows; r += 1) {
            for (let c = 0; c < cl.cols; c += 1) {
              const idx = r * cl.cols + c;
              const bx = ox + (c - 1) * cl.step + (r % 2) * (cl.step * 0.45);
              const by = oy + (r - 1) * cl.step;
              let boost = 0;
              if (hasPointer) {
                const d = Math.hypot(bx - pointer.x, by - pointer.y);
                if (d < interactR) {
                  boost = 1 - d / interactR;
                }
              }
              const vib = 1.4 + boost * 4.2;
              const ax = bx + Math.sin(tick * 3 + idx * 1.7) * vib;
              const ay = by + Math.cos(tick * 2.8 + idx * 1.3) * vib;
              atoms.push({ x: ax, y: ay, boost, isDopant: idx === cl.dopant });
            }
          }

          for (let i = 0; i < atoms.length; i += 1) {
            for (let j = i + 1; j < atoms.length; j += 1) {
              const d = Math.hypot(atoms[i].x - atoms[j].x, atoms[i].y - atoms[j].y);
              if (d < cl.step * 1.45) {
                const b = Math.max(atoms[i].boost, atoms[j].boost);
                ctx.strokeStyle = `rgba(${tealRgb}, ${(isDark ? 0.16 : 0.14) + b * 0.4})`;
                ctx.lineWidth = 1.1 + b * 0.7;
                ctx.beginPath();
                ctx.moveTo(atoms[i].x, atoms[i].y);
                ctx.lineTo(atoms[j].x, atoms[j].y);
                ctx.stroke();
              }
            }
          }

          for (const at of atoms) {
            const alpha = (isDark ? 0.34 : 0.28) + at.boost * 0.55;
            ctx.fillStyle = at.isDopant
              ? `rgba(${alloyRgb}, ${alpha + 0.12})`
              : `rgba(${tealRgb}, ${alpha})`;
            ctx.beginPath();
            ctx.arc(at.x, at.y, (at.isDopant ? 4.2 : 3) + at.boost * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      drawRipplePulses(ctx, pulses, tealRgb, alloyRgb);
    },
    [latticeClusters]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   10. Mathematics & Computing (MNC) — Lissajous Manifolds, Graphs & Glyphs
   ========================================================= */
export function MathTopologyCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const lissajous = useMemo(
    () => [
      { rx: 0.08, ry: 0.23, a: 3, b: 2, r: 34, tone: 0 },
      { rx: 0.92, ry: 0.26, a: 5, b: 4, r: 36, tone: 1 },
      { rx: 0.07, ry: 0.74, a: 4, b: 3, r: 32, tone: 1 },
      { rx: 0.93, ry: 0.76, a: 3, b: 4, r: 34, tone: 0 },
    ],
    []
  );

  const glyphs = useMemo(
    () => [
      { sym: '∑', rx: 0.05, ry: 0.48 },
      { sym: '∫', rx: 0.95, ry: 0.46 },
      { sym: '∇', rx: 0.12, ry: 0.14 },
      { sym: 'λ', rx: 0.88, ry: 0.15 },
      { sym: 'π', rx: 0.11, ry: 0.87 },
      { sym: '∞', rx: 0.89, ry: 0.88 },
    ],
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const cyanRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const violetRgb = isDark ? '167, 139, 250' : '124, 58, 237';
      const amberRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const interactR = 235;

      drawCursorAura(ctx, pointer, hasPointer, violetRgb, cyanRgb, isDark);

      // Harmonic Lissajous topological manifolds in outer flanks
      for (const ls of lissajous) {
        const cx = ls.rx * width;
        const cy = ls.ry * height;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(cx - pointer.x, cy - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
          }
        }
        const rgb = ls.tone === 0 ? cyanRgb : violetRgb;
        const alpha = (isDark ? 0.22 : 0.18) + boost * 0.48;
        const r = ls.r + boost * 6;
        const delta = tick * 0.45 + boost * 0.8;

        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        for (let t = 0; t <= Math.PI * 2 + 0.08; t += 0.08) {
          const px = cx + Math.sin(ls.a * t + delta) * r;
          const py = cy + Math.sin(ls.b * t) * r;
          if (t === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();

        // Moving manifold tangent point
        const pt = tick * 1.4;
        const tx = cx + Math.sin(ls.a * pt + delta) * r;
        const ty = cy + Math.sin(ls.b * pt) * r;
        ctx.fillStyle = `rgba(${amberRgb}, ${alpha + 0.25})`;
        ctx.beginPath();
        ctx.arc(tx, ty, 2.8 + boost * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating mathematical operators reacting to cursor proximity
      if (width >= 900) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < glyphs.length; i += 1) {
          const g = glyphs[i];
          const gx = g.rx * width + Math.cos(tick * 0.6 + i) * 5;
          const gy = g.ry * height + Math.sin(tick * 0.8 + i * 1.2) * 7;
          let boost = 0;
          if (hasPointer) {
            const d = Math.hypot(gx - pointer.x, gy - pointer.y);
            if (d < interactR) {
              boost = 1 - d / interactR;
            }
          }
          const alpha = (isDark ? 0.22 : 0.18) + boost * 0.55;
          ctx.font = `700 ${Math.round(20 + boost * 7)}px ui-serif, Georgia, serif`;
          ctx.fillStyle = `rgba(${i % 2 === 0 ? cyanRgb : violetRgb}, ${alpha})`;
          ctx.fillText(g.sym, gx, gy);
        }
      }

      drawRipplePulses(ctx, pulses, violetRgb, cyanRgb);
    },
    [glyphs, lissajous]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   11. Mechanical Engineering (ME1) — Meshing Involute Gears & Kinematics
   ========================================================= */
function drawGear(ctx, x, y, outerR, teeth, angle, rgb, alpha) {
  const innerR = outerR * 0.78;
  const step = (Math.PI * 2) / teeth;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  for (let i = 0; i < teeth; i += 1) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.48;
    const a3 = a0 + step * 0.72;
    if (i === 0) {
      ctx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    } else {
      ctx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    }
    ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, outerR * 0.34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function MechanicalGearsCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const gearPairs = useMemo(
    () => [
      { rx: 0.07, ry: 0.22, r1: 30, t1: 12, r2: 20, t2: 8, offset: 0.5 },
      { rx: 0.93, ry: 0.25, r1: 32, t1: 12, r2: 22, t2: 8, offset: -0.6 },
      { rx: 0.06, ry: 0.72, r1: 28, t1: 10, r2: 19, t2: 7, offset: 0.7 },
      { rx: 0.93, ry: 0.76, r1: 30, t1: 12, r2: 20, t2: 8, offset: -0.5 },
    ],
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const steelRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const copperRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const interactR = 235;

      drawCursorAura(ctx, pointer, hasPointer, steelRgb, copperRgb, isDark);

      // Meshed precision gear trains in outer margins
      for (const gp of gearPairs) {
        const gx = gp.rx * width;
        const gy = gp.ry * height;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(gx - pointer.x, gy - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
          }
        }
        const alpha = (isDark ? 0.22 : 0.18) + boost * 0.45;
        const angle1 = tick * (0.65 + boost * 1.4);
        const angle2 = -angle1 * (gp.t1 / gp.t2) + 0.22;

        drawGear(ctx, gx, gy, gp.r1 + boost * 3, gp.t1, angle1, steelRgb, alpha);
        const dist = (gp.r1 + gp.r2) * 0.88;
        const p2x = gx + Math.cos(gp.offset) * dist;
        const p2y = gy + Math.sin(gp.offset) * dist;
        drawGear(ctx, p2x, p2y, gp.r2 + boost * 2, gp.t2, angle2, copperRgb, alpha);
      }

      // Thermal convection / fluid-dynamics streamlines
      if (width > 640) {
        for (let i = 0; i < 3; i += 1) {
          const yBase = height * (0.14 + i * 0.36);
          ctx.beginPath();
          for (let wx = 0; wx <= width; wx += 22) {
            const wy =
              yBase +
              Math.sin(wx * 0.012 - tick * 1.2 + i) * 9;
            if (wx === 0) {
              ctx.moveTo(wx, wy);
            } else {
              ctx.lineTo(wx, wy);
            }
          }
          ctx.strokeStyle = `rgba(${steelRgb}, ${isDark ? 0.1 : 0.08})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      drawRipplePulses(ctx, pulses, copperRgb, steelRgb);
    },
    [gearPairs]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}

/* =========================================================
   12. Production & Industrial Engineering (PIE) — CNC Toolpaths & Supply Graph
   ========================================================= */
export function PieFactoryCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  const toolpaths = useMemo(
    () => [
      { rx: 0.07, ry: 0.22, size: 32, tone: 0 },
      { rx: 0.93, ry: 0.25, size: 34, tone: 1 },
      { rx: 0.07, ry: 0.72, size: 30, tone: 1 },
      { rx: 0.93, ry: 0.75, size: 32, tone: 0 },
    ],
    []
  );

  const supplyEdges = useMemo(
    () => [
      [[0.05, 0.44], [0.16, 0.38], [0.28, 0.44]],
      [[0.95, 0.46], [0.84, 0.52], [0.72, 0.46]],
      [[0.06, 0.88], [0.22, 0.84], [0.38, 0.88]],
      [[0.94, 0.88], [0.78, 0.84], [0.62, 0.88]],
    ],
    []
  );

  const renderFrame = useCallback(
    ({ ctx, width, height, tick, pointer, hasPointer, isDark, pulses }) => {
      const tealRgb = isDark ? '73, 213, 219' : '19, 135, 140';
      const amberRgb = isDark ? '251, 146, 60' : '234, 88, 12';
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const interactR = 235;

      drawCursorAura(ctx, pointer, hasPointer, tealRgb, amberRgb, isDark);

      // Additive manufacturing / CNC concentric toolpaths with moving extruder head
      for (let i = 0; i < toolpaths.length; i += 1) {
        const tp = toolpaths[i];
        const tx = tp.rx * width;
        const ty = tp.ry * height;
        let boost = 0;
        if (hasPointer) {
          const d = Math.hypot(tx - pointer.x, ty - pointer.y);
          if (d < interactR) {
            boost = 1 - d / interactR;
          }
        }
        const rgb = tp.tone === 0 ? tealRgb : amberRgb;
        const alpha = (isDark ? 0.22 : 0.18) + boost * 0.45;
        const s = tp.size + boost * 4;

        ctx.save();
        ctx.translate(tx, ty);
        for (let ring = 0.45; ring <= 1; ring += 0.27) {
          const rs = s * ring;
          ctx.strokeStyle = `rgba(${rgb}, ${alpha * ring})`;
          ctx.lineWidth = 1.2;
          ctx.strokeRect(-rs, -rs, rs * 2, rs * 2);
        }

        // Animated CNC / 3D-print nozzle head traversing perimeter
        const perim = ((tick * (0.45 + boost * 0.7) + i * 0.25) % 1) * 4;
        const side = Math.floor(perim);
        const frac = perim - side;
        let hx = 0;
        let hy = 0;
        if (side === 0) {
          hx = -s + frac * 2 * s;
          hy = -s;
        } else if (side === 1) {
          hx = s;
          hy = -s + frac * 2 * s;
        } else if (side === 2) {
          hx = s - frac * 2 * s;
          hy = s;
        } else {
          hx = -s;
          hy = s - frac * 2 * s;
        }

        ctx.fillStyle = `rgba(${emeraldRgb}, ${alpha + 0.32})`;
        ctx.beginPath();
        ctx.arc(hx, hy, 3.2 + boost * 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Operations Research / Supply Chain network routes with flowing job tokens
      for (let e = 0; e < supplyEdges.length; e += 1) {
        const edge = supplyEdges[e].map(([rx, ry]) => [rx * width, ry * height]);
        let boost = 0;
        if (hasPointer) {
          for (const [px, py] of edge) {
            const d = Math.hypot(px - pointer.x, py - pointer.y);
            if (d < interactR) {
              boost = Math.max(boost, 1 - d / interactR);
            }
          }
        }
        const alpha = (isDark ? 0.2 : 0.16) + boost * 0.42;
        ctx.strokeStyle = `rgba(${tealRgb}, ${alpha})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        edge.forEach(([px, py], idx) => {
          if (idx === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        });
        ctx.stroke();

        for (const [px, py] of edge) {
          ctx.fillStyle = `rgba(${tealRgb}, ${alpha + 0.15})`;
          ctx.beginPath();
          ctx.arc(px, py, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        const tRaw = (tick * 0.22 + e * 0.27) % 1;
        const segFloat = tRaw * 2;
        const segIdx = Math.min(1, Math.floor(segFloat));
        const lt = segFloat - segIdx;
        const [x0, y0] = edge[segIdx];
        const [x1, y1] = edge[segIdx + 1];
        ctx.fillStyle = `rgba(${amberRgb}, ${alpha + 0.35})`;
        ctx.beginPath();
        ctx.arc(x0 + (x1 - x0) * lt, y0 + (y1 - y0) * lt, 3.2 + boost, 0, Math.PI * 2);
        ctx.fill();
      }

      drawRipplePulses(ctx, pulses, tealRgb, amberRgb);
    },
    [supplyEdges, toolpaths]
  );

  useDeptCanvas(canvasRef, pointerRef, renderFrame);
  return <canvas ref={canvasRef} className="dept-canvas" aria-hidden="true" />;
}
