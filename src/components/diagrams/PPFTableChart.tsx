import { useState } from 'react';
import type { PPFTableDiagram } from '../../types/quiz';

interface Props {
  config: PPFTableDiagram;
}

const W = 580;
const H = 370;
const PAD = { top: 28, right: 34, bottom: 58, left: 72 };
const PW = W - PAD.left - PAD.right;
const PH = H - PAD.top - PAD.bottom;

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
  if (coords.length === 2) {
    return `M ${coords[0].x} ${coords[0].y} L ${coords[1].x} ${coords[1].y}`;
  }
  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[Math.max(0, i - 1)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(coords.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function getNiceTicks(max: number, count = 5): number[] {
  const rawStep = max / count;
  const pow = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const normalized = rawStep / pow;
  let step = pow;
  if (normalized > 5) step = 10 * pow;
  else if (normalized > 2) step = 5 * pow;
  else if (normalized > 1) step = 2 * pow;

  const ticks: number[] = [];
  for (let v = 0; v <= max; v += step) {
    ticks.push(Math.round(v));
  }
  return ticks;
}

export function PPFTableChart({ config }: Props) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hoverTest, setHoverTest] = useState(false);

  const sx = (x: number) => PAD.left + (x / config.xMax) * PW;
  const sy = (y: number) => PAD.top + PH - (y / config.yMax) * PH;

  const sortedPoints = [...config.points].sort((a, b) => a.x - b.x);
  const svgCoords = sortedPoints.map((p) => ({ x: sx(p.x), y: sy(p.y) }));

  const curvePath =
    config.shape === 'linear'
      ? `M ${svgCoords.map((c) => `${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' L ')}`
      : buildSmoothPath(svgCoords);

  const areaPath = `${curvePath} L ${svgCoords[svgCoords.length - 1].x.toFixed(1)} ${sy(0).toFixed(1)} L ${svgCoords[0].x.toFixed(1)} ${sy(0).toFixed(1)} Z`;

  const xTicks = getNiceTicks(config.xMax, 5);
  const yTicks = getNiceTicks(config.yMax, 5);

  const activePoint = hoveredIdx !== null ? sortedPoints[hoveredIdx] : null;
  const prevPoint =
    hoveredIdx !== null && hoveredIdx > 0 ? sortedPoints[hoveredIdx - 1] : null;

  const testPt = config.testPoint;
  const testColor =
    testPt?.status === 'infeasible' ? '#BE123C' : '#047857';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="h-0.5 w-4 bg-blue-700 inline-block" />
            PPF ({config.shape === 'linear' ? 'Linear' : 'Concave'})
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="h-2.5 w-2.5 bg-blue-100 border border-blue-200 inline-block" />
            Feasible Region
          </span>
          {testPt && (
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium" style={{ color: testColor }}>
              <span
                className="h-2.5 w-2.5 rounded-full inline-block"
                style={{ backgroundColor: testColor }}
              />
              Point {testPt.label} ({testPt.status === 'infeasible' ? 'Infeasible' : 'Feasible & Efficient'})
            </span>
          )}
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {hoverTest && testPt
            ? `${testPt.label}(${testPt.x.toLocaleString()}, ${testPt.y.toLocaleString()}) — ${testPt.note}`
            : activePoint
            ? `${activePoint.label}(${activePoint.x.toLocaleString()} ${config.xUnit}, ${activePoint.y.toLocaleString()} ${config.yUnit})${
                prevPoint && activePoint.x !== prevPoint.x
                  ? ` · OC = ${(Math.abs(activePoint.y - prevPoint.y) / Math.abs(activePoint.x - prevPoint.x)).toFixed(2)} ${config.yLabel}/${config.xLabel}`
                  : ''
              }`
            : 'Hover a point to inspect coordinates'}
        </span>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-2 sm:p-3 overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto min-w-[340px]"
          role="img"
          aria-label={`Production Possibilities Frontier with ${config.yLabel} on vertical axis and ${config.xLabel} on horizontal axis`}
        >
          {/* Grid */}
          {xTicks.map((t) => (
            <line
              key={`gx-${t}`}
              x1={sx(t)}
              y1={PAD.top}
              x2={sx(t)}
              y2={PAD.top + PH}
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray={t === 0 ? undefined : '3 3'}
            />
          ))}
          {yTicks.map((t) => (
            <line
              key={`gy-${t}`}
              x1={PAD.left}
              y1={sy(t)}
              x2={PAD.left + PW}
              y2={sy(t)}
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray={t === 0 ? undefined : '3 3'}
            />
          ))}

          {/* Feasible Shaded Region */}
          <path d={areaPath} fill="#DBEAFE" fillOpacity="0.45" />

          {/* Axes */}
          <line
            x1={PAD.left}
            y1={PAD.top + PH}
            x2={PAD.left + PW + 6}
            y2={PAD.top + PH}
            stroke="#0F172A"
            strokeWidth="1.5"
          />
          <line
            x1={PAD.left}
            y1={PAD.top - 6}
            x2={PAD.left}
            y2={PAD.top + PH}
            stroke="#0F172A"
            strokeWidth="1.5"
          />

          {/* Tick Labels */}
          {xTicks.map((t) => (
            <text
              key={`tx-${t}`}
              x={sx(t)}
              y={PAD.top + PH + 18}
              textAnchor="middle"
              className="fill-slate-600 font-mono text-[11px] tabular-nums"
            >
              {t.toLocaleString()}
            </text>
          ))}
          {yTicks.map((t) => (
            <text
              key={`ty-${t}`}
              x={PAD.left - 10}
              y={sy(t) + 4}
              textAnchor="end"
              className="fill-slate-600 font-mono text-[11px] tabular-nums"
            >
              {t.toLocaleString()}
            </text>
          ))}

          {/* Axis Titles */}
          <text
            x={PAD.left + PW / 2}
            y={H - 12}
            textAnchor="middle"
            className="fill-slate-800 text-[12px] font-semibold"
          >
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

          {/* Guide lines for hovered point */}
          {activePoint && (
            <g>
              <line
                x1={sx(activePoint.x)}
                y1={sy(activePoint.y)}
                x2={sx(activePoint.x)}
                y2={sy(0)}
                stroke="#1D4ED8"
                strokeWidth="1"
                strokeDasharray="4 3"
                opacity="0.7"
              />
              <line
                x1={sx(0)}
                y1={sy(activePoint.y)}
                x2={sx(activePoint.x)}
                y2={sy(activePoint.y)}
                stroke="#1D4ED8"
                strokeWidth="1"
                strokeDasharray="4 3"
                opacity="0.7"
              />
            </g>
          )}

          {/* PPF Curve */}
          <path
            d={curvePath}
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Guide lines for Test Point */}
          {testPt && (
            <g>
              <line
                x1={sx(testPt.x)}
                y1={sy(testPt.y)}
                x2={sx(testPt.x)}
                y2={sy(0)}
                stroke={testColor}
                strokeWidth="1.25"
                strokeDasharray="4 3"
                opacity="0.8"
              />
              <line
                x1={sx(0)}
                y1={sy(testPt.y)}
                x2={sx(testPt.x)}
                y2={sy(testPt.y)}
                stroke={testColor}
                strokeWidth="1.25"
                strokeDasharray="4 3"
                opacity="0.8"
              />
            </g>
          )}

          {/* Plot Points */}
          {sortedPoints.map((pt, idx) => {
            const cx = sx(pt.x);
            const cy = sy(pt.y);
            const isHovered = hoveredIdx === idx;
            const labelDx = pt.x === 0 ? 12 : pt.y === 0 ? 0 : 9;
            const labelDy = pt.y === 0 ? -10 : -9;
            return (
              <g
                key={pt.label}
                className="cursor-pointer"
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setHoverTest(false);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <circle cx={cx} cy={cy} r="13" fill="transparent" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 6 : 4.5}
                  fill={isHovered ? '#1D4ED8' : '#FFFFFF'}
                  stroke="#1D4ED8"
                  strokeWidth="2.2"
                />
                <text
                  x={cx + labelDx}
                  y={cy + labelDy}
                  textAnchor={pt.y === 0 ? 'middle' : 'start'}
                  className="fill-slate-900 font-mono text-[11px] font-semibold"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

          {/* Test Point Marker */}
          {testPt && (
            <g
              className="cursor-pointer"
              onMouseEnter={() => {
                setHoverTest(true);
                setHoveredIdx(null);
              }}
              onMouseLeave={() => setHoverTest(false)}
            >
              <circle
                cx={sx(testPt.x)}
                cy={sy(testPt.y)}
                r={hoverTest ? 11 : 9}
                fill={testColor}
                fillOpacity="0.16"
              />
              <circle
                cx={sx(testPt.x)}
                cy={sy(testPt.y)}
                r={hoverTest ? 6.5 : 5.5}
                fill={testColor}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x={sx(testPt.x) + (testPt.x > config.xMax * 0.78 ? -10 : 12)}
                y={sy(testPt.y) - 10}
                textAnchor={testPt.x > config.xMax * 0.78 ? 'end' : 'start'}
                className="font-mono text-[11.5px] font-semibold"
                fill={testColor}
              >
                {testPt.label} ({testPt.x}, {testPt.y})
              </text>
            </g>
          )}
        </svg>
      </div>

      <p className="text-xs text-slate-500">{config.caption}</p>
    </div>
  );
}
