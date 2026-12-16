import "dotenv/config";
function required(key: string): string {
  const value = process.env[key]?.trim();
  if (!value) throw new Error("Missing environment variable: " + key);
  return value;
}
export const config = { token: required("DISCORD_TOKEN"), channelId: required("DISCORD_CHANNEL_ID"), guildId: process.env.DISCORD_GUILD_ID?.trim(), intervalMs: 60_000 };
