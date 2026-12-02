import { JoinChannelRequirement, ReactToMessageRequirement, type Requirement } from '../entities/Requirement.ts'
import requirementsJson from '../requirements.json' with { type: 'json' }

interface RequirementConfig {
	groupUrl: string
	groupId: number
	messageId?: number
}

const requirements: RequirementConfig[] = requirementsJson

export const REQUIREMENTS: Requirement[] = []

requirements.forEach(({ groupId, groupUrl, messageId }) => {
	if (messageId) REQUIREMENTS.push(new ReactToMessageRequirement({ groupId, messageId, groupUrl }))
	else REQUIREMENTS.push(new JoinChannelRequirement({ channelUrl: groupUrl, channelId: groupId }))
})
