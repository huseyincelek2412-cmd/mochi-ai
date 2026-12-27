# Security Policy

## Supported versions

Mochi AI is an early-stage prototype. Security fixes are currently intended for the latest code on the default branch.

## Reporting a vulnerability

Please do not publish exploitable vulnerability details, credentials, API keys, or personal data in a public issue.

Use GitHub's private vulnerability reporting feature for this repository if it is available. If private reporting is unavailable, contact the repository owner privately through a contact method listed on their public GitHub profile and include:

- A concise description of the issue.
- The affected file, endpoint, or component.
- Reproduction steps and potential impact.
- Any suggested mitigation.

Please allow reasonable time for investigation before publicly disclosing a vulnerability.

## Secrets

- Never commit `.env` files, provider API keys, access tokens, or passwords.
- Store deployment credentials as server-side environment variables.
- If a secret is exposed, revoke or rotate it immediately and remove it from active deployment configuration.
