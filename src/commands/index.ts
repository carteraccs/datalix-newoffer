import { offersCommand } from "./offers";
import { pingCommand } from "./ping";
export const commands = new Map([offersCommand, pingCommand].map(command => [command.data.name, command]));
