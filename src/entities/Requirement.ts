type TelegramUrl = `https://t.me/${string}`

interface JoinChatProps {
	chatUrl: string
	chatId: number
}

export class JoinChatRequirement {
	readonly chatUrl: TelegramUrl
	readonly chatId: number

	constructor({ chatUrl, chatId }: JoinChatProps) {
		if (!chatUrl.startsWith('https://t.me/')) throw new Error(`Invalid JoinChatRequirement chatUrl: ${chatUrl}`)
		if (!Number.isSafeInteger(chatId) || chatId >= 0) throw new Error(`Invalid JoinChatRequirement chatId: ${chatId}`)

		this.chatUrl = chatUrl as TelegramUrl
		this.chatId = chatId
	}
}

interface ReactToMessageProps {
	groupId: number
	messageId: number
	groupUrl: string
}

export class ReactToMessageRequirement {
	readonly groupId: number
	readonly messageId: number
	readonly groupUrl: TelegramUrl

	constructor({ groupId, messageId, groupUrl }: ReactToMessageProps) {
		if (!groupUrl.startsWith('https://t.me/')) throw new Error(`Invalid ReactToMessageRequirement groupUrl: ${groupUrl}`)
		if (!Number.isSafeInteger(groupId) || groupId >= 0) throw new Error(`Invalid ReactToMessageRequirement groupId: ${groupId}`)
		if (!Number.isSafeInteger(messageId) || messageId <= 0)
			throw new Error(`Invalid ReactToMessageRequirement messageId: ${messageId}`)

		this.groupId = groupId
		this.messageId = messageId
		this.groupUrl = groupUrl as TelegramUrl
	}
}

export type Requirement = JoinChatRequirement | ReactToMessageRequirement
