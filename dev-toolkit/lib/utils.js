/**
 * Utility functions for DevToolkit
 */

// JSON Formatter
export function formatJSON(json, indent = 2) {
  try {
    const parsed = typeof json === 'string' ? JSON.parse(json) : json;
    return JSON.stringify(parsed, null, indent);
  } catch (error) {
    throw new Error('Invalid JSON: ' + error.message);
  }
}

// Base64 Encoder
export function encodeBase64(str) {
  return Buffer.from(str, 'utf-8').toString('base64');
}

// Base64 Decoder
export function decodeBase64(str) {
  try {
    return Buffer.from(str, 'base64').toString('utf-8');
  } catch (error) {
    throw new Error('Invalid Base64 string');
  }
}

// Timestamp Converter
export function timestampToDate(ts) {
  const date = new Date(ts);
  return {
    iso: date.toISOString(),
    local: date.toLocaleString(),
    unix: Math.floor(date.getTime() / 1000)
  };
}

// Date to Timestamp
export function dateToTimestamp(dateStr) {
  const date = new Date(dateStr);
  return {
    milliseconds: date.getTime(),
    unix: Math.floor(date.getTime() / 1000)
  };
}

// UUID Generator
export function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Regex Tester
export function testRegex(pattern, string, flags = '') {
  try {
    const regex = new RegExp(pattern, flags);
    const matches = string.match(regex);
    return {
      valid: true,
      matches: matches || [],
      count: matches ? matches.length : 0
    };
  } catch (error) {
    return {
      valid: false,
      error: error.message
    };
  }
}

// Color codes for terminal
export const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

export function colorize(color, text) {
  return colors[color] + text + colors.reset;
}
