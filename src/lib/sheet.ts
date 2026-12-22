"use client";

/**
 * Reads a menu or price list the owner uploads: .xlsx (first sheet) or .csv.
 * No library: an .xlsx file is a zip of XML files, and the browser can inflate them itself.
 */

type Entry = { name: string; method: number; size: number; offset: number };

function entries(bytes: Uint8Array): Entry[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = -1;
  for (let at = bytes.length - 22; at >= Math.max(0, bytes.length - 66_000); at--) {
    if (view.getUint32(at, true) === 0x06054b50) { end = at; break; }
  }
  if (end < 0) throw new Error("zip");
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const list: Entry[] = [];
  for (let index = 0; index < count; index++) {
    if (view.getUint32(at, true) !== 0x02014b50) break;
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const extra = view.getUint16(at + 30, true);
    const comment = view.getUint16(at + 32, true);
    const local = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength));
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    list.push({ name, method, size, offset: start });
    at += 46 + nameLength + extra + comment;
  }
  return list;
}

async function read(bytes: Uint8Array, entry: Entry) {
  const raw = bytes.subarray(entry.offset, entry.offset + entry.size);
  if (entry.method === 0) return new TextDecoder().decode(raw);
  const stream = new Blob([raw.slice()]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Response(stream).text();
}

const unescape = (text: string) => text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

function column(ref: string) {
  const letters = /^[A-Z]+/.exec(ref)?.[0] ?? "A";
  return [...letters].reduce((sum, char) => sum * 26 + char.charCodeAt(0) - 64, 0) - 1;
}

async function readXlsx(file: File): Promise<string[][]> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const list = entries(bytes);
  const find = (name: string) => list.find((entry) => entry.name === name);
  const sharedEntry = find("xl/sharedStrings.xml");
  const shared = sharedEntry ? [...(await read(bytes, sharedEntry)).matchAll(/<si>([\s\S]*?)<\/si>/g)].map((match) => unescape([...match[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((part) => part[1]).join(""))) : [];
  const sheet = find("xl/worksheets/sheet1.xml") ?? list.find((entry) => entry.name.startsWith("xl/worksheets/sheet"));
  if (!sheet) throw new Error("sheet");
  const xml = await read(bytes, sheet);
  const rows: string[][] = [];
  for (const row of xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells: string[] = [];
    for (const cell of row[1].matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = cell[1];
      const ref = /r="([A-Z]+\d+)"/.exec(attrs)?.[1] ?? "";
      const type = /t="(\w+)"/.exec(attrs)?.[1];
      const value = /<v>([\s\S]*?)<\/v>/.exec(cell[2] ?? "")?.[1] ?? /<t[^>]*>([\s\S]*?)<\/t>/.exec(cell[2] ?? "")?.[1] ?? "";
      cells[ref ? column(ref) : cells.length] = type === "s" ? shared[Number(value)] ?? "" : unescape(value);
    }
    rows.push(Array.from(cells, (one) => one ?? ""));
  }
  return rows;
}

function readCsv(text: string): string[][] {
  const sep = (text.split("\n")[0].match(/;/g)?.length ?? 0) > (text.split("\n")[0].match(/,/g)?.length ?? 0) ? ";" : ",";
  return text.split(/\r?\n/).filter((line) => line.trim()).map((line) => {
    const out: string[] = [];
    let cur = "";
    let quoted = false;
    for (const char of line) {
      if (char === '"') quoted = !quoted;
      else if (char === sep && !quoted) { out.push(cur); cur = ""; }
      else cur += char;
    }
    out.push(cur);
    return out.map((one) => one.trim());
  });
}

export type SheetRow = { name: string; price: string; category: string };

/** Finds the name, price and category columns by their headers, else by what the cells hold. */
export async function readMenuFile(file: File): Promise<SheetRow[]> {
  const rows = /\.csv$/i.test(file.name) ? readCsv(await file.text()) : await readXlsx(file);
  const clean = rows.map((row) => row.map((cell) => String(cell ?? "").trim())).filter((row) => row.some(Boolean));
  if (!clean.length) return [];
  const head = clean[0].map((cell) => cell.toLowerCase());
  const pick = (tests: RegExp) => head.findIndex((cell) => tests.test(cell));
  let name = pick(/nom|mahsulot|taom|xizmat|name|наимен|назв|блюд/);
  let price = pick(/narx|price|цена|so'?m|sum/);
  const category = pick(/kategor|bo'lim|turi|category|катег|раздел/);
  const hasHead = name >= 0 || price >= 0;
  const body = hasHead ? clean.slice(1) : clean;
  if (name < 0) name = body[0]?.findIndex((cell) => /[a-zа-я]/i.test(cell) && !/^\d/.test(cell)) ?? 0;
  if (price < 0) price = body[0]?.findIndex((cell, index) => index !== name && /^\d[\d\s.,]*$/.test(cell)) ?? -1;
  return body.map((row) => ({ name: row[name] ?? "", price: price >= 0 ? row[price] ?? "" : "", category: category >= 0 ? row[category] ?? "" : "" })).filter((row) => row.name).slice(0, 200);
}
