require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, GatewayIntentBits, Collection, Partials } = require('discord.js');
const { connectDB } = require('./database/mongodb');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.Message, Partials.Channel],
});

client.commands = new Collection();
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  if (!command?.name || typeof command.execute !== 'function') {
    console.warn(`⚠️  ${file} geçerli bir komut yapısına sahip değil, atlanıyor.`);
    continue;
  }
  client.commands.set(command.name, command);
  console.log(`✅ Komut yüklendi: ${command.name}`);
}

const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter((file) => file.endsWith('.js'));

for (const file of eventFiles) {
  const event = require(path.join(eventsPath, file));
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client));
  }
  console.log(`✅ Event yüklendi: ${event.name}`);
}

process.on('unhandledRejection', (error) => {
  console.error('❌ İşlenmeyen Promise hatası:', error);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Yakalanmayan hata:', error);
});

client.on('error', (error) => {
  console.error('❌ Discord client hatası:', error);
});

async function start() {
  if (!process.env.TOKEN) {
    console.error('❌ .env dosyasında TOKEN bulunamadı. Lütfen .env.example dosyasını inceleyin.');
    process.exit(1);
  }

  await connectDB();

  try {
    await client.login(process.env.TOKEN);
  } catch (err) {
    console.error('❌ Bot giriş yapamadı. TOKEN değerini kontrol edin:', err.message);
    process.exit(1);
  }
}

start();