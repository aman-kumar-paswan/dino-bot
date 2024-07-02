const TelegramBot = require('node-telegram-bot-api');



const token = '7232229698:AAFh-JqE1KjuXJZdAWtZpHOnMKP7-RdO2Dk';  
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const name = msg.from.username || msg.from.first_name;

  console.log(chatId, name);

  const opts = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: 'Follow on Twitter', url: 'https://twitter.com/YourTwitterHandle' },
          { text: 'Join Telegram', url: 'https://t.me/YourTelegramChannel' }
        ],
        [
          { text: 'Open Web App',     web_app: { url: 'https://stately-lollipop-d9e631.netlify.app/' } }
        ]
      ]
    }
  };

  bot.sendMessage(chatId, `Hello, ${name}! Welcome to the game. Please take the following actions:`, opts);
});
console.log('Telegram bot is running...');








