const { PermissionsBitField, EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'kick',
  description: 'Bir kullanıcıyı sunucudan atar.',
  category: 'Moderasyon',
  cooldown: 3,
  async execute(message, args, client) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.KickMembers)) {
      return message.reply('❌ Bu komutu kullanmak için "Üyeleri At" yetkisine sahip olmalısın.');
    }

    const target = message.mentions.members?.first();
    if (!target) {
      return message.reply('⚠️ Lütfen atmak istediğin kullanıcıyı etiketle. Örnek: `w!kick @kullanıcı sebep`');
    }

    if (!target.kickable) {
      return message.reply('❌ Bu kullanıcıyı atamıyorum (rol hiyerarşisi veya yetki sorunu olabilir).');
    }

    const reason = args.slice(1).join(' ') || 'Sebep belirtilmedi.';

    try {
      await target.kick(reason);

      const embed = new EmbedBuilder()
        .setColor('#ED4245')
        .setTitle('👢 Kullanıcı Atıldı')
        .addFields(
          { name: 'Kullanıcı', value: `${target.user.tag}`, inline: true },
          { name: 'Yetkili', value: `${message.author.tag}`, inline: true },
          { name: 'Sebep', value: reason }
        )
        .setTimestamp();

      await message.reply({ embeds: [embed] });
    } catch (err) {
      console.error('❌ kick komutu hatası:', err);
      await message.reply('❌ Kullanıcı atılırken bir hata oluştu.');
    }
  },
};