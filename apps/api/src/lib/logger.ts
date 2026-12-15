import type { Env } from '../config/env.js';

/**
 * Log JSON một dòng (đọc được trên Vercel Logs). NFR-12: KHÔNG log mật khẩu, OTP, token, khoá API.
 * Chỉ truyền vào `fields` dữ liệu đã an toàn.
 */
type Level = 'debug' | 'info' | 'warn' | 'error';
const ORDER: Record<Env['LOG_LEVEL'], number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  silent: 99,
};

export interface Logger {
  log(level: Level, msg: string, fields?: Record<string, unknown>): void;
}

export function createLogger(minLevel: Env['LOG_LEVEL']): Logger {
  return {
    log(level, msg, fields = {}) {
      if (ORDER[level] < ORDER[minLevel]) return;
      const line = JSON.stringify({ level, msg, time: new Date().toISOString(), ...fields });
      if (level === 'error' || level === 'warn') console.error(line);
      else console.info(line);
    },
  };
}
