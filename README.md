# Health Assistant MCP Server

A Model Context Protocol (MCP) server that provides health and document processing tools for LLM integration.

## Overview

This MCP server exposes two main tools:
1. **BMI Calculator** - Calculate Body Mass Index from weight and height
2. **Markdown to EPUB Converter** - Convert markdown documents into professional EPUB ebook files

The server is configured for VS Code integration and includes comprehensive LLM skills to guide Claude and other LLMs in using these tools effectively.

## Features

### Tools

#### 1. `calculate_bmi`
Calculate Body Mass Index based on weight (kg) and height (m).

**Inputs:**
- `weightKg` (number) - Weight in kilograms
- `heightM` (number) - Height in meters

**Output:** BMI value rounded to 2 decimal places

**Example:**
```
BMI = 100kg / (2m × 2m) = 25.00 (Overweight)
```

#### 2. `convert_md_to_epub`
Convert markdown content into EPUB ebook files.

**Inputs:**
- `title` (string) - Book title *(required)*
- `author` (string) - Author name *(optional)*
- `content` (string) - Markdown content *(required)*
- `outputPath` (string) - Output file path *(required)*

**Example:**
```
Input: Markdown with # Chapter headings
Output: Professional EPUB file at specified path
```

### LLM Skills

Located in `.claude/skills/`:

- **`health-assistant`** - Teaches LLMs how to calculate BMI, interpret results, and provide health context
- **`convert-md-to-epub`** - Guides markdown-to-EPUB conversion with proper structure and formatting

Skills are auto-discovered by Claude Code and can be uploaded to Claude Desktop.

## Project Structure

```
mcp-server/
├── src/
│   └── index.ts              # MCP server implementation
├── .claude/
│   └── skills/
│       ├── health-assistant/
│       │   └── SKILL.md      # BMI calculation skill
│       └── convert-md-to-epub/
│           └── SKILL.md      # Markdown to EPUB skill
├── .vscode/
│   └── mcp.json              # VS Code MCP configuration
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## Installation

### Prerequisites
- Node.js 20+
- npm or yarn

### Setup

1. **Clone/navigate to the repository:**
   ```bash
   cd /home/teej/mcp-server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   This installs:
   - `@modelcontextprotocol/sdk` - MCP protocol implementation
   - `zod` - Schema validation
   - `epub-gen` - EPUB file generation
   - `markdown-it` - Markdown parsing
   - TypeScript development tools

3. **Build (if needed):**
   ```bash
   npx tsc
   ```

## Usage

### Option 1: VS Code Integration (Recommended)

1. Open this folder in VS Code
2. The MCP server auto-starts via `.vscode/mcp.json`
3. Use Claude extension to call tools:
   - "Calculate my BMI: 75kg, 1.80m tall"
   - "Convert this markdown to EPUB"

### Option 2: Direct MCP Server

Start the server:
```bash
npx ts-node src/index.ts
```

This runs on stdio transport and connects to any MCP client.

### Option 3: Using Skills with Claude Code

If you have Claude Code:
1. Skills auto-load from `.claude/skills/`
2. Ask Claude naturally: "Use the health-assistant skill to calculate BMI"
3. Claude will apply the appropriate skill and invoke tools

## Tool Usage Examples

### BMI Calculation
```
User: "Calculate my BMI. I weigh 75kg and I'm 1.80m tall."

Server Response: "The calculated BMI is 22.86."

Skill Output: "Your BMI is 22.86, which falls in the normal healthy range."
```

### Markdown to EPUB
```
User: "Convert this markdown to an EPUB book called 'My Guide'"
Content: 
# Chapter One
Introduction...
# Chapter Two
More content...

Server: Generates /tmp/my_guide.epub
```

## Configuration

### MCP Service Configuration
Located in `.vscode/mcp.json`:
```json
{
  "servers": {
    "health-assistant": {
      "command": "npx",
      "args": ["ts-node", "src/index.ts"],
      "env": {}
    }
  }
}
```

### Available Skills
- **Claude Code**: Automatically discovers skills from `.claude/skills/`
- **Claude Desktop**: Upload as ZIP via Settings → Capabilities → Skills
- **Other CLIs**: Reference `SKILL.md` content in prompts

## Development

### Modify Tools
Edit `src/index.ts`:
1. Add tool to `ListToolsRequestSchema` response
2. Add implementation to `CallToolRequestSchema` handler
3. Restart server

### Add New Skills
Create folder: `.claude/skills/your-skill-name/`
Add file: `SKILL.md` with YAML frontmatter:
```yaml
---
name: your-skill-name
description: What this skill does
---
```

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| @modelcontextprotocol/sdk | ^1.27.1 | MCP protocol |
| epub-gen | latest | EPUB generation |
| zod | ^4.3.6 | Schema validation |
| typescript | ^5.9.3 | TypeScript support |
| ts-node | ^10.9.2 | Runtime TypeScript |

## Error Handling

- **Invalid inputs**: Tools return clear error messages
- **File errors**: EPUB conversion reports permission/path issues
- **Invalid markdown**: EPUB generator attempts best-effort conversion

## Testing

Test tools directly:
```bash
# Start server
npx ts-node src/index.ts

# In another terminal, send MCP requests to stdin
```

Or test via Claude in VS Code after server starts.

## License

ISC

## Notes

- Server runs on stdio transport for VS Code integration
- Skills optimize LLM interaction with tools
- EPUB output compatible with Kindle, Apple Books, Calibre, etc.
- All timestamps and calculations are processed server-side
