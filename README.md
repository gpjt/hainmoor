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
lead out, to Amagasa Street, the Palazzo Lariano and Nerathis, and each
of those has a portal here. See `docs/DESIGN.md`; `docs/DEPLOY.md` is how
this repository's build took the old one's place on the server, which
Giles reported done on 13 December 2026; the copy in `world-wide-wad`
has since been removed.

## Commands

```
npm install
npx playwright install chromium     # once, for the tests; or set CHROME_PATH
npm run check                       # build + syntax check
npm run smoke                       # check, then one quick headless look at the page
npm test                            # check, then every test (about five minutes)
npm run serve                       # build, then serve it on http://127.0.0.1:8767/
```

`npm install` fetches wwwad-core and wwwad-walk from GitHub. The server
(in wwwad-core) needs `uv` (https://docs.astral.sh/uv/). After a
`git pull` that changes `package.json`, run `npm install` before
building.

`npm run build` writes the portals for sites on ports of this machine
(the street on 8765, the palace on 8766, Nerathis on 8768);
`WWWAD_SITES=deploy/sites.json npm run build` writes the deployed
addresses. The page is built to `dist/index.html`, one file that works
alone: opened with no server it is the same place, empty of other people.

## Licence

Apache 2.0; see `LICENSE`.
