export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

const LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
}

class Logger {
  private level: LogLevel = 'info'

  setLevel(level: LogLevel) {
    this.level = level
  }

  private shouldLog(level: LogLevel): boolean {
    return LEVELS[level] >= LEVELS[this.level]
  }

  private formatMessage(level: LogLevel, message: string, ...args: unknown[]): void {
    if (!this.shouldLog(level)) return
    const timestamp = new Date().toISOString()
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`
    console.log(prefix, message, ...args)
  }

  debug(message: string, ...args: unknown[]) {
    this.formatMessage('debug', message, ...args)
  }

  info(message: string, ...args: unknown[]) {
    this.formatMessage('info', message, ...args)
  }

  warn(message: string, ...args: unknown[]) {
    this.formatMessage('warn', message, ...args)
  }

  error(message: string, ...args: unknown[]) {
    this.formatMessage('error', message, ...args)
  }
}

export const logger = new Logger()
