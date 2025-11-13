require('dotenv').config();


/**
 * Convert thời lượng như "7d", "12h", "30m" sang giây
 */
function parseDuration(value) {
  if (!value) return 7 * 24 * 60 * 60;
  if (value.endsWith('d')) return parseInt(value) * 24 * 60 * 60;
  if (value.endsWith('h')) return parseInt(value) * 60 * 60;
  if (value.endsWith('m')) return parseInt(value) * 60;
  return parseInt(value, 10);
}

module.exports = {
  secret: process.env.JWT_SECRET || 'default_secret',
  expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  refreshSecret: process.env.JWT_REFRESH_SECRET || 'default_refresh_secret',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  refreshTTL: parseDuration(process.env.JWT_REFRESH_EXPIRES_IN),
};