import type { TelegramRepository } from '../../ports/TelegramRepository.ts'

export class SendFileUseCase {
	readonly #telegramRepository: TelegramRepository

	constructor(telegramRepository: TelegramRepository) {
		this.#telegramRepository = telegramRepository
	}

	async execute({
		toChatId,
		storageGroupId,
		fileMessageId,
	}: {
		toChatId: number
		storageGroupId: number
		fileMessageId: number
	}) {
		await this.#telegramRepository.copyMessage({ toChatId, fromChatId: storageGroupId, messageId: fileMessageId })
	}
}
