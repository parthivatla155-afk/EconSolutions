import { useState } from 'react';
import type { PPFShiftDiagram } from '../../types/quiz';

interface Props {
  config: PPFShiftDiagram;
}

const W = 580;
const H = 360;
const PAD = { top: 28, right: 34, bottom: 52, left: 64 };
const PW = W - PAD.left - PAD.right;
const PH = H - PAD.top - PAD.bottom;

function makeCurvePath(
  xInt: number,
  yInt: number,
  shape: 'linear' | 'concave'
): string {
  const sx = (v: number) => PAD.left + v * PW;
  const sy = (v: number) => PAD.top + PH - v * PH;

  if (shape === 'linear') {
    return `M ${sx(0)} ${sy(yInt)} L ${sx(xInt)} ${sy(0)}`;
  }
  // Smooth concave bowed-outward Bezier curve passing through (0, yInt) and (xInt, 0)
  const c1x = sx(xInt * 0.52);
  const c1y = sy(yInt * 0.98);
  const c2x = sx(xInt * 0.98);
  const c2y = sy(yInt * 0.52);
  return `M ${sx(0)} ${sy(yInt)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${sx(xInt)} ${sy(0)}`;
}

export function PPFShiftChart({ config }: Props) {
  const [view, setView] = useState<'both' | 'initial' | 'new'>('both');

  const sx = (v: number) => PAD.left + v * PW;
  const sy = (v: number) => PAD.top + PH - v * PH;

  let x1 = 0.65;
  let y1 = 0.65;
  let x2 = 0.65;
  let y2 = 0.65;
  let isPositive = true;

  switch (config.shiftType) {
    case 'pivot-y-out':
      x1 = 0.68; y1 = 0.56; x2 = 0.68; y2 = 0.88; isPositive = true; break;
    case 'pivot-x-out':
      x1 = 0.56; y1 = 0.68; x2 = 0.88; y2 = 0.68; isPositive = true; break;
    case 'shift-out':
      x1 = 0.55; y1 = 0.55; x2 = 0.84; y2 = 0.84; isPositive = true; break;
    case 'shift-in':
      x1 = 0.84; y1 = 0.84; x2 = 0.52; y2 = 0.52; isPositive = false; break;
    case 'pivot-y-in':
      x1 = 0.68; y1 = 0.86; x2 = 0.68; y2 = 0.52; isPositive = false; break;
  }

  const accentColor = isPositive ? '#047857' : '#BE123C';
  const path1 = makeCurvePath(x1, y1, config.shape);
  const path2 = makeCurvePath(x2, y2, config.shape);

  const area2 = `${path2} L ${sx(x2)} ${sy(0)} L ${sx(0)} ${sy(0)} Z`;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(
            [
              { id: 'initial', label: 'Initial' },
              { id: 'both', label: 'Compare Both' },
              { id: 'new', label: 'After Change' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setView(btn.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === btn.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="h-0.5 w-4 bg-blue-700 inline-block" />
            {config.initialLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium" style={{ color: accentColor }}>
            <span className="h-0.5 w-4 inline-block" style={{ backgroundColor: accentColor }} />
            {config.newLabel}
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-2 sm:p-3 overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto min-w-[340px]"
          role="img"
          aria-label={`PPF Shift diagram comparing ${config.initialLabel} and ${config.newLabel}`}
        >
          <defs>
            <marker
              id={`arrow-${config.shiftType}`}
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M 0 0 L 8 4 L 0 8 z" fill={accentColor} />
            </marker>
          </defs>

          {/* Soft subtle grid */}
          {[0.25, 0.5, 0.75].map((g) => (
            <g key={g}>
              <line
                x1={sx(g)}
                y1={PAD.top}
                x2={sx(g)}
                y2={PAD.top + PH}
                stroke="#F1F5F9"
                strokeWidth="1"
              />
              <line
                x1={PAD.left}
                y1={sy(g)}
                x2={PAD.left + PW}
                y2={sy(g)}
                stroke="#F1F5F9"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Shaded new feasible set */}
          {(view === 'new' || view === 'both') && (
            <path
              d={area2}
              fill={accentColor}
              fillOpacity={view === 'new' ? '0.09' : '0.05'}
            />
          )}

          {/* Axes */}
          <line
            x1={PAD.left}
            y1={PAD.top + PH}
            x2={PAD.left + PW + 10}
            y2={PAD.top + PH}
            stroke="#0F172A"
            strokeWidth="1.5"
          />
          <line
            x1={PAD.left}
            y1={PAD.top - 10}
            x2={PAD.left}
            y2={PAD.top + PH}
            stroke="#0F172A"
            strokeWidth="1.5"
          />

          {/* Origin */}
          <text
            x={PAD.left - 12}
            y={PAD.top + PH + 16}
            className="fill-slate-600 font-mono text-[11px]"
          >
            O
          </text>

          {/* Axis Labels */}
          <text
            x={PAD.left + PW / 2}
            y={H - 12}
            textAnchor="middle"
            className="fill-slate-800 text-[12px] font-semibold"
          >
            {config.xLabel} (units)
          </text>
          <text
            x={18}
            y={PAD.top + PH / 2}
            textAnchor="middle"
            transform={`rotate(-90 18 ${PAD.top + PH / 2})`}
            className="fill-slate-800 text-[12px] font-semibold"
          >
            {config.yLabel} (units)
          </text>

          {/* Initial Curve */}
          <path
            d={path1}
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="2.5"
            strokeDasharray={view === 'both' ? '6 4' : undefined}
            opacity={view === 'new' ? 0.2 : 1}
          />

          {/* New Curve */}
          <path
            d={path2}
            fill="none"
            stroke={accentColor}
            strokeWidth="2.75"
            opacity={view === 'initial' ? 0.15 : 1}
          />

          {/* Intercept Labels */}
          {x1 === x2 ? (
            <>
              <circle cx={sx(x1)} cy={sy(0)} r="4" fill="#0F172A" />
              <text
                x={sx(x1)}
                y={sy(0) + 18}
                textAnchor="middle"
                className="fill-slate-800 font-mono text-[11px] font-semibold"
              >
                {config.xLabel[0]}₁ (Fixed)
              </text>
            </>
          ) : (
            <>
              <circle cx={sx(x1)} cy={sy(0)} r="3.5" fill="#1D4ED8" opacity={view === 'new' ? 0.3 : 1} />
              <text
                x={sx(x1)}
                y={sy(0) + 18}
                textAnchor="middle"
                className="fill-blue-700 font-mono text-[11px] font-semibold"
                opacity={view === 'new' ? 0.3 : 1}
              >
                {config.xLabel[0]}₁
              </text>
              {view !== 'initial' && (
                <>
                  <circle cx={sx(x2)} cy={sy(0)} r="4" fill={accentColor} />
                  <text
                    x={sx(x2)}
                    y={sy(0) + 18}
                    textAnchor="middle"
                    className="font-mono text-[11px] font-semibold"
                    fill={accentColor}
                  >
                    {config.xLabel[0]}₂
                  </text>
                </>
              )}
            </>
          )}

          {y1 === y2 ? (
            <>
              <circle cx={sx(0)} cy={sy(y1)} r="4" fill="#0F172A" />
              <text
                x={sx(0) - 10}
                y={sy(y1) + 4}
                textAnchor="end"
                className="fill-slate-800 font-mono text-[11px] font-semibold"
              >
                {config.yLabel[0]}₁
              </text>
            </>
          ) : (
            <>
              <circle cx={sx(0)} cy={sy(y1)} r="3.5" fill="#1D4ED8" opacity={view === 'new' ? 0.3 : 1} />
              <text
                x={sx(0) - 10}
                y={sy(y1) + 4}
                textAnchor="end"
                className="fill-blue-700 font-mono text-[11px] font-semibold"
                opacity={view === 'new' ? 0.3 : 1}
              >
                {config.yLabel[0]}₁
              </text>
              {view !== 'initial' && (
                <>
                  <circle cx={sx(0)} cy={sy(y2)} r="4" fill={accentColor} />
                  <text
                    x={sx(0) - 10}
                    y={sy(y2) + 4}
                    textAnchor="end"
                    className="font-mono text-[11px] font-semibold"
                    fill={accentColor}
                  >
                    {config.yLabel[0]}₂
                  </text>
                </>
              )}
            </>
          )}

          {/* Directional Shift Arrows */}
          {view === 'both' && config.shiftType === 'pivot-y-out' && (
            <line
              x1={sx(0.24)}
              y1={sy(0.54)}
              x2={sx(0.24)}
              y2={sy(0.76)}
              stroke={accentColor}
              strokeWidth="2"
              markerEnd={`url(#arrow-${config.shiftType})`}
            />
          )}
          {view === 'both' && config.shiftType === 'pivot-y-in' && (
            <line
              x1={sx(0.24)}
              y1={sy(0.76)}
              x2={sx(0.24)}
              y2={sy(0.51)}
              stroke={accentColor}
              strokeWidth="2"
              markerEnd={`url(#arrow-${config.shiftType})`}
            />
          )}
          {view === 'both' && config.shiftType === 'pivot-x-out' && (
            <line
              x1={sx(0.52)}
              y1={sy(0.28)}
              x2={sx(0.75)}
              y2={sy(0.28)}
              stroke={accentColor}
              strokeWidth="2"
              markerEnd={`url(#arrow-${config.shiftType})`}
            />
          )}
          {view === 'both' && config.shiftType === 'shift-out' && (
            <line
              x1={sx(0.32)}
              y1={sy(0.26)}
              x2={sx(0.46)}
              y2={sy(0.36)}
              stroke={accentColor}
              strokeWidth="2"
              markerEnd={`url(#arrow-${config.shiftType})`}
            />
          )}
          {view === 'both' && config.shiftType === 'shift-in' && (
            <line
              x1={sx(0.46)}
              y1={sy(0.36)}
              x2={sx(0.30)}
              y2={sy(0.24)}
              stroke={accentColor}
              strokeWidth="2"
              markerEnd={`url(#arrow-${config.shiftType})`}
            />
          )}

          {/* Curve tags */}
          <text
            x={sx(x1 * 0.44)}
            y={sy(y1 * 0.56) + (config.shiftType === 'shift-out' ? 22 : config.shiftType === 'shift-in' ? -14 : 0)}
            className="fill-blue-700 font-mono text-[11px] font-semibold"
            opacity={view === 'new' ? 0.2 : 1}
          >
            PPF₁
          </text>
          {view !== 'initial' && (
            <text
              x={sx(x2 * (config.shiftType === 'pivot-x-out' ? 0.85 : 0.42))}
              y={sy(y2 * (config.shiftType === 'pivot-y-out' ? 0.82 : config.shiftType === 'pivot-x-out' ? 0.48 : 0.58))}
              className="font-mono text-[11px] font-semibold"
              fill={accentColor}
            >
              PPF₂
            </text>
          )}
        </svg>
      </div>

      <p className="text-xs text-slate-500">{config.caption}</p>
    </div>
  );
}
