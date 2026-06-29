import { TrendingUp, Bell, ArrowUpRight, TriangleAlert, CheckCircle } from "lucide-react";

export function MiniMetric() {
  return (
    <div className="mk mk-mini">
      <div className="mk-mini__h">
        <span className="mk-mini__ic" style={{ background: "rgba(98,196,176,0.16)", color: "#62c4b0" }}>
          <TrendingUp size={15} />
        </span>
        <div>
          <div className="mk-mini__t">Revenue</div>
          <div className="mk-mini__s">Today</div>
        </div>
      </div>
      <div className="mk-white" style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em" }}>$12,480</div>
      <div className="mk-up" style={{ fontSize: 11, fontWeight: 800, marginTop: 3, display: "flex", alignItems: "center", gap: 3 }}>
        <ArrowUpRight size={12} /> +18.2% vs yesterday
      </div>
      <div className="mk-bars" style={{ minHeight: 40, marginTop: 10 }}>
        {[40, 55, 48, 70, 62, 85, 78].map((h, i) => (
          <div key={i} className={`mk-bar${i === 5 ? " is-hi" : ""}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

export function MiniNotif() {
  return (
    <div className="mk mk-mini" style={{ width: 250 }}>
      <div className="mk-mini__h" style={{ marginBottom: 8 }}>
        <span className="mk-mini__ic" style={{ background: "rgba(36,187,229,0.16)", color: "#4fc7e8" }}>
          <Bell size={15} />
        </span>
        <div>
          <div className="mk-mini__t">Smart alerts</div>
          <div className="mk-mini__s">3 new</div>
        </div>
      </div>
      <div className="mk-feed">
        <div className="mk-note">
          <span className="mk-note__ic" style={{ background: "rgba(224,165,42,0.16)", color: "#e7be63" }}>
            <TriangleAlert size={13} />
          </span>
          <div>
            <div className="mk-note__t"><b>Tide Mouse</b> is low on stock</div>
            <div className="mk-note__time">2 min ago</div>
          </div>
          <span className="mk-note__dot" />
        </div>
        <div className="mk-note">
          <span className="mk-note__ic" style={{ background: "rgba(20,178,140,0.16)", color: "#4fd1ad" }}>
            <CheckCircle size={13} />
          </span>
          <div>
            <div className="mk-note__t">Invoice <b>#1043</b> was paid</div>
            <div className="mk-note__time">14 min ago</div>
          </div>
        </div>
      </div>
    </div>
  );
}
