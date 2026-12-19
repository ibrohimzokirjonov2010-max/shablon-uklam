const PREFIX = "+998 ";

/** "90 123 45 67" or "+998 (90) 123-45-67" → "+998901234567"; anything else → "". */
export function cleanPhone(value: unknown) {
  const digits = typeof value === "string" ? value.replace(/\D/g, "") : "";
  if (digits.length === 9) return `+998${digits}`;
  return digits.length === 12 && digits.startsWith("998") ? `+${digits}` : "";
}
export const showPhone = (value: string) => value.replace(/^\+998(\d\d)(\d{3})(\d\d)(\d\d)$/, "+998 $1 $2 $3 $4");

/** Local part while typing: "901234567" → "90 123 45 67". */
export function groupPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  let local = value.trim().startsWith("+") || digits.length > 9 ? digits.replace(/^998/, "") : digits;
  // "+998 " turgan maydonga odam kodni yana yozsa, ikkinchisi olib tashlanadi.
  if (local.length > 9) local = local.replace(/^998/, "");
  local = local.slice(0, 9);
  return [local.slice(0, 2), local.slice(2, 5), local.slice(5, 7), local.slice(7, 9)].filter(Boolean).join(" ");
}
export function typePhone(value: string) {
  // Odam raqamni boshidan "+998..." deb yozsa: oxirgi "+" dan keyingisi olinadi, kod to'lguncha kutiladi.
  const text = value.includes("+") ? value.slice(value.lastIndexOf("+")) : value;
  return /^\+9{0,2}$/.test(text) ? text : PREFIX + groupPhone(text);
}

/** Props of a phone input in the standard form "+998 90 123 45 67". The caret stays where the person is editing. */
export function phoneField(value: string, set: (value: string) => void) {
  return {
    value,
    type: "tel",
    inputMode: "tel" as const,
    placeholder: "+998 90 123 45 67",
    onFocus: () => { if (!value.trim()) set(PREFIX); },
    onBlur: () => { if (PREFIX.startsWith(value.trim())) set(""); },
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      const box = event.target;
      const after = box.value.slice(box.selectionStart ?? box.value.length).replace(/\D/g, "").length;
      const next = typePhone(box.value);
      set(next);
      requestAnimationFrame(() => {
        let at = next.length;
        for (let left = after; left > 0 && at > 0; at -= 1) if (/\d/.test(next[at - 1])) left -= 1;
        while (after && next[at - 1] === " ") at -= 1;
        at = Math.max(at, PREFIX.length);
        if (document.activeElement === box) box.setSelectionRange(at, at);
      });
    },
  };
}
