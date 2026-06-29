import type { LucideIcon } from "lucide-react";
import { DollarSign, ShoppingCart, Users, Activity, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { MkSide, AreaChart, Donut } from "./shared";

export function MockDashboard() {
  const stats: [LucideIcon, string, string, string, boolean][] = [
    [DollarSign, "Revenue", "$128.4k", "+18.2%", true],
    [ShoppingCart, "Sales", "2,847", "+9.4%", true],
    [Users, "Customers", "1,206", "+12%", true],
    [Activity, "Conversion", "4.6%", "-0.3%", false],
  ];

  return (
    <div className="mk mk-app">
      <MkSide active="Dashboard" />
      <div className="mk-main">
       
        <div className="mk-body">
          <div className="mk-stats">
            {stats.map(([Icon, label, value, delta, up]) => (
              <div className="mk-stat" key={label}>
                <div className="mk-stat__l"><Icon size={12} /> {label}</div>
                <div className="mk-stat__v">{value}</div>
                <div className={`mk-stat__d ${up ? "mk-up" : "mk-down"}`}>
                  {up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />} {delta}
                </div>
              </div>
            ))}
          </div>
          <div className="mk-row">
            <div className="mk-panel">
              <div className="mk-panel__h">
                <div>
                  <div className="mk-panel__t">Revenue</div>
                  <div className="mk-panel__m">Last 12 months</div>
                </div>
                <div className="mk-tabs">
                  <span className="mk-tab">W</span>
                  <span className="mk-tab">M</span>
                  <span className="mk-tab is-on">Y</span>
                </div>
              </div>
              <div className="mk-chart"><AreaChart /></div>
            </div>
            <div className="mk-panel">
              <div className="mk-panel__h"><div className="mk-panel__t">Revenue mix</div></div>
              <div className="mk-donut">
                <Donut />
                <div className="mk-leg">
                  <div className="mk-leg__i"><span className="mk-leg__d" style={{ background: "#62c4b0" }} /> Products <b className="mk-leg__v">42%</b></div>
                  <div className="mk-leg__i"><span className="mk-leg__d" style={{ background: "#24bbe5" }} /> Services <b className="mk-leg__v">33%</b></div>
                  <div className="mk-leg__i"><span className="mk-leg__d" style={{ background: "#548fcc" }} /> Other <b className="mk-leg__v">25%</b></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
