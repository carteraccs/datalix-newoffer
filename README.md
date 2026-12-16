# Datalix Sale Dedicated Server Checker

Datalix Sale Dedicated Server Checker monitors the [Datalix sale dedicated server page](https://datalix.de/sale-dedicated-server-mieten) and sends a Discord webhook notification when new servers become available.

The checker runs immediately when it starts and then checks for offers every minute. It sends Discord notifications only when offers are available, and duplicate notifications are suppressed when the detected offer list has not changed.

## Screenshots

### New offers found

![New Datalix server offers](https://i.kacper-mra.de/sEFO0/xocASoGU47.png/raw)

![Discord webhook notification](https://i.kacper-mra.de/sEFO0/fuQoxIXE30.png/raw)

### No offers found

![No Datalix server offers](https://i.kacper-mra.de/sEFO0/paSOGoFo06.png/raw)

No Discord message is sent when no offers are available.

## Requirements

- Node.js 14 or newer
- npm
- A Discord webhook URL

## Installation

1. Clone or download this repository:

   ```bash
   git clone https://github.com/carteraccs/datalix-newoffer.git
   cd datalix-newoffer
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```dotenv
   DISCORD_WEBHOOK_URL=YOUR_DISCORD_WEBHOOK_URL
   ```

4. Start the checker:

   ```bash
   npm start
   ```

`npm start` compiles the TypeScript source and runs `build/app.js`.

## Running the Compiled Application

After building the project, you can run the compiled application without recompiling:

```bash
npm run build
npm run start:prod
```

## Scheduling

The application uses a cron expression to check Datalix every minute:

```text
*/1 * * * *
```

To change the check interval, update the cron expression in `src/app.ts`.

## License

This project is licensed under the [Mozilla Public License 2.0](LICENSE).
