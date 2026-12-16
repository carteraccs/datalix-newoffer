import dotenv from "dotenv";
dotenv.config();
import axios from "axios";
import { parse } from "node-html-parser";
import cron from "node-cron";
import { LogService } from "./log.service";
import { MessageBuilder, Webhook } from "discord-webhook-node";
import crypto from "crypto";

let savedMessageHash = "";
const discordWebhook = new Webhook(process.env.DISCORD_WEBHOOK_URL);
const datalixOffersUrl = "https://datalix.de/sale-dedicated-server-mieten";
const noOffersMessage = "Keine Sale Dedicated Server auf Lager";

async function checkDatalixOffers(): Promise<void> {
  try {
    const response = await axios.get(datalixOffersUrl);
    LogService.logInfo(`Status code: ${response.status}`);
    const document = parse(response.data);
    const offerRows = document.querySelectorAll("#packages > div > div > div > div > table > tbody > tr");
    if (offerRows.length === 1) {
      const offerRow = offerRows[0];
      const offerText = offerRow.querySelector("td > div");
      if (offerText && offerText.rawText.includes(noOffersMessage)) {
        LogService.logInfo("No new offers are available from Datalix.");
        return;
      }
    }

    const offers = [];
    offerRows.forEach((offerRow, index) => {
      const cpu = offerRow
        .querySelector("th")
        .rawText.replace(/[\r\n]+/g, " ")
        .trim();
      const ram = offerRow
        .querySelectorAll("td")[0]
        .rawText.replace(/[\r\n]+/g, " ")
        .trim();
      const ssd = offerRow
        .querySelectorAll("td")[1]
        .rawText.replace(/[\r\n]+/g, " ")
        .trim();
      const price = offerRow
        .querySelectorAll("td")[6]
        .rawText.replace(/[\r\n]+/g, " ")
        .trim();
      LogService.logInfo(`${index + 1}. CPU: ${cpu}, RAM: ${ram}, SSD: ${ssd}, Price: ${price}`);
      offers.push(`${index + 1}. CPU: ${cpu}, RAM: ${ram}, SSD: ${ssd}, Price: ${price}`);
    });

    const message =
      `Great! **${offerRows.length} server offers** are available from Datalix.\n${datalixOffersUrl}\n\n` +
      offers.join("\n");
    const messageHash = crypto.createHash("sha256").update(message).digest("hex");
    if (messageHash === savedMessageHash) {
      LogService.logInfo("The offer message was already sent. No new message will be sent.");
      return;
    }

    savedMessageHash = messageHash;
    LogService.logInfo(`Great! ${offerRows.length} server offers are available from Datalix.`);
    sendDiscordMessage(message);
  } catch (error) {
    LogService.logError(`Failed to check Datalix offers: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function sendDiscordMessage(message: string): void {
  const embed = new MessageBuilder().setColor(13235527).setDescription(message);
  discordWebhook.send(embed).catch((error: unknown) => {
    LogService.logError(`Failed to send Discord notification: ${error instanceof Error ? error.message : String(error)}`);
  });
}

cron.schedule("*/1 * * * *", () => {
  void checkDatalixOffers();
});
void checkDatalixOffers();
