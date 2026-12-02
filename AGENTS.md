Monorepo with sources of slide-decks for public talks.

## Stack

pnpm, Slidev, TypeScript, Vue, UnoCSS

## Structure

Each deck is a separate workspace with it's own scripts and additional dependencies.

## Working with Slidev slides

Requires the deck's dev server running on port 3030 (`pnpm dev` in the deck dir).

- **Read/edit slides** — `slidev` MCP (`http://localhost:3030/__mcp`): get, list, update, insert, move, remove slides by their 1-based number. Prefer it over editing `slides.md` by hand.
- **See slides** — Chrome: open `http://localhost:3030/<no>` in your own tab and take a screenshot. Always check the result visually after changing a slide.
- **Click steps** — the MCP's `goto-slide` moves all connected browsers, including the user's, so step through clicks with the keyboard in your own tab instead.
- **No Chrome?** — fall back to `slidev export --format png --range <no>` (renders the slide with all clicks revealed).

## Slidev docs

See <https://sli.dev/llms.txt>

Then you can fetch each page from docs by appending `.md` to get Markdown version.
