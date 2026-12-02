import { Api } from 'teleproto'
import { BroadcastForbiddenError } from 'teleproto/errors'
import type { ReactionRepository } from '../../ports/ReactionRepository.ts'
import { userBot } from './client.ts'

const REACTIONS_PAGE_SIZE = 100

export class TeleprotoReactionRepository implements ReactionRepository {
	async getMessageReactionUserIds({
		chatId,
		messageId,
	}: {
		chatId: number
		messageId: number
	}): Promise<Set<number> | undefined> {
		const peer = await userBot.getInputEntity(chatId)
		const userIds = new Set<number>()
		let offset: string | undefined

		try {
			do {
				const { reactions, nextOffset } = await userBot.invoke(
					new Api.messages.GetMessageReactionsList({ peer, id: messageId, limit: REACTIONS_PAGE_SIZE, offset }),
				)

				reactions.forEach(({ peerId }) => {
					if (peerId instanceof Api.PeerUser) userIds.add(Number(peerId.userId))
				})

				offset = nextOffset
			} while (offset)
		} catch (error) {
			if (error instanceof BroadcastForbiddenError) {
				console.warn('ReactToMessageRequirement only works for groups/supergroups, not channels. Skipping reaction check.')
				return undefined
			}
			throw error
		}

		return userIds
	}
}
