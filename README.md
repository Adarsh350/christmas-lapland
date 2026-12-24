# Christmas Lapland

**[Play Christmas Lapland](https://christmas-lapland.vercel.app/) · [Explore the ten stops](#the-ten-stops) · [Run locally](#run-locally)**

Christmas Lapland is a 3D Christmas card you can walk through. Board an Airbus A380 in San Francisco, fly north to Rovaniemi, then explore a snowy village at your own pace. Every stop has a letter to read and something to do. Collect all ten passport stamps to unlock the Christmas finale.

![A double-decker plane on the apron at San Francisco International Airport at sunset](./sfo.webp)

## Your first visit

1. Choose **Board your flight** to see the journey, or **Skip to village** to start in the square.
2. Open **Your card** for the Christmas greeting. You can return to it at any time.
3. Open **Village map**, pick a destination, then choose **Walk there** or **Jump there**. When you arrive, use the action button to enter.
4. Read the letter, save it as a picture if you like, and select **Continue**. Talk to the host and follow the prompts to earn a stamp.
5. Open **Passport** to revisit letters, view keepsakes, replay the flight, or start the finale once all ten stamps are yours.

For a short visit, try **Aurora Lookout**. Read the letter, talk to Eeli, build the night sky, then choose **Watch the sky** to see the lights over the forest.

## The ten stops

You can visit in any order. Try the workshop before the tree if you want to see your ornament in the square.

| Destination | What to do | Letter key |
| --- | --- | --- |
| Jongi’s Reindeer Farm | Stroke Jongi’s forehead and offer her lichen. | `29` |
| Santa Claus Main Post Office | Find the right envelope, choose a stamp and postmark it. | `27` |
| Xmas Boulevard | Build an ice cream and take it outside. | `20` |
| Marttiini Workshop | Make a birch ornament for the Christmas tree. | `35` |
| Santa Claus Office | Pick a wish and read Santa’s reply. | `28` |
| Lumi’s Husky Park | Befriend Lumi, fit her harness and ride the sled. | `2` |
| Mrs. Claus’ Bakery | Bake heart or star cookies and share them with the elves. | `16` |
| Snowman World | Build a snowman, choose a hat and visit him outside. | `37` |
| Aurora Lookout | Arrange stars and ribbons of light, then watch the sky. | `11` |
| Village Christmas Tree | Light the garlands and finish the tree. | `1` |

## Controls

| Action | Touch | Desktop |
| --- | --- | --- |
| Walk | Drag the lower-left joystick | W, A, S, D |
| Look around | Swipe across the scene | Drag the view or turn with the left and right arrow keys |
| Walk to a point | Tap the snow | Click the snow |
| Stop an automatic walk | Tap **Stop here** or move the joystick | Click **Stop here** or use a movement key |
| Visit a distant stop | Use **Village map** | Use **Village map** |
| Take a picture | Tap the camera | Click the camera |

On desktop, press **M** in the village for mouse look if your browser supports pointer lock. Press **Escape** to release it. Automatic walking takes villagers into account and can reroute as they move.

## Run locally

The repository contains the runnable static release. The Three.js runtime and game logic are bundled in `world.js`. There is no package installation, build command, database, or API key required.

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/Adarsh350/christmas-lapland.git
cd christmas-lapland
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). On systems where Python 3 is called `python3` or `py`, substitute that command for `python`. Stop the server with Ctrl+C.

Use a current browser with WebGL 2 and hardware acceleration for the full 3D scene. Serve the files over HTTP so the browser can load the textures consistently.

## Project layout

| File | Purpose |
| --- | --- |
| [index.html](./index.html) | Page structure, flight controls, card dialog, fallback greeting and Spotify integration |
| [inside.css](./inside.css) | Village, flight, indoor scenes, mobile layouts and controls |
| [world.js](./world.js) | Bundled renderer, characters, navigation, activities, letters, local saves and image exports |
| `sfo.webp`, `sfo-mobile.webp`, `sfo-terminal.webp`, `clouds.webp`, `journey.webp` | Flight and airport artwork |
| `north.webp`, `sky.webp`, `spruce.webp`, `windows.webp` | Village scenery and textures |
| `down.webp`, `parka.webp` | Winter clothing textures |
| [THREE-LICENSE.txt](./THREE-LICENSE.txt) | Third-party license notice for Three.js |

## Editing the card and letters

The bundle is compacted. Work on a branch and search for the following markers in `world.js` to avoid editing unrelated renderer code.

- **Main card** — Search for `var Op=` and edit the `main` entry. Keep the fallback greeting in `index.html` in sync.
- **Arrival letters** — The numeric entries in `Op` match the table above. Separate paragraphs with `\n\n` and put a single `\n` before the signature. The first paragraph becomes the salutation.
- **Choice-dependent replies** — `santa0`, `santa1` and `santa2` correspond to snow, a hug and a trip. The elves’ reply uses `elves`. Its cookie wording depends on the phrase `heart cookies`.
- **Finale** — Search for `All ten stamps`. The final message reflects the ornament and hat selected during the visit.
- **Presentation** — `arrivalNote` opens an entry letter. `Nu` lays out the text and generates the downloadable PNG. Check both outputs after changing the copy.

Keep private greetings out of public commits. Anyone can read the bundled text, including letters they have not yet unlocked in the game.

## Progress, sound and privacy

Progress is stored in the current browser’s local storage. Stamps, designs, keepsakes and finale state are specific to the device, browser profile and site origin. A local test session and the hosted game have independent saves. Use a separate browser profile for a fresh playthrough without erasing an existing one.

The optional music player uses Spotify’s hosted embed. Loading it contacts Spotify. Browser autoplay rules, connection quality and Spotify availability affect playback. Tap **Play** if the browser blocks sound, or close the player to stop it. The game files contain no song recording.

## Deployment and release checks

Publish the repository root to a static host. Keep `index.html`, the CSS, JavaScript and WebP files together with the same filenames and capitalization. For a manual Vercel deployment, use the static project preset, leave the build command empty and serve the root directory. Vercel automatically deploys pushes to `main` to [christmas-lapland.vercel.app](https://christmas-lapland.vercel.app/). Check the production deployment in Vercel against the commit SHA before sharing an update.

Before sharing an update, check the following on a phone-sized screen and a desktop browser.

- [ ] Board the flight, replay it and try the skip option.
- [ ] Walk to a stop, interrupt the route and jump to a different stop.
- [ ] Check that a letter opens on entry and that its saved image includes the signature.
- [ ] Try all three Santa wishes and both cookie shapes.
- [ ] Reload after earning a stamp and check the passport and keepsakes.
- [ ] Complete all ten stops and confirm that the finale reflects your choices.

If the scene appears blank, check WebGL support and the browser’s network panel for missing assets. If an older bundle appears after deployment, check the `world.js` version query in `index.html` and refresh the page.

## Credits and rights

Christmas Lapland uses [Three.js](https://threejs.org/). Its MIT notice is included in [THREE-LICENSE.txt](./THREE-LICENSE.txt). That notice applies to Three.js. No separate reuse license has been granted here for the game or its artwork.
