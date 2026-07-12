const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'help',
  description: 'Kullanılabilir tüm komutları gösterir.',
  category: 'Genel',
  cooldown: 5,
  async execute(message, args, client, guildConfig) {
    const prefix = guildConfig?.prefix || 'w!';

    const embed = new EmbedBuilder()
      .setColor('#5865F2')
      .setTitle('🛠️ Wanderich Komutları')
      .setDescription('Aşağıda kategorilere ayrılmış tüm komutları bulabilirsin.')
      .addFields(
        {
          name: '🎮 Kaynak Komutları',
          value: `\`${prefix}hileler\`\n→ Sunucudaki kaynak/kategori listesini gösterir.`,
        },
        {
          name: '⚙️ Sistem',
          value: `\`${prefix}config\`\n→ Bot ayarlarını gösterir, yetkililer değiştirebilir.`,
        },
        {
          name: '🛡️ Moderasyon',
          value:
            `\`${prefix}kick @kullanıcı [sebep]\`\n` +
            `\`${prefix}ban @kullanıcı [sebep]\`\n` +
            `\`${prefix}timeout @kullanıcı <dakika> [sebep]\`\n` +
            `\`${prefix}clear <sayı>\`\n` +
            `→ Sadece ilgili yetkiye sahip kullanıcılar tarafından kullanılabilir.`,
        },
        {
          name: '💬 Diğer',
          value: `\`${prefix}say <mesaj>\`\n→ Botun belirttiğin mesajı yazmasını sağlar. (Sadece yetkililer)`,
        }
      )
      .setFooter({ text: 'Wanderich Bot' })
      .setTimestamp();

    await message.reply({ embeds: [embed] });
  },
};