import pino from 'pino';

const allowedLogLevels = new Set(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']);
const envLevel = (process.env.LOG_LEVEL || 'info').toLowerCase();
const level = allowedLogLevels.has(envLevel) ? envLevel : 'info';

const logger = pino({
  level,
  base: undefined
});

export default logger;
