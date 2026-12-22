# Hainmoor

A rise on a moor in fog: a henge on the crown, a barrow to the east, a
ring of small stones far out. It is a World-wide WAD site: an ordinary
web page that draws its own 3D scene, with a shared protocol for seeing
other visitors, and portals that are plain links. It is built on
[wwwad-core](https://github.com/gpjt/wwwad-core) (presence, chat, portal
links, the server) and [wwwad-walk](https://github.com/gpjt/wwwad-walk)
(walking).

## Status

Built on 8 December 2026 in the `world-wide-wad` repository, as its third
scene, and deployed from there at `hainmoor.gpjt.dev` on 10 December. On
12 December 2026 it was moved here, with its history, and rebuilt on
wwwad-core and wwwad-walk; the place itself is unchanged. Three portals
lead out, to Amagasa Street, Nerathis and the Interstice, the tower
with a door to every site, and each of those has a portal here. The
Palazzo Lariano is reached through the Interstice. Since 22 December
2026 people who have joined in can talk to each other (voice chat,
from wwwad-core). See `docs/DESIGN.md`; `docs/DEPLOY.md` is how it is
deployed, at `hainmoor.gpjt.dev`.

## Commands

```
npm install
npx playwright install chromium     # once, for the tests; or set CHROME_PATH
npm run check                       # build + syntax check
npm run smoke                       # check, then one quick headless look at the page
npm test                            # check, then every test (ten minutes or more)
npm run serve                       # build, then serve it on http://127.0.0.1:8767/
```

`npm install` fetches wwwad-core and wwwad-walk from GitHub. The server
(in wwwad-core) needs `uv` (https://docs.astral.sh/uv/). After a
`git pull` that changes `package.json`, run `npm install` before
building.

The portals lead to the other sites' real addresses, which are written
in the source as a link's is in a page; so do those of a page built on
a developer's machine. The page is built to `dist/index.html`, one file. Beside
it go three pictures, the views through the portals (`static/pictures/`,
which `place.json` lists): the page asks for them once it has started,
and the place is whole without them but for those views. With the
server unreachable it is the same place, empty of other people.

## Licence

Apache 2.0; see `LICENSE`.
