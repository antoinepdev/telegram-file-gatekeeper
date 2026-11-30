import { Bot } from 'node-telegram-bot-api'
import { run } from 'node-telegram-bot-api/node'
import { ENV } from '../../config/constants.ts'

export const bot = new Bot(ENV.BOT_TOKEN!)

export async function runTgBot() {
	await run(bot)
}
