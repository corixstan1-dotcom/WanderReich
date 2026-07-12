const { PermissionsBitField, EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'ban',
  description: 'Bir kullanıcıyı sunucudan yasaklar.',
  category: 'Moderasyon',
  cooldown: 3,
  async execute(message, args, client) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.BanMembers)) {
      return message.reply('❌ Bu komutu kullanmak için "Üyeleri Yasakla" yetkisine sahip olmalısın.');
    }

    const target = message.mentions.members?.first();
    if (!target) {
      return message.reply('⚠️ Lütfen yasaklamak istediğin kullanıcıyı etiketle. Örnek: `w!ban @kullanıcı sebep`');
    }

    if (!target.bannable) {
      return message.reply('❌ Bu kullanıcıyı yasaklayamıyorum (rol hiyerarşisi veya yetki sorunu olabilir).');
    }

    const reason = args.slice(1).join(' ') || 'Sebep belirtilmedi.';

    try {
      await target.ban({ reason });

      const embed = new EmbedBuilder()
        .setColor('#ED4245')
        .setTitle('🔨 Kullanıcı Yasaklandı')
        .addFields(
          { name: 'Kullanıcı', value: `${target.user.tag}`, inline: true },
          { name: 'Yetkili', value: `${message.author.tag}`, inline: true },
          { name: 'Sebep', value: reason }
        )
        .setTimestamp();

      await message.reply({ embeds: [embed] });
    } catch (err) {
      console.error('❌ ban komutu hatası:', err);
      await message.reply('❌ Kullanıcı yasaklanırken bir hata oluştu.');
    }
  },
};