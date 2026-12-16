import axios from "axios";
import { parse } from "node-html-parser";
export const offersUrl = "https://datalix.eu/rent-sale-dedicated-server";
export interface Offer { cpu: string; ram: string; ssd: string; price: string }
export function parseOffers(html: string): Offer[] {
  const doc = parse(html);
  const table = doc.querySelectorAll("table").find(candidate => {
    const headers = candidate.querySelectorAll("tr")[0]?.querySelectorAll("th, td").map(cell => cell.text.trim().toLowerCase()) ?? [];
    return ["cpu", "memory", "disks", "price"].every(header => headers.includes(header));
  });
  if (!table) throw new Error("Offer table not found");
  const rows = table.querySelectorAll("tr").slice(1);
  if (rows.length === 1 && /no dedicated sale servers in stock|keine sale dedicated server auf lager/i.test(rows[0].text)) return [];
  if (!rows.length) throw new Error("Offer table not found");
  const clean = (value: string) => value.replace(/\s+/g, " ").trim();
  return rows.map(row => {
    const cells = row.querySelectorAll("th, td");
    if (cells.length < 7) throw new Error("Unexpected offer table format");
    return { cpu: clean(cells[0].text), ram: clean(cells[1].text), ssd: clean(cells[2].text), price: clean(cells[6].text) };
  });
}
export async function getOffers(): Promise<Offer[]> {
  return parseOffers((await axios.get<string>(offersUrl, { timeout: 15000 })).data);
}
