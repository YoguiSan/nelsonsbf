const config = {
  coinImpUrl: process.env.GATSBY_COIN_IMP_URL,
  coinImpToken: process.env.GATSBY_COIN_IMP_TOKEN,
  environment: process.env.GATSBY_ENVIRONMENT,
  flaskBackendUrl: process.env.GATSBY_FLASK_BACKEND_URL,
  springBackendUrl: process.env.GATSBY_SPRING_BACKEND_URL,
  nodeBackendUrl: process.env.GATSBY_NODE_BACKEND_URL,
  telegramToken: process.env.GATSBY_TELEGRAM_API_TOKEN,
  telegramChatId: process.env.GATSBY_TELEGRAM_CHAT_ID,
  homepage: process.env.GATSBY_HOMEPAGE || 'main',
  language: process.env.GATSBY_LANGUAGE || 'pt-br',
};

export default config;
