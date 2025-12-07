# Discord Voice Bot - Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation Steps

### 1. Install Node.js
Download and install from: https://nodejs.org/

### 2. Navigate to Project Directory
```bash
cd c:\Users\elhab\Downloads\TestJoin
```

### 3. Install Dependencies
```bash
npm install
```

This will install all required packages listed in `package.json`:
- discord.js-selfbot-v13
- @discordjs/voice
- @discordjs/opus
- ffmpeg-static
- express
- dotenv
- node-fetch
- @types/node

### 4. Configure Tokens
Edit `token.json` with your bot token(s) and target voice channel ID:

```json
[
    {
        "token": "YOUR_BOT_TOKEN_HERE",
        "channelId": "YOUR_VOICE_CHANNEL_ID",
        "mute": false,
        "deaf": false,
        "stream": false
    }
]
```

**Parameters:**
- `token`: Discord bot token (required)
- `channelId`: Voice channel ID to join (required)
- `mute`: Set to `true` to mute the bot (optional)
- `deaf`: Set to `true` to deafen the bot (optional)
- `stream`: Set to `true` to enable streaming (optional)

### 5. Run the Bot
```bash
npm start
```

Or directly:
```bash
node index.js
```

## Troubleshooting

### "Cannot find module" errors
If you get module not found errors, reinstall dependencies:
```bash
npm install --force
```

### Bot not connecting
- Verify the token is valid
- Check the channel ID is correct and is a voice channel
- Ensure the bot has permissions in that server

### FFmpeg errors
For audio streaming, you may need FFmpeg installed:
- **Windows**: Install from https://ffmpeg.org/download.html or use `choco install ffmpeg`
- **Mac**: `brew install ffmpeg`
- **Linux**: `sudo apt-get install ffmpeg`

## Quick Start Commands

```bash
# Install dependencies
npm install

# Run the bot
npm start

# Run with debugging
npm run dev

# Check dependencies are installed
npm run check
```
