import { Client } from "discord.js";
import { createHash } from "node:crypto";
import { config } from "../config";
import { getOffers } from "../services/datalix";
import { offerEmbeds } from "../utils/embeds";
export function startMonitor(client: Client): void {
  let lastHash = "";
  let running = false;
  async function check(): Promise<void> {
    if (running) return;
    running = true;
    try {
      const offers = await getOffers();
      if (!offers.length) { lastHash = ""; return; }
      const hash = createHash("sha256").update(JSON.stringify(offers)).digest("hex");
      if (hash === lastHash) return;
      const channel = await client.channels.fetch(config.channelId);
      if (!channel || !channel.isSendable()) throw new Error("Notification channel is not sendable");
      for (const embed of offerEmbeds(offers)) await channel.send({ embeds: [embed], allowedMentions: { parse: [] } });
      lastHash = hash;
      console.info("Sent " + offers.length + " Datalix offers");
    } catch (error) { console.error("Monitor failed:", error); }
    finally { running = false; }
  }
  void check();
  const timer = setInterval(() => void check(), config.intervalMs);
  for (const signal of ["SIGINT", "SIGTERM"] as const) process.once(signal, () => { clearInterval(timer); client.destroy(); });
}
