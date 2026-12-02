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

export type Requirement = JoinChannelRequirement | ReactToMessageRequirement
