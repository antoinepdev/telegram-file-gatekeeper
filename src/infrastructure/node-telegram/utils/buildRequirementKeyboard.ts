import { InlineKeyboardBuilder, type InlineKeyboardMarkup } from 'node-telegram-bot-api'
import { JoinChannelRequirement, ReactToMessageRequirement, type Requirement } from '../../../entities/Requirement.ts'
import { REQUIREMENT_KEYBOARD_BASE_CALLBACK_ID } from './constants.ts'

interface Props {
	requirements: Requirement[]
	fileMessageId: number
}

export function buildRequirementKeyboard({ requirements, fileMessageId }: Props): InlineKeyboardMarkup {
	const inlineKeyboard = new InlineKeyboardBuilder()
	const joinChannelRequirements = requirements.filter((requirement) => requirement instanceof JoinChannelRequirement)
	const reactToMessageRequirements = requirements.filter((requirement) => requirement instanceof ReactToMessageRequirement)

	if (joinChannelRequirements.length > 0) {
		const urls = joinChannelRequirements.map((r) => r.channelUrl)
		urls.forEach((url, index) => {
			inlineKeyboard.row().url(`Join to Channel ${index + 1}`, url)
		})
	}

	if (reactToMessageRequirements.length > 0) {
		const urls = reactToMessageRequirements.map((r) => `${r.channelUrl}/${r.messageId}`)
		urls.forEach((url) => {
			inlineKeyboard.row().url('React to Message', url)
		})
	}

	inlineKeyboard.row().text('✨ Check', `${REQUIREMENT_KEYBOARD_BASE_CALLBACK_ID}${fileMessageId}`)

	return inlineKeyboard.build()
}
