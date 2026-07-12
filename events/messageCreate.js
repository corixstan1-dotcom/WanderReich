const { getGuildConfig } = require('../database/mongodb');
const { checkCooldown, isSpamming } = require('../utils/cooldown');

const DEFAULT_PREFIX = 'w!';

module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    // Bot mesajlarını ve DM'leri yoksay
    if (message.author.bot || !message.guild) return;

    // --- Spam koruması ---
    if (isSpamming(message.author.id)) {
      return;
    }

    let guildConfig;
    try {
      guildConfig = await getGuildConfig(message.guild.id);
    } catch (err) {
      console.error('❌ Guild config alınamadı:', err.message);
    }

    const prefix = guildConfig?.prefix || DEFAULT_PREFIX;

    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/\s+/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);
    if (!command) return;

    // --- Cooldown kontrolü ---
    const cooldownSeconds = command.cooldown ?? 3;
    const { onCooldown, remaining } = checkCooldown(message.author.id, command.name, cooldownSeconds);

    if (onCooldown) {
      return message.reply(`⏳ Bu komutu tekrar kullanmadan önce **${remaining} saniye** beklemelisin.`).catch(() => {});
    }

    try {
      await command.execute(message, args, client, guildConfig);

      // Log kanalı ayarlıysa komut kullanımını logla
      if (guildConfig?.logChannelId) {
        const logChannel = message.guild.channels.cache.get(guildConfig.logChannelId);
        if (logChannel?.isTextBased() && logChannel.id !== message.channel.id) {
          logChannel
            .send(
              `📝 \`${message.author.tag}\` (${message.author.id}) → \`${prefix}${commandName}\` komutunu #${message.channel.name} kanalında kullandı.`
            )
            .catch(() => {});
        }
      }
    } catch (err) {
      console.error(`❌ "${commandName}" komutu çalıştırılırken hata oluştu:`, err);
      message.reply('❌ Komut çalıştırılırken beklenmedik bir hata oluştu.').catch(() => {});
    }
  },
};