# Mochi AI

Mochi AI is a Turkish text-to-video studio prototype powered by the Pollo API.

## Architecture

- `index.html`: responsive video studio interface
- `api/generate.js`: securely submits a text-to-video task to Pollo
- `api/status.js`: checks task progress and returns the finished video URL
- `POLLO_API_KEY`: server-side environment variable; never expose it in browser code

## Deploy on Vercel

1. Import this GitHub repository into the existing Vercel project.
2. In Vercel → Project Settings → Environment Variables, ensure `POLLO_API_KEY` is present for Production (and Preview if needed).
3. Redeploy the latest commit so the new API routes are included.
4. Open the deployed site and test with a short prompt.

The API currently requests Pollo's `pollo-ai/pollo-v2` text-to-video model at 480p, with 5 or 10 second output and the selected aspect ratio. Generation consumes Pollo credits according to its current pricing. Check the balance and model pricing before testing.

## API references

- Create task: `POST https://pollo.ai/api/platform/v1/generation/pollo-ai/pollo-v2/video`
- Check task: `GET https://pollo.ai/api/platform/v1/generation/{taskId}/status`
- Authentication: `x-api-key: POLLO_API_KEY`

## Notes

- Do not commit API keys or `.env` files.
- This is an early prototype. Add user authentication, usage limits, durable task tracking, storage and production error monitoring before public launch.
