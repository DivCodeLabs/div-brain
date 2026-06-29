import type { ComponentType } from "react";
import {
  LayoutDashboard, TrendingUp, Users, Package, Workflow, PieChart,
  Search, Plus,
} from "lucide-react";

// ─── Shared sidebar ───────────────────────────────────────────────────────────

const NAV: [string, ComponentType<{ size?: number }>][] = [
  ["Dashboard",  LayoutDashboard],
  ["Sales",      TrendingUp],
  ["Customers",  Users],
  ["Products",   Package],
  ["Automation", Workflow],
  ["Reports",    PieChart],
];

interface MkSideProps { active?: string; }

export function MkSide({ active = "Dashboard" }: MkSideProps) {
  return (
    <aside className="mk-side">
      <div className="mk-side__brand">
        <svg viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="11" fill="url(#mk-brand-g)" />
          <defs>
            <linearGradient id="mk-brand-g" x1="0" y1="0" x2="22" y2="22">
              <stop stopColor="#62c4b0" /><stop offset="1" stopColor="#24bbe5" />
            </linearGradient>
          </defs>
          <text x="11" y="15" textAnchor="middle" fill="#04121a" fontSize="12" fontWeight="900">D</text>
        </svg>
        <b>DivCode</b>
      </div>
      <div className="mk-side__sec">Workspace</div>
      {NAV.map(([label, Icon]) => (
        <div key={label} className={`mk-nav${label === active ? " is-on" : ""}`}>
          <Icon size={14} />
          <span>{label}</span>
          {label === "Customers" && <span className="mk-nav__b">12</span>}
        </div>
      ))}
      <div className="mk-side__sp" />
      <div className="mk-side__user">
        <span className="mk-av" style={{ width: 26, height: 26, fontSize: 11, background: "linear-gradient(135deg,#62c4b0,#24bbe5)" }}>A</span>
        <div style={{ minWidth: 0 }}>
          <div className="mk-white" style={{ fontWeight: 800, fontSize: 11 }}>Ana Castro</div>
          <div className="mk-muted" style={{ fontSize: 9.5 }}>Admin</div>
        </div>
      </div>
    </aside>
  );
}

// ─── Shared topbar ────────────────────────────────────────────────────────────

interface MkTopProps { h: string; sub: string; action?: string; }

export function MkTop({ h, sub, action = "New" }: MkTopProps) {
  return (
    <div className="mk-top">
      <div>
        <div className="mk-top__h">{h}</div>
        <div className="mk-top__sub">{sub}</div>
      </div>
      <div className="mk-search"><Search size={12} /> Search…</div>
      <div className="mk-chip"><Plus size={12} strokeWidth={2.6} /> {action}</div>
    </div>
  );
}

// ─── Area chart (smooth) ──────────────────────────────────────────────────────

export function AreaChart() {
  const pts = [28, 34, 30, 44, 40, 56, 52, 66, 62, 78, 72, 88];
  const W = 320, H = 110, max = 100;
  const step = W / (pts.length - 1);
  const xy = pts.map((p, i) => [i * step, H - (p / max) * (H - 14) - 6] as [number, number]);
  const d = xy.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${d} L${W} ${H} L0 ${H} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="mk-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#24bbe5" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#24bbe5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mk-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#62c4b0" />
          <stop offset="100%" stopColor="#24bbe5" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="rgba(255,255,255,0.05)" />
      ))}
      <path d={area} fill="url(#mk-area)" />
      <path d={d} fill="none" stroke="url(#mk-line)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={xy[xy.length - 1][0]} cy={xy[xy.length - 1][1]} r="3.6" fill="#24bbe5" stroke="#0a0f17" strokeWidth="2" />
    </svg>
  );
}

// ─── Donut chart ──────────────────────────────────────────────────────────────

export function Donut() {
  const segs: [string, number][] = [["#62c4b0", 42], ["#24bbe5", 33], ["#548fcc", 25]];
  let off = 0;
  const R = 30, C = 2 * Math.PI * R;

  return (
    <svg viewBox="0 0 84 84">
      <circle cx="42" cy="42" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="11" />
      {segs.map(([color, val], i) => {
        const len = (val / 100) * C;
        const el = (
          <circle key={i} cx="42" cy="42" r={R} fill="none" stroke={color} strokeWidth="11"
            strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-off}
            transform="rotate(-90 42 42)" strokeLinecap="round" />
        );
        off += len;
        return el;
      })}
      <text x="42" y="40" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">$84k</text>
      <text x="42" y="52" textAnchor="middle" fill="#5e6f83" fontSize="7.5" fontWeight="700">THIS MONTH</text>
    </svg>
  );
}
