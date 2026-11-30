type TelegramUrl = `https://t.me/${string}`

interface Props {
	channelUrl: string
	channelId: number
}

export class JoinChannelRequirement {
	readonly channelUrl: TelegramUrl
	readonly channelId: number

	constructor({ channelUrl, channelId }: Props) {
		if (!channelUrl.startsWith('https://t.me/')) throw new Error(`Invalid JoinChannelRequirement channelUrl: ${channelUrl}`)
		if (!Number.isSafeInteger(channelId) || channelId >= 0)
			throw new Error(`Invalid JoinChannelRequirement channelId: ${channelId}`)

		this.channelUrl = channelUrl as TelegramUrl
		this.channelId = channelId
	}
}
