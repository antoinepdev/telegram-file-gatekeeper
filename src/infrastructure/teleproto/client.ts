import { TelegramClient } from 'teleproto'
import { StringSession } from 'teleproto/sessions'
import { ENV } from '../env.ts'

const session = new StringSession(ENV.telegram.tgSession)

export const userBot = new TelegramClient(session, ENV.telegram.tgApiId, ENV.telegram.tgApiHash, {
	connectionRetries: 5,
	sequentialUpdates: true,
})

export async function connectUserBot() {
	await userBot.start()
}
