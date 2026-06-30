# AI Software Development Team

A full-stack portfolio project that simulates a multi-agent software development pipeline.

## Setup

1. Install dependencies in both app folders:
   - `cd client && npm install`
   - `cd ../server && npm install`
2. Copy the server environment template:
   - `cp server/.env.example server/.env`
   - or on Windows PowerShell: `Copy-Item server/.env.example server/.env`
3. Start the full app from the project root:
   - `npm run dev`

The frontend will run on Vite and the backend will run on Express.

## Environment

The server supports a mock mode so the UI can be exercised without an Anthropic API key:

- Set `USE_MOCK_LLM=true` in server/.env to use deterministic mock responses.
- Leave it unset or set it to `false` to use the Anthropic API when `ANTHROPIC_API_KEY` is present.

## Build

Run the following from the project root to verify the app compiles:

- `npm run build`
