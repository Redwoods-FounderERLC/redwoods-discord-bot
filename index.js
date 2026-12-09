
require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`Redwoods Bot is online as ${client.user.tag}!`);
  client.user.setActivity("Redwoods Community");
});

client.on("error", (error) => {
  console.error("Bot error:", error);
});

if (!process.env.DISCORD_TOKEN) {
  throw new Error("Missing DISCORD_TOKEN environment variable.");
}

client.login(process.env.DISCORD_TOKEN);
