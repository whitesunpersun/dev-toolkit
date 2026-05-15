/**
 * CLI Commands for DevToolkit
 */

import { Command } from 'commander';
import {
  formatJSON,
  encodeBase64,
  decodeBase64,
  timestampToDate,
  dateToTimestamp,
  generateUUID,
  testRegex,
  colorize
} from './utils.js';

export const program = new Command();

program
  .name('devkit')
  .description('One-stop CLI toolkit for developers')
  .version('1.0.0');

// JSON Command
program
  .command('json')
  .description('Format and validate JSON')
  .argument('<string>', 'JSON string or file path')
  .option('-i, --indent <number>', 'Indentation spaces', '2')
  .action((str, options) => {
    try {
      const result = formatJSON(str, parseInt(options.indent));
      console.log(result);
    } catch (error) {
      console.error(colorize('red', 'Error: ' + error.message));
      process.exit(1);
    }
  });

// Base64 Command
program
  .command('base64')
  .description('Encode or decode Base64')
  .argument('<string>', 'String to encode/decode')
  .option('-d, --decode', 'Decode instead of encode', false)
  .action((str, options) => {
    try {
      const result = options.decode ? decodeBase64(str) : encodeBase64(str);
      console.log(result);
    } catch (error) {
      console.error(colorize('red', 'Error: ' + error.message));
      process.exit(1);
    }
  });

// Timestamp Command
program
  .command('timestamp')
  .description('Convert timestamp to date or vice versa')
  .argument('<value>', 'Timestamp or date string')
  .option('-r, --reverse', 'Convert date to timestamp', false)
  .action((value, options) => {
    try {
      const result = options.reverse ? dateToTimestamp(value) : timestampToDate(value);
      console.log(JSON.stringify(result, null, 2));
    } catch (error) {
      console.error(colorize('red', 'Error: Invalid input'));
      process.exit(1);
    }
  });

// UUID Command
program
  .command('uuid')
  .description('Generate a random UUID')
  .option('-c, --count <number>', 'Number of UUIDs to generate', '1')
  .action((options) => {
    const count = parseInt(options.count);
    for (let i = 0; i < count; i++) {
      console.log(generateUUID());
    }
  });

// Regex Command
program
  .command('regex')
  .description('Test a regular expression')
  .argument('<pattern>', 'Regular expression pattern')
  .argument('<string>', 'String to test against')
  .option('-f, --flags <flags>', 'Regex flags (g, i, m, etc.)', '')
  .action((pattern, string, options) => {
    const result = testRegex(pattern, string, options.flags);
    if (result.valid) {
      console.log(colorize('green', '✓ Valid regex'));
      console.log(`Matches found: ${result.count}`);
      if (result.matches.length > 0) {
        console.log('Matches:', result.matches);
      }
    } else {
      console.error(colorize('red', '✗ Invalid regex: ' + result.error));
      process.exit(1);
    }
  });
