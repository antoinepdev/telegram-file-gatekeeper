import { JoinChannelRequirement, ReactToMessageRequirement, type Requirement } from '../entities/Requirement.ts'
import requirementsJson from '../requirements.json' with { type: 'json' }

interface RequirementConfig {
	channelUrl: string
	chatId: number
	messageId?: number
}

const requirements: RequirementConfig[] = requirementsJson

export const REQUIREMENTS: Requirement[] = []

requirements.forEach(({ chatId, channelUrl, messageId }) => {
	if (messageId) REQUIREMENTS.push(new ReactToMessageRequirement({ chatId, messageId, channelUrl }))
	else REQUIREMENTS.push(new JoinChannelRequirement({ channelUrl, channelId: chatId }))
})
