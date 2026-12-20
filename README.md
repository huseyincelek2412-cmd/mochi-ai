# Mochi AI

Mochi AI is an early-stage text-to-video studio. The web UI sends prompts to a server-side API route; provider credentials are never exposed in browser code.

## Stack

- Responsive Turkish video studio in `index.html`
- Vercel Node.js function at `/api/generate`
- Hugging Face Inference Providers SDK
- Default model: `Wan-AI/Wan2.2-TI2V-5B`

## Run locally

1. Install Node.js and the Vercel CLI.
2. Run `npm install`.
3. Create a local `.env` file containing `HF_TOKEN=your_fine_grained_token`.
4. Run `npx vercel dev`.

Never commit `.env` or paste an API token into `index.html`.

## Deploy

1. Import this GitHub repository into Vercel.
2. In Vercel project settings, add the environment variable `HF_TOKEN` with a fine-grained Hugging Face token that has **Make calls to Inference Providers** permission.
3. Optionally set `HF_VIDEO_MODEL` to another text-to-video model supported by the selected provider.
4. Deploy/redeploy the project.

Hugging Face currently documents Inference Providers credits as included monthly with PRO, Team and Enterprise, or available for purchase. A free Hugging Face account alone does not guarantee free video generations. Check the provider's current billing and model availability before generating.

## Current limitations

- This is a prototype integration, not a production service.
- Video generation can take 30 seconds to several minutes.
- Model-specific duration, aspect ratio, resolution, queue and usage rights vary. The UI selections are included in the prompt but are not guaranteed output controls.
- Add authentication, request limits, job persistence, storage and abuse protection before public launch.
