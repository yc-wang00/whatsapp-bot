# WhatsApp "First" Bot - Setup Guide for Windows

This bot automatically replies "in" when someone posts a message starting with "FIRST".

## First Time Setup (Only Once!)

### Step 1: Install Node.js
1. Download Node.js from: https://nodejs.org/
2. Choose "LTS" version (Windows Installer)
3. Run the installer - keep clicking "Next" with default settings
4. Restart your computer after installation

### Step 2: Install Dependencies
1. Open the folder containing these files
2. Hold `Shift` and right-click in the empty space
3. Select "Open PowerShell window here" (or "Open in Terminal")
4. Type: `npm install`
5. Press Enter and wait for it to finish

## Running the Bot

### Every time you want to use the bot:
1. **Double-click `start-bot.bat`**
2. A black window will open with a QR code
3. Open WhatsApp on your phone
4. Go to: **Settings > Linked Devices > Link a Device**
5. Scan the QR code shown in the black window
6. Done! Keep the window open while the bot is running

**Note:** After the first scan, you won't need to scan again unless it's been a while.

## Stopping the Bot
- Close the black window, OR
- Press `Ctrl+C` in the window

## Customizing Settings

You can change bot settings by editing `config.json` with Notepad:

1. Right-click `config.json` and select "Open with" > "Notepad"
2. You can change:
   - `replyDelay`: Time to wait before replying (in milliseconds)
     - 1000 = 1 second
     - 3000 = 3 seconds
   - `triggerWord`: The word to look for (default: "FIRST")
3. Save the file and restart the bot

**Example config.json:**
```json
{
  "replyDelay": 3000,
  "triggerWord": "FIRST"
}
```

## Checking if the Bot is Working

Send yourself the message `check` or `bot check` in any chat. The bot will reply with:
- Current settings
- Total number of replies sent
- Recent activity log

## Tips

- Keep the black window minimized while the bot runs
- Your computer must be on and connected to the internet
- The bot only works while the program is running
- If you change config.json, restart the bot for changes to take effect
