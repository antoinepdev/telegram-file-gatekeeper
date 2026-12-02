export interface ReactionRepository {
	getMessageReactionUserIds({ chatId, messageId }: { chatId: number; messageId: number }): Promise<Set<number> | undefined>
}
