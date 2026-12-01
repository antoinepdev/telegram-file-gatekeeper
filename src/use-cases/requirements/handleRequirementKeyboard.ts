import type { HandleFileRequestUseCase } from '../files/handleFileRequest.ts'
import type { DeleteRequirementKeyboardUseCase } from './deleteRequirementKeyboard.ts'

interface Props {
	deleteRequirementKeyboard: DeleteRequirementKeyboardUseCase
	handleFileRequest: HandleFileRequestUseCase
}

export class HandleRequirementKeyboardUseCase {
	readonly #deleteRequirementKeyboard: DeleteRequirementKeyboardUseCase
	readonly #handleFileRequest: HandleFileRequestUseCase

	constructor({ deleteRequirementKeyboard, handleFileRequest }: Props) {
		this.#deleteRequirementKeyboard = deleteRequirementKeyboard
		this.#handleFileRequest = handleFileRequest
	}

	async execute({
		keyboardMessageId,
		userId,
		fileMessageId,
	}: {
		keyboardMessageId: number
		userId: number
		fileMessageId: number
	}) {
		await this.#deleteRequirementKeyboard.execute({ chatId: userId, keyboardMessageId })
		await this.#handleFileRequest.execute({ userId, fileMessageId })
	}
}
