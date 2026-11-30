import type { TelegramRepository } from '../../ports/TelegramRepository.ts'

interface Props {
	telegramRepository: TelegramRepository
	storageGroupId: number
	botUrl: string
}

export class SendFileLinkUseCase {
	readonly #telegramRepository: TelegramRepository
	readonly #storageGroupId: number
	readonly #botUrl: string

	constructor({ telegramRepository, storageGroupId, botUrl }: Props) {
		this.#telegramRepository = telegramRepository
		this.#storageGroupId = storageGroupId
		this.#botUrl = botUrl
	}

	async execute(fileMessageId: number) {
		const fileLink = `${this.#botUrl}?start=${fileMessageId}`
		await this.#telegramRepository.sendMessage({ chatId: this.#storageGroupId, text: fileLink })
	}
}
