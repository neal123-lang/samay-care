# Deployment

Production (`samaycare.com`) is hosted on MilesWeb shared hosting via cPanel's Node.js Selector. Every push to `main` deploys automatically through GitHub Actions. There is no other deploy path.

## Pipeline (`.github/workflows/deploy.yml`)

Triggers: push to `main`, or manually via Actions → Deploy to Production → Run workflow (`workflow_dispatch`, no commit needed).

1. Checkout, `npm ci`, `npm run lint`, `npm run build` on Node 22. A lint or build failure stops the run before anything touches the server.
2. Decode the deploy key from `SSH_PRIVATE_KEY_B64` and add the server to `known_hosts`.
3. `rsync` only `.next/ public/ app.js package.json package-lock.json next.config.ts` to `DEPLOY_PATH`. There is no `--delete`, so the server's `.env`, `tmp/` and other server-only files can never be removed by a deploy.
4. SSH in, activate the cPanel Node venv, `npm install --omit=dev` (the server installs its own `node_modules`, so no binaries built on the runner are shipped), then `touch tmp/restart.txt` to restart the app.

`app.js` is the cPanel startup file: a small custom server around Next that reads `.next/required-server-files.json` and serves `public/` files directly (confined to `public/`). It is CommonJS by necessity and is excluded from ESLint.

## GitHub secrets (Settings → Secrets and variables → Actions)

| Secret | Value / purpose |
|---|---|
| `SSH_HOST` | `103.102.234.161` |
| `SSH_PORT` | `22999` (cPanel SSH is not on port 22) |
| `SSH_USER` | `rqjyhqfw` |
| `SSH_PRIVATE_KEY_B64` | Deploy private key, base64 on a single line (`base64 -w0`). Multi-line PEM pasted into a secret gets corrupted by terminal line-wrap |
| `DEPLOY_PATH` | `/home/rqjyhqfw/samaycare` |
| `NODEVENV_PATH` | `/home/rqjyhqfw/nodevenv/samaycare/22` |
| `NEXT_PUBLIC_SITE_URL` | Inlined into the client bundle at build time |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Same; may be blank |

`NEXT_PUBLIC_*` values must be set here, not in the server `.env`, because Next inlines them at build time.

Runtime-only values (Zoho SMTP, Google Sheets, `SAMAYCARE_*` API URLs/keys — see `.env.example` and `docs/PENDING_INTEGRATIONS.md`) live **only** in `/home/rqjyhqfw/samaycare/.env` on the server. The pipeline never reads or writes that file. Restart the app (`touch tmp/restart.txt`) after editing it.

## Contact form email (ZeptoMail)

`/contact` has a form (name, email, phone, message — all required) posting to `/api/contact`. It emails the team and sends the submitter an acknowledgement. These are runtime values, but they are managed as **GitHub Actions secrets**: the deploy's "Sync runtime env vars to server .env" step writes them into `/home/rqjyhqfw/samaycare/.env` on every deploy, just before the restart. The step upserts only the keys in the table below, and only for secrets that are set — an unset secret never blanks a value already on the server, and all other `.env` lines (Zoho, Google, etc.) are untouched. Update a value by changing the secret and re-running the workflow (Run workflow). Values travel over ssh stdin, never on a command line.

| Secret / variable | Purpose |
|---|---|
| `ZEPTOMAIL_TOKEN` | ZeptoMail Mail Agent → SMTP → Send Mail token. Setting it switches all outgoing email to ZeptoMail |
| `ZEPTOMAIL_HOST` | `smtp.zeptomail.in` (India DC) or `smtp.zeptomail.com` — must match the account's data center |
| `ZEPTOMAIL_PORT` / `ZEPTOMAIL_USER` | `587` / `emailapikey` (defaults) |
| `EMAIL_FROM_ADDRESS` | Sender; must be on a domain verified in ZeptoMail (e.g. `noreply@samaycare.com`) |
| `EMAIL_FROM_NAME` | Display name (default `Samay Care`) |
| `CONTACT_NOTIFICATION_EMAIL` | Where contact messages go (falls back to `LEAD_NOTIFICATION_EMAIL`, then `hello@samaycare.com`) |

If neither the team email nor the Google Sheet (`ContactMessages` tab, when Sheets is configured) can record a message, the form shows an error telling the visitor to call, so messages are never silently lost. Submissions are limited to 5 per IP per 10 minutes and have a hidden honeypot field.

## Server facts

- cPanel account `rqjyhqfw` (shared with other sites, each with its own deploy key in `~/.ssh/authorized_keys`).
- App root: `/home/rqjyhqfw/samaycare`, startup file `app.js`, mode Production (`.htaccess` is managed by cPanel — do not edit the Passenger block).
- Node: 22.x via the cPanel Node.js Selector (22.23.3 at setup). The venv folder is named by major version, hence `.../nodevenv/samaycare/22`.
- `node_modules` in the app root is a symlink to `nodevenv/samaycare/22/lib/node_modules`. Changing the Node version in cPanel repoints it at an empty directory, which takes the site down (`Cannot find module 'next'`) until `npm install --omit=dev` is run. The next deploy does this automatically.
- Web server is LiteSpeed. `tmp/restart.txt` is the restart trigger.
- `stderr.log` in the app root captures crash output — check it first in any outage. Warnings about `@next/swc-linux-x64-gnu` and `GLIBC_2.29` are expected (old server glibc) and harmless because builds happen on GitHub, not the server.
- Deploy key: dedicated ed25519 key, public half in the server's `~/.ssh/authorized_keys` (comment `github-actions-samaycare-deploy`). The private key and its base64 copy live on the maintainer's VM in `~/.ssh/samaycare_deploy*` and in the GitHub secret.

## Troubleshooting

1. Start with the failed step in the Actions run.
2. **Lint/build fails:** reproduce locally with `npm run lint && npm run build`.
3. **`ssh-add` / `libcrypto` error, or `Permission denied (publickey)`:** `SSH_PRIVATE_KEY_B64` is wrong or garbled, or the public key is missing from the server's `authorized_keys`. Re-encode with `base64 -w0 ~/.ssh/samaycare_deploy` and re-paste as one line.
4. **`source ... activate: No such file`:** `NODEVENV_PATH` no longer matches the Node version set in cPanel. Update the secret (or set cPanel back to 22).
5. **Green run but old site / 503:** SSH in, check `tmp/restart.txt` has a fresh timestamp and read `stderr.log`. A 503 after a Node version change means `npm install --omit=dev` hasn't been run under the new version.
6. **Rotating the deploy key:** generate a new ed25519 keypair, append the public key to the server's `authorized_keys`, update `SSH_PRIVATE_KEY_B64`, then remove the old public key.

## Manual fallback

If the pipeline is broken and production needs an urgent fix: `npm run build` locally, `rsync -avz -e "ssh -p 22999" .next public app.js package.json package-lock.json next.config.ts rqjyhqfw@103.102.234.161:/home/rqjyhqfw/samaycare/`, then SSH in, `source /home/rqjyhqfw/nodevenv/samaycare/22/bin/activate && cd /home/rqjyhqfw/samaycare && npm install --omit=dev && touch tmp/restart.txt`.

## Housekeeping

`/home/rqjyhqfw/samaycare/.next.zip` (about 163 MB) is a leftover from the earlier manual upload and is not used by the pipeline.
