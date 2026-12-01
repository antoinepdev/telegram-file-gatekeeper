import type { JoinChannelRequirement } from '../../entities/Requirement.ts'
import type { TelegramRepository } from '../../ports/TelegramRepository.ts'
import { ENV } from '../env.ts'
import { bot } from './client.ts'
import { buildRequirementKeyboard } from './utils/buildRequirementKeyboard.ts'

export class NodeTelegramRepository implements TelegramRepository {
	async copyMessage({
		toChatId,
		fromChatId,
		messageId,
	}: {
		toChatId: number
		fromChatId: number
		messageId: number
	}): Promise<void> {
		await bot.api.copyMessage({ chat_id: toChatId, from_chat_id: fromChatId, message_id: messageId })
	}

	async deleteMessage({ chatId, messageId }: { chatId: number; messageId: number }): Promise<void> {
		await bot.api.deleteMessage({ chat_id: chatId, message_id: messageId })
	}

	async isChatMember({ userId, chatId }: { userId: number; chatId: number }): Promise<boolean> {
		const chatMember = await bot.api.getChatMember({ user_id: userId, chat_id: chatId })
		if (chatMember.status === 'left') return false
		else return true
	}

	async sendRequirementsKeyboard({
		chatId,
		requirements,
		fileMessageId,
	}: {
		chatId: number
		requirements: JoinChannelRequirement[]
		fileMessageId: number
	}): Promise<void> {
		const requirementKeyboard = buildRequirementKeyboard({ requirements, fileMessageId })

		await bot.api.sendMessage({
			chat_id: chatId,
			text: ENV.telegram.requirementKeyboardPrompt,
			reply_markup: requirementKeyboard,
		})
	}

	async sendMessage({ chatId, text }: { chatId: number; text: string }) {
		await bot.api.sendMessage({ chat_id: chatId, text })
	}
}
