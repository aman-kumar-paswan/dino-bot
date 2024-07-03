const TelegramBot = require('node-telegram-bot-api');

const token = '7232229698:AAFh-JqE1KjuXJZdAWtZpHOnMKP7-RdO2Dk';  
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const username = msg.from.username || msg.from.first_name;

  console.log(chatId, username);

  const webAppUrl = `https://stately-lollipop-d9e631.netlify.app/?username=${encodeURIComponent(username)}`;

  const opts = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: 'Follow on Twitter', url: 'https://twitter.com/YourTwitterHandle' },
          { text: 'Join Telegram', url: 'https://t.me/YourTelegramChannel' }
        ],
        [
          { text: 'Open Web App', web_app: { url: webAppUrl } }
        ]
      ]
    }
  };

  bot.sendMessage(chatId, `Hello, ${username}! Welcome to the game. Please take the following actions:`, opts);
});

console.log('Telegram bot is running...');