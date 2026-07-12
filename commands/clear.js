const { PermissionsBitField } = require('discord.js');

module.exports = {
  name: 'clear',
  description: 'Kanaldan belirtilen sayıda mesaj siler.',
  category: 'Moderasyon',
  cooldown: 5,
  async execute(message, args, client) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)) {
      return message.reply('❌ Bu komutu kullanmak için "Mesajları Yönet" yetkisine sahip olmalısın.');
    }

    const amount = parseInt(args[0], 10);
    if (!amount || amount <= 0 || amount > 100) {
      return message.reply('⚠️ Lütfen 1-100 arası bir sayı belirt. Örnek: `w!clear 20`');
    }

    try {
      const deleted = await message.channel.bulkDelete(amount + 1, true); // +1 komutun kendisini de siler
      const reply = await message.channel.send(`🧹 ${deleted.size - 1} mesaj silindi.`);
      setTimeout(() => reply.delete().catch(() => {}), 4000);
    } catch (err) {
      console.error('❌ clear komutu hatası:', err);
      await message.reply('❌ Mesajlar silinirken bir hata oluştu (14 günden eski mesajlar toplu silinemez).');
    }
  },
};