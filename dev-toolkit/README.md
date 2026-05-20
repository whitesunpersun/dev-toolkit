# 🛠️ DevToolkit

> One-stop CLI toolkit for developers - Your daily development companion

[![npm version](https://badge.fury.io/js/whitesun-dev-toolkit.svg)](https://www.npmjs.com/package/whitesun-dev-toolkit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Sponsors](https://img.shields.io/badge/GitHub-Sponsors-ff69b4?logo=github)](https://github.com/sponsors/whitesunpersun)

## ✨ Features

- **JSON Formatter** - Format and validate JSON with custom indentation
- **Base64 Encoder/Decoder** - Quick Base64 encoding and decoding
- **Timestamp Converter** - Convert timestamps to dates and vice versa
- **UUID Generator** - Generate random UUIDs
- **Regex Tester** - Test regular expressions instantly

## 📦 Installation

```bash
npm install -g whitesun-dev-toolkit
```

## 🚀 Usage

### JSON Formatter

```bash
# Format JSON
devkit json '{"name":"test","value":123}'

# With custom indentation
devkit json '{"name":"test"}' --indent 4
```

### Base64 Encoder/Decoder

```bash
# Encode
devkit base64 "Hello, World!"
# Output: SGVsbG8sIFdvcmxkIQ==

# Decode
devkit base64 "SGVsbG8sIFdvcmxkIQ==" --decode
# Output: Hello, World!
```

### Timestamp Converter

```bash
# Timestamp to date
devkit timestamp 1715788800000
# Output: {"iso":"2024-05-15T12:00:00.000Z","local":"...","unix":1715788800}

# Date to timestamp
devkit timestamp "2024-05-15" --reverse
```

### UUID Generator

```bash
# Generate one UUID
devkit uuid

# Generate multiple
devkit uuid --count 5
```

### Regex Tester

```bash
devkit regex "\d+" "abc123def456"
# Output: ✓ Valid regex, Matches found: 2, Matches: ["123", "456"]

# With flags
devkit regex "[a-z]+" "ABCdef" --flags i
```

## 🎯 Why DevToolkit?

- **Zero dependencies** - Lightweight and fast
- **Simple interface** - Easy to remember commands
- **Type-safe** - Built with modern JavaScript
- **Open source** - Free for everyone

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - see LICENSE file for details

## 💖 Sponsors

If you find this tool helpful, consider [sponsoring my work](https://github.com/sponsors/whitesunpersun)!

### Sponsorship Tiers

| Tier | Amount | Benefits |
|------|--------|----------|
| **Supporter** | $5/month | Your name in the sponsors list |
| **Sponsor** | $10/month | Priority feature requests |
| **Premium** | $25/month | Your logo in README |

[❤️ Become a sponsor](https://github.com/sponsors/whitesunpersun)

---

Made with ❤️ by developers, for developers
