import { InlineKeyboardBuilder, type InlineKeyboardMarkup } from 'node-telegram-bot-api'
import type { JoinChannelRequirement } from '../../../entities/Requirement.ts'
import { REQUIREMENT_KEYBOARD_BASE_CALLBACK_ID } from './constants.ts'

interface Props {
	requirements: JoinChannelRequirement[]
	fileMessageId: number
}

export function buildRequirementKeyboard({ requirements, fileMessageId }: Props): InlineKeyboardMarkup {
	const urls = requirements.map((requirement) => requirement.channelUrl)
	const inlineKeyboard = new InlineKeyboardBuilder()

	urls.forEach((url, index) => {
		inlineKeyboard.row().url(`Channel ${index + 1}`, url)
	})

	inlineKeyboard.row().text('✨ Check', `${REQUIREMENT_KEYBOARD_BASE_CALLBACK_ID}${fileMessageId}`)

	return inlineKeyboard.build()
}
