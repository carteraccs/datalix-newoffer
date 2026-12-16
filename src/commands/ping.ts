import { ChatInputCommandInteraction, SlashCommandBuilder, MessageFlags } from "discord.js";
export const pingCommand = {
  data: new SlashCommandBuilder().setName("ping").setDescription("Check bot latency"),
  async execute(interaction: ChatInputCommandInteraction): Promise<void> {
    await interaction.reply({ content: "Pong! " + interaction.client.ws.ping + " ms", flags: MessageFlags.Ephemeral });
  },
};
