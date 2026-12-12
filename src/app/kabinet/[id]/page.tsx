"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, ExternalLink, Pencil } from "lucide-react";
import { CabinetShell } from "@/components/cabinet";
import { Badge, Progress } from "@/components/ui";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";

const visits = [20, 28, 24, 36, 32, 40, 38, 52, 48, 60, 55, 70, 64, 80, 76, 90, 84, 96, 88, 110, 102, 120, 114, 130, 124, 140, 150, 146, 160, 172];

export default function SiteOverview() {
  const params = useParams<{ id: string }>();
  const { sites, orders } = useApp();
  const site = sites.find((item) => item.id === params.id) ?? sites[0];
  const max = Math.max(...visits);
  return (
    <CabinetShell>
      <div className="px-8 py-6">
        <div className="text-[13px] text-muted">
          <Link href="/kabinet" className="hover:text-ink">Saytlarim</Link>
          <span> / {site.name}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm">
          <div className="grid size-12 place-items-center rounded-xl bg-ink text-sm font-bold text-white">{site.name.slice(0, 1)}</div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-ink">{site.name}</h1>
              <Badge tone={site.status === "published" ? "green" : "gray"} dot>{site.status === "published" ? "Chop etilgan" : "Qoralama"}</Badge>
            </div>
            <a className="text-sm text-primary" href={`/s/${site.slug}`}>{site.slug}.saytstudio.uz</a>
          </div>
          <Link href={`/s/${site.slug}`} className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-line px-3 text-sm font-medium">
            <ExternalLink className="size-4" /> Saytni ochish
          </Link>
          <Link href="/studio" className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-primary px-3 text-sm font-semibold text-white">
            <Pencil className="size-4" /> Tahrirlash
          </Link>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {[
            ["Bugungi buyurtmalar", "12", "+18%", "green"],
            ["Tashriflar (7 kun)", "2 840", "+12%", "green"],
            ["Daromad (oy)", som(24750000), "+9%", "green"],
            ["Yangi mijozlar", "146", "−3%", "red"],
          ].map(([label, value, trend, tone]) => (
            <article key={label} className="rounded-2xl border border-line bg-white p-4 shadow-sm">
              <div className="text-[13px] text-muted">{label}</div>
              <div className="mt-1 text-[26px] font-semibold tracking-tight text-ink">{value}</div>
              <span className={`text-xs font-medium ${tone === "green" ? "text-success" : "text-danger"}`}>{trend}</span>
            </article>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
          <section className="rounded-2xl border border-line bg-white p-4 shadow-sm">
            <div className="mb-3 font-semibold text-ink">Tashriflar · 30 kun</div>
            <svg viewBox="0 0 600 180" className="h-44 w-full">
              <polyline
                fill="none"
                stroke="#0060FF"
                strokeWidth="2.5"
                points={visits.map((value, index) => `${(index / (visits.length - 1)) * 580 + 10},${170 - (value / max) * 150}`).join(" ")}
              />
            </svg>
          </section>
          <section className="rounded-2xl border border-line bg-white p-4 shadow-sm">
            <div className="font-semibold text-ink">Saytni to&apos;liq qiling</div>
            <div className="mt-2 text-sm text-muted">75%</div>
            <Progress value={75} className="mt-2" />
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-ink"><Check className="size-4 text-success" /> Logo</li>
              <li className="text-body">Mahsulotlar 3/10</li>
              <li><Link href="/studio/domen" className="text-primary">Domen ulash</Link></li>
              <li><Link href="/kabinet/telegram" className="text-primary">Telegram ulash</Link></li>
            </ul>
          </section>
        </div>

        <section className="mt-4 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
          <div className="px-4 py-3 font-semibold text-ink">Oxirgi buyurtmalar</div>
          <table className="w-full text-sm">
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="border-t border-line">
                  <td className="px-4 py-3 font-medium text-ink">#{order.number}</td>
                  <td>{order.customer}</td>
                  <td>{som(order.total)}</td>
                  <td><Badge tone={order.status === "yangi" ? "blue" : order.status === "yakunlangan" ? "green" : "orange"}>{order.status}</Badge></td>
                  <td className="text-muted">{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </CabinetShell>
  );
}
