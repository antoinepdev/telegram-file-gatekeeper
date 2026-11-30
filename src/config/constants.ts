import { JoinChannelRequirement } from '../entities/Requirement.ts'
import requirements from '../requirements.json' with { type: 'json' }

export const REQUIREMENTS = requirements.map(({ channelId, channelUrl }) => new JoinChannelRequirement({ channelId, channelUrl }))
