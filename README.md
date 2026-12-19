# BorderP45

BorderP45 is a TypeScript backend service for the BorderP45 TON wallet, with CAPTCHA-protected endpoints and TON Connect integration.

## Layout

- `routes/ton-connect.ts` - the `POST /ton-connect` route. It validates the CAPTCHA token from the request body before proceeding to TON Connect session handling.
- `captcha-validation.ts` - `validateCaptchaToken(token)` returning `{ success: boolean }`. Replace the placeholder checks with your CAPTCHA provider's verification endpoint, keeping the secret in an environment variable.
- `openapi.yaml` - the OpenAPI 3.0 specification for this API. The EthicalCheck workflow scans this spec.
- `.github/workflows/ci.yml` - CI type-checks the project on every push and pull request, so corrupted source fails the build instead of hiding in docs.
- `.github/workflows/ethicalcheck.yml` - security scan of this repo's own OpenAPI spec.

## Security scanning

The EthicalCheck workflow runs manually onle (Actions tab, Run workflow). It scans `openapi.yaml` from this repository, never a third-party demo API, and the report goes to the address stored in the `ETHICALCHECK_EMAIL` repository secret. Add that secret under Settings > Secrets and variables > Actions with a maintainer-controlled mailbox before the first run; without it the run fails loudly instead of emailing a vendor.

## Local development

```
npm install
npm run build
```
