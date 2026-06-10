const mc = require('minecraft-protocol');

const serverHost = 'SKLSMPLOL.aternos.me';
const serverPort = 25565; // Default, Aternos may change it - check in dashboard
const botUsername = 'MyBot' + Math.floor(Math.random() * 1000); // Random to avoid conflicts
const mcVersion = '1.21'; // Change this to match your Aternos server version!

const client = mc.createClient({
  host: serverHost,
  port: serverPort,
  username: botUsername,
  version: mcVersion,
  auth: 'offline' // Aternos cracked/offline mode usually
});

client.on('connect', () => {
  console.log(`[${botUsername}] Connected to ${serverHost}`);
});

client.on('login', () => {
  console.log(`[${botUsername}] Logged in!`);
  // Send chat message
  setTimeout(() => {
    client.write('chat', { message: JSON.stringify({ text: 'Hello from Grok bot!' }) });
  }, 2000);
});

client.on('chat', (data) => {
  console.log(`Chat: ${data.message}`);
  // Simple echo if mentions bot
  if (data.message.toLowerCase().includes('bot')) {
    client.write('chat', { message: JSON.stringify({ text: 'Hi there!' }) });
  }
});

client.on('disconnect', (packet) => {
  console.log('Disconnected:', packet.reason);
});

client.on('error', (err) => {
  console.error('Error:', err);
});

// Basic keep alive / position handling
client.on('position', (data) => {
  console.log('Position received, confirming...');
  client.write('teleport_confirm', { teleportId: data.teleportId });
});

// Add more packet handlers as needed
console.log('Bot starting... Connect your server and start it on Aternos first!');