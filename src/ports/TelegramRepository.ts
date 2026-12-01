import type { JoinChannelRequirement } from '../entities/Requirement.ts'

export interface TelegramRepository {
	copyMessage({ toChatId, fromChatId, messageId }: { toChatId: number; fromChatId: number; messageId: number }): Promise<void>
	deleteMessage({ chatId, messageId }: { chatId: number; messageId: number }): Promise<void>
	isChatMember({ userId, chatId }: { userId: number; chatId: number }): Promise<boolean>
	sendRequirementsKeyboard({
		chatId,
		requirements,
		fileMessageId,
	}: {
		chatId: number
		requirements: JoinChannelRequirement[]
		fileMessageId: number
	}): Promise<void>
	sendMessage({ chatId, text }: { chatId: number; text: string }): Promise<void>
}
