type TelegramUrl = `https://t.me/${string}`

interface JoinChannelProps {
	channelUrl: string
	channelId: number
}

export class JoinChannelRequirement {
	readonly channelUrl: TelegramUrl
	readonly channelId: number

	constructor({ channelUrl, channelId }: JoinChannelProps) {
		if (!channelUrl.startsWith('https://t.me/')) throw new Error(`Invalid JoinChannelRequirement channelUrl: ${channelUrl}`)
		if (!Number.isSafeInteger(channelId) || channelId >= 0)
			throw new Error(`Invalid JoinChannelRequirement channelId: ${channelId}`)

		this.channelUrl = channelUrl as TelegramUrl
		this.channelId = channelId
	}
}

interface ReactToMessageProps {
	chatId: number
	messageId: number
	channelUrl: string
}

export class ReactToMessageRequirement {
	readonly chatId: number
	readonly messageId: number
	readonly channelUrl: TelegramUrl

	constructor({ chatId, messageId, channelUrl }: ReactToMessageProps) {
		if (!channelUrl.startsWith('https://t.me/')) throw new Error(`Invalid JoinChannelRequirement channelUrl: ${channelUrl}`)
		if (!Number.isSafeInteger(chatId) || chatId >= 0) throw new Error(`Invalid ReactToMessageRequirement chatId: ${chatId}`)
		if (!Number.isSafeInteger(messageId) || messageId <= 0)
			throw new Error(`Invalid ReactToMessageRequirement messageId: ${messageId}`)

		this.chatId = chatId
		this.messageId = messageId
		this.channelUrl = channelUrl as TelegramUrl
	}
}

export type Requirement = JoinChannelRequirement | ReactToMessageRequirement
