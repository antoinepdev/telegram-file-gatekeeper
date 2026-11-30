import type { Context } from 'node-telegram-bot-api'

async function replyMessage(ctx: Context, message: string): Promise<void> {
	await ctx.reply(message)
}

export const telegramRepository = {
	replyMessage,
}
