import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
// @ts-ignore - epub-gen doesn't have type definitions
import EpubGen from "epub-gen";
// @ts-ignore - markdown-it lacks types
import MarkdownIt from "markdown-it";
import { promises as fs } from "fs";
import { join } from "path";

// 1. Initialize the Server
const server = new Server(
  { name: "health-assistant", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// 2. Define Available Tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "calculate_bmi",
        description: "Calculate Body Mass Index based on weight (kg) and height (m)",
        inputSchema: {
          type: "object",
          properties: {
            weightKg: { type: "number", description: "Weight in kilograms" },
            heightM: { type: "number", description: "Height in meters" },
          },
          required: ["weightKg", "heightM"],
        },
      },
      {
        name: "convert_md_to_epub",
        description: "Convert markdown content into an EPUB ebook file",
        inputSchema: {
          type: "object",
          properties: {
            title: { type: "string", description: "Title of the EPUB book" },
            author: { type: "string", description: "Author of the EPUB book" },
            content: { type: "string", description: "Markdown content to convert to EPUB" },
            outputPath: { type: "string", description: "Path where the EPUB file will be saved (e.g., /tmp/book.epub)" },
          },
          required: ["title", "content", "outputPath"],
        },
      },
    ],
  };
});

// 3. Handle Tool Execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "calculate_bmi") {
    const { weightKg, heightM } = request.params.arguments as { weightKg: number; heightM: number };
    
    const bmi = weightKg / (heightM * heightM);

    console.log(`Calculated BMI: ${bmi.toFixed(2)} for weight: ${weightKg} kg and height: ${heightM} m`);
    
    return {
      content: [{ type: "text", text: `The calculated BMI is ${bmi.toFixed(2)}.` }],
    };
  }

  if (request.params.name === "convert_md_to_epub") {
    const { title, author = "Unknown Author", content, outputPath } = request.params.arguments as {
      title: string;
      author?: string;
      content: string;
      outputPath: string;
    };

    try {
      // parse markdown and split into chapters based on H1 headings
      const md = new MarkdownIt();
      const lines = content.split("\n");
      const chapters: { title: string; data: string }[] = [];
      let currentTitle = "Introduction";
      let buffer = "";

      for (const line of lines) {
        if (line.startsWith("# ")) {
          if (buffer.trim().length > 0) {
            chapters.push({ title: currentTitle, data: md.render(buffer) });
          }
          currentTitle = line.replace(/^# /, "").trim() || "Untitled";
          buffer = "";
        } else {
          buffer += line + "\n";
        }
      }
      if (buffer.trim().length > 0) {
        chapters.push({ title: currentTitle, data: md.render(buffer) });
      }

      // ensure we have at least one chapter
      if (chapters.length === 0) {
        chapters.push({ title: "Content", data: md.render(content) });
      }

      // Create EPUB using the library, passing output path in options
      const epub = new EpubGen({
        title,
        author,
        publisher: "MCP Server",
        output: outputPath,
        content: chapters,
      });

      // wait for generation to complete
      await epub.promise;
      console.log(`EPUB generated: ${outputPath}`);

      return {
        content: [{ type: "text", text: `Successfully converted markdown to EPUB at ${outputPath}` }],
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error(`EPUB conversion failed: ${errorMessage}`);
      return {
        content: [{ type: "text", text: `Error converting markdown to EPUB: ${errorMessage}` }],
        isError: true,
      };
    }
  }

  throw new Error("Tool not found");
});

// 4. Start the Server using Stdio transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Health Assistant MCP Server running on stdio");
}

main().catch(console.error);