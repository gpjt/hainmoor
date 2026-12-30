# Deploying Hainmoor

How the moor is put on the internet as `hainmoor.gpjt.dev`. The general
account is `docs/DEPLOY.md` in `wwwad-core` (after `npm install`, in
`node_modules/wwwad-core/`): what a deployed site is, what the web
server in front must do, and how to set a machine up. This note is those
steps with this site's names.

Status: deployed. It has been at this address since 10 December 2026, at first built from
the `world-wide-wad` repository, where the project began. This
repository's build took over by 13 December 2026, when Giles reported
that he had carried out the swap by an earlier form of this note and
that all looked good. Which checks he ran is not recorded.

**The remade moor** (`docs/REMAKE.md`) has been the deployed place
since 21 December 2026, at commit `b00dd71`: Giles followed
"Updating" below, with the restart, since `place.json` had changed,
and reports that it looks great. Asked from another machine the same
day, by Claude: the public page is that build byte for byte, and
wwwad-core's `check` says `ok` with nginx sending the pictures. The
last commit of the old place is `499a7e6`. Updated twice more that
day by the shorter way (only the page had changed, so no restart): to
`23d0140`, and then to `df8d0ec`, of which Giles says it "looks
exactly right on prod too" and of which the public page, asked for
from another machine, is the build byte for byte. This note still says
"three portals" in places; the remade place has five, and five
pictures, in the same folder.

The note was rewritten on 14 December 2026 as how the site is deployed,
not how it was moved. **In this form it has not been followed from
nothing.** Its commands are the ones that were run. Step 4 is new: until
that day the machine's nginx had every site in one file, kept in
`world-wide-wad`. Giles installed this site's file and switched nginx to
include it the same day, and reports that it went smoothly.

**The portals' pictures are files beside the page, and nginx sends
them**, since 18 December 2026 (commit `b5d14d3`). "How the
pictures were brought out of the page", at the end, is the record.
"Installing" as it stands has still not been followed from nothing.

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
   npm run build
   uv sync --project node_modules/wwwad-core/server --no-dev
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
   WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt
   WWWAD_SERVE_STATIC=no
   ```

   What the four above the last are, and where they come from, is in
   core's `docs/SIGN-IN-SETUP.md`. The last tells the site's server to
   leave the portals' pictures to nginx (step 4, and "The portals'
   pictures" below). The file is never put in a repository.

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

The views through the three portals are pictures in `static/pictures`,
which `place.json` lists as the site's static files (wwwad-core's
`docs/STATIC.md` is the account of those). The page asks for each at
`/static/pictures/` once it has started. A portal whose picture does not
come shows nothing between the stones of the henge, or a dark glow in
the barrow, and leads where it led all the same: the worst a mistake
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

1. The page loads and you are walking on the moor. If you were signed in
   and had joined in before, you are a denizen again without being asked.
2. See yourself from a second browser; say something.
3. Walk through each of the three portals, and come back through the
   portal that leads back from each site. They are not in the Places
   menu: the gates to the Interstice and to Nerathis are the two trilithons
   of the henge, and the one to the street is in the barrow's chamber,
   at the end of the passage into the mound.
4. On a phone: walk, look, and open the chat.

## Voice

`place.json` turns voice chat on (`"voice": {"radius": 12}`, since 22
December 2026); wwwad-core's `docs/VOICE.md`
(`node_modules/wwwad-core/docs/VOICE.md`) is the owner's guide, with
what it costs in traffic and what each setting does. To turn it off,
take that entry out of `place.json` in the repository and update: the
microphone goes, and the server hands out no voice connections. (The
loudspeaker stays: it also works the moor's own sound.)

**The update that brings it is a whole one**: `package.json` and
`place.json` both changed, so every line under "Updating" below, and
the restart.

A page that listens or speaks opens a second WebSocket, at `/voice`,
beside the ordinary one at `/ws`. `location /` in `deploy/nginx.conf`
covers both, and how a WebSocket is passed on is set once for every
site, so nginx should need nothing more. (wwwad-core's note says two
sites built on it have run voice behind nginx set up this way. This
site has not been deployed with voice as this is written.)

After the restart the service's log should say that voice is on:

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
npm run build
uv sync --project node_modules/wwwad-core/server --no-dev
exit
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

A restart drops everyone here for a few seconds. Pages reconnect by
themselves and denizens rejoin without being asked.

To go back to an earlier build, do the same with
`git checkout <commit>` in place of `git pull`.

If `deploy/nginx.conf` or `deploy/hainmoor.service` has changed, copy it
again as in steps 3 and 4.

## Opening the site to everyone

Until 30 December 2026 only the people listed in
`/etc/wwwad/allowed.txt` could join in. Since `wwwad-core` `55b4e5f`
a site's owner may turn that round: a list of those kept out, and
anyone else with a Google account may join in (core's
`docs/SIGN-IN-SETUP.md`, "The site's list of emails"). **Nothing
opens by itself, and whether to open is Giles's choice**: the site
goes on with its list of friends until these lines are run.

**Update the site first** ("Updating", above): a server older than
that commit, given the new setting, does not start.

```
sudo touch /etc/wwwad/blocked.txt
sudo chown root:wwwad /etc/wwwad/blocked.txt
sudo chmod 640 /etc/wwwad/blocked.txt
sudo sed -i 's|^WWWAD_ALLOWED_EMAILS=.*|WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt|' /etc/wwwad/hainmoor.env
sudo systemctl restart hainmoor
```

The file may be empty and must exist; where another site on the
machine already names it, the first three lines change nothing and
the two share one list. A site has one list or the other: with both
settings, or with neither, its server does not start. The log says
which it has, each time it starts:

```
sudo journalctl -u hainmoor -n 30 --no-pager | grep -i 'join in'
```

It should read `anyone with a Google account may join in, but for
those listed in /etc/wwwad/blocked.txt`. **Give the service a few
seconds after the restart before asking**: run at once, this prints
nothing new, because the server has not yet started (found on 30
December 2026). Then try it with a Google account that was never on
the list of friends.

What it means:

- A stranger can do whatever a friend can: be seen, chat, and speak,
  since this site has voice.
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

To shut it again:

```
sudo sed -i 's|^WWWAD_BLOCKED_EMAILS=.*|WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt|' /etc/wwwad/hainmoor.env
sudo systemctl restart hainmoor
```

## How the pictures were brought out of the page

A record, 18 December 2026. The machine ran this site with its
pictures in the page (commit `640172a`). Giles ran the commands,
for this site and the other two that moved with it, in the order that
had been followed for Amagasa Street the day before:

1. **The update, with the site's own server sending the pictures**:
   "Updating", and the server's log saying it was serving
   `/static/pictures/`.
2. **nginx reads the pictures itself**: the file nginx had for the
   site kept as `/etc/nginx/hainmoor.conf.before-pictures`, and
   `deploy/nginx.conf` put in its place.
3. **The site's server told to leave them alone**:
   `WWWAD_SERVE_STATIC=no` added to the settings, and the server
   restarted.
4. **Looked at.**

Giles reports all three sites confirmed, on a desktop and on a phone.
What each command printed was not passed on and is not recorded.

Asked from another machine afterwards, by Claude:

- The public page is the one built from `b5d14d3`, byte for
  byte.
- Each of the three pictures comes as the file in this repository.
- wwwad-core's `check` says `ok`, 304 when asked again, and "part of
  it can be asked for": nginx is sending them. (Step 3 cannot be seen
  from outside; that the site's server no longer sends them rests on
  Giles's report.)
- A picture comes with `Content-Type: image/jpeg`,
  `Cache-Control: no-cache`, `X-Content-Type-Options: nosniff` and
  `Accept-Ranges: bytes`.
- The folder's own address gets 403, a name starting with a dot 404,
  and a name with no file 404.

To go back to the site's own server sending the pictures: "The
portals' pictures", above. The kept file
`/etc/nginx/hainmoor.conf.before-pictures` is of no further use and may
be removed.
