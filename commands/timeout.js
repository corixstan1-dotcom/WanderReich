const { PermissionsBitField, EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'timeout',
  description: 'Bir kullanıcıyı belirli süre susturur (mute).',
  category: 'Moderasyon',
  cooldown: 3,
  async execute(message, args, client) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
      return message.reply('❌ Bu komutu kullanmak için "Üyeleri Yönet" (Moderate Members) yetkisine sahip olmalısın.');
    }

    const target = message.mentions.members?.first();
    if (!target) {
      return message.reply('⚠️ Lütfen kullanıcıyı etiketle. Örnek: `w!timeout @kullanıcı 10 sebep`');
    }

    const minutes = parseInt(args[1], 10);
    if (!minutes || minutes <= 0 || minutes > 40320) {
      return message.reply('⚠️ Lütfen geçerli bir dakika değeri gir (1-40320 arası). Örnek: `w!timeout @kullanıcı 10 sebep`');
    }

    const reason = args.slice(2).join(' ') || 'Sebep belirtilmedi.';

    try {
      await target.timeout(minutes * 60 * 1000, reason);

      const embed = new EmbedBuilder()
        .setColor('#FEE75C')
        .setTitle('🔇 Kullanıcı Susturuldu')
        .addFields(
          { name: 'Kullanıcı', value: `${target.user.tag}`, inline: true },
          { name: 'Süre', value: `${minutes} dakika`, inline: true },
          { name: 'Yetkili', value: `${message.author.tag}`, inline: true },
          { name: 'Sebep', value: reason }
        )
        .setTimestamp();

      await message.reply({ embeds: [embed] });
    } catch (err) {
      console.error('❌ timeout komutu hatası:', err);
      await message.reply('❌ Kullanıcı susturulurken bir hata oluştu.');
    }
  },
};