import type { TelegramRepository } from '../../ports/TelegramRepository.ts'

export class SendRequirementKeyboardUseCase {
	readonly #telegramRepository: TelegramRepository

	constructor(telegramRepository: TelegramRepository) {
		this.#telegramRepository = telegramRepository
	}

	async execute({ chatId, requirements, fileMessageId }: Parameters<TelegramRepository['sendRequirementsKeyboard']>[0]) {
		await this.#telegramRepository.sendRequirementsKeyboard({ chatId, requirements, fileMessageId })
	}
}
