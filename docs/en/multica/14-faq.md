---
title: FAQ and Troubleshooting
---

# FAQ and Troubleshooting

By the end of this page you can work out which layer a problem lives in, then match the symptom to a fix for common issues: failed connections, issues that never start, coding tools that won't launch, Windows false positives, and more.

## Run these commands first

Problems usually sit in one of four layers: the Multica service, the daemon, the runtime, or the AI coding tool. These commands usually surface the first meaningful error:

```bash
multica version
multica auth status
multica daemon status --output json
multica daemon logs --lines 100
```

If you self-host, also check the service:

```bash
curl -i https://api.example.com/health
curl -i https://api.example.com/readyz
```

`/health` only says the API process is responding; `/readyz` also checks the database and migrations.

::: tip Before reporting a problem
Include the error, relevant logs, CLI version and operating system, and remove tokens, email addresses and other sensitive details.
:::

## The daemon can't connect

Common causes:

- The CLI isn't signed in, or the token saved on this machine has expired.
- The daemon is connected to the wrong Multica service.
- The computer can't reach the API because DNS, TLS or a firewall blocks it.
- Your account is no longer a member of the target workspace.
- No supported AI coding tool is installed on this machine, so the daemon can't start.

Sign in again and restart the daemon first:

```bash
multica login
multica daemon restart
```

When self-hosting, request the API's `/health` **from the computer itself**; testing on the server can't reveal DNS, TLS or firewall problems on the computer's side. To change the address, rerun `multica setup self-host`; `multica config show` shows the current `server_url`.

## `multica setup self-host` says the server is not reachable

The CLI gives `GET <server-url>/health` two seconds, and the final response must be HTTP 200 with JSON containing `"status":"ok"`. A gateway's sign-in page fails this check even if it returns 200. Check from the computer running the CLI:

```bash
curl -iL --max-time 2 https://api.example.com/health
```

If you get HTML or a 404, check that your reverse proxy routes `/health` to the backend on port 8080; see [Self-Host and Connect Desktop](./13-self-host).

## `multica login` fails with a TLS handshake timeout

The browser sign-in completes, but the CLI reports "Sign-in did not complete" or "TLS handshake timed out", while curl or a browser connects fine. The CLI sends a larger TLS handshake by default, and some security software, VPNs, routers or firewalls drop it.

Retry like this to confirm (macOS / Linux):

```bash
GODEBUG=tlsmlkem=0 multica --debug login
```

Windows PowerShell:

```powershell
$env:GODEBUG = 'tlsmlkem=0'
multica --debug login
```

If that works, run `multica config set disable_tls_mlkem true`, then restart the daemon or Desktop. For Desktop's built-in daemon, add `--profile desktop-<host>` (matching its folder under `~/.multica/profiles/`). The permanent fix is to update or reconfigure the network device or software that drops the packets.

## `x509: certificate signed by unknown authority`

curl, git and the browser work, but `multica` commands fail with a certificate error. Usually a proxy in between (a corporate proxy, or a local proxy some AI coding tools add) re-signs HTTPS traffic with its own CA.

Fix: permanently set `MULTICA_CA_BUNDLE` to the path of that CA's PEM file for the user that runs the CLI and the daemon, then restart the daemon or Desktop. On Windows you can run:

```powershell
[Environment]::SetEnvironmentVariable('MULTICA_CA_BUNDLE', 'C:\path\to\proxy-ca.pem', 'User')
```

and open a new terminal. Certificate verification stays on; the file is trusted in addition to the system store. On Windows and macOS, if a tool already publishes its proxy CA in `SSL_CERT_FILE`, the CLI trusts it automatically with no extra setup.

## An issue never starts

Open the issue's **execution log** and check the run's current status.

If it's `queued` (waiting for a runtime to claim it), check in order:

1. Is the runtime the agent is bound to online?
2. Did that runtime detect the AI coding tool the agent is configured with?
3. Does the agent have concurrency headroom? By default one agent runs at most 6 runs at once.
4. Does the daemon have global capacity? A single daemon executes at most 20.

At the limit, new runs queue until an active one finishes. Runs also keep queueing while the runtime is offline rather than failing right away for waiting. If the runtime belongs to a teammate, ask them to bring the machine back online.

If an expected tool is missing from the runtime list, first confirm the tool runs and is signed in **under the same system account and `PATH`**, then run `multica daemon restart`.

If it's `waiting_local_directory`, it's waiting for its local directory or a free execution slot. Check whether the run holding the directory (named in the hint) is still working; if it's genuinely stuck, stop it from its execution log or pick a different local directory.

## The AI coding tool won't start

An online daemon doesn't mean the tool itself works. Open the run's detailed record and check:

- whether the tool has finished signing in;
- whether the API key, quota or model permissions are available;
- whether the tool supports the model and thinking level the agent selected;
- whether the local working directory exists and is writable;
- whether the agent's custom arguments or environment variables are valid.

The quickest test: run the same tool directly in a terminal on that computer. If it can't start on its own, fix its sign-in or configuration, then retry the run from the execution log.

## macOS: the tool works in a terminal but times out in Desktop

This is most likely a proxy issue. Starting Desktop from the Dock doesn't load the proxy variables you export in your shell.

Add the proxy environment variables that agent's tool needs, for example `HTTPS_PROXY=http://127.0.0.1:7897` (use your actual proxy address). If you also host Multica locally, add `localhost,127.0.0.1,::1` to `NO_PROXY`. Start a new run for the change to apply. These settings only affect that agent's tool process, not the daemon itself.

## CLI update fails with permission denied

If `multica update`, **Update** on the **Runtimes** page, or auto-update fails with `permission denied`, your user can't write to the directory the CLI is in (older install scripts used `sudo` to put it in `/usr/local/bin`).

If only you use this CLI, wait for running tasks to finish, then move it to your home directory:

```bash
mkdir -p ~/.local/bin
sudo mv "$(command -v multica)" ~/.local/bin/multica
export PATH="$HOME/.local/bin:$PATH"
multica daemon restart
```

and add the `export` line to `~/.bashrc` or `~/.zshrc`. If several accounts share this CLI, leave it where it is and have an administrator run the install script again to upgrade it in place.

## Self-hosted: comments and status no longer update live

If runs still execute but comments and status changes stop appearing live, the WebSocket usually isn't connected. Check the `/ws` connection under **Network → WS** in the browser's developer tools, and verify:

- `FRONTEND_ORIGIN` matches the address the browser actually opens;
- an HTTPS page connects over `wss://`;
- the reverse proxy forwards the WebSocket Upgrade request;
- the browser sign-in hasn't expired.

Also, the daemon's long connection uses `/api/daemon/ws`, which must be routed to the backend too. After changing `.env`, recreate the containers with `docker compose -f docker-compose.selfhost.yml up -d`.

## Self-hosted: no verification code arrives

Check the backend startup log to see which email mode is in use:

```bash
docker compose -f docker-compose.selfhost.yml logs backend \
  | grep "EmailService:"
```

- **DEV mode**: no email is sent; codes and invitation links are written to the backend log.
- **Resend**: confirm the API key is valid and the sender domain is verified.
- **SMTP**: confirm host, port, credentials and sender address, and use the error log to see whether it failed at connection, TLS, authentication or delivery.

## Windows Defender flags Multica as a virus

Windows Security reports a threat such as `Trojan:Script/Wacatac.B!ml` and quarantines a file, usually Desktop's bundled CLI (`multica.exe`). This is a false positive: `!ml` means the verdict came from machine-learning heuristics, and Multica's Windows builds aren't code-signed yet.

To verify for yourself, compare the package's SHA256 with `checksums.txt` on the [latest GitHub release](https://github.com/multica-ai/multica/releases/latest):

```powershell
Get-FileHash .\multica-cli-<version>-windows-amd64.zip -Algorithm SHA256
```

Steps to fix:

1. **Restore the file**: Windows Security → *Virus & threat protection* → *Protection history* → select the Multica item → *Actions* → *Restore*.
2. **Add exclusions**: *Virus & threat protection* → *Manage settings* → *Exclusions* → *Add an exclusion* → *Folder*, and add both:
   - `%LOCALAPPDATA%\Programs\@multicadesktop`
   - `%APPDATA%\Multica`

   Excluding only the install folder isn't enough: when the bundled CLI goes missing, Desktop downloads a replacement into `%APPDATA%\Multica\bin`, which would get quarantined too, in a loop.
3. **Report the false positive to Microsoft** at [Microsoft Security Intelligence](https://www.microsoft.com/en-us/wdsi/filesubmission), choosing *Software developer* and *Incorrectly detected as malware*.

::: warning Note
Only add these exclusions if you installed from the [official downloads page](https://multica.ai/download) or GitHub Releases and the checksum matches. An exclusion turns off real-time protection for that folder.
:::

## Where the logs are

| Component | How to view |
| --- | --- |
| Daemon | `multica daemon logs --lines 100` |
| Follow daemon logs live | `multica daemon logs --follow` |
| Default profile's log file | `~/.multica/daemon.log` |
| Startup or crash log | `~/.multica/daemon.err.log` |
| Self-hosted backend | `docker compose -f docker-compose.selfhost.yml logs -f backend` |

Don't open log files by guesswork; an old log still looks perfectly normal. `multica daemon logs` prints the absolute path it actually reads first. To watch startup directly, run the daemon in the foreground:

```bash
multica daemon stop
multica daemon start --foreground
```

If you still can't solve it, search or file an issue on [GitHub Issues](https://github.com/multica-ai/multica/issues).

More details in the official docs: [Troubleshooting](https://multica.ai/docs/troubleshooting)
