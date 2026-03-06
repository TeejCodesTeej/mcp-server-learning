---
name: convert-md-to-epub
description: Convert markdown documents and chat summaries into professional EPUB ebook files
---

# Convert Markdown to EPUB

Transforms markdown documents into formatted EPUB (Electronic Publication) ebook files for distribution across e-readers and digital platforms.

## When to Use This Skill

- Convert markdown documents into EPUB ebook format
- Transform chat conversation summaries into readable ebooks
- Create professional ebook files from markdown notes
- Generate portable digital publications from text content
- Package documentation as standalone ebook files

## Instructions

1. **Prepare the markdown content**
   - Use proper markdown syntax with `#` for main chapter titles
   - Each `# Title` creates a new chapter in the EPUB
   - Support for `## subtitles`, **bold**, *italic*, and lists

2. **Invoke the convert_md_to_epub tool** with:
   - `title`: The book title (required)
   - `author`: The author name (optional, defaults to "Unknown Author")
   - `content`: The full markdown content (required)
   - `outputPath`: Where to save the EPUB file (required, e.g., `/tmp/mybook.epub`)

3. **Verify the output**
   - Check that the EPUB file is created at the specified path
   - Test the EPUB in your favorite e-reader (Kindle, Apple Books, Calibre, etc.)
   - Ensure all chapters and formatting are correct

4. **Handle errors gracefully**
   - Invalid markdown will still generate EPUB (best effort)
   - Missing fields will return clear error messages
   - File permission issues will be reported

## Examples

**Example 1: Convert a markdown document**
```
Use convert_md_to_epub with:
- title: "My First Book"
- author: "Jane Author"
- content: "# Chapter One\n\nIntroduction text...\n\n# Chapter Two\n\nMore content..."
- outputPath: "/tmp/my_book.epub"
```
Output: EPUB file generated at `/tmp/my_book.epub`

**Example 2: Convert chat transcript to ebook**
```
Use convert_md_to_epub with:
- title: "Conversation Summary"
- author: "Discussion Participants"
- content: (formatted chat transcript as markdown)
- outputPath: "/home/user/documents/chat.epub"
```
Output: Professional EPUB from conversation history

**Example 3: Convert documentation**
```
Convert technical documentation:
# API Documentation
## Authentication
...content...
# Error Codes
...content...
```
Output: Downloadable EPUB documentation for offline reading

## Prerequisites

- Markdown content in valid format
- Content should be well-structured with proper headings
- Metadata available for ebook (title, author optional)

## Error Handling

- Invalid markdown syntax: Attempt to parse and correct common issues
- Missing structure: Use filename or content analysis to infer organization
- Encoding issues: Default to UTF-8 encoding for full character support
- Size limitations: Warn if content exceeds typical e-reader limits
