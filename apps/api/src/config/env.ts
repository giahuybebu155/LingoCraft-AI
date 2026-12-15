import { z } from 'zod';

/**
 * Biến môi trường của API — 04-architecture/software-architecture.md §7.
 * US-SETUP-01-AC03: thiếu biến bắt buộc thì dừng, báo TÊN biến, không in GIÁ TRỊ.
 * Story nào cần biến mới thì thêm vào schema này và .env.example trong cùng PR.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  WEB_ORIGIN: z.url(),
  PORT: z.coerce.number().int().positive().default(3001),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error', 'silent']).default('info'),
  APP_VERSION: z.string().default('0.1.0'),
});

export type Env = z.infer<typeof envSchema>;

export class EnvError extends Error {
  constructor(public readonly variables: string[]) {
    super(`Thiếu hoặc sai biến môi trường: ${variables.join(', ')}. Xem apps/api/.env.example.`);
    this.name = 'EnvError';
  }
}

export function loadEnv(source: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const names = [...new Set(result.error.issues.map((issue) => String(issue.path[0])))];
    throw new EnvError(names);
  }
  return result.data;
}
