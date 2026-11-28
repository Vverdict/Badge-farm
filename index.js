const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

// Your Personal Account Token (User Token)
const USER_TOKEN = process.env.DISCORD_USER_TOKEN;

// Stream Configuration
const STREAM_TITLE = 'Farming Badge | Chill Vibes';
const STREAM_URL = 'https://twitch.tv/yourchannel'; // Can be any URL

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildPresences
  ]
});

client.once('ready', async () => {
  console.log(`[Stealth] Logged in as ${client.user.tag}`);
  
  // Set the activity to "Streaming"
  await client.user.setActivity(STREAM_TITLE, {
    type: ActivityType.Streaming,
    url: https://youtube.com/shorts/rcXv9totKfA?si=4ngaU1USN-OjCZzy
  });

  console.log(`[Stealth] Activity set to: ${STREAM_TITLE}`);
  console.log(`[Stealth] Keeping connection alive...`);
});

// Handle errors
client.on('error', console.error);
client.on('warn', console.warn);

// Start the client
if (!USER_TOKEN) {
  console.error('Error: DISCORD_USER_TOKEN environment variable is missing.');
}
