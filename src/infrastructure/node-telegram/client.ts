import { Bot } from 'node-telegram-bot-api'
import { run } from 'node-telegram-bot-api/node'
import { ENV } from '../env.ts'

export const bot = new Bot(ENV.telegram.botToken)

export async function runTgBot() {
	console.log('Bot Running...')
	await run(bot)
}
