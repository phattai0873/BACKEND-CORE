const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');

exports.generateToken = (payload) => {
  return jwt.sign(payload, jwtConfig.secret, {
    expiresIn: jwtConfig.expiresIn,
  });
};

exports.generateRefreshToken = (payload) => {
  return jwt.sign(payload, jwtConfig.refreshSecret, {
    expiresIn: jwtConfig.refreshExpiresIn,
  });
};

exports.verifyRefreshToken = (token) => {
  return jwt.verify(token, jwtConfig.refreshSecret);
};

exports.REFRESH_SECRET = jwtConfig.refreshSecret;
exports.REFRESH_EXPIRES_IN = jwtConfig.refreshTTL;
