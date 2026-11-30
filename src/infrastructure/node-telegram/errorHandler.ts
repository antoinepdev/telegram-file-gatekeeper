import { type Context, TelegramApiError } from 'node-telegram-bot-api'
import { InvalidFileLinkError } from '../../use-cases/errors.ts'
import { USER_BLOCKS_BOT_ERROR_MESSAGE } from './utils/constants.ts'

export function handleBotError(error: unknown, ctx: Context) {
	if (error instanceof InvalidFileLinkError) return ctx.reply(error.message).catch(() => {})
	if (error instanceof TelegramApiError && error.description.includes(USER_BLOCKS_BOT_ERROR_MESSAGE)) return

	console.log(error instanceof Error ? error.message : error)
	return ctx.reply('Server internal error. Please try later.').catch(() => {})
}
