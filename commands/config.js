const { EmbedBuilder, ChannelType } = require('discord.js');
const { isStaff } = require('../utils/permissions');
const { updateGuildConfig } = require('../database/mongodb');

module.exports = {
  name: 'config',
  description: 'Bot ayarlarını gösterir/değiştirir. (Sadece yetkililer)',
  category: 'Sistem',
  cooldown: 3,
  async execute(message, args, client, guildConfig) {
    const member = message.member;
    const staffRoleId = guildConfig?.staffRoleId || null;

    if (!args[0]) {
      const embed = new EmbedBuilder()
        .setColor('#57F287')
        .setTitle('⚙️ Wanderich Sunucu Ayarları')
        .addFields(
          { name: 'Prefix', value: `\`${guildConfig?.prefix || 'w!'}\``, inline: true },
          {
            name: 'Log Kanalı',
            value: guildConfig?.logChannelId ? `<#${guildConfig.logChannelId}>` : 'Ayarlanmamış',
            inline: true,
          },
          {
            name: 'AI Analiz Kanalı',
            value: guildConfig?.aiChannelId ? `<#${guildConfig.aiChannelId}>` : 'Ayarlanmamış',
            inline: true,
          },
          {
            name: 'Yetkili Rolü',
            value: guildConfig?.staffRoleId ? `<@&${guildConfig.staffRoleId}>` : 'Ayarlanmamış',
            inline: true,
          }
        )
        .setFooter({
          text: 'Ayarları değiştirmek için: w!config <ayar> <değer> (sadece yetkililer)',
        });

      return message.reply({ embeds: [embed] });
    }

    // Bu noktadan sonrası ayar DEĞİŞTİRME işlemleri -> sadece yetkililer
    if (!isStaff(member, staffRoleId)) {
      return message.reply('❌ Bu komutu kullanmak için yetkiniz yok.');
    }

    const subcommand = args[0].toLowerCase();

    try {
      switch (subcommand) {
        case 'setlog': {
          const channel = message.mentions.channels.first();
          if (!channel || channel.type !== ChannelType.GuildText) {
            return message.reply('⚠️ Lütfen geçerli bir metin kanalı etiketleyin. Örnek: `w!config setlog #log`');
          }
          await updateGuildConfig(message.guild.id, { logChannelId: channel.id });
          return message.reply(`✅ Log kanalı ${channel} olarak ayarlandı.`);
        }

        case 'setai': {
          const channel = message.mentions.channels.first();
          if (!channel || channel.type !== ChannelType.GuildText) {
            return message.reply('⚠️ Lütfen geçerli bir metin kanalı etiketleyin. Örnek: `w!config setai #analiz`');
          }
          await updateGuildConfig(message.guild.id, { aiChannelId: channel.id });
          return message.reply(`✅ AI analiz kanalı ${channel} olarak ayarlandı.`);
        }

        case 'setprefix': {
          const newPrefix = args[1];
          if (!newPrefix || newPrefix.length > 5) {
            return message.reply('⚠️ Lütfen 5 karakterden kısa geçerli bir prefix belirtin. Örnek: `w!config setprefix !`');
          }
          await updateGuildConfig(message.guild.id, { prefix: newPrefix });
          return message.reply(`✅ Prefix \`${newPrefix}\` olarak güncellendi.`);
        }

        case 'setrole': {
          const role = message.mentions.roles.first();
          if (!role) {
            return message.reply('⚠️ Lütfen geçerli bir rol etiketleyin. Örnek: `w!config setrole @Yetkili`');
          }
          await updateGuildConfig(message.guild.id, { staffRoleId: role.id });
          return message.reply(`✅ Yetkili rolü ${role} olarak ayarlandı.`);
        }

        default:
          return message.reply(
            '⚠️ Geçersiz alt komut. Kullanılabilir alt komutlar: `setlog`, `setai`, `setprefix`, `setrole`'
          );
      }
    } catch (err) {
      console.error('❌ config komutu hatası:', err);
      return message.reply('❌ Ayar güncellenirken bir hata oluştu. Veritabanı bağlantınızı kontrol edin.');
    }
  },
};