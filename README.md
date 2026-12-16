# Datalix offer bot

A TypeScript Discord bot monitoring [Datalix sale dedicated servers](https://datalix.de/sale-dedicated-server-mieten) on startup and every minute afterward. Changed offers are posted to a configured channel. No-stock results reset duplicate suppression; unchanged results are suppressed during each process lifetime.

## Setup

Requires Node.js 22.12+ and npm.

1. Create a bot application in the Discord Developer Portal.
2. Invite it with bot and applications.commands scopes. Grant View Channel, Send Messages and Embed Links in the notification channel.
3. Copy .env.example to .env and fill in the bot token and channel ID. Optionally set DISCORD_GUILD_ID for guild-only commands.
4. Run npm install and npm start.

Never commit your bot token. No privileged intents are required. This replaces the old webhook configuration.

## Commands

- /offers — current dedicated server offers.
- /ping — gateway latency.

## Layout

- src/app.ts — entry point
- src/client.ts — Discord client
- src/config.ts — environment configuration
- src/commands/ — slash commands
- src/events/ — event handlers
- src/services/ — Datalix HTTP and parsing
- src/jobs/ — scheduled monitor
- src/utils/ — embeds

Use npm run build and npm run start:prod for compiled production execution. npm install generates the new lockfile.

## License

Mozilla Public License 2.0. Original author: Kacper Mura.
