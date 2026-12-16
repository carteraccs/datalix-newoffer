import { client } from "./client";
import { config } from "./config";
import { registerEvents } from "./events";
registerEvents(client);
client.login(config.token).catch(error => { console.error("Discord login failed:", error); client.destroy(); process.exitCode = 1; });
