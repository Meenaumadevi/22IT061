// src/middleware.js
export const loggingMiddleware = (action, data, logs, setLogs) => {
  const newLog = { action, data, timestamp: new Date().toISOString() };
  const updatedLogs = [...logs, newLog];
  setLogs(updatedLogs);
  localStorage.setItem("logs", JSON.stringify(updatedLogs));
};
