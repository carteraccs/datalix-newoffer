import { Client, Events, MessageFlags } from "discord.js";
import { commands } from "../commands";
import { config } from "../config";
import { startMonitor } from "../jobs/monitor";
export function registerEvents(client: Client): void {
  client.once(Events.ClientReady, async ready => {
    console.log("Logged in as " + ready.user.tag);
    startMonitor(ready);
    try {
      const definitions = [...commands.values()].map(command => command.data.toJSON());
      if (config.guildId) await (await ready.guilds.fetch(config.guildId)).commands.set(definitions);
      else await ready.application.commands.set(definitions);
    } catch (error) { console.error("Command registration failed:", error); }
  });
  client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;
    const command = commands.get(interaction.commandName);
    if (!command) return;
    try { await command.execute(interaction); }
    catch (error) {
      console.error(error);
      const content = "Command failed. Please try again later.";
      try {
        if (interaction.deferred || interaction.replied) await interaction.editReply({ content, embeds: [] });
        else await interaction.reply({ content, flags: MessageFlags.Ephemeral });
      } catch (replyError) { console.error(replyError); }
    }
  });
  client.on(Events.Error, error => console.error("Discord client error:", error));
}
