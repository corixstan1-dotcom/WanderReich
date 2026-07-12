const { ActivityType } = require('discord.js');

module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    console.log('Wanderich aktif! 🌐');
    console.log(`📡 Giriş yapılan kullanıcı: ${client.user.tag}`);
    console.log(`📦 ${client.guilds.cache.size} sunucuda aktif.`);

    client.user.setPresence({
      activities: [{ name: 'w!help | Wanderich', type: ActivityType.Watching }],
      status: 'online',
    });
  },
};