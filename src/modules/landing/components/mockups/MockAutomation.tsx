import { ShoppingCart, PackageCheck, Mail, Sparkles, MessageSquare, ArrowUp } from "lucide-react";
import { MkSide, MkTop } from "./shared";

export function MockAutomation() {
  return (
    <div className="mk mk-app">
      <MkSide active="Automation" />
      <div className="mk-main">
        <MkTop h="Automation" sub="8 active flows · 12,480 runs this month" action="New flow" />
        <div className="mk-body">
          <div className="mk-row" style={{ gridTemplateColumns: "1.25fr 1fr" }}>
            <div className="mk-panel">
              <div className="mk-panel__h">
                <div className="mk-panel__t">New order → fulfillment</div>
                <span className="mk-pill mk-pill--ok">Active</span>
              </div>
              <div className="mk-flow mk-flow--v" style={{ marginTop: 4 }}>
                <div className="mk-node">
                  <span className="mk-node__ic" style={{ background: "rgba(36,187,229,0.16)", color: "#4fc7e8" }}>
                    <ShoppingCart size={15} />
                  </span>
                  <div>
                    <div className="mk-node__t">Order placed</div>
                    <div className="mk-node__s">Trigger</div>
                  </div>
                </div>
                <div className="mk-conn--v" />
                <div className="mk-node">
                  <span className="mk-node__ic" style={{ background: "rgba(98,196,176,0.16)", color: "#62c4b0" }}>
                    <PackageCheck size={15} />
                  </span>
                  <div>
                    <div className="mk-node__t">Reserve stock</div>
                    <div className="mk-node__s">Inventory</div>
                  </div>
                </div>
                <div className="mk-conn--v" />
                <div className="mk-node">
                  <span className="mk-node__ic" style={{ background: "rgba(84,143,204,0.16)", color: "#7facde" }}>
                    <Mail size={15} />
                  </span>
                  <div>
                    <div className="mk-node__t">Notify customer</div>
                    <div className="mk-node__s">Email + SMS</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Inline AI panel */}
            <div className="mk-panel mk-ai">
              <div className="mk-ai__head">
                <span className="mk-ai__orb"><Sparkles size={16} /></span>
                <div>
                  <div className="mk-ai__name">DivCode AI</div>
                  <div className="mk-ai__stat">Analyzing your data</div>
                </div>
              </div>
              <div className="mk-bub mk-bub--me">How did sales perform last week?</div>
              <div className="mk-bub mk-bub--ai">
                Revenue rose <b className="mk-white">18%</b> week-over-week, led by <b className="mk-white">Aurora Headset</b>. Tide Mouse is low on stock — want me to draft a reorder?
              </div>
              <div className="mk-ai__sugg">
                <span>Draft reorder</span>
                <span>Top customers</span>
                <span>Forecast</span>
              </div>
              <div className="mk-ai__bar">
                <MessageSquare size={13} /> Ask anything about your business…
                <span className="mk-send"><ArrowUp size={13} strokeWidth={2.6} /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
