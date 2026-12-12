"use client";

const frames = [
  ["Ustiga borilganda", "Yengil ko'k nuqtali ramka va kulrang nom."],
  ["Tanlanganda", "2px ko'k ramka, nom va suzuvchi asboblar."],
  ["Element tanlanganda", "Ichki tugma o'z ramkasiga ega."],
  ["Sudralmoqda", "Ko'tarilgan karta va ko'k chiziq: Shu yerga qo'ying."],
  ["Bo'limlar orasida +", "Markazdagi dumaloq qo'shish tugmasi."],
  ["Yashirilgan", "Chiziqli fon va Ko'rsatish tugmasi."],
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] p-8">
      <h1 className="text-2xl font-bold text-ink">Editor canvas — o&apos;zaro ta&apos;sir holatlari</h1>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {frames.map(([title, text], index) => (
          <article key={title} className="rounded-2xl border border-line bg-white p-4">
            <div className="text-xs text-primary">{index + 1}. {title}</div>
            <div className={`mt-3 rounded-xl border-2 p-6 text-sm ${index === 5 ? "border-dashed opacity-60" : index === 0 ? "border-dashed border-sky-300" : "border-primary"}`}>{text}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
