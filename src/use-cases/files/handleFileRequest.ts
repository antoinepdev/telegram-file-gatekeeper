import type { GetDissatisfiedRequirementsUseCase } from '../requirements/getDissatisfiedRequirements.ts'
import type { SendRequirementKeyboardUseCase } from '../requirements/sendRequirementKeyboard.ts'
import type { SendFileUseCase } from './sendFile.ts'

interface Props {
	getDissatisfiedRequirements: GetDissatisfiedRequirementsUseCase
	sendRequirementKeyboard: SendRequirementKeyboardUseCase
	sendFile: SendFileUseCase
	storageGroupId: number
}

export class HandleFileRequestUseCase {
	readonly #getDissatisfiedRequirements: GetDissatisfiedRequirementsUseCase
	readonly #sendRequirementKeyboard: SendRequirementKeyboardUseCase
	readonly #sendFile: SendFileUseCase
	readonly #storageGroupId: number

	constructor({ getDissatisfiedRequirements, sendRequirementKeyboard, sendFile, storageGroupId }: Props) {
		this.#getDissatisfiedRequirements = getDissatisfiedRequirements
		this.#sendRequirementKeyboard = sendRequirementKeyboard
		this.#sendFile = sendFile
		this.#storageGroupId = storageGroupId
	}
	async execute({ userId, fileMessageId }: { userId: number; fileMessageId: number }) {
		const dissatisfiedRequirements = await this.#getDissatisfiedRequirements.execute(userId)
		if (dissatisfiedRequirements.length > 0)
			await this.#sendRequirementKeyboard.execute({ chatId: userId, requirements: dissatisfiedRequirements, fileMessageId })
		else await this.#sendFile.execute({ toChatId: userId, storageGroupId: this.#storageGroupId, fileMessageId })
	}
}
