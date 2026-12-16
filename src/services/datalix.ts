import axios from "axios";
import { parse } from "node-html-parser";
export const offersUrl = "https://datalix.de/sale-dedicated-server-mieten";
export interface Offer { cpu: string; ram: string; ssd: string; price: string }
export function parseOffers(html: string): Offer[] {
  const doc = parse(html);
  const rows = doc.querySelectorAll("#packages > div > div > div > div > table > tbody > tr");
  if (rows.length === 1 && rows[0].text.includes("Keine Sale Dedicated Server auf Lager")) return [];
  if (!rows.length) throw new Error("Offer table not found");
  const clean = (value: string) => value.replace(/\s+/g, " ").trim();
  return rows.map(row => {
    const cpu = row.querySelector("th");
    const cells = row.querySelectorAll("td");
    if (!cpu || cells.length < 7) throw new Error("Unexpected offer table format");
    return { cpu: clean(cpu.text), ram: clean(cells[0].text), ssd: clean(cells[1].text), price: clean(cells[6].text) };
  });
}
export async function getOffers(): Promise<Offer[]> {
  return parseOffers((await axios.get<string>(offersUrl, { timeout: 15000 })).data);
}
