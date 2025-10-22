const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const fs = require("fs");

// Load configuration
let config = {
  replyDelay: 1000,
  triggerWord: "FIRST",
};

try {
  const configFile = fs.readFileSync("./config.json", "utf8");
  config = JSON.parse(configFile);
  console.log("✅ Config loaded:", config);
} catch (error) {
  console.log("⚠️  Using default config (config.json not found)");
}

// Activity tracking for monitoring
const activityLog = [];

// Create a new client instance
const client = new Client({
  authStrategy: new LocalAuth(), // saves login session so you don't have to rescan QR
});

// Display QR code in terminal for first-time login
client.on("qr", (qr) => {
  console.log("Scan this QR code with WhatsApp:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("✅ WhatsApp bot is ready!");
});

// Listen for ALL messages (including your own)
client.on("message_create", async (message) => {
  const text = message.body.trim();

  // Health check - only respond to YOUR OWN messages
  if (
    message.fromMe &&
    (text.toLowerCase() === "bot check" || text.toLowerCase() === "check")
  ) {

    // Generate activity summary
    const totalReplies = activityLog.length;
    const last5 = activityLog.slice(-5).reverse(); // Get last 5 activities

    let summary = `✅ *Bot is running!*\n\n`;
    summary += `⚙️ *Config:*\n`;
    summary += `Trigger: "${config.triggerWord}"\n`;
    summary += `Delay: ${config.replyDelay}ms\n\n`;
    summary += `📊 *Activity Summary:*\n`;
    summary += `Total replies sent: ${totalReplies}\n\n`;

    if (totalReplies > 0) {
      summary += `📝 *Recent Activity (last 5):*\n`;
      last5.forEach((log, index) => {
        const chat = log.chatName || "Unknown";
        const time = new Date(log.timestamp).toLocaleTimeString();
        summary += `${index + 1}. ${chat} - ${time}\n`;
      });
    } else {
      summary += `No activity yet. Waiting for "${config.triggerWord}" messages...`;
    }

    await message.reply(summary);
    console.log(`🏥 Health check response sent!`);
    return;
  }

  // Match your trigger text (must start with capital FIRST)
  // Only respond to OTHER people's messages (not your own)
  if (!message.fromMe && text.startsWith(config.triggerWord)) {

    // Add configurable delay before responding
    await new Promise((resolve) => setTimeout(resolve, config.replyDelay));
    await message.reply("in");

    // Log the activity
    const chat = await message.getChat();
    const chatName = chat.name || chat.id._serialized;
    activityLog.push({
      timestamp: Date.now(),
      chatName: chatName,
      triggeredBy: message.body,
    });

    console.log(`💬 Auto-replied "in" in "${chatName}"`);
  }
});

client.initialize();
