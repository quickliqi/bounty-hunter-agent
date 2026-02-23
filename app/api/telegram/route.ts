import { NextResponse } from 'next/server';
import TelegramBot from 'node-telegram-bot-api';

export const dynamic = 'force-dynamic'; // Ensure Vercel doesn't cache webhook requests

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN as string);
const MY_TELEGRAM_ID = 7882727877; // e.g., 123456789 (Do not put quotes around the number)

export async function POST(request: Request) {
  const body = await request.json();
  
  // Security Check: Only process messages from your exact ID
  if (body.message && body.message.chat.id === MY_TELEGRAM_ID) {
    
    if (body.message.text === '/hunt') {
      await bot.sendMessage(MY_TELEGRAM_ID, 'Agent activated. Spinning up serverless browser to scan HackenProof and Immunefi...');
      
      // We will drop the Puppeteer web3 scraping logic here next.
    }
  }

  return NextResponse.json({ status: 'ok' });
}
