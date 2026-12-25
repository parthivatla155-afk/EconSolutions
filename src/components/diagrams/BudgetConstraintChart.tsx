import { useState } from 'react';
import type { BudgetDiagram } from '../../types/quiz';

interface Props {
  config: BudgetDiagram;
}

const W = 580;
const H = 370;
const PAD = { top: 28, right: 34, bottom: 58, left: 72 };
const PW = W - PAD.left - PAD.right;
const PH = H - PAD.top - PAD.bottom;

function getNiceTicks(max: number, count = 5): number[] {
  const rawStep = max / count;
  const pow = Math.pow(10, Math.floor(Math.log10(Math.max(1, rawStep))));
  const normalized = rawStep / pow;
  let step = pow;
  if (normalized > 5) step = 10 * pow;
  else if (normalized > 2) step = 5 * pow;
  else if (normalized > 1) step = 2 * pow;
  const ticks: number[] = [];
  for (let v = 0; v <= max; v += step) {
    ticks.push(Math.round(v * 100) / 100);
  }
  return ticks;
}

export function BudgetConstraintChart({ config }: Props) {
  const [view, setView] = useState<'both' | 'initial' | 'new'>('both');

  const x1 = config.incomeInitial / config.pxInitial;
  const y1 = config.incomeInitial / config.pyInitial;
  const x2 = config.incomeNew / config.pxNew;
  const y2 = config.incomeNew / config.pyNew;

  const sx = (x: number) => PAD.left + (x / config.xMax) * PW;
  const sy = (y: number) => PAD.top + PH - (y / config.yMax) * PH;

  const xTicks = getNiceTicks(config.xMax, 5);
  const yTicks = getNiceTicks(config.yMax, 5);

  const area2 = `M ${sx(0)} ${sy(0)} L ${sx(0)} ${sy(y2)} L ${sx(x2)} ${sy(0)} Z`;
  const isExpansion = x2 * y2 >= x1 * y1;
  const newColor = config.intersection ? '#047857' : isExpansion ? '#047857' : '#BE123C';

  const slope1 = -(config.pxInitial / config.pyInitial);
  const slope2 = -(config.pxNew / config.pyNew);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(
            [
              { id: 'initial', label: 'Initial (BC₁)' },
              { id: 'both', label: 'Compare Both' },
              { id: 'new', label: 'New (BC₂)' },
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

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums">
          <span className="text-blue-700">BC₁ slope = {slope1.toFixed(2)}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span style={{ color: newColor }}>BC₂ slope = {slope2.toFixed(2)}</span>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-2 sm:p-3 overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto min-w-[340px]"
          role="img"
          aria-label={`Budget constraint chart with ${config.xLabel} on horizontal axis and ${config.yLabel} on vertical axis`}
        >
          <defs>
            <marker
              id={`bc-arrow-${config.xLabel}`}
              markerWidth="7"
              markerHeight="7"
              refX="5"
              refY="3.5"
              orient="auto"
            >
              <path d="M 0 0 L 7 3.5 L 0 7 z" fill={newColor} />
            </marker>
          </defs>

          {/* Grid */}
          {xTicks.map((t) => (
            <line
              key={`bgx-${t}`}
              x1={sx(t)}
              y1={PAD.top}
              x2={sx(t)}
              y2={PAD.top + PH}
              stroke="#E2E8F0"
              strokeDasharray={t === 0 ? undefined : '3 3'}
            />
          ))}
          {yTicks.map((t) => (
            <line
              key={`bgy-${t}`}
              x1={PAD.left}
              y1={sy(t)}
              x2={PAD.left + PW}
              y2={sy(t)}
              stroke="#E2E8F0"
              strokeDasharray={t === 0 ? undefined : '3 3'}
            />
          ))}

          {/* Shaded new feasible set */}
          {view !== 'initial' && (
            <path d={area2} fill={newColor} fillOpacity={view === 'new' ? '0.09' : '0.05'} />
          )}

          {/* Axes */}
          <line x1={PAD.left} y1={PAD.top + PH} x2={PAD.left + PW + 6} y2={PAD.top + PH} stroke="#0F172A" strokeWidth="1.5" />
          <line x1={PAD.left} y1={PAD.top - 6} x2={PAD.left} y2={PAD.top + PH} stroke="#0F172A" strokeWidth="1.5" />

          {/* Ticks */}
          {xTicks.map((t) => (
            <text
              key={`btx-${t}`}
              x={sx(t)}
              y={PAD.top + PH + 18}
              textAnchor="middle"
              className="fill-slate-600 font-mono text-[11px] tabular-nums"
            >
              {t}
            </text>
          ))}
          {yTicks.map((t) => (
            <text
              key={`bty-${t}`}
              x={PAD.left - 10}
              y={sy(t) + 4}
              textAnchor="end"
              className="fill-slate-600 font-mono text-[11px] tabular-nums"
            >
              {t}
            </text>
          ))}

          {/* Axis Labels */}
          <text x={PAD.left + PW / 2} y={H - 12} textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold">
            {config.xLabel} ({config.xUnit})
          </text>
          <text
            x={18}
            y={PAD.top + PH / 2}
            textAnchor="middle"
            transform={`rotate(-90 18 ${PAD.top + PH / 2})`}
            className="fill-slate-800 text-[12px] font-semibold"
          >
            {config.yLabel} ({config.yUnit})
          </text>

          {/* BC1 line */}
          <line
            x1={sx(0)}
            y1={sy(y1)}
            x2={sx(x1)}
            y2={sy(0)}
            stroke="#1D4ED8"
            strokeWidth="2.5"
            strokeDasharray={view === 'both' ? '6 4' : undefined}
            opacity={view === 'new' ? 0.2 : 1}
          />

          {/* BC2 line */}
          <line
            x1={sx(0)}
            y1={sy(y2)}
            x2={sx(x2)}
            y2={sy(0)}
            stroke={newColor}
            strokeWidth="2.75"
            opacity={view === 'initial' ? 0.15 : 1}
          />

          {/* Intercept markers */}
          <circle cx={sx(0)} cy={sy(y1)} r="4.5" fill="#1D4ED8" opacity={view === 'new' ? 0.25 : 1} />
          <circle cx={sx(x1)} cy={sy(0)} r="4.5" fill="#1D4ED8" opacity={view === 'new' ? 0.25 : 1} />

          {view !== 'initial' && (
            <>
              <circle cx={sx(0)} cy={sy(y2)} r="5" fill={newColor} stroke="#fff" strokeWidth="1.5" />
              <circle cx={sx(x2)} cy={sy(0)} r="5" fill={newColor} stroke="#fff" strokeWidth="1.5" />
            </>
          )}

          {/* Intercept labels */}
          <text
            x={sx(0) + 10}
            y={sy(y1) + (y2 > y1 ? 14 : -8)}
            className="fill-blue-700 font-mono text-[11px] font-semibold"
            opacity={view === 'new' ? 0.25 : 1}
          >
            (0, {y1})
          </text>
          {x1 !== x2 ? (
            <text
              x={sx(x1)}
              y={sy(0) - 10}
              textAnchor="middle"
              className="fill-blue-700 font-mono text-[11px] font-semibold"
              opacity={view === 'new' ? 0.25 : 1}
            >
              ({x1}, 0)
            </text>
          ) : (
            <text
              x={sx(x1) - 4}
              y={sy(0) - 12}
              textAnchor="end"
              className="fill-slate-800 font-mono text-[11px] font-semibold"
            >
              Fixed ({x1}, 0)
            </text>
          )}

          {view !== 'initial' && (
            <>
              {y1 !== y2 && (
                <text
                  x={sx(0) + 10}
                  y={sy(y2) + (y2 > y1 ? -8 : 14)}
                  className="font-mono text-[11px] font-semibold"
                  fill={newColor}
                >
                  (0, {y2})
                </text>
              )}
              {x1 !== x2 && (
                <text
                  x={sx(x2)}
                  y={sy(0) - 10}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-semibold"
                  fill={newColor}
                >
                  ({x2}, 0)
                </text>
              )}
            </>
          )}

          {/* Optional Crossover Point (Q2.15) */}
          {config.intersection && view === 'both' && (
            <g>
              <line
                x1={sx(config.intersection.x)}
                y1={sy(config.intersection.y)}
                x2={sx(config.intersection.x)}
                y2={sy(0)}
                stroke="#0F172A"
                strokeDasharray="3 3"
              />
              <line
                x1={sx(0)}
                y1={sy(config.intersection.y)}
                x2={sx(config.intersection.x)}
                y2={sy(config.intersection.y)}
                stroke="#0F172A"
                strokeDasharray="3 3"
              />
              <circle
                cx={sx(config.intersection.x)}
                cy={sy(config.intersection.y)}
                r="6"
                fill="#0F172A"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x={sx(config.intersection.x) + 10}
                y={sy(config.intersection.y) - 10}
                className="fill-slate-900 font-mono text-[11.5px] font-semibold"
              >
                {config.intersection.label}
              </text>
            </g>
          )}
        </svg>
      </div>

      <p className="text-xs text-slate-500">{config.caption}</p>
    </div>
  );
}
