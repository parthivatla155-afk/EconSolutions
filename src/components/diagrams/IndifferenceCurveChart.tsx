import { useState } from 'react';
import type { ICDiagram } from '../../types/quiz';

interface Props {
  config: ICDiagram;
}

const W = 580;
const H = 360;
const PAD = { top: 28, right: 34, bottom: 52, left: 64 };
const PW = W - PAD.left - PAD.right;
const PH = H - PAD.top - PAD.bottom;

export function IndifferenceCurveChart({ config }: Props) {
  const [showProof, setShowProof] = useState(true);

  const sx = (v: number) => PAD.left + v * PW;
  const sy = (v: number) => PAD.top + PH - v * PH;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setShowProof(false)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !showProof
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Claim Curve
          </button>
          <button
            type="button"
            onClick={() => setShowProof(true)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showProof
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Show Proof Annotation
          </button>
        </div>

        <span className="font-mono text-xs text-slate-500">
          {config.proofType === 'vertical' && 'Test: B(X₀, Y₂) ≻ A(X₀, Y₁)'}
          {config.proofType === 'horizontal' && 'Test: B(X₂, Y₀) ≻ A(X₁, Y₀)'}
          {config.proofType === 'crossing' && 'Contradiction: B ~ C yet C ≻ B'}
          {config.proofType === 'bowed-out' && 'Compare: Convex (Valid) vs Concave (Invalid)'}
          {config.proofType === 'higher-lower' && 'Monotonicity: B on IC₂ ≻ A on IC₁'}
        </span>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-2 sm:p-3 overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto min-w-[340px]"
          role="img"
          aria-label={`Indifference curve proof diagram: ${config.proofType}`}
        >
          <defs>
            <marker
              id="ic-arrow-red"
              markerWidth="7"
              markerHeight="7"
              refX="5"
              refY="3.5"
              orient="auto"
            >
              <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#BE123C" />
            </marker>
            <marker
              id="ic-arrow-green"
              markerWidth="7"
              markerHeight="7"
              refX="5"
              refY="3.5"
              orient="auto"
            >
              <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#047857" />
            </marker>
          </defs>

          {/* Subtle grid */}
          {[0.25, 0.5, 0.75].map((g) => (
            <g key={g}>
              <line x1={sx(g)} y1={PAD.top} x2={sx(g)} y2={PAD.top + PH} stroke="#F1F5F9" strokeWidth="1" />
              <line x1={PAD.left} y1={sy(g)} x2={PAD.left + PW} y2={sy(g)} stroke="#F1F5F9" strokeWidth="1" />
            </g>
          ))}

          {/* Axes */}
          <line x1={PAD.left} y1={PAD.top + PH} x2={PAD.left + PW + 10} y2={PAD.top + PH} stroke="#0F172A" strokeWidth="1.5" />
          <line x1={PAD.left} y1={PAD.top - 10} x2={PAD.left} y2={PAD.top + PH} stroke="#0F172A" strokeWidth="1.5" />
          <text x={PAD.left - 12} y={PAD.top + PH + 16} className="fill-slate-600 font-mono text-[11px]">O</text>
          <text x={PAD.left + PW / 2} y={H - 12} textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold">
            {config.xLabel}
          </text>
          <text
            x={18}
            y={PAD.top + PH / 2}
            textAnchor="middle"
            transform={`rotate(-90 18 ${PAD.top + PH / 2})`}
            className="fill-slate-800 text-[12px] font-semibold"
          >
            {config.yLabel}
          </text>

          {/* 1. VERTICAL IC */}
          {config.proofType === 'vertical' && (
            <g>
              <line x1={sx(0.45)} y1={sy(0.12)} x2={sx(0.45)} y2={sy(0.88)} stroke="#BE123C" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x={sx(0.45)} y={sy(0.92)} textAnchor="middle" className="fill-rose-700 font-mono text-[11px] font-semibold">
                Hypothetical Vertical IC
              </text>
              <circle cx={sx(0.45)} cy={sy(0.32)} r="5" fill="#1D4ED8" stroke="#fff" strokeWidth="1.5" />
              <circle cx={sx(0.45)} cy={sy(0.68)} r="5" fill="#047857" stroke="#fff" strokeWidth="1.5" />
              <line x1={sx(0)} y1={sy(0.32)} x2={sx(0.45)} y2={sy(0.32)} stroke="#94A3B8" strokeDasharray="3 3" />
              <line x1={sx(0)} y1={sy(0.68)} x2={sx(0.45)} y2={sy(0.68)} stroke="#94A3B8" strokeDasharray="3 3" />
              <text x={sx(0) - 8} y={sy(0.32) + 4} textAnchor="end" className="fill-slate-700 font-mono text-[11px]">Y₁</text>
              <text x={sx(0) - 8} y={sy(0.68) + 4} textAnchor="end" className="fill-slate-700 font-mono text-[11px]">Y₂</text>
              <text x={sx(0.45)} y={sy(0) + 18} textAnchor="middle" className="fill-slate-700 font-mono text-[11px]">X₀</text>
              <text x={sx(0.48)} y={sy(0.32) + 4} className="fill-slate-900 font-mono text-[11px] font-semibold">A(X₀, Y₁)</text>
              <text x={sx(0.48)} y={sy(0.68) + 4} className="fill-emerald-800 font-mono text-[11px] font-semibold">B(X₀, Y₂)</text>
              {showProof && (
                <g>
                  <line x1={sx(0.36)} y1={sy(0.36)} x2={sx(0.36)} y2={sy(0.64)} stroke="#047857" strokeWidth="2" markerEnd="url(#ic-arrow-green)" />
                  <text x={sx(0.33)} y={sy(0.5)} textAnchor="end" className="fill-emerald-800 text-[11px] font-semibold">
                    Same X, more Y
                  </text>
                  <text x={sx(0.33)} y={sy(0.44)} textAnchor="end" className="fill-emerald-700 font-mono text-[11px]">
                    ⇒ B ≻ A (not A ~ B)
                  </text>
                </g>
              )}
            </g>
          )}

          {/* 2. HORIZONTAL IC */}
          {config.proofType === 'horizontal' && (
            <g>
              <line x1={sx(0.12)} y1={sy(0.52)} x2={sx(0.88)} y2={sy(0.52)} stroke="#BE123C" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x={sx(0.82)} y={sy(0.58)} textAnchor="end" className="fill-rose-700 font-mono text-[11px] font-semibold">
                Hypothetical Horizontal IC
              </text>
              <circle cx={sx(0.30)} cy={sy(0.52)} r="5" fill="#1D4ED8" stroke="#fff" strokeWidth="1.5" />
              <circle cx={sx(0.68)} cy={sy(0.52)} r="5" fill="#047857" stroke="#fff" strokeWidth="1.5" />
              <line x1={sx(0.30)} y1={sy(0.52)} x2={sx(0.30)} y2={sy(0)} stroke="#94A3B8" strokeDasharray="3 3" />
              <line x1={sx(0.68)} y1={sy(0.52)} x2={sx(0.68)} y2={sy(0)} stroke="#94A3B8" strokeDasharray="3 3" />
              <text x={sx(0.30)} y={sy(0) + 18} textAnchor="middle" className="fill-slate-700 font-mono text-[11px]">X₁</text>
              <text x={sx(0.68)} y={sy(0) + 18} textAnchor="middle" className="fill-slate-700 font-mono text-[11px]">X₂</text>
              <text x={sx(0) - 8} y={sy(0.52) + 4} textAnchor="end" className="fill-slate-700 font-mono text-[11px]">Y₀</text>
              <text x={sx(0.30)} y={sy(0.45)} textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold">A(X₁, Y₀)</text>
              <text x={sx(0.68)} y={sy(0.45)} textAnchor="middle" className="fill-emerald-800 font-mono text-[11px] font-semibold">B(X₂, Y₀)</text>
              {showProof && (
                <g>
                  <line x1={sx(0.35)} y1={sy(0.34)} x2={sx(0.63)} y2={sy(0.34)} stroke="#047857" strokeWidth="2" markerEnd="url(#ic-arrow-green)" />
                  <text x={sx(0.49)} y={sy(0.26)} textAnchor="middle" className="fill-emerald-800 text-[11px] font-semibold">
                    Same Y, strictly more X ⇒ B ≻ A
                  </text>
                </g>
              )}
            </g>
          )}

          {/* 3. CROSSING IC */}
          {config.proofType === 'crossing' && (() => {
            const ic1Y = (x: number) => 0.12 + 0.12 / x;
            const ic2Y = (x: number) => 0.30 + 0.06 / x;
            // Exact intersection: 0.12 + 0.12/x = 0.30 + 0.06/x => 0.06/x = 0.18 => x = 1/3, y = 0.48
            const ix = 1 / 3;
            const iy = ic1Y(ix);
            const tx = 0.68;
            const by = ic1Y(tx);
            const cy = ic2Y(tx);
            const samples = Array.from({ length: 40 }, (_, i) => 0.16 + (i / 39) * 0.72);
            const path1 = samples.map((x, i) => `${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(Math.min(0.92, ic1Y(x))).toFixed(1)}`).join(' ');
            const path2 = samples.filter((x) => ic2Y(x) <= 0.92).map((x, i) => `${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(ic2Y(x)).toFixed(1)}`).join(' ');
            return (
              <g>
                <path d={path1} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
                <text x={sx(0.88) + 4} y={sy(ic1Y(0.88)) + 4} className="fill-blue-700 font-mono text-[11px] font-semibold">IC₁</text>
                <path d={path2} fill="none" stroke="#BE123C" strokeWidth="2.5" />
                <text x={sx(0.88) + 4} y={sy(ic2Y(0.88)) + 4} className="fill-rose-700 font-mono text-[11px] font-semibold">IC₂</text>
                <circle cx={sx(ix)} cy={sy(iy)} r="5.5" fill="#0F172A" stroke="#fff" strokeWidth="1.5" />
                <text x={sx(ix) - 10} y={sy(iy) - 8} textAnchor="end" className="fill-slate-900 font-mono text-[11.5px] font-semibold">A (Cross)</text>
                {showProof && (
                  <g>
                    <line x1={sx(tx)} y1={sy(by)} x2={sx(tx)} y2={sy(cy)} stroke="#0F172A" strokeWidth="1.5" strokeDasharray="3 3" />
                    <line x1={sx(tx)} y1={sy(by)} x2={sx(tx)} y2={sy(0)} stroke="#94A3B8" strokeDasharray="3 3" />
                    <circle cx={sx(tx)} cy={sy(by)} r="5" fill="#1D4ED8" stroke="#fff" strokeWidth="1.5" />
                    <circle cx={sx(tx)} cy={sy(cy)} r="5" fill="#BE123C" stroke="#fff" strokeWidth="1.5" />
                    <text x={sx(tx) + 10} y={sy(by) + 4} className="fill-blue-700 font-mono text-[11px] font-semibold">B (on IC₁)</text>
                    <text x={sx(tx) + 10} y={sy(cy) + 4} className="fill-rose-700 font-mono text-[11px] font-semibold">C (on IC₂)</text>
                    <text x={sx(tx)} y={sy(0) + 18} textAnchor="middle" className="fill-slate-700 font-mono text-[11px]">X₁</text>
                    <line x1={sx(0.60)} y1={sy(by + 0.015)} x2={sx(0.60)} y2={sy(cy - 0.015)} stroke="#BE123C" strokeWidth="1.75" markerEnd="url(#ic-arrow-red)" />
                    <text x={sx(0.58)} y={sy((by + cy) / 2) + 4} textAnchor="end" className="fill-rose-800 text-[11px] font-semibold">
                      C ≻ B (contradicts B ~ C)
                    </text>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 4. BOWED OUTWARD VS CONVEX */}
          {config.proofType === 'bowed-out' && (
            <g>
              {/* Invalid Concave (Bowed Outward) */}
              <path
                d={`M ${sx(0.18)} ${sy(0.84)} C ${sx(0.56)} ${sy(0.82)}, ${sx(0.80)} ${sy(0.52)}, ${sx(0.82)} ${sy(0.18)}`}
                fill="none"
                stroke="#BE123C"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <text x={sx(0.67)} y={sy(0.70)} className="fill-rose-700 font-mono text-[11px] font-semibold">
                Invalid (Bowed Out)
              </text>

              {showProof && (
                <g>
                  {/* Valid Convex (Bowed Inward) */}
                  <path
                    d={`M ${sx(0.18)} ${sy(0.84)} C ${sx(0.24)} ${sy(0.34)}, ${sx(0.42)} ${sy(0.22)}, ${sx(0.82)} ${sy(0.18)}`}
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="2.5"
                  />
                  <text x={sx(0.28)} y={sy(0.25)} className="fill-blue-700 font-mono text-[11px] font-semibold">
                    Valid (Convex / Diminishing MRS)
                  </text>

                  {/* Chord joining extremes A and B */}
                  <line x1={sx(0.18)} y1={sy(0.84)} x2={sx(0.82)} y2={sy(0.18)} stroke="#64748B" strokeWidth="1.25" strokeDasharray="3 3" />
                  <circle cx={sx(0.18)} cy={sy(0.84)} r="5" fill="#0F172A" />
                  <circle cx={sx(0.82)} cy={sy(0.18)} r="5" fill="#0F172A" />
                  <circle cx={sx(0.50)} cy={sy(0.51)} r="5" fill="#047857" stroke="#fff" strokeWidth="1.5" />
                  <text x={sx(0.18) + 8} y={sy(0.86)} className="fill-slate-900 font-mono text-[11px] font-semibold">A</text>
                  <text x={sx(0.82) + 8} y={sy(0.18)} className="fill-slate-900 font-mono text-[11px] font-semibold">B</text>
                  <text x={sx(0.52)} y={sy(0.51) + 4} className="fill-emerald-800 font-mono text-[11px] font-semibold">M (Balanced midpoint)</text>
                </g>
              )}
            </g>
          )}

          {/* 5. HIGHER VS LOWER IC */}
          {config.proofType === 'higher-lower' && (() => {
            // Exact Cobb-Douglas curves x*y = c
            const c1 = 0.09;
            const c2 = 0.22;
            const pts1 = Array.from({ length: 40 }, (_, i) => 0.12 + (i / 39) * 0.72)
              .map((x) => ({ x, y: c1 / x }))
              .filter((p) => p.y <= 0.90);
            const pts2 = Array.from({ length: 40 }, (_, i) => 0.22 + (i / 39) * 0.64)
              .map((x) => ({ x, y: c2 / x }))
              .filter((p) => p.y <= 0.90);
            const path1 = pts1.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(' ');
            const path2 = pts2.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(' ');
            const ax = Math.sqrt(c1);
            const bx = Math.sqrt(c2);
            return (
              <g>
                <path d={path1} fill="none" stroke="#64748B" strokeWidth="2.2" />
                <text x={sx(0.84) + 4} y={sy(c1 / 0.84) + 4} className="fill-slate-600 font-mono text-[11px] font-semibold">IC₁ (Lower)</text>
                <path d={path2} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
                <text x={sx(0.86)} y={sy(c2 / 0.86) - 8} textAnchor="end" className="fill-blue-700 font-mono text-[11px] font-semibold">IC₂ (Higher · Preferred)</text>
                {showProof && (
                  <g>
                    <line x1={sx(0)} y1={sy(0)} x2={sx(0.68)} y2={sy(0.68)} stroke="#047857" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#ic-arrow-green)" />
                    <circle cx={sx(ax)} cy={sy(ax)} r="5" fill="#64748B" stroke="#fff" strokeWidth="1.5" />
                    <circle cx={sx(bx)} cy={sy(bx)} r="5.5" fill="#047857" stroke="#fff" strokeWidth="1.5" />
                    <text x={sx(ax) + 10} y={sy(ax) + 12} className="fill-slate-700 font-mono text-[11px] font-semibold">A (IC₁)</text>
                    <text x={sx(bx) + 10} y={sy(bx) - 6} className="fill-emerald-800 font-mono text-[11px] font-semibold">B (IC₂)</text>
                    <text x={sx(0.68)} y={sy(0.73)} textAnchor="middle" className="fill-emerald-800 text-[11px] font-semibold">
                      More of both goods (B ≻ A)
                    </text>
                  </g>
                )}
              </g>
            );
          })()}
        </svg>
      </div>

      <p className="text-xs text-slate-500">{config.caption}</p>
    </div>
  );
}
