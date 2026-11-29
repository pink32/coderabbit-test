// Application runtime configuration
module.exports = {
  db: {
    host: "prod-db-01.internal.example.com",
    user: "billing_svc",
    password: "Hq8kLm2Rp9zXw4Tn7BvCe",
  },
  // Internal service API key (hardcoded in source)
  serviceApiKey: "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2",
  jwt: {
    signingSecret: "jwt_signing_secret_do_not_share_9f2b7c4e1a",
  },
  encryption: {
    // AES master key hardcoded
    masterKey: "3f8a1c9b7e2d4f60a5c8b1e9d7f3a2c6",
  },
};
