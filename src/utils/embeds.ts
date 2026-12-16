import { EmbedBuilder } from "discord.js";
import { Offer, offersUrl } from "../services/datalix";
export function offerEmbeds(offers: Offer[]): EmbedBuilder[] {
  const base = () => new EmbedBuilder().setColor(13235527).setURL(offersUrl).setTimestamp();
  if (!offers.length) return [base().setTitle("No Datalix offers available")];
  const embeds: EmbedBuilder[] = [];
  for (let i = 0; i < offers.length; i += 8) {
    const embed = base().setTitle("Datalix dedicated server offers").setDescription(offers.length + " offers available");
    for (const [index, offer] of offers.slice(i, i + 8).entries()) {
      embed.addFields({ name: (i + index + 1) + ". " + (offer.cpu || "Server").slice(0, 240), value: ("RAM: " + offer.ram + "\nStorage: " + offer.ssd + "\nPrice: " + offer.price).slice(0, 400) });
    }
    embeds.push(embed);
  }
  return embeds;
}
