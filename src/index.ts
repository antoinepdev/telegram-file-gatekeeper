import { REQUIREMENTS } from './config/constants.ts'
import { ENV } from './infrastructure/env.ts'
import { bot, runTgBot } from './infrastructure/node-telegram/client.ts'
import { listenStartCommand } from './infrastructure/node-telegram/commands/start.ts'
import { handleBotError } from './infrastructure/node-telegram/errorHandler.ts'
import { listenRequirementKeyboard } from './infrastructure/node-telegram/listeners/listenRequirementKeyboard.ts'
import { listenStorageGroup } from './infrastructure/node-telegram/listeners/listenStorageGroup.ts'
import { NodeTelegramRepository } from './infrastructure/node-telegram/telegramRepository.ts'
import { connectUserBot } from './infrastructure/teleproto/client.ts'
import { TeleprotoReactionRepository } from './infrastructure/teleproto/reactionRepository.ts'
import { HandleFileRequestUseCase } from './use-cases/files/handleFileRequest.ts'
import { SendFileUseCase } from './use-cases/files/sendFile.ts'
import { SendFileLinkUseCase } from './use-cases/files/sendFileLink.ts'
import { DeleteRequirementKeyboardUseCase } from './use-cases/requirements/deleteRequirementKeyboard.ts'
import { GetDissatisfiedRequirementsUseCase } from './use-cases/requirements/getDissatisfiedRequirements.ts'
import { HandleRequirementKeyboardUseCase } from './use-cases/requirements/handleRequirementKeyboard.ts'
import { SendRequirementKeyboardUseCase } from './use-cases/requirements/sendRequirementKeyboard.ts'

const { storageGroupId, botUrl } = ENV.telegram

const nodeTelegramRepository = new NodeTelegramRepository()
const reactionRepository = new TeleprotoReactionRepository()
const getDissatisfiedRequirements = new GetDissatisfiedRequirementsUseCase({
	requirements: REQUIREMENTS,
	telegramRepository: nodeTelegramRepository,
	reactionRepository,
})
const sendRequirementKeyboard = new SendRequirementKeyboardUseCase(nodeTelegramRepository)
const sendFile = new SendFileUseCase(nodeTelegramRepository)
const handleFileRequest = new HandleFileRequestUseCase({
	getDissatisfiedRequirements,
	sendRequirementKeyboard,
	sendFile,
	storageGroupId,
})

const deleteRequirementKeyboard = new DeleteRequirementKeyboardUseCase(nodeTelegramRepository)
const handleRequirementKeyboard = new HandleRequirementKeyboardUseCase({ deleteRequirementKeyboard, handleFileRequest })
const sendFileLink = new SendFileLinkUseCase({
	telegramRepository: nodeTelegramRepository,
	storageGroupId,
	botUrl,
})

await listenStartCommand(({ userId, fileMessageId }) => handleFileRequest.execute({ userId, fileMessageId }))
await listenRequirementKeyboard(({ keyboardMessageId, userId, fileMessageId }) =>
	handleRequirementKeyboard.execute({ keyboardMessageId, userId, fileMessageId }),
)
await listenStorageGroup({
	storageGroupId,
	onFile: (fileMessageId) => sendFileLink.execute(fileMessageId),
})

bot.catch(handleBotError)
await connectUserBot()
await runTgBot()
