
require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  PermissionFlagsBits
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`Redwoods Bot online as ${client.user.tag}!`);
  client.user.setActivity("Redwoods Community");
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "flags") {
    const isAdmin =
      interaction.guild.ownerId === interaction.user.id ||
      interaction.memberPermissions?.has(
        PermissionFlagsBits.Administrator
      );

    if (!isAdmin) {
      return interaction.reply({
        content: "You are not authorized to use this command.",
        ephemeral: true
      });
    }

    return interaction.reply({
      content:
        "🌲 **Redwoods Security Flags**\n" +
        "The Staff Portal connection is coming next. " +
        "Security incidents will appear here once connected.",
      ephemeral: true
    });
  }
});

client.on("error", console.error);

if (!process.env.DISCORD_TOKEN) {
  throw new Error("Missing DISCORD_TOKEN.");
}

client.login(process.env.DISCORD_TOKEN);
