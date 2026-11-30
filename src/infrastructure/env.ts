import { parseEnv } from './zod/parseEnv.ts'

export const ENV = parseEnv(process.env)
