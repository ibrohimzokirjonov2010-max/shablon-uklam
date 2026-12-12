import Link from "next/link";
import { screens } from "@/lib/catalog";

export default function ScreensIndex() {
  const groups = [...new Set(screens.map((screen) => screen.group))];
  return (
    <div className="min-h-screen bg-[#f4f7fb] px-6 py-10">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="text-[36px] font-bold tracking-tight text-ink">Sayt Studio — ekranlar</h1>
        <p className="mt-2 max-w-2xl text-body">
          105 ta dizayn ekranining marshruti. Har biri ishlaydigan sahifa. 11-rasm arxivda yo&apos;q edi — muharrir 34–49 qobig&apos;i va 13-ekran matni asosida yig&apos;ildi. 14-rasm 13 ning nusxasi edi — ranglar paneli prompt bo&apos;yicha qurildi.
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-muted">
              <tr>
                <th className="px-4 py-3">№</th>
                <th className="px-4 py-3">Ekran</th>
                <th className="px-4 py-3">Guruh</th>
                <th className="px-4 py-3">Marshrut</th>
                <th className="px-4 py-3">Holat</th>
              </tr>
            </thead>
            <tbody>
              {screens.map((screen) => (
                <tr key={screen.n} className="border-t border-line">
                  <td className="px-4 py-2.5 font-mono text-xs">{String(screen.n).padStart(2, "0")}</td>
                  <td className="px-4 py-2.5 font-medium text-ink">{screen.title}</td>
                  <td className="px-4 py-2.5 text-muted">{screen.group}</td>
                  <td className="px-4 py-2.5">
                    <Link href={screen.route} className="text-primary">{screen.route}</Link>
                  </td>
                  <td className="px-4 py-2.5 text-success">tayyor</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted">{groups.length} guruh · {screens.length} ekran</p>
      </div>
    </div>
  );
}
