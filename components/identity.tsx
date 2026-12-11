import { site } from '@/lib/site';

// Investment & Asset Management identity (DESIGN.md "Identity"): an engraved statement on deep green.
// The mark is a ledger tick: ruled lines, a double total rule and a brass tick. The hero art is a
// security-print rosette (guilloche) with the scope as four allocation arcs, over a ledger strip.
// Decorative only: no figures, weights or returns are shown.

export function BrandMark({ className = 'brand-mark' }: { className?: string }) {
  return (
    <svg className={`${className} inv-mark`} viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="41" height="41" className="inv-mark-plate" />
      <rect x="5" y="5" width="34" height="34" className="inv-mark-inner" />
      <path d="M10 14h24M10 20h24M10 26h24" className="inv-mark-rule" />
      <path d="M10 31.5h24M10 34.5h24" className="inv-mark-total" />
      <path d="M28 8v28" className="inv-mark-rule" />
      <path d="M13 20.5l5 5 11-13" className="inv-mark-tick" />
    </svg>
  );
}

const R = 104;
const CX = 150;
const CY = 150;

function arc(start: number, end: number, r: number) {
  const a = ((start - 90) * Math.PI) / 180;
  const b = ((end - 90) * Math.PI) / 180;
  const x1 = (CX + r * Math.cos(a)).toFixed(1);
  const y1 = (CY + r * Math.sin(a)).toFixed(1);
  const x2 = (CX + r * Math.cos(b)).toFixed(1);
  const y2 = (CY + r * Math.sin(b)).toFixed(1);
  return `M${x1} ${y1} A${r} ${r} 0 ${end - start > 180 ? 1 : 0} 1 ${x2} ${y2}`;
}

export function HeroArt() {
  const scope = site.scope.slice(0, 4);
  const petals = Array.from({ length: 18 }, (_, index) => index * 10);
  return (
    <div className="inv-art" aria-hidden="true">
      <svg viewBox="0 0 520 380" role="presentation" focusable="false">
        <rect x="6" y="6" width="508" height="368" className="inv-frame" />
        <rect x="14" y="14" width="492" height="352" className="inv-frame-inner" />

        {/* Guilloche rosette: rotated ellipses, as on engraved certificates. */}
        <g className="inv-rosette">
          {petals.map((deg) => <ellipse key={deg} cx={CX} cy={CY} rx="84" ry="30" transform={`rotate(${deg} ${CX} ${CY})`} />)}
          {petals.map((deg) => <ellipse key={`s${deg}`} cx={CX} cy={CY} rx="52" ry="16" transform={`rotate(${deg + 5} ${CX} ${CY})`} />)}
        </g>
        <circle cx={CX} cy={CY} r="20" className="inv-hub" />
        {scope.map((label, index) => <path key={label} d={arc(index * 90 + 4, index * 90 + 86, R)} className={`inv-arc inv-arc-${index}`} />)}
        <circle cx={CX} cy={CY} r={R + 12} className="inv-ring" />

        {/* Legend: the scope as allocation lines, with leader rules. */}
        {scope.map((label, index) => (
          <g key={label} transform={`translate(296 ${64 + index * 46})`}>
            <rect width="14" height="14" className={`inv-key inv-key-${index}`} />
            <text x="24" y="12" className="inv-text">{label}</text>
            <path d="M24 24 H200" className="inv-leader" />
          </g>
        ))}

        {/* Ledger strip: thesis, risk, governance, operations under a double total rule. */}
        <path d="M30 296 H490" className="inv-rule" />
        <path d="M30 300 H490" className="inv-rule" />
        {['THESIS', 'RISK', 'GOVERNANCE', 'OPERATIONS'].map((label, index) => (
          <g key={label} transform={`translate(${30 + index * 116} 312)`}>
            <path d="M0 0 V40" className={index ? 'inv-leader' : 'inv-none'} />
            <text x={index ? 12 : 0} y="18" className="inv-mono">{label}</text>
            <path d={`M${index ? 12 : 0} 30 l6 6 12 -14`} className="inv-tick" />
          </g>
        ))}
      </svg>
    </div>
  );
}
