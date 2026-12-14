# Deploying Hainmoor

How this repository's build takes over `hainmoor.gpjt.dev` from the one
that has run there since 10 December 2026, built from the
`world-wide-wad` repository.

Status: **carried out by Giles**, who reported on 13 December 2026 that
the moor was deployed this way and that all looks good. Which of the
checks he ran is not recorded. What the steps rested on when written (12
December): step 1 (install, build, the server's start command) was
rehearsed on a developer's machine from a fresh clone, with no GitHub key
and no sign-in settings, and the page was served with the deployed
addresses in it. The swap of services was not rehearsed. The rest was as
it was done for Nerathis on 12 December 2026 (`docs/DEPLOY.md` in that
repository), which worked. The shape of the whole thing, and what each
nginx must do, are in `docs/DEPLOY.md` of `world-wide-wad`.

## What changes and what does not

- **Changes:** the moor gets a folder of its own on the VM
  (`/opt/hainmoor`) and a service of its own (`hainmoor.service`), in
  place of the instance `wwwad@hainmoor` that runs from `/opt/wwwad`. Its
  server becomes `wwwad-core`'s, fetched by `npm ci` into `node_modules`.
- **Does not change:** the name, the port (8767), nginx on the VM, the
  front nginx, the certificate, Google's redirect addresses, and the
  settings file `/etc/wwwad/hainmoor.env`, which the new service reads as
  the old one did. The session secret and the place's name are the same,
  so people who are signed in stay signed in (read in core's `auth.py`:
  the cookie's name and signature depend on those two and nothing else).
- **For visitors:** the place is the same. Everyone on the moor is
  dropped for a few seconds at the swap; pages reconnect by themselves
  and denizens rejoin without being asked.

## The swap

1. **The code, the page and the server.** On the VM:

   ```
   sudo git clone https://github.com/gpjt/hainmoor.git /opt/hainmoor
   sudo chown -R wwwad:wwwad /opt/hainmoor
   ```

   Then as `wwwad`:

   ```
   sudo -u wwwad -H bash
   cd /opt/hainmoor
   npm ci --omit=dev
   WWWAD_SITES=deploy/sites.json npm run build
   uv sync --project node_modules/wwwad-core/server --no-dev
   exit
   ```

   `npm ci` fetches `wwwad-core` and `wwwad-walk` from GitHub at the
   commits `package.json` names; both are public and no key is needed.
   (`.npmrc` here sets `allow-git=all`, which npm 12 needs before it will
   fetch a git dependency.) `WWWAD_SITES=deploy/sites.json` makes the
   portals lead to the real addresses. Nothing so far has touched the
   running site.

2. **The service.** As yourself:

   ```
   sudo cp /opt/hainmoor/deploy/hainmoor.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl disable --now wwwad@hainmoor
   sudo systemctl enable --now hainmoor
   sudo journalctl -u hainmoor -n 20
   ```

   The two cannot run at once: they want the same port. The log should
   say `Hainmoor: listening on http://127.0.0.1:8767/` and should not
   carry the warning that no sign-in is set up.

That is all: nginx already passes `hainmoor.gpjt.dev` to port 8767.

## Checking it

From anywhere:

```
curl -s -o /dev/null -D - https://hainmoor.gpjt.dev/ | head -5          # 200, text/html
curl -s https://hainmoor.gpjt.dev/ | grep -c 'wwwad-core'               # not 0: this repository's build (the old page does not name that repository)
curl -s -o /dev/null -D - https://hainmoor.gpjt.dev/auth/google/login | grep -i '^location'    # accounts.google.com, with redirect_uri=https%3A%2F%2Fhainmoor...
```

Then in a browser:

1. The page loads and you are walking on the moor. If you were signed in
   and had joined in before, you are a denizen again without being asked.
2. See yourself from a second browser; say something.
3. Walk through each of the three portals (Places has an entry by each:
   "Lariano gate", "Barrow chamber", "Nerathis gate"), and come back
   through the portal that leads back from each site.
4. On a phone: walk, look, and open the chat.

## Going back

This worked only until `/opt/wwwad` was next updated: the moor was taken
out of `world-wide-wad` on 13 December 2026, and a `git pull` there
removes the old build's files. Until then:

```
sudo systemctl disable --now hainmoor
sudo systemctl enable --now wwwad@hainmoor
```

After it, going back means an earlier commit of this repository
("Updating", below, with `git checkout <commit>` in place of `git pull`).

## Afterwards, in `/opt/wwwad`

Two things to know when updating the street and the palace there:

- `sudo systemctl restart 'wwwad@*'` restarts only the instances that
  are running, so it leaves the moor alone. Do not `enable` or `start`
  `wwwad@hainmoor` again: it would fail to start, the port being taken.
- The street's and the palace's portals to the moor are links to
  `hainmoor.gpjt.dev` and need nothing done.

## Updating

As `wwwad`, in `/opt/hainmoor`:

```
git pull
npm ci --omit=dev
WWWAD_SITES=deploy/sites.json npm run build
uv sync --project node_modules/wwwad-core/server --no-dev
```

then:

```
sudo systemctl restart hainmoor
```

`npm ci` empties `node_modules` and fills it again, which takes the
server's `.venv` with it; that is why `uv sync` is run every time, and
why the service is restarted afterwards. When only this site's own page
has changed (`package.json` and `place.json` untouched), `git pull` and
the build line are enough, with no restart: the server reads the page
from disk for each request.
