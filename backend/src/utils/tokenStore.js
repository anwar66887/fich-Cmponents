/**
 * @file tokenStore.js
 * @description Simple in-memory refresh token store
 * For production, replace with Redis or database
 */

const refreshTokens = new Map();

// Store a refresh token
const storeRefreshToken = (userId, token, expiresIn) => {
  refreshTokens.set(token, {
    userId,
    createdAt: Date.now(),
    expiresIn, // in milliseconds
  });
};

// Verify a refresh token
const verifyRefreshToken = (token) => {
  const tokenData = refreshTokens.get(token);

  if (!tokenData) {
    return null;
  }

  // Check if expired
  if (Date.now() - tokenData.createdAt > tokenData.expiresIn) {
    refreshTokens.delete(token);
    return null;
  }

  return tokenData;
};

// Revoke a refresh token (logout)
const revokeRefreshToken = (token) => {
  refreshTokens.delete(token);
};

// Revoke all tokens for a user
const revokeAllUserTokens = (userId) => {
  for (const [token, data] of refreshTokens.entries()) {
    if (data.userId === userId) {
      refreshTokens.delete(token);
    }
  }
};

module.exports = {
  storeRefreshToken,
  verifyRefreshToken,
  revokeRefreshToken,
  revokeAllUserTokens,
};
