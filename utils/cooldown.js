
const cooldowns = new Map();

function checkCooldown(userId, commandName, cooldownSeconds = 3) {
  const key = `${userId}-${commandName}`;
  const now = Date.now();
  const expiration = cooldowns.get(key);

  if (expiration && now < expiration) {
    return { onCooldown: true, remaining: ((expiration - now) / 1000).toFixed(1) };
  }

  cooldowns.set(key, now + cooldownSeconds * 1000);
  setTimeout(() => cooldowns.delete(key), cooldownSeconds * 1000);

  return { onCooldown: false };
}

const messageLog = new Map(); // userId -> { count, timer }

const SPAM_LIMIT = 5; // saniyede izin verilen mesaj sayısı
const SPAM_WINDOW_MS = 4000; // zaman penceresi

function isSpamming(userId) {
  const entry = messageLog.get(userId);

  if (!entry) {
    messageLog.set(userId, {
      count: 1,
      timer: setTimeout(() => messageLog.delete(userId), SPAM_WINDOW_MS),
    });
    return false;
  }

  entry.count += 1;

  if (entry.count > SPAM_LIMIT) {
    return true;
  }

  return false;
}

module.exports = { checkCooldown, isSpamming };