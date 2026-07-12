const { EmbedBuilder } = require('discord.js');

const CATEGORIES = [
  {
    emoji: '🟩',
    name: 'Catlean',
    note: 'https://catlean.su/',
  },
  {
    emoji: '🟦',
    name: 'Catlean(1.21.4)',
    note: 'https://dosya.co/5kiiexkmiari/catlean.jar.html',
  },
  {
    emoji: '🟥',
    name: 'Nuclear',
    note: 'https://www.mediafire.com/file/muof95ibn0fbmz6/nuclear.zip/file',
  },
  {
    emoji: '⬛',
    name: 'ArvionClient',
    note: 'https://www.mediafire.com/file/69g7n20kqd1akei/ArvionClient.jar/file',
  },
  {
    emoji: '📜',
    name: 'ExosWare',
    note: 'https://dosya.co/ipf5fkdpt49i/ExosWare-Free-Poja.jar.html#google_vignette',
  },
  {
    emoji: '💧',
    name: 'LiquidBounce',
    note: 'https://liquidbounce.net/download',
  },
  {
    emoji: '☠️',
    name: 'Noxium',
    note: 'https://www.mediafire.com/file/isuy5h6x5kt3nt2/noxium+0.2.jar/file',
  },
  {
    emoji: '🔥',
    name: 'Doomsday Client',
    note: 'https://doomsdayclient.com/',
  },
  {
    emoji: '📦',
    name: 'Src',
    note: 'https://dosya.co/8x7d0jj9dhhl/Yeni_WinRAR_ZIP_archive.zip.html',
  },
];

module.exports = {
  name: 'hileler',
  description: 'Mevcut kaynak kategorilerini gösterir.',
  category: 'Kaynak',
  cooldown: 5,
  async execute(message) {
    const embed = new EmbedBuilder()
      .setColor('#ED4245')
      .setTitle('🎮 Wanderich Kaynak Kategorileri')
      .setDescription('Aşağıdaki kaynaklar bu sunucu için tanımlıdır.')
      .addFields(
        CATEGORIES.map((c) => ({
          name: `${c.emoji} ${c.name}`,
          value: c.note,
          inline: false,
        }))
      )
      .setFooter({ text: 'Wanderich Bot' })
      .setTimestamp();

    await message.reply({ embeds: [embed] });
  },
};