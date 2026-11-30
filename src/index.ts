import { ENV, REQUIREMENTS } from './config/constants.ts'
import { bot, runTgBot } from './infrastructure/node-telegram/client.ts'
import { listenStartCommand } from './infrastructure/node-telegram/commands/start.ts'
import { handleBotError } from './infrastructure/node-telegram/errorHandler.ts'
import { listenRequirementKeyboard } from './infrastructure/node-telegram/listeners/listenRequirementKeyboard.ts'
import { NodeTelegramRepository } from './infrastructure/node-telegram/telegramRepository.ts'
import { HandleFileRequestUseCase } from './use-cases/files/handleFileRequest.ts'
import { SendFileUseCase } from './use-cases/files/sendFile.ts'
import { DeleteRequirementKeyboardUseCase } from './use-cases/requirements/deleteRequirementKeyboard.ts'
import { GetDissatisfiedRequirementsUseCase } from './use-cases/requirements/getDissatisfiedRequirements.ts'
import { HandleRequirementKeyboardUseCase } from './use-cases/requirements/handleRequirementKeyboard.ts'
import { SendRequirementKeyboardUseCase } from './use-cases/requirements/sendRequirementKeyboard.ts'

const nodeTelegramRepository = new NodeTelegramRepository()
const getDissatisfiedRequirements = new GetDissatisfiedRequirementsUseCase({
	requirements: REQUIREMENTS,
	telegramRepository: nodeTelegramRepository,
})
const sendRequirementKeyboard = new SendRequirementKeyboardUseCase(nodeTelegramRepository)
const sendFile = new SendFileUseCase(nodeTelegramRepository)
const handleFileRequest = new HandleFileRequestUseCase({
	getDissatisfiedRequirements,
	sendRequirementKeyboard,
	sendFile,
	storageGroupId: ENV.PRIVATE_GROUP_ID,
})

const deleteRequirementKeyboard = new DeleteRequirementKeyboardUseCase(nodeTelegramRepository)
const handleRequirementKeyboard = new HandleRequirementKeyboardUseCase({ deleteRequirementKeyboard, handleFileRequest })

await listenStartCommand(({ userId, messageId }) => handleFileRequest.execute({ userId, messageId }))
await listenRequirementKeyboard(({ keyboardMessageId, userId, messageId }) =>
	handleRequirementKeyboard.execute({ keyboardMessageId, userId, messageId }),
)

bot.catch(handleBotError)
await runTgBot()
