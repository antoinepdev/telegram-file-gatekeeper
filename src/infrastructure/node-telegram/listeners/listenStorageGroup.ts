import { bot } from '../client.ts'

type FileHandler = (fileMessageId: number) => Promise<void>

interface Props {
	storageGroupId: number
	onFile: FileHandler
}

export async function listenStorageGroup({ storageGroupId, onFile }: Props) {
	bot.on('message', async (ctx) => {
		if (ctx.chatId !== storageGroupId) return
		if (!ctx.message?.video && !ctx.message?.document) return

		const fileMessageId = ctx.message.message_id
		await onFile(fileMessageId)
	})
}
