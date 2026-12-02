import { JoinChannelRequirement, ReactToMessageRequirement, type Requirement } from '../../entities/Requirement.ts'
import type { ReactionRepository } from '../../ports/ReactionRepository.ts'
import type { TelegramRepository } from '../../ports/TelegramRepository.ts'

interface Props {
	requirements: Requirement[]
	telegramRepository: TelegramRepository
	reactionRepository: ReactionRepository
}

export class GetDissatisfiedRequirementsUseCase {
	readonly #requirements: Requirement[]
	readonly #telegramRepository: TelegramRepository
	readonly #reactionRepository: ReactionRepository

	constructor({ requirements, telegramRepository, reactionRepository }: Props) {
		this.#requirements = requirements
		this.#telegramRepository = telegramRepository
		this.#reactionRepository = reactionRepository
	}

	async execute(userId: number): Promise<Requirement[]> {
		const dissatisfiedRequirements: Requirement[] = []

		for (const requirement of this.#requirements) {
			if (requirement instanceof JoinChannelRequirement) {
				const isChatMember = await this.#telegramRepository.isChatMember({ userId, chatId: requirement.channelId })
				if (!isChatMember) dissatisfiedRequirements.push(requirement)
			} else if (requirement instanceof ReactToMessageRequirement) {
				const reactionUserIds = await this.#reactionRepository.getMessageReactionUserIds({
					chatId: requirement.groupId,
					messageId: requirement.messageId,
				})
				if (reactionUserIds === undefined) continue
				if (!reactionUserIds.has(userId)) dissatisfiedRequirements.push(requirement)
			}
		}

		return dissatisfiedRequirements
	}
}
