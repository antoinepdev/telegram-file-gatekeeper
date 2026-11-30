import { bot } from '../client.ts'
import { REQUIREMENT_KEYBOARD_BASE_CALLBACK_ID } from '../utils/constants.ts'

type RequirementKeyboardHandler = ({
	keyboardMessageId,
	userId,
	messageId,
}: {
	keyboardMessageId: number
	userId: number
	messageId: number
}) => Promise<void>

export async function listenRequirementKeyboard(requirementKeyboardHandler: RequirementKeyboardHandler) {
	bot.on('callback_query', async (ctx) => {
		const requirementKeyboardId = ctx.callbackQuery?.data
		if (!requirementKeyboardId) return
		if (!requirementKeyboardId.startsWith(REQUIREMENT_KEYBOARD_BASE_CALLBACK_ID)) return
		const messageId = Number(requirementKeyboardId.split(REQUIREMENT_KEYBOARD_BASE_CALLBACK_ID)[1])
		if (Number.isNaN(messageId) || messageId <= 0) return

		const userId = ctx.from?.id
		if (!userId) return

		const keyboardMessageId = ctx.callbackQuery.message?.message_id
		if (!keyboardMessageId) return

		await ctx.answerCallbackQuery({ text: 'Checking requirements…' })
		await requirementKeyboardHandler({ keyboardMessageId, userId, messageId })
	})
}
