require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const { GoogleGenAI } = require("@google/genai");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// Initialize Gemini with the API key
const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY);

client.once("ready", () => {
  console.log("Bot is ready");
});

client.on("messageCreate", async (message) => {
  // Ignore messages from bots to prevent loops
  if (message.author.bot) return;

  try {
    // Show typing status while generating
    await message.channel.sendTyping();
    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message.content,
    });

    // Reply to the user's message
    await message.channel.send(response.text);
  } catch (error) {
    console.error("Error generating response:", error);
    await message.channel.send(
      "Sorry, I had trouble generating a response. Please check the logs."
    );
  }
});

client.login(process.env.BOT_TOKEN);
