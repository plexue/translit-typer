# Docker-Setup: Git-Sync + nginx (gehaertet)

Zwei Container: `git-sync` (v4.8.1) holt stuendlich den Branch `main` per SSH Deploy Key (read-only), `nginx-unprivileged` liefert den Checkout aus (read-only Root-FS, keine Capabilities, no-new-privileges, Speicherlimits).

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

Dateien direkt in `data/` werden beim naechsten Sync ueberschrieben. Eigene Dateien daher in `uploads/` ablegen (im Container unter `/srv/uploads`, erreichbar ueber `/uploads/`) oder ins Repo committen.

## Einrichtung

1. `cd docker && cp .env.example .env && chmod 600 .env` und Werte anpassen.
2. Key erzeugen: `mkdir secrets && ssh-keygen -t ed25519 -f secrets/deploy_key -N "" -C gitsite`
3. `secrets/deploy_key.pub` in GitHub unter Repo > Settings > Deploy keys eintragen (ohne Schreibrecht).
4. Host-Key holen und Fingerprint manuell pruefen: `ssh-keyscan -t ed25519 github.com > secrets/known_hosts`
5. Rechte setzen:
   ```
   mkdir -p data uploads
   sudo chown -R 65533:65533 data
   sudo chown 65533:65533 secrets/deploy_key
   chmod 0400 secrets/deploy_key
   chmod 0444 secrets/known_hosts
   ```
6. Starten: `docker compose up -d`, Logs: `docker compose logs -f git-sync`
7. Test: `curl -i http://<HTTP_BIND>:<HTTP_PORT>/` und `/healthz`

## Ports

- Nur `HTTP_PORT` (Host-Port) und `HTTP_BIND` in `.env` aendern.
- Der Container-Port bleibt `8080` (`listen 8080;` in `nginx.conf`, Mapping `...:8080`, Healthcheck `:8080`). Weicht er ab, antwortet nginx nicht (Connection reset, Status unhealthy).
- `HTTP_BIND=127.0.0.1` erreicht nur der Host selbst. Fuer LAN-Zugriff die NAS-IP oder `0.0.0.0` setzen.

## Betrieb

- Sofort-Sync: `docker compose restart git-sync`
- Intervall: `SYNC_PERIOD` in `.env`
- TLS: Reverse Proxy (Caddy, Traefik, HAProxy, DSM) davorsetzen.
- Alternative zu SSH: `GITSYNC_USERNAME` und `GITSYNC_PASSWORD_FILE` (Token).

## Bekannte Stolpersteine

- `manifest for ...git-sync:latest not found`: git-sync hat keinen `latest`-Tag, feste Version verwenden.
- `read-only file system` beim Mount von uploads: Uploads nicht unter `/git` einhaengen, sondern unter `/srv/uploads`.
- Ab git-sync 4.8.0 wird `safe.directory=*` nicht mehr gesetzt, `data/` muss UID 65533 gehoeren.
- Synology: Warnung zu PIDs limit ist harmlos (Kernel unterstuetzt es nicht).
- Image-Tags regelmaessig aktualisieren bzw. per Digest pinnen.
