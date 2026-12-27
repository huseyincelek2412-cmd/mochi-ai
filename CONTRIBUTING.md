# Contributing to Mochi AI

Thanks for your interest in improving Mochi AI.

## Before you start

- Check existing issues and pull requests to avoid duplicate work.
- For significant changes, open an issue first to discuss the proposed approach.
- Keep the interface Turkish-first unless a change explicitly adds localization.
- Describe user-visible limitations accurately. Do not describe the canvas preview or demo chat as full generative AI features.

## Development workflow

1. Fork the repository and create a focused branch.
2. Make a small, clearly scoped change.
3. Test the affected behavior in a modern browser.
4. For serverless API changes, verify method handling, validation, error responses, and that secrets remain server-side.
5. Update the README when setup steps, environment variables, endpoints, or limitations change.
6. Open a pull request with a concise summary and manual test steps.

## Pull request checklist

- [ ] The change has a clear purpose.
- [ ] Existing functionality is not unintentionally broken.
- [ ] No API keys, credentials, or private data are included.
- [ ] Documentation reflects the actual behavior.
- [ ] Manual testing performed is described in the pull request.

## Code style

- Prefer readable vanilla JavaScript and minimal dependencies.
- Validate and bound untrusted request input in API handlers.
- Escape user-controlled text before inserting it into HTML.
- Keep provider credentials in server-side environment variables.
- Avoid adding dependencies unless they provide clear value.

By submitting a contribution, you agree that your contribution is provided under the repository's MIT License.
