import type { JoinChannelRequirement } from '../../entities/Requirement.ts'
import type { TelegramRepository } from '../../ports/TelegramRepository.ts'

interface Props {
	requirements: JoinChannelRequirement[]
	telegramRepository: TelegramRepository
}

export class GetDissatisfiedRequirementsUseCase {
	readonly #requirements: JoinChannelRequirement[]
	readonly #telegramRepository: TelegramRepository

	constructor({ requirements, telegramRepository }: Props) {
		this.#requirements = requirements
		this.#telegramRepository = telegramRepository
	}

	async execute(userId: number): Promise<JoinChannelRequirement[]> {
		const dissatisfiedRequirements: JoinChannelRequirement[] = []

		for (const requirement of this.#requirements) {
			const isChatMember = await this.#telegramRepository.isChatMember({ userId, chatId: requirement.channelId })
			if (!isChatMember) dissatisfiedRequirements.push(requirement)
		}

		return dissatisfiedRequirements
	}
}
