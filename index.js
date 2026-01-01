const { Telegraf, Markup } = require('telegraf');

const bot = new Telegraf('8234200983:AAH5bas9W6WZPfAS1mdC_EvSwfL2b0QC3PM');
const MINI_APP_URL = 'https://emote-web.netlify.app/';

bot.start((ctx) => {
  ctx.reply(
    '✨ *MKC FF EXPERIMENT* ✨

' +
    '🎩 *Luxury Emote Experience*

' +
    '♦️ Premium Gallery
' +
    '♦️ Instant UID Send
' +
    '♦️ 100+ Exclusive Dances

' +
    '👑 *Elite Gaming Tools*',
    {
      parse_mode: 'Markdown',
      reply_markup: Markup.inlineKeyboard([
        [Markup.button.webApp('💎 Luxury Mini App', MINI_APP_URL)],
        [Markup.button.callback('⭐ Elite Review', 'review')],
        [Markup.button.url('🏆 VIP Channel', 't.me/mkcff')],
        [Markup.button.callback('👑 About', 'about')]
      ])
    }
  );
});

bot.action('review', (ctx) => ctx.answerCbQuery('Thank you Elite! ⭐'));
bot.action('about', (ctx) => ctx.answerCbQuery('MKC FF - Saraikela Dev'));

bot.launch();