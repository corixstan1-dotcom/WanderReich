const mongoose = require('mongoose');

const guildSchema = new mongoose.Schema(
  {
    guildId: { type: String, required: true, unique: true },
    prefix: { type: String, default: 'w!' },
    logChannelId: { type: String, default: null },
    aiChannelId: { type: String, default: null },
    staffRoleId: { type: String, default: null },
  },
  { timestamps: true }
);

const Guild = mongoose.model('Guild', guildSchema);

async function connectDB() {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn('⚠️  MONGODB_URI tanımlı değil, veritabanı olmadan devam ediliyor.');
      return;
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB bağlantısı başarılı.');
  } catch (err) {
    console.error('❌ MongoDB bağlantı hatası:', err.message);
  }
}

async function getGuildConfig(guildId) {
  const defaultConfig = {
    guildId,
    prefix: 'w!',
    logChannelId: null,
    aiChannelId: null,
    staffRoleId: null,
  };

  if (mongoose.connection.readyState !== 1) {
    return defaultConfig;
  }

  try {
    let config = await Guild.findOne({ guildId });
    if (!config) {
      config = await Guild.create({ guildId });
    }
    return config;
  } catch (err) {
    console.error('❌ Guild config alınırken hata:', err.message);
    return defaultConfig;
  }
}

async function updateGuildConfig(guildId, updates) {
  if (mongoose.connection.readyState !== 1) {
    throw new Error('Veritabanı bağlantısı aktif değil.');
  }
  const config = await Guild.findOneAndUpdate(
    { guildId },
    { $set: updates },
    { new: true, upsert: true }
  );
  return config;
}

module.exports = { connectDB, Guild, getGuildConfig, updateGuildConfig };