# Deploying Hainmoor

How the moor is put on the internet as `hainmoor.gpjt.dev`. The general
account is `docs/DEPLOY.md` in `wwwad-core` (after `npm install`, in
`node_modules/wwwad-core/`): what a deployed site is, what the web
server in front must do, and how to set a machine up. This note is those
steps with this site's names.

**Giles deploys, by hand.** "Updating" is what he runs after a push.
When he says it is done, the agent asks the public page from outside
and compares it with the build of the commit:

```
npm run check && curl -s https://hainmoor.gpjt.dev/ | cmp - dist/index.html && echo the same
```

The working copy must be at the commit he deployed, with nothing
changed in `src/`: a comment there is part of the page. This shows the
page only. That the server was restarted rests on his word, or on what
he says its log reads.

**"Installing" has not been followed from nothing in this form.** Its
commands are the ones that were run, at one time and another, on the
machine the site is on.

## What it is

| | |
|---|---|
| Address | `https://hainmoor.gpjt.dev` |
| Folder | `/opt/hainmoor` |
| Service | `hainmoor`, from `deploy/hainmoor.service` |
| Port | 8767, on `127.0.0.1` |
| Settings | `/etc/wwwad/hainmoor.env` |
| nginx | `/etc/nginx/wwwad/hainmoor.conf`, from `deploy/nginx.conf` |
| Pictures | `/opt/hainmoor/static/pictures`, asked for at `/static/pictures/`. nginx serves them, and `WWWAD_SERVE_STATIC=no` in the settings tells the site's server not to |

It runs as the user `wwwad`. Its server is `wwwad-core`'s, which
`npm ci` fetches at the commit `package.json` names.

## Installing

On a machine set up as core's guide says ("Setting up the machine,
once").

1. **The code, the page and the server.**

   ```
   sudo git clone https://github.com/gpjt/hainmoor.git /opt/hainmoor
   sudo chown -R wwwad:wwwad /opt/hainmoor
   ```

   Then as `wwwad`:

   ```
   sudo -u wwwad -H bash
   cd /opt/hainmoor
   npm ci --omit=dev
   uv sync --project node_modules/wwwad-core/server --no-dev
   npm run build
   exit
   ```

   (`.npmrc` here sets `allow-git=all`, which npm 12 needs before it
   will fetch a git dependency.)

2. **Settings.** `/etc/wwwad/hainmoor.env`:

   ```
   PORT=8767
   WWWAD_PUBLIC_URL=https://hainmoor.gpjt.dev
   WWWAD_GOOGLE_CLIENT_ID=...
   WWWAD_GOOGLE_CLIENT_SECRET=...
   WWWAD_SESSION_SECRET=...
   WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt
   WWWAD_SERVE_STATIC=no
   ```

   What the first five are, and where they come from, is in core's
   `docs/SIGN-IN-SETUP.md`. The sixth is who may join in: as written,
   anyone with a Google account but for those the file lists, which is
   how the site runs ("Who may join in", below, has the other way and
   what the file must be). The last tells the site's server to leave
   the portals' pictures to nginx (step 4, and "The portals' pictures"
   below). The file is never put in a repository.

   ```
   sudo chown root:wwwad /etc/wwwad/hainmoor.env
   sudo chmod 640 /etc/wwwad/hainmoor.env
   ```

3. **The service.**

   ```
   sudo cp /opt/hainmoor/deploy/hainmoor.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now hainmoor
   ```

   Give the server a few seconds, then read its log. (`systemctl`
   comes back as soon as the server has been started, before it has
   written anything: read in the same breath, the log stops at
   "Started".)

   ```
   sudo journalctl -u hainmoor -n 20 --no-pager
   ```

   The log should say `listening on http://127.0.0.1:8767/` and should
   not carry the warning that no sign-in is set up. Of the pictures it
   should say:

   ```
   Hainmoor: /static/pictures/ is not served from here (WWWAD_SERVE_STATIC is no): requests for it get 404 unless a web server in front serves /opt/hainmoor/static/pictures
   ```

4. **nginx.**

   ```
   sudo cp /opt/hainmoor/deploy/nginx.conf /etc/nginx/wwwad/hainmoor.conf
   sudo nginx -t && sudo systemctl reload nginx
   ```

   The file passes every request on to the site's server, but for those
   under `/static/pictures/`, which nginx answers from the folder
   itself.

5. **Outside this machine.** The name `hainmoor.gpjt.dev` must reach it over
   `https`, and the Google client whose keys are in the settings file
   must list this redirect address:

   ```
   https://hainmoor.gpjt.dev/auth/google/callback
   ```

## The portals' pictures

The views through the portals are six pictures in `static/pictures`,
which `place.json` lists as the site's static files (wwwad-core's
`docs/STATIC.md` is the account of those). The page asks for each at
`/static/pictures/` once it has started. A portal whose picture does not
come shows nothing, or in the barrow a glow in the dream's colour, and
leads where it led all the same: the worst a mistake
here can do is take the pictures away.

**Who sends them.** nginx: the `location /static/pictures/` block in
`deploy/nginx.conf` reads the folder itself. The site's server would
send them too, and `WWWAD_SERVE_STATIC=no` in its settings tells it not
to, so that a picture nginx fails to send shows as missing; otherwise
the server would quietly cover for nginx.

**To see who is sending them**, on the machine. The site's server,
asked on its own port, should refuse:

```
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8767/static/pictures/portal-amagasa.jpg
```

which prints `404`. nginx, asked itself, should send the picture:

```
curl -s -o /dev/null -D - -H 'Host: hainmoor.gpjt.dev' http://127.0.0.1/static/pictures/portal-amagasa.jpg
```

which begins `HTTP/1.1 200 OK` and has `Content-Type: image/jpeg` and
`Accept-Ranges: bytes` among its lines. (The site's server says
`Accept-Ranges: none`: it sends a file whole or not at all.)

**To have the site's server send them instead**, if nginx's block gives
trouble. First the server:

```
sudo sed -i '/^WWWAD_SERVE_STATIC=/d' /etc/wwwad/hainmoor.env
sudo systemctl restart hainmoor
```

then take the `location /static/pictures/ { ... }` block out of nginx's
file for the site, leaving `location /`:

```
sudoedit /etc/nginx/wwwad/hainmoor.conf
```

```
sudo nginx -t && sudo systemctl reload nginx
```

In that order no picture is missing at any moment. To hand them back
to nginx, the other way about: the block first, then the setting.

**When a picture is replaced or added**, `git pull` is all it takes:
nginx reads the file each time it is asked for, and browsers ask each
time whether theirs is still good. **When the list of folders in
`place.json` changes**, `deploy/nginx.conf` must change with it. In
`/opt/hainmoor`, this prints the lines for it:

```
node node_modules/wwwad-core/scripts/static.cjs nginx
```

## Checking it

From anywhere:

```
curl -s -o /dev/null -D - https://hainmoor.gpjt.dev/ | head -5          # 200, text/html
curl -s -o /dev/null -D - https://hainmoor.gpjt.dev/auth/google/login | grep -i '^location'    # accounts.google.com, with redirect_uri=https%3A%2F%2Fhainmoor...
```

The pictures, on the machine, from the site's folder (or on any
machine with this repository at the deployed commit, after
`npm install`, with what follows `&&`):

```
sudo -u wwwad -H bash -c "cd /opt/hainmoor && node node_modules/wwwad-core/scripts/static.cjs check https://hainmoor.gpjt.dev"
```

It asks for one file from each folder `place.json` lists and says `ok`
when what comes is the file it has. Its last line says who sent it:
`part of it can be asked for` is nginx, and `it is sent whole or not at
all` is the site's own server.

Then in a browser:

1. The page loads and you are walking on the moor, in fog. If you were
   signed in and had joined in before, you are a denizen again without
   being asked.
2. See yourself from a second browser; say something.
3. Walk through the gate to the Interstice, which is always there: two
   leaning stones to the left of the path from where a visitor begins.
   Come back by that site's door to the moor. The other doors are
   dreams that come and go by the clock (`docs/DESIGN.md`, "The
   portals"): one at the far end of the barrow's passage, and one only
   while the fog is parted.
4. On a phone: walk, look, and open the chat.

## Voice

`place.json` turns voice chat on (`"voice": {"radius": 12}`); wwwad-core's `docs/VOICE.md`
(`node_modules/wwwad-core/docs/VOICE.md`) is the owner's guide, with
what it costs in traffic and what each setting does. To turn it off,
take that entry out of `place.json` in the repository and update: the
microphone goes, and the server hands out no voice connections. (The
loudspeaker stays: it also works the moor's own sound.)

A page that listens or speaks opens a second WebSocket, at `/voice`,
beside the ordinary one at `/ws`. `location /` in `deploy/nginx.conf`
covers both, and how a WebSocket is passed on is set once for every
site, so nginx needs nothing more. (Voice has run here behind nginx
set up this way since 22 December 2026.)

After a restart the service's log should say that voice is on:

```
sudo journalctl -u hainmoor -n 30 --no-pager | grep -i voice
```

It should read `voice is on: heard within 12 m, at most 4 voices to a
listener`. Then, in two browsers signed in as two people, standing
near each other, both joined in:

1. Each has, at the top right, a loudspeaker with an arrow beside it
   and a microphone with a line through it, then Places and Full
   screen as round pictures.
2. In both, press the loudspeaker: the moor's own sound starts. In
   one, press the microphone and say yes when the browser asks.
   Speak: the other should hear it. Use headphones on at least one if
   they are in the same room.
3. Walk one of them away: the voice should fade, and be gone by
   twelve metres.
4. The arrow opens a menu with a slider called "The moor" and one
   called "Voices".

Someone who has not joined in has the loudspeaker and no microphone.

**If the sound and a microphone are on and nothing is heard**, open
the browser's developer tools on the listening page, on its Network
tab, filtered to WebSockets (`WS`), and press the loudspeaker off and
on. There should be a second connection, to `/voice?ticket=...`, that
stays open. If it fails or closes at once, the trouble is between the
browser and the site's server, and `/voice` not being passed on as a
WebSocket is the first thing to suspect. If it stays open, the
trouble is in the page.

## Updating

As `wwwad`, in `/opt/hainmoor`:

```
sudo -u wwwad -H bash
cd /opt/hainmoor
git pull
npm ci --omit=dev
uv sync --project node_modules/wwwad-core/server --no-dev
npm run build
exit
```

then:

```
sudo systemctl restart hainmoor
```

As one line each:

```
sudo -u wwwad -H bash -c "cd /opt/hainmoor && git pull && npm ci --omit=dev && uv sync --project node_modules/wwwad-core/server --no-dev && npm run build"
sudo systemctl restart hainmoor
```

`npm ci` empties `node_modules` and fills it again, which takes the
server's `.venv` with it; that is why `uv sync` is run every time, and
why the service is restarted afterwards. **Never run `npm ci` here
without the other two.** A site left with no `.venv` runs on from
what its server has in memory, looks well, and cannot start again
after a restart or a reboot: three of Giles's sites were found so
around 1 January 2027. The build ends with nothing after its `built`
line; a `NOTE` there means `uv sync` has not run.

**When only the page or the files in `static/` have changed**
(`package.json` and `place.json` untouched), the short way is enough,
with no restart, since the server reads the page from disk for each
request:

```
sudo -u wwwad -H bash -c "cd /opt/hainmoor && git pull && npm run build"
```

**Which of the two it is goes by those two files and nothing else.**
A commit that moves a shared library's pin changes `package.json`, so
it is the whole update, whatever the move was for. The build guards
this: it refuses, writing nothing, when `node_modules` does not hold
the commits `package.json` names (run the whole update), and it
prints a `NOTE` when the server has no `.venv` to run from (run the
`uv sync` part of the whole update now, before the service next
restarts).

To see that the server is on disk:

```
ls -l /opt/hainmoor/node_modules/wwwad-core/server/.venv/bin/wwwad-server
```

A restart drops everyone here for a few seconds. Pages reconnect by
themselves and denizens rejoin without being asked.

To go back to an earlier build, do the same with
`git checkout <commit>` in place of `git pull`.

If `deploy/nginx.conf` or `deploy/hainmoor.service` has changed, copy it
again as in steps 3 and 4.

## Who may join in

**The site is open** (since 30 December 2026, Giles's choice): anyone
with a Google account may join in, but for those listed in
`/etc/wwwad/blocked.txt`. Before that only the people listed in
`/etc/wwwad/allowed.txt` could. A site has one list or the other
(core's `docs/SIGN-IN-SETUP.md`, "The site's list of emails"): with
both settings, or with neither, its server does not start. **Whether
it is open is his to decide.**

The file of those kept out may be empty and must exist, owned
`root:wwwad` with mode 640. Other sites on the machine name the same
file, so they share one list. The log says which the site has, each
time it starts:

```
sudo journalctl -u hainmoor -n 30 --no-pager | grep -i 'join in'
```

It should read `anyone with a Google account may join in, but for
those listed in /etc/wwwad/blocked.txt`. **Give the service a few
seconds after a restart before asking**: run at once, this prints
nothing new, because the server has not yet started.

What being open means:

- A stranger can do whatever a friend can: be seen, chat, and speak,
  since this site has voice. Whoever is kept out is told "That Google
  account may not join in here, so you are still watching."
- At most 50 people can have joined in at once, and 150 more be
  watching (`MAX_PEOPLE` and `MAX_WATCHERS` in the server).
- The list is all the moderation there is. To keep someone out, find
  the address behind the name they chose, in the log's line for each
  arrival, and add it to the file on a line of its own:

  ```
  sudo journalctl -u hainmoor --since "2 hours ago" --no-pager | grep arrived
  ```

  ```
  sudoedit /etc/wwwad/blocked.txt
  ```

  **What the first prints is other people's addresses: read it, and
  paste it nowhere, a conversation with an agent included.** They are
  a watcher from their next connection on; to put them out at once,
  restart the service. It is a low fence: someone kept out can make
  another Google account.
- The log of an open site holds strangers' addresses.

To shut it again, so that only those in `/etc/wwwad/allowed.txt` may
join in:

```
sudo sed -i 's|^WWWAD_BLOCKED_EMAILS=.*|WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt|' /etc/wwwad/hainmoor.env
sudo systemctl restart hainmoor
```

and to open it, the other way about:

```
sudo sed -i 's|^WWWAD_ALLOWED_EMAILS=.*|WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt|' /etc/wwwad/hainmoor.env
sudo systemctl restart hainmoor
```
