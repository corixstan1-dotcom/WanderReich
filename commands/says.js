const { PermissionsBitField } = require('discord.js');

module.exports = {
  name: 'say',
  description: 'Botun belirtilen mesajı yazmasını sağlar.',
  category: 'Diğer',
  cooldown: 3,
  async execute(message, args, client, guildConfig) {
    const staffRoleId = guildConfig?.staffRoleId || null;
    const isAdmin = message.member.permissions.has(PermissionsBitField.Flags.Administrator);
    const hasStaffRole = staffRoleId && message.member.roles.cache.has(staffRoleId);

    if (!isAdmin && !hasStaffRole) {
      return message.reply('❌ Bu komutu kullanmak için yetkiniz yok.');
    }

    const text = args.join(' ');
    if (!text) {
      return message.reply('⚠️ Lütfen bir mesaj belirt. Örnek: `w!say Merhaba dünya!`');
    }

    try {
      await message.delete().catch(() => {});
      await message.channel.send(text);
    } catch (err) {
      console.error('❌ say komutu hatası:', err);
    }
  },
};