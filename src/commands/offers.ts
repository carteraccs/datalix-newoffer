import { ChatInputCommandInteraction, SlashCommandBuilder, MessageFlags } from "discord.js";
import { getOffers } from "../services/datalix";
import { offerEmbeds } from "../utils/embeds";
export const offersCommand = {
  data: new SlashCommandBuilder().setName("offers").setDescription("Show current Datalix dedicated server offers"),
  async execute(interaction: ChatInputCommandInteraction): Promise<void> {
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    const embeds = offerEmbeds(await getOffers());
    await interaction.editReply({ embeds: [embeds[0]] });
    for (const embed of embeds.slice(1)) await interaction.followUp({ embeds: [embed], flags: MessageFlags.Ephemeral });
  },
};
