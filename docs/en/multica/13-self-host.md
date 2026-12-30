---
title: Self-Host and Connect Desktop
---

# Self-Host and Connect Desktop

By the end of this page you can run your own Multica service with Docker Compose, sign in and create a workspace, connect the computer that does the work, and point Desktop at your instance.

Self-hosting has two parts: the **Multica service** (web, API and PostgreSQL, on one machine with Docker) and the **computer** (the daemon and AI coding tools, i.e. the machine developers actually work on). They can be the same machine or separate ones. Self-hosting replaces only the Multica Cloud part.

## 1. Prepare the server

The machine running the service needs:

- Docker Engine or Docker Desktop, with `docker compose` working (Compose v2; the legacy `docker-compose` v1 is not supported)
- Git, Make, curl and OpenSSL
- Ports `3000` and `8080` free

Check Docker first:

```bash
docker info
docker compose version
```

The computer needs at least one AI coding tool installed and signed in, such as Claude Code, Codex or Cursor.

## 2. Start Multica

```bash
git clone --depth 1 https://github.com/multica-ai/multica.git
cd multica
make selfhost
```

The first run creates `.env` with random secrets, pulls the images, creates volumes, starts three containers, and polls the health check for about a minute. Running `make selfhost` again reuses the existing `.env` and volumes and does not regenerate secrets.

## 3. Confirm the services are ready

```bash
docker compose -f docker-compose.selfhost.yml ps --all
curl -fsS http://localhost:8080/readyz
```

`postgres` should show `healthy`, and `backend` and `frontend` should be running. `/readyz` should return:

```json
{"status":"ok","checks":{"db":"ok","migrations":"ok"}}
```

The backend container runs database migrations automatically on every startup; there's nothing to run by hand.

## 4. Sign in and create a workspace

For local access, open `http://localhost:3000` and enter your email to request a verification code.

No email service is configured by default, so read the code from the backend logs:

```bash
docker compose -f docker-compose.selfhost.yml logs backend \
  | grep "Verification code"
```

You'll see a line like `[DEV] Verification code for you@example.com: 123456`. Enter the code and create your first workspace. Once Resend or SMTP is configured, codes are sent by email instead.

## 5. Access from outside

Docker Compose binds `3000` and `8080` to `127.0.0.1` only.

::: warning Note
Don't switch this to `0.0.0.0` to expose the ports to the public internet; use a reverse proxy with HTTPS instead.
:::

Using two domains as an example (`app.example.com` for the web app, `api.example.com` for the API and daemon connections), first set the public URLs in `.env`:

```bash
FRONTEND_ORIGIN=https://app.example.com
MULTICA_APP_URL=https://app.example.com
MULTICA_PUBLIC_URL=https://api.example.com
```

Then set up DNS and proxy the local ports with a reverse proxy such as Caddy, making sure WebSockets are forwarded. The full Caddy configuration (including a single-domain setup) is in the official [Self-host quickstart](https://multica.ai/docs/self-host-quickstart).

After editing `.env`, recreate the containers with `up -d`:

```bash
docker compose -f docker-compose.selfhost.yml up -d
```

::: warning Note
`docker compose restart` only restarts existing containers and does not re-read `.env`. Always use `up -d` after changing configuration.
:::

## 6. Connect a computer

Run the following on **the computer that runs your AI coding tools**, which is not necessarily the one running Docker.

::: warning Note
Runs execute with the full permissions of the system user running the daemon and can read and write everything that user can. Run the daemon as a dedicated Unix user, in a container, or in a VM rather than under your personal account.
:::

Install the CLI first (macOS / Linux):

```bash
curl -fsSL https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.sh | bash
```

On Windows, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.ps1 | iex
```

If the service runs on this computer:

```bash
multica setup self-host
```

If it runs on another machine, use the two URLs from the previous step:

```bash
multica setup self-host \
  --server-url https://api.example.com \
  --app-url https://app.example.com
```

The CLI checks `<server-url>/health` before saving the addresses; if the check fails, your existing configuration stays intact. Over SSH, add `--remote`, approve the sign-in on a device that can open the web app, and paste the code back into the terminal.

Confirm the connection:

```bash
multica daemon status
```

You should see `Daemon: running`, `Agents` listing the AI coding tools on this machine, and `Workspaces` greater than `0`. Back in Multica, once an online runtime appears in the runtime list, create an agent and assign your first issue, following [Create an agent and send its first task](./03-first-task).

## 7. Point Desktop at your instance

Desktop connects to Multica Cloud by default. To connect to your instance, create `desktop.json` in the `.multica` folder of your home directory:

```json
{
  "schemaVersion": 1,
  "apiUrl": "https://api.example.com"
}
```

File location:

- macOS: `/Users/<you>/.multica/desktop.json`
- Linux: `/home/<you>/.multica/desktop.json`
- Windows: `C:\Users\<you>\.multica\desktop.json`

On Windows, Notepad easily saves it as `desktop.json.txt`, and PowerShell redirection can write an encoding Desktop can't read, so create it from PowerShell in one step:

```powershell
$dir = "$env:USERPROFILE\.multica"
New-Item -ItemType Directory -Force $dir | Out-Null
$json = @'
{
  "schemaVersion": 1,
  "apiUrl": "https://api.example.com"
}
'@
[System.IO.File]::WriteAllText("$dir\desktop.json", $json)
```

After saving, **restart Desktop**; the file is read once at startup.

::: tip How to tell whether it worked
- Desktop still shows a Cloud address and no configuration error: the file wasn't found. Check the folder and that the name is exactly `desktop.json`.
- Desktop shows a configuration error: the file was found but its contents are wrong (JSON, version, or URLs).

Delete the file and restart to go back to the default Cloud.
:::

A few more points:

- This is **not** the CLI's `~/.multica/config.json`, and the keys differ (the CLI uses `server_url`, Desktop uses `apiUrl`). Editing `config.json` doesn't change where Desktop connects.
- `apiUrl` alone is usually enough. Add `appUrl` and `wsUrl` only when the web app and API are on different domains, WebSocket is deployed separately, or the host isn't a three-label name starting with `api.`.
- If a remote instance doesn't use HTTPS or doesn't proxy WebSocket, Desktop can't connect.

## 8. Maintenance and upgrades

From the `multica` repository directory:

```bash
docker compose -f docker-compose.selfhost.yml ps          # check status
docker compose -f docker-compose.selfhost.yml logs -f backend   # tail logs
docker compose -f docker-compose.selfhost.yml down        # stop, keep data
```

::: warning Note
`down` keeps the data volumes; adding `-v` deletes them, database included. Don't run `docker compose down -v` unless you intend to wipe the instance.
:::

To upgrade:

1. Run `grep MULTICA_IMAGE_TAG .env`. If a version is pinned, change it to `latest` or the release you want first; otherwise the commands below upgrade nothing, with no error.
2. Back up the database (migrations only go forward):

   ```bash
   docker compose -f docker-compose.selfhost.yml exec -T postgres \
     pg_dump -U multica multica > multica-backup.sql && gzip multica-backup.sql
   ```

3. Pull the new images and recreate the containers:

   ```bash
   cd multica
   git pull --ff-only
   make selfhost
   ```

4. Run `curl -sS http://localhost:8080/readyz` and confirm HTTP 200 with both checks `ok`. Check `/readyz`, not just `/health`; the latter doesn't check the database or migrations.

More details in the official docs: [Self-host quickstart](https://multica.ai/docs/self-host-quickstart)
