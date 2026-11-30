import type { TelegramRepository } from '../../ports/TelegramRepository.ts'

export class DeleteRequirementKeyboardUseCase {
	readonly #telegramRepository: TelegramRepository

	constructor(telegramRepository: TelegramRepository) {
		this.#telegramRepository = telegramRepository
	}

	async execute({ chatId, keyboardMessageId }: { chatId: number; keyboardMessageId: number }) {
		await this.#telegramRepository.deleteMessage({ chatId, messageId: keyboardMessageId })
	}
}
