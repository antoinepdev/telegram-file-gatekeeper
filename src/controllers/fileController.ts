import type { Context } from 'node-telegram-bot-api'
import { errorHandler } from '../middlewares/errorHandler.ts'
import { fileService } from '../services/fileService.ts'

async function sendFileIdHandler(ctx: Context) {
	try {
		if (!ctx.message?.video && !ctx.message?.document) return

		await fileService.sendFileId(ctx)
	} catch (error) {
		errorHandler(error, ctx)
	}
}

export const fileController = {
	sendFileIdHandler,
}
