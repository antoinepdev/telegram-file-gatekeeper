import { JoinChannelRequirement } from '../entities/Requirement.ts'

const env = process.env

export const ENV = {
	BOT_TOKEN: env.BOT_TOKEN,
	BOT_URL: String(env.BOT_URL),
	PRIVATE_GROUP_ID: Number(env.PRIVATE_GROUP_ID),
	REQUIREMENT_ID_1: env.REQUIREMENT_ID_1,
	REQUIREMENT_TARGET_1: env.REQUIREMENT_TARGET_1,
	REQUIREMENT_KEYBOARD_PROMPT: env.REQUIREMENT_KEYBOARD_PROMPT,
}

if (!ENV.REQUIREMENT_ID_1) throw new Error('Missing REQUIREMENT_ID_1')
if (!ENV.REQUIREMENT_TARGET_1) throw new Error('Missing REQUIREMENT_TARGET_1')

export const ERROR = {
	TELEGRAM: {
		INVALID_LINK: 'Invalid link',
		USER_BLOCKS_BOT: 'bot was blocked by the user',
	},
}

const requirement1 = new JoinChannelRequirement({
	channelId: Number(ENV.REQUIREMENT_ID_1),
	channelUrl: ENV.REQUIREMENT_TARGET_1,
})

export const REQUIREMENTS: JoinChannelRequirement[] = [requirement1]
