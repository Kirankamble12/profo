// log.js
import fs from 'fs';
import path from 'path';

const logDir = 'logs';
const logFile = path.join(logDir, 'app.log');

// Ensure the logs directory exists
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

// Simple log function
export function log(message) {
    const timestamp = new Date().toISOString();
    const entry = `[${timestamp}] ${message}\n`;
    fs.appendFile(logFile, entry, (err) => {
        if (err) console.error('Failed to write log:', err);
    });
}