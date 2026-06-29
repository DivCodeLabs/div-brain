import type { LucideIcon } from "lucide-react";
import { Boxes, TriangleAlert, DollarSign } from "lucide-react";
import { MkSide, MkTop } from "./shared";

interface InventoryRow { name: string; sku: string; status: string; kind: "ok" | "warn" | "off"; pct: number; sold: string; }
const ROWS: InventoryRow[] = [
  { name: "Aurora Headset",  sku: "SKU-2204", status: "In stock",     kind: "ok",   pct: 82, sold: "1,240" },
  { name: "Nimbus Keyboard", sku: "SKU-1180", status: "In stock",     kind: "ok",   pct: 64, sold: "860"   },
  { name: "Tide Mouse",      sku: "SKU-3390", status: "Low stock",    kind: "warn", pct: 18, sold: "120"   },
  { name: "Coral Stand",     sku: "SKU-4420", status: "In stock",     kind: "ok",   pct: 73, sold: "540"   },
  { name: "Reef Cable",      sku: "SKU-5510", status: "Out of stock", kind: "off",  pct: 0,  sold: "0"     },
];

const STOCK_COLOR: Record<"ok" | "warn" | "off", string> = {
  ok:   "linear-gradient(90deg,#62c4b0,#24bbe5)",
  warn: "linear-gradient(90deg,#e0a52a,#e7be63)",
  off:  "#e5484d",
};

interface StatEntry { Icon: LucideIcon; label: string; value: string; }
const STAT_ENTRIES: StatEntry[] = [
  { Icon: Boxes,         label: "Total SKUs",  value: "312"    },
  { Icon: TriangleAlert, label: "Low stock",   value: "3"      },
  { Icon: DollarSign,    label: "Stock value", value: "$92.4k" },
];

export function MockInventory() {
  return (
    <div className="mk mk-app">
      <MkSide active="Products" />
      <div className="mk-main">
        <MkTop h="Products & Inventory" sub="312 SKUs · 3 below reorder point" action="Add" />
        <div className="mk-body">
          <div className="mk-stats" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            {STAT_ENTRIES.map(({ Icon, label, value }) => (
              <div className="mk-stat" key={label}>
                <div className="mk-stat__l"><Icon size={12} /> {label}</div>
                <div className="mk-stat__v">{value}</div>
              </div>
            ))}
          </div>
          <div className="mk-panel" style={{ flex: 1 }}>
            <table className="mk-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Status</th>
                  <th>Stock</th>
                  <th style={{ textAlign: "right" }}>Sold</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(({ name, sku, status, kind, pct, sold }, i) => (
                  <tr key={i}>
                    <td>
                      <div className="mk-cell-u">
                        <div><b>{name}</b><div><span>{sku}</span></div></div>
                      </div>
                    </td>
                    <td><span className={`mk-pill mk-pill--${kind}`}>{status}</span></td>
                    <td>
                      <div className="mk-prog">
                        <i style={{ width: `${pct}%`, background: STOCK_COLOR[kind] }} />
                      </div>
                    </td>
                    <td style={{ textAlign: "right" }} className="mk-white"><b>{sold}</b></td>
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
