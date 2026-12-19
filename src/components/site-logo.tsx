"use client";

import { useState } from "react";
import { ImageIcon, Upload } from "lucide-react";
import { BagIcon } from "./icons";
import { Modal } from "./ui";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

/** The uploaded logo of the shop, or the bag sign until there is one. */
export function SiteMark({ image, size }: { image?: unknown; size: number }) {
  if (image) return <img src={String(image)} alt="" className="shrink-0 rounded-[4px] object-contain" style={{ height: size * 1.15, maxWidth: size * 3 }} />;
  return <BagIcon className="shrink-0" style={{ width: size, height: size }} strokeWidth={1.7} />;
}

/** Shrinks the picture so it fits into the browser storage. */
async function shrink(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; image.src = url; });
    const width = image.naturalWidth || 400;
    const height = image.naturalHeight || 400;
    const ratio = Math.min(1, 400 / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function LogoDialog({ open, onClose, onDone }: { open: boolean; onClose: () => void; onDone: (image: string) => void }) {
  const { toast } = useApp();
  const [image, setImage] = useState("");
  const [over, setOver] = useState(false);
  const take = async (file?: File) => {
    if (!file) return;
    if (!/^image\/(png|jpe?g|webp|svg\+xml)$/.test(file.type)) { toast("error", "PNG, JPG, WEBP yoki SVG rasm tanlang"); return; }
    if (file.size > 5 * 1048576) { toast("error", "Rasm 5 MB dan katta bo'lmasin"); return; }
    try { setImage(await shrink(file)); } catch { toast("error", "Bu rasm ochilmadi, boshqasini tanlang"); }
  };
  const close = () => { setImage(""); onClose(); };
  return (
    <Modal open={open} onClose={close} title="Logo yuklash" width={460}>
      <label
        onDragOver={(event) => { event.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => { event.preventDefault(); setOver(false); void take(event.dataTransfer.files[0]); }}
        className={cn("flex h-[210px] cursor-pointer flex-col items-center justify-center gap-[10px] rounded-[16px] border-[1.6px] border-dashed text-center focus-within:border-primary", over ? "border-primary bg-[#e3edff]" : "border-[#8fb2f7] bg-[#f5f9ff]")}
      >
        <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" aria-label="Logo fayli" className="sr-only" onChange={(event) => { void take(event.target.files?.[0]); event.target.value = ""; }} />
        {image ? <img src={image} alt="Tanlangan logo" className="max-h-[130px] max-w-[300px] object-contain" /> : <span className="grid size-[54px] place-items-center rounded-full bg-[#dfeaff] text-primary"><ImageIcon className="size-[27px]" strokeWidth={1.7} /></span>}
        <span className="text-[15px] font-semibold text-ink">{image ? "Boshqa rasm tanlash" : "Rasmni tanlang yoki shu yerga tashlang"}</span>
        {image ? null : <span className="text-[13px] text-body">PNG, JPG, WEBP yoki SVG, 5 MB gacha</span>}
      </label>
      <div className="mt-[16px] flex justify-end gap-[10px]">
        <button type="button" onClick={close} className="h-[42px] rounded-[11px] border border-line px-[20px] text-[14.5px] font-medium">Bekor qilish</button>
        <button type="button" disabled={!image} onClick={() => { onDone(image); setImage(""); }} className="flex h-[42px] items-center gap-[9px] rounded-[11px] bg-primary px-[20px] text-[14.5px] font-medium text-white disabled:opacity-45"><Upload className="size-[17px]" /> Saytga qo&apos;yish</button>
      </div>
    </Modal>
  );
}
