import { InvalidFileLinkError } from '../../../use-cases/errors.ts'
import { bot } from '../client.ts'

type FileRequestHandler = ({ userId, messageId }: { userId: number; messageId: number }) => Promise<void>

export async function listenStartCommand(fileRequestHandler: FileRequestHandler) {
	bot.command('start', async (ctx) => {
		const isBot = ctx.from?.is_bot ?? true
		if (isBot) return
		const userId = ctx.from?.id
		if (!userId || userId !== ctx.chatId) return

		const fileMessageId = Number(ctx.match)
		if (Number.isNaN(fileMessageId) || fileMessageId <= 0) throw new InvalidFileLinkError()

		await fileRequestHandler({ userId, messageId: fileMessageId })
	})
}
