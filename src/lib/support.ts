/** Sends a question to the Sayt Studio team. Never says "sent" unless the server has it. */
export type Sent = { ok: true; id: string; number: number } | { ok: false; text: string };

export async function sendTicket(form: { name: string; phone: string; subject?: string; text: string; slug?: string }): Promise<Sent> {
  const response = await fetch("/api/murojaat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }).catch(() => null);
  const answer = await response?.json().catch(() => null);
  if (response?.ok && answer?.id) return { ok: true, id: answer.id, number: answer.number };
  if (response?.status === 429) return { ok: false, text: "Juda ko'p murojaat yuborildi. Bir soatdan keyin urinib ko'ring." };
  if (response?.status === 400) return { ok: false, text: "Ism, telefon va savolni to'liq yozing." };
  return { ok: false, text: "Murojaat yuborilmadi. Birozdan keyin qayta bosing." };
}

export type TicketState = { id: string; number: number; state: "yangi" | "korilmoqda" | "javob" | "yopilgan"; answer: string };
export const readTickets = async (ids: string[]): Promise<TicketState[]> => {
  if (!ids.length) return [];
  const answer = await fetch(`/api/murojaat?id=${ids.join(",")}`).then((response) => (response.ok ? response.json() : null)).catch(() => null);
  return Array.isArray(answer?.tickets) ? answer.tickets : [];
};
