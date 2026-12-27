# Mochi AI

**Mochi AI** is an experimental, Turkish-first video ideation and animation studio. It provides a browser-based creative interface for drafting video ideas, previewing simple canvas animations, and (when configured) generating storyboard plans through an external AI API.

> **Project status: early-stage prototype.** The current browser animation is a lightweight local canvas demo, not a full generative video model. The chat endpoint is rule-based demo logic. Optional serverless endpoints are provided for Gemini storyboard planning and Pollo video-generation tasks.

- **Primary language:** Turkish
- **Interface:** HTML, CSS, vanilla JavaScript, Canvas
- **Optional serverless runtime:** Vercel Functions (ES modules)
- **External services:** Google Gemini for storyboard planning; Pollo for video-generation task creation/status

## Features

- Responsive, Turkish-language video studio interface.
- Prompt examples and controls for aspect ratio, duration, and visual style.
- Lightweight browser-side canvas animation preview.
- Optional storyboard-planning endpoint using Gemini.
- Demo chat endpoint with clearly identified rule-based responses.
- Optional Pollo task-creation and status endpoints; these are backend building blocks and are not represented as a complete production video workflow.

## Current limitations

- The canvas preview is a simple local animation and does not turn arbitrary prompts into AI-generated video.
- The chat endpoint is a deterministic demo, not a connected language model.
- External API features require valid provider credentials and deployment configuration.
- There is no user account system, billing, persistent project storage, queue, rate limiting, or production monitoring yet.
- Automated tests and a CI workflow have not been added yet.

## Repository structure

```text
.
├── api/
│   ├── chat.js       # Rule-based demo chat endpoint
│   ├── generate.js   # Creates a Pollo video-generation task
│   ├── plan.js       # Creates a storyboard using Gemini
│   └── status.js     # Checks a Pollo task status
├── index.html        # Main Turkish-language studio UI
├── package.json      # Minimal ESM package metadata
├── LICENSE
├── CONTRIBUTING.md
└── SECURITY.md
```

## Run locally

The static interface can be opened directly in a modern browser:

1. Clone the repository.
2. Open `index.html` in a browser.

To test the serverless API routes locally, deploy the project to Vercel or use the Vercel CLI with the relevant environment variables configured. The static page alone does not provide the serverless endpoints.

## Optional environment variables

Configure these only in your deployment provider's server-side environment settings. Never put provider keys in client-side JavaScript or commit them to Git.

| Variable | Used by | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | `/api/plan` | Requests a structured storyboard from Gemini |
| `POLLO_API_KEY` | `/api/generate`, `/api/status` | Creates and checks Pollo generation tasks |

After changing environment variables, redeploy the application.

## API endpoints

All endpoints return JSON.

- `POST /api/chat` — rule-based demo response; does not call an AI model.
- `POST /api/plan` — requests a storyboard from Gemini; requires `GEMINI_API_KEY`.
- `POST /api/generate` — submits a video-generation task to Pollo; requires `POLLO_API_KEY`.
- `GET /api/status?taskId=...` — checks a Pollo task; requires `POLLO_API_KEY`.

Provider availability, model identifiers, API formats, and pricing can change. Check the providers' current documentation before enabling these integrations.

## Contributing

Contributions, bug reports, and documentation improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Security

Please read [SECURITY.md](SECURITY.md). Never publish API keys, passwords, private user data, or deployment secrets in issues or pull requests.

## License

Mochi AI is released under the [MIT License](LICENSE).
