import { z } from 'zod'

const required = (name: string) => z.string().min(1, `Missing ${name}`)

const envSchema = z
	.object({
		BOT_TOKEN: required('BOT_TOKEN'),
		BOT_URL: required('BOT_URL').startsWith('https://t.me/', 'BOT_URL must start with https://t.me/'),
		STORAGE_GROUP_ID: z.coerce.number().int().negative(),
		REQUIREMENT_KEYBOARD_PROMPT: required('REQUIREMENT_KEYBOARD_PROMPT'),
		TG_API_ID: z.coerce.number().int().positive(),
		TG_API_HASH: required('TG_API_HASH'),
		TG_SESSION: required('TG_SESSION'),
	})
	.transform((env) => ({
		telegram: {
			botToken: env.BOT_TOKEN,
			botUrl: env.BOT_URL,
			storageGroupId: env.STORAGE_GROUP_ID,
			requirementKeyboardPrompt: env.REQUIREMENT_KEYBOARD_PROMPT,
			tgApiId: env.TG_API_ID,
			tgApiHash: env.TG_API_HASH,
			tgSession: env.TG_SESSION,
		},
	}))

type Env = z.infer<typeof envSchema>

export function parseEnv(raw: Record<string, string | undefined>): Env {
	const result = envSchema.safeParse(raw)

	if (!result.success) {
		const detail = result.error.issues.map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`).join('\n')

		throw new Error(`Invalid environment variables:\n${detail}`)
	}

	return result.data
}
