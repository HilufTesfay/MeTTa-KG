type LogLevel = "trace" | "debug" | "info" | "warn" | "error" | "off";

const LEVELS: Record<LogLevel, number> = {
  trace: 10,
  debug: 20,
  info: 30,
  warn: 40,
  error: 50,
  off: 100,
};

let currentLevel: LogLevel =
  (import.meta.env?.VITE_LOG_LEVEL as LogLevel) ||
  (process.env?.NODE_ENV === "production" ? "warn" : "debug");

export function setLogLevel(level: LogLevel) {
  currentLevel = level;
}

function shouldLog(level: LogLevel) {
  return LEVELS[level] >= LEVELS[currentLevel];
}

function forwardToServer(level: LogLevel, msg: string, meta?: unknown) {
  if (import.meta.env?.VITE_REMOTE_LOG === "true") {
    fetch("/api/logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ level, msg, meta, ts: new Date().toISOString() }),
    }).catch(() => {});
  }
}

export const logger = {
  trace: (msg: string, meta?: unknown) => {
    if (shouldLog("trace")) {
      console.debug(`[trace] ${msg}`, meta);
      forwardToServer("trace", msg, meta);
    }
  },
  debug: (msg: string, meta?: unknown) => {
    if (shouldLog("debug")) {
      console.debug(`[debug] ${msg}`, meta);
      forwardToServer("debug", msg, meta);
    }
  },
  info: (msg: string, meta?: unknown) => {
    if (shouldLog("info")) {
      console.info(`[info] ${msg}`, meta);
      forwardToServer("info", msg, meta);
    }
  },
  warn: (msg: string, meta?: unknown) => {
    if (shouldLog("warn")) {
      console.warn(`[warn] ${msg}`, meta);
      forwardToServer("warn", msg, meta);
    }
  },
  error: (msg: string, meta?: unknown) => {
    if (shouldLog("error")) {
      console.error(`[error] ${msg}`, meta);
      forwardToServer("error", msg, meta);
    }
  },
  setLevel: setLogLevel,
};
