# WhatsApp "First" Bot

A simple WhatsApp bot that automatically replies "in" when someone posts a message starting with a trigger word (default: "FIRST"). Perfect for claiming "first" in group chats!

## Features

- Auto-reply to messages starting with configurable trigger word
- Configurable delay before sending reply
- Health check command to monitor bot activity
- Activity logging to track all auto-replies
- Easy configuration via JSON file
- Session persistence (no need to rescan QR every time)

## Quick Start

### For Windows Users

See [README-WINDOWS.md](README-WINDOWS.md) for detailed setup instructions.

**TL;DR:**
1. Install Node.js from https://nodejs.org/
2. Run `npm install` in this folder
3. Double-click `start-bot.bat`
4. Scan QR code with WhatsApp

### For Mac/Linux Users

1. Install Node.js (if not already installed)
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the bot:
   ```bash
   node index.js
   ```
4. Scan the QR code with WhatsApp (Settings > Linked Devices > Link a Device)

## Configuration

Edit `config.json` to customize bot behavior:

```json
{
  "replyDelay": 1000,
  "triggerWord": "FIRST"
}
```

- **replyDelay**: Milliseconds to wait before replying (1000 = 1 second)
- **triggerWord**: Word/phrase to trigger auto-reply (case-sensitive)

**Note:** Restart the bot after changing config.

## Health Check

Send yourself `check` or `bot check` in any chat to see:
- Bot status
- Current configuration
- Total replies sent
- Recent activity log (last 5)

## How It Works

1. Bot monitors all incoming WhatsApp messages
2. When someone sends a message starting with the trigger word, the bot waits the configured delay and replies "in"
3. Your own messages are ignored for auto-reply (except health checks)
4. All activity is logged for monitoring

## Project Structure

```
whatsapp-bot/
├── index.js              # Main bot code
├── config.json          # Configuration file
├── package.json         # Node.js dependencies
├── start-bot.bat        # Windows launcher
├── README.md            # This file
└── README-WINDOWS.md    # Windows setup guide
```

## Requirements

- Node.js 14 or higher
- Active WhatsApp account
- Computer must stay on while bot is running

## Notes

- This uses whatsapp-web.js (unofficial WhatsApp Web client)
- Use at your own risk - may violate WhatsApp Terms of Service
- Session data stored in `.wwebjs_auth/` folder
- QR code may need to be rescanned periodically

## Troubleshooting

**Bot not responding to health checks:**
- Make sure you're sending "check" or "bot check" from your own number
- Check that the bot window is still running

**Bot not auto-replying:**
- Verify the trigger word matches exactly (case-sensitive)
- Check console logs for incoming messages
- Ensure message starts with trigger word (not contains)

**QR code issues:**
- Make sure WhatsApp Web isn't already active on another device
- Try clearing `.wwebjs_auth/` and `.wwebjs_cache/` folders and rescanning

## License

MIT - Feel free to use and modify as needed!
