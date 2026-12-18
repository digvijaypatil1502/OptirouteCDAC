# OptiRoute Docker workflow (PowerShell)

Run commands from the project root. Docker Desktop must be running, and `.env` must already be configured. The helpers do not display `.env` values.

- Start with build: `./scripts/start.ps1 -Build -Detached`
- Start in foreground: `./scripts/start.ps1 -Build`
- Start without rebuilding: `./scripts/start.ps1 -Detached`
- Show service status: `./scripts/status.ps1`
- Follow all logs: `./scripts/logs.ps1`
- Follow one service: `./scripts/logs.ps1 backend`
- Stop containers while retaining database data: `./scripts/stop.ps1`

`stop.ps1` uses `docker compose stop`. Do not use `docker compose down -v`; the project uses the persistent `mysql_data` volume.

The development frontend workflow is separate: from `frontend`, run `npm run dev` for Vite hot reload. Compose remains the production-like stack; these helpers do not introduce development override configuration.
