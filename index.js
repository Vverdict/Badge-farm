const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

// Your Personal Account Token (User Token)
const USER_TOKEN = process.env.DISCORD_USER_TOKEN;

// Stream Configuration
const STREAM_TITLE = 'Farming Badge | Chill Vibes';
const STREAM_URL = 'https://www.youtube.com/watch?v=rcXv9totKfA';

// Debug: Verify token is loaded
console.log('Token loaded:', USER_TOKEN ? `Yes (starts with ${USER_TOKEN.substring(0, 10)}...)` : 'No');
if (USER_TOKEN) {
  console.log('Token length:', USER_TOKEN.length);
  console.log('Token parts:', USER_TOKEN.split('.').length);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildPresences
  ]
});

// Global error handlers
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('exit', (code) => {
  console.log(`Process exiting with code: ${code}`);
});

// Connection timeout
setTimeout(() => {
  if (!client.user) {
    console.error('Error: Client failed to connect within 30 seconds. Check token and network.');
    process.exit(1);
  }
}, 30000);

client.once('ready', async () => {
  console.log(`[Stealth] Logged in as ${client.user.tag}`);
  
  try {
    await client.user.setActivity(STREAM_TITLE, {
      type: ActivityType.Streaming,
      url: STREAM_URL
    });
    console.log(`[Stealth] Activity set successfully`);
  } catch (error) {
    console.error('[Stealth] Failed to set activity:', error);
  }
  
  console.log(`[Stealth] Keeping connection alive...`);
});

// Handle errors
client.on('error', console.error);
client.on('warn', console.warn);
client.on('disconnect', () => {
  console.log('[Stealth] Disconnected. Attempting to reconnect...');
});
client.on('reconnecting', () => {
  console.log('[Stealth] Reconnecting...');
});

// Keep the process alive
setInterval(() => {
  console.log('[Stealth] Heartbeat - Client is alive');
}, 60000);

// Start the client
if (!USER_TOKEN) {
  console.error('Error: DISCORD_USER_TOKEN environment variable is missing.');
  process.exit(1);
} else {
  client.login(USER_TOKEN);
}
