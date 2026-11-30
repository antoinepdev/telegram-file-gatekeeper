import { Bot } from 'node-telegram-bot-api'
import { run } from 'node-telegram-bot-api/node'
import { ENV } from './config/constants.ts'
import { privateGroupListener } from './listeners/privateGroupListener.ts'

export const bot = new Bot(ENV.BOT_TOKEN!)

bot.on('message', privateGroupListener)

console.log('Running...')

await run(bot)
