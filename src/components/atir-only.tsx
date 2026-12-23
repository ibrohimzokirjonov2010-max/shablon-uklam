import Link from "next/link";

/** Shown when a section made for perfume shops is opened from another kind of site. */
export function AtirOnly({ name }: { name: string }) {
  return (
    <div className="mx-auto max-w-[520px] rounded-[18px] border border-line bg-white px-6 py-10 text-center text-ink">
      <h1 className="text-[22px] font-bold tracking-[-0.03em]">{name} hozircha atir do&apos;konlari uchun</h1>
      <p className="mt-2 text-[15px] text-muted">Bu saytning paneli boshqa bo&apos;limlardan iborat.</p>
      <Link href="/kabinet" className="mt-5 inline-flex h-[44px] items-center rounded-[12px] bg-[#0060FF] px-5 text-[15px] font-semibold text-white hover:bg-[#0050D6]">Kabinetga qaytish</Link>
    </div>
  );
}
