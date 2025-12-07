//lib/logger.js': `// Structured logging utility
// This is an OPTIONAL centralized logger
// API routes have inline logging and don't require this file
// If you want to use this centralized logger, you can import it in your routes

class Logger {
  constructor() {
    this.levels = {
      DEBUG: 0,
      INFO: 1,
      WARN: 2,
      ERROR: 3
    }
    this.currentLevel = this.levels.INFO
  }

  formatMessage(level, message, meta = {}) {
    return JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      message,
      ...meta
    })
  }

  debug(message, meta) {
    if (this.currentLevel <= this.levels.DEBUG) {
      console.debug(this.formatMessage('DEBUG', message, meta))
    }
  }

  info(message, meta) {
    if (this.currentLevel <= this.levels.INFO) {
      console.info(this.formatMessage('INFO', message, meta))
    }
  }

  warn(message, meta) {
    if (this.currentLevel <= this.levels.WARN) {
      console.warn(this.formatMessage('WARN', message, meta))
    }
  }

  error(message, meta) {
    if (this.currentLevel <= this.levels.ERROR) {
      console.error(this.formatMessage('ERROR', message, meta))
    }
  }
}

export const logger = new Logger()
