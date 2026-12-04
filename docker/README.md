# Docker-Setup: Git-Sync + nginx (gehaertet)

Zwei Container: `git-sync` holt stuendlich den Branch `main` per SSH Deploy Key (read-only), `nginx-unprivileged` liefert den Checkout aus (read-only Root-FS, keine Capabilities, no-new-privileges, Speicher- und PID-Limits).

## Ordnerstruktur (auf dem Docker-Host)

```
docker/
+-- compose.yaml
+-- .env                 # aus .env.example, chmod 600, nicht einchecken
+-- nginx.conf
+-- secrets/
|   +-- deploy_key       # chmod 0400, Owner UID 65533
|   +-- known_hosts      # chmod 0444
+-- data/                # Git-Checkout, Owner UID 65533, vom Host lesbar
|   +-- current -> ...   # Symlink auf den aktuellen Stand (wird von nginx ausgeliefert)
+-- uploads/             # eigene Dateien vom Host, werden nicht ueberschrieben
```

Dateien direkt in `data/` werden beim naechsten Sync ueberschrieben. Eigene Dateien daher in `uploads/` ablegen (erreichbar unter `/uploads/`) oder ins Repo committen.

## Einrichtung

1. `cd docker && cp .env.example .env && chmod 600 .env` und Werte anpassen.
2. Key erzeugen: `mkdir secrets && ssh-keygen -t ed25519 -f secrets/deploy_key -N "" -C gitsite`
3. `secrets/deploy_key.pub` in GitHub unter Repo > Settings > Deploy keys eintragen (ohne Schreibrecht).
4. Host-Key holen und Fingerprint manuell pruefen: `ssh-keyscan -t ed25519 github.com > secrets/known_hosts`
5. Rechte setzen:
   ```
   mkdir -p data uploads
   sudo chown 65533:65533 data secrets/deploy_key
   chmod 0400 secrets/deploy_key
   chmod 0444 secrets/known_hosts
   ```
6. Starten: `docker compose up -d`, Logs: `docker compose logs -f git-sync`
7. Test: `curl -i http://127.0.0.1:8080/`

## Betrieb

- Sofort-Sync: `docker compose restart git-sync`
- Intervall: `SYNC_PERIOD` in `.env`
- TLS: Port ist nur an `127.0.0.1` gebunden, Reverse Proxy (Caddy, Traefik, HAProxy) davorsetzen.
- Alternative zu SSH: `GITSYNC_USERNAME` und `GITSYNC_PASSWORD_FILE` (Token).
- Bei `Permission denied` zum Key: UID 65533 pruefen.
- Image-Tags regelmaessig aktualisieren bzw. per Digest pinnen.
