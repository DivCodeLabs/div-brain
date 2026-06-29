import { MkSide, MkTop } from "./shared";

const ROWS: [string, string, string, "ok" | "info" | "warn", string][] = [
  ["Velora Retail",   "mariana@velora.co",    "Customer", "ok",   "$24.8k"],
  ["Northwind Labs",  "daniel@northwind.io",  "Lead",     "info", "$12.1k"],
  ["Lumen Studio",   "sofia@lumen.com",       "Customer", "ok",   "$31.5k"],
  ["Cobalt Group",   "tomas@cobalt.co",       "Trial",    "warn", "$3.4k"],
  ["Marea Inc.",     "lucia@marea.io",         "Customer", "ok",   "$18.9k"],
];

const GRADS = [
  "#62c4b0,#24bbe5", "#24bbe5,#548fcc", "#548fcc,#62c4b0",
  "#62c4b0,#548fcc", "#24bbe5,#62c4b0",
];

const WIDTHS = [78, 40, 92, 24, 64];

export function MockCRM() {
  return (
    <div className="mk mk-app">
      <MkSide active="Customers" />
      <div className="mk-main">
        <MkTop h="Customers" sub="1,206 relationships · 12 need follow-up" action="Add" />
        <div className="mk-body">
          <div className="mk-panel" style={{ flex: 1 }}>
            <table className="mk-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Stage</th>
                  <th>Pipeline</th>
                  <th style={{ textAlign: "right" }}>Value</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([name, email, stage, status, value], i) => (
                  <tr key={i}>
                    <td>
                      <div className="mk-cell-u">
                        <span className="mk-av" style={{ width: 26, height: 26, fontSize: 10.5, background: `linear-gradient(135deg,${GRADS[i]})` }}>
                          {name[0]}
                        </span>
                        <div><b>{name}</b><div><span>{email}</span></div></div>
                      </div>
                    </td>
                    <td><span className={`mk-pill mk-pill--${status}`}>{stage}</span></td>
                    <td>
                      <div className="mk-prog">
                        <i style={{ width: `${WIDTHS[i]}%` }} />
                      </div>
                    </td>
                    <td style={{ textAlign: "right" }} className="mk-white"><b>{value}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
