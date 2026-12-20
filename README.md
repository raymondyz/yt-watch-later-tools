# Watch Later Tools

A browser extension for Chrome and Firefox (Manifest V3) that adds tools to YouTube's Watch Later and to playlists you own. It appears as a **Watch Later Tools** button in each playlist's header, right under YouTube's own buttons.

Tools so far:

- **Shuffle order:** permanently rearranges a playlist into a random order. The new order is stored on YouTube, so it shows on every device. This is not YouTube's own Shuffle button, which plays a playlist in random order once and leaves the playlist unchanged.
- **Backups:** the current order is saved before every change, and any saved order can be restored.
- **Row buttons:** purple buttons on every video of a playlist you can edit: **move to top** and **move to bottom**, stacked, and **remove**, each one click instead of going through YouTube's ⋮ menu. Moved videos jump to their new place on the page, with no reload. The remove button is also in the playlist panel beside a playing video, and a removal can be undone.
- **Saved marks:** a purple clock on the thumbnail of every video that's in your Watch later, everywhere YouTube shows one, so you can tell at a glance what you've already saved.
- **Save button on hover:** point at a thumbnail, and a button in its corner saves the video to Watch later, or removes it if it's already there.
- **Save button under a video:** the same in the row of like, share and save buttons under the video you're watching.

## Install

Both browsers load the same files, straight from this repository's root folder, the one containing `manifest.json`.

### Chrome

1. Open `chrome://extensions` and turn on Developer mode.
2. Click **Load unpacked** and select this repository's root folder.
3. Reload any open YouTube tabs.

### Firefox

Firefox 142 or later.

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...** and select `manifest.json` in this repository's root folder.
3. Reload any open YouTube tabs.

Firefox removes a temporary add-on when it quits. To keep it, install a signed build: see [Packaging](#packaging-for-the-chrome-web-store-and-firefox-add-ons). Firefox asks for access to your data on www.youtube.com when the extension is installed. If that access is turned off later, under the extension's **Permissions** in `about:addons`, the extension does nothing until it's turned back on.

Firefox for Android isn't supported: YouTube sends phones to m.youtube.com, which the extension doesn't cover.

## Use it

1. Open a playlist you own. Watch Later is at `https://www.youtube.com/playlist?list=WL`.
2. Click the purple **Watch Later Tools** button with the puzzle-piece icon, under **Play all** in the playlist's header. The puzzle piece marks it as part of an extension. The panel that opens names the playlist and lists the tools.
3. In **Shuffle order**, click **Shuffle order...**, check the question, and confirm. A backup of the current order is saved first.
4. Watch the progress bar. **Stop** is safe at any point: every move leaves a complete playlist, just partly reordered.
5. When it says Done, click **Reload page** to see the new order.

To undo a shuffle, use the **Backups** list in the same panel. Each backup shows when it was saved and has its own **Restore** button, which asks before changing anything. The oldest backup, the order from before your first shuffle, is always kept.

If a shuffle is cut short, for example because the tab was closed, the button says **Last shuffle didn't finish** the next time you open that playlist.

### Moving and removing videos

Each video in a playlist you can edit gets purple buttons just left of YouTube's ⋮ menu, centered on it: **move to top** (arrow up to a line) above **move to bottom** (arrow down to a line), and **remove** (trash can) beside them.

- **Moving** takes one click and shows on the page right away: the row jumps to the top of the list, or to the end. If YouTube hasn't loaded the end of a long playlist yet, the row leaves the page, and the video appears at the bottom when you scroll there. There is no undo for moves.
- **Removing** turns the row into a **Removed** bar with **Undo**, which adds the video back under the video that is now above it. The bar takes up exactly the row's space, so removing several videos in a row never shifts the rest of the list. The bar stays until you leave the page. The header's video count updates when you reload.

The remove button is also in the playlist panel beside a video playing from the playlist, where, like YouTube's own ⋮, it appears when the pointer is over a row. The move buttons aren't there, because that panel is narrow. That panel can start partway through a long playlist, so if you undo a removal from the first row it shows, the video is added back without being moved, and the bar says so.

The buttons appear once the extension has read the first page of the playlist, which takes about a third of a second. They don't appear on playlists you can't edit, or when you're signed out.

### Marks on saved videos

Every thumbnail of a video in your Watch later gets a purple circle with a clock in its top left corner. On big thumbnails, such as the home page's and search results, it's the size of YouTube's own buttons on a playing preview (40 px, 8 px in from the corner); on small ones, such as the recommendations beside a video, it's 24 px. This covers home, subscriptions, search, channel pages, the recommendations beside a playing video, other playlists, Shorts, and the suggestions inside the player at the end of a video. Watch later's own rows don't get one, and neither do mixes or playlists. The mark lets clicks and hover previews through, as if it weren't there.

- **Saving or removing a video in this tab** updates the marks at once, whether you used YouTube's own buttons or this extension's.
- **Changes from another device** show within 15 minutes: the extension reads your Watch later again in the background when its copy is that old, about a third of a second per 100 videos. Background tabs wait until you look at them.
- **All your YouTube tabs share one copy,** kept in youtube.com's storage and tied to the signed-in account. One tab reads; the others pick up its result.
- **Signed out,** there are no marks and no requests.

### Saving and removing from a thumbnail

Point at a thumbnail, and a round button appears in its top left corner, the same size and height as YouTube's own mute and captions buttons on a playing preview. Clicking it never opens the video.

- **Not saved yet:** the button is dark with a clock and a plus. Click it to save the video: it turns purple with a check, and the saved mark takes its place once you move away.
- **Already saved:** the button sits exactly over the purple mark and looks like it, until you point at it, when it shows a cross. Click it to remove the video from Watch later. The button turns back to saving, and clicking it again puts the video back in the place it was removed from, so a slip costs nothing.

It works on the same thumbnails as the marks, stays on top when YouTube starts playing a preview, and doesn't stop the preview. It doesn't appear on Watch later's own rows, or on thumbnails that already show YouTube's own Watch later button on hover, such as some channel pages, so a thumbnail never gets two. If YouTube refuses, the button turns red and its tooltip says why. A save is sent only once, so a lost answer can't save a video twice. A removal names just that one video, which Watch later holds only once.

### Saving and removing the video you're watching

Under the video you're watching, after YouTube's like, share, save and ⋮ buttons, there's a round purple button the same size as theirs.

- **Not saved yet:** the button is pale, with a purple clock and a plus. Click it to save the video: it shows a check while you point at it, then turns solid purple with a clock, like the mark on thumbnails.
- **Already saved:** the button is solid purple with a clock, and shows a cross when you point at it. Click it to remove the video from Watch later. Clicking it again puts the video back in the place it was removed from.

It follows saves made any other way, such as YouTube's own Save menu or the thumbnail button. It appears once the extension has read your Watch later, so it never shows a saved video as unsaved. If YouTube refuses, the button turns red and its tooltip says why.

It sits after YouTube's buttons rather than among them, because that's where YouTube makes room for it: when the row runs short of space, YouTube moves its own less used buttons, such as Save, into ⋮. In a window too narrow even for that, the button steps aside until there's room, so YouTube's own buttons always stay in view.

To change how the mark or the save buttons look, edit `src/indicator.js`. It's the only file that decides their look: icons, colors, sizes and corner.

The button lives in YouTube's header while you are on a playlist. If you browse elsewhere during a run, or YouTube's header can't be found, a floating button at the bottom right takes its place, so progress and **Stop** are always one click away.

## Safety

Losing a video is treated as unacceptable, and losing the order as something to avoid:

- **Shuffles and restores can't remove videos.** They only ever send "move this video after that one". A check runs right before every request and refuses anything else, so no bug or setting can make a shuffle or restore remove a video. Stopping, closing the tab, a crash or a network failure at any point leaves every video in the playlist.
- **The move buttons only move.** They go through the same move-only check as shuffles.
- **The save buttons, on thumbnails and under a video, remove only from Watch later, one video at a time.** They send the same request as YouTube's own "Remove from Watch later", which names the video, and a check refuses it for any other playlist, where a video can be in twice.
- **The Remove button removes exactly one video: the one you clicked.** The row only supplies its video's ID, from its own link. The playlist entry to remove comes from the extension's own read of the playlist, and a check refuses any request that names more than one entry. If a video is in a playlist twice, the button refuses rather than guess which copy you meant. Undo is sent only once, so a lost answer can't add the video twice.
- **Following YouTube's own saves only reads.** To see saves made with YouTube's buttons, the extension wraps the page's `fetch` and looks at playlist edits as they pass. It never changes a request or an answer, and anything that goes wrong in it is ignored, so YouTube's own request carries on as if the wrapper weren't there.
- **Nothing changes without a backup.** The current order is saved and read back before the first move. If that fails, the shuffle doesn't start.
- **The original order is never rotated out.** When there are more backups than `backupsToKeep`, the middle ones go and the oldest stays.
- **One shuffle at a time, across all tabs.** While one YouTube tab is shuffling or restoring, or waiting for you to confirm, the others say **Busy in another tab** and can't start.
- **Interrupted runs are reported.** A run that started changing a playlist is recorded until it finishes, so a closed tab or crash shows up the next time the playlist is opened.
- **Leaving asks first.** Closing or navigating away while the playlist is being changed brings up the browser's "Leave site?" question. Before the first move, nothing has changed, so it doesn't ask.
- **Nothing hangs.** Requests give up after 30 seconds, and Stop takes effect immediately, even mid-request.
- **Extra clicks do nothing.** Repeated clicks on Shuffle, Confirm, Restore or Resume start or continue only one run.
- **Odd settings are corrected.** Values in `wls:config` are checked, and anything invalid falls back to its default.
- **The result is checked.** After moving, the playlist is read back and anything out of place is repaired once. A shuffle that went through cleanly reads back only the start of the playlist, as far as its first request reached, because a problem that hits every request, such as YouTube ignoring moves, shows there. A difference, a pause or a rejected batch means the whole playlist is checked. Restores always check the whole playlist, because there the exact order is the point, and so does the `ytAction` transport, which gets no answers to rely on.

## Testing changes

Run the automated tests:

```sh
node --test test/
```

`test/core.test.js` covers the pure logic. `test/flow.test.js` runs the real `innertube.js` and `main.js` against a simulated YouTube backend, covering retries, pause and resume, stop, verify and repair, restore, the panel's wiring, the row buttons' requests and Undo, and the list of saved videos behind the thumbnail marks. It also covers going offline, and the safety cases: several tabs, closed tabs, requests that never answer, repeated clicks and bad settings. One randomized test throws failures at runs and checks that no video is ever lost; run `CHAOS_SEEDS=1000 node --test test/` for a longer search. `ui.js`, `rows.js` and `actionrow.js` need a real page, so check them by hand, in Chrome and in Firefox: the button should appear under **Play all** in both the wide sidebar header and the narrow top header, each video should have the stacked move buttons and a trash button just left of its ⋮ menu, and the save button under a playing video should sit just after YouTube's ⋮, level with YouTube's buttons.

After changing anything that talks to YouTube, repeat these manual tests, signed in, on a throwaway playlist of about 10 videos before using Watch Later:

1. **Read.** In the DevTools console, run `await __wlTools.fetchPlaylist('PL...')` with the playlist's id. Expect one item per video, each with a `setVideoId`. If it throws "did not include the setVideoId", see [If reading fails](#if-reading-fails).
2. **Shuffle** from the panel. Reload and check the order changed and no videos are missing.
3. **Restore** the latest backup from the panel. Reload and check the original order is back.
4. **Stop midway.** Run `Object.assign(__wlTools.config, { batchSize: 1, delayMs: 1500 })` to slow it down, shuffle from the panel, then click **Stop**. Reload, check nothing is missing, and restore.
5. **Remove and Undo.** Click the trash button on the third video. Check the row turns into a **Removed** bar, then click **Undo** and reload: the video should be back in third place. Remove it again and reload: only that video should be gone.
6. **Move to top and bottom.** Click move to top on the fifth video: it should jump to the top. Click move to bottom on the sixth: it should leave the page. Reload: the fifth should be first and the sixth last. With `debug` on, a line saying YouTube refused a one-step move to the bottom means the slower fallback is in use.
7. **Save button under a video.** Play a video that's in Watch later, but not at its end. Click the purple button after the ⋮ under the video: it should turn pale. In another tab, Watch later should no longer have the video. Click the button again, and reload that tab: the video should be back in its old place.

## Packaging for the Chrome Web Store and Firefox Add-ons

```sh
scripts/pack.sh
```

This runs the tests, then builds `watch-later-tools-<version>.zip` with only `manifest.json`, `src/` and `icons/`. The same zip goes to both stores. If Mozilla's `web-ext` tool is installed (`npm install --global web-ext`), the script also checks the zip the way Firefox Add-ons will, and doesn't keep it if there's any error or warning.

- **Chrome:** upload the zip in the [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole).
- **Firefox:** upload the zip in the [Firefox Add-ons Developer Hub](https://addons.mozilla.org/developers/). Choose **On this site** to list it publicly, or **On your own** for a signed `.xpi` that only you install, by opening the file in Firefox. Firefox keeps only signed add-ons after it quits, so the `.xpi` is how to keep the extension installed for yourself.

For an update, raise `version` in `manifest.json` first: both stores refuse a version they already have.

One manifest serves both browsers. Each ignores the other's settings: Chrome ignores `browser_specific_settings`, and Firefox ignores `minimum_chrome_version`. Keep `browser_specific_settings.gecko.id` as it is. Firefox Add-ons uses it to know which add-on an upload belongs to, so changing it after the first upload makes a different add-on.

The icons are drawn by `scripts/make-icons.js`, to match the purple clock mark in `src/indicator.js`. After changing the look, run `node scripts/make-icons.js` and commit the new PNGs.

## If something fails

### If reading fails

Open `https://www.youtube.com/playlist?list=WL`, run `copy(JSON.stringify(ytInitialData))` in the console, and paste the result into `fixtures/initial_data.json`. That one file shows where `setVideoId` is now. Spec section 4 lists the other useful captures. Git ignores `fixtures/` because captures contain your playlist. Never save cookie or `Authorization` values.

A playlist you don't own fails the same way, because YouTube leaves out the ids needed to move its videos. That is expected.

### If moves fail

- **HTTP 401 or 403:** compare your `Authorization` header with a real drag request, or switch to the fallback transport: run `localStorage.setItem('wls:config', '{"transport":"ytAction"}')` and reload.
- **HTTP 400 or "did not confirm the move":** drag one video by hand, then compare the `browse/edit_playlist` request and response with spec section 5.5. YouTube may need an extra field in the body, or may report success differently.

## What has been verified

Checked on 2026-11-06 against client version `2.20261030.02.00`, without signing in. The signed-in manual tests passed on 2026-11-07 with the default `fetch` transport, which confirmed the rows marked "manual tests".

| Item | Status | Evidence |
| --- | --- | --- |
| `setVideoId` present in Watch Later responses | Confirmed by the manual tests | Public pages use `lockupViewModel` with no `setVideoId`, but your own playlists still include it. |
| Edit request body | Confirmed by the manual tests | `playlistId` plus `actions`, as in spec section 5.5, is accepted. |
| Success marker on `edit_playlist` | Confirmed by the manual tests | A missing `STATUS_SUCCEEDED` would have stopped the run. |
| `X-YouTube-Client-*` headers | Not needed | The manual tests passed without them. `sendClientHeaders` stays available. |
| Shorts in Watch Later | **Open** | Shorts may use a different shape. If they are skipped, they stay in place and the count warning appears. |
| Move action and field names | Confirmed in client code | `ACTION_MOVE_VIDEO_AFTER`, `setVideoId`, `movedSetVideoIdPredecessor` |
| Move to top omits the predecessor | Confirmed in client code | The predecessor is undefined when dropping at index 0. |
| `ACTION_MOVE_VIDEO_BEFORE` alternative | Not in this client | Neither it nor `movedSetVideoIdSuccessor` appears. Do not rely on it. |
| Auth header names and parts | Confirmed in client code | `Authorization`, `X-Goog-AuthUser`, `X-Origin`, `X-Goog-PageId`, and the three `SAPISID*HASH` parts |
| Hash format | Corrected from the spec | With `USER_SESSION_ID` in `ytcfg`, the client signs `<USER_SESSION_ID> <ts> <SAPISID> <origin>` and appends `_u`. This code does the same. |
| Continuation tokens | Confirmed on live pages | `continuationItemViewModel` is now in use and is supported alongside the older shapes. A 182-video playlist read as 100 + 82 with the correct token. |
| Section-level continuation tokens | Confirmed on live pages | Pages also carry a token that does not belong to the playlist. The parser prefers the token next to the videos, and reading stops if a page adds nothing new. |
| Displayed video count | Confirmed on live pages | Read from `playlistSidebarPrimaryInfoRenderer.stats`. |
| `yt-action` fallback transport | Partly confirmed | `yt-service-request` is in the client, but the fallback has not been run. |
| MAIN world injection, `ytcfg`, Trusted Types | Confirmed in Chromium | Loaded on live youtube.com, signed out. |
| Panel: shuffle, restore, stop, themes, navigation | Confirmed in Chromium | Driven on a live youtube.com playlist page with the playlist requests answered by a mock, on 2026-11-07. |
| Moving rows on the page | Confirmed in Chromium | After a move, the row's element is moved within YouTube's list. YouTube then still loaded the rest of a 182-video playlist correctly, on 2026-11-07. |
| Save button on hover | Confirmed in Chromium, **not yet signed in** | Driven with real mouse input on live search, watch and channel pages, with Watch later answered by a mock, on 2026-11-08: it appears in the right corner, stays on top of YouTube's playing preview without ending it, saves exactly the pointed-at video with one request and no navigation (Shorts too), shows a refusal, and stays away from saved videos and from thumbnails with YouTube's own Watch later button. |
| Marks on saved videos | Confirmed in Chromium, **not yet signed in** | Driven on live search, watch, channel and playlist pages with Watch later answered by a mock, on 2026-11-08: the right thumbnails marked in every list, Shorts and the in-player suggestions included, mixes left out, and marks following saves and removals sent the way YouTube's buttons send them, in the same tab and in another. YouTube's own requests go through `window.fetch` even when it is wrapped after the page loads, which is what lets the extension see your saves. |
| Save button under a video | Confirmed in Chromium, **not yet signed in** | Driven on live watch pages with Watch later answered by a mock, on 2026-11-29: it sits after YouTube's ⋮, level with YouTube's buttons. At 1000 px YouTube moved its own Save into ⋮ to make room. At 600 px, where nothing more could move, the button stepped aside, and it came back in the narrower layout that puts the buttons on a line of their own. Saving, removing, saving again into the old place, a refusal, moving on to another video, and a save sent by the page itself all showed correctly, in both themes. |
| Move to bottom | **Not yet confirmed** | YouTube's web client has no request for it. The button first sends `ACTION_MOVE_VIDEO_BEFORE` with no successor named, which is how YouTube Music's client moves a video to the end. If YouTube refuses that, it reads the whole playlist and moves the video after the last one, and keeps doing that until the page reloads. Both paths pass in Chromium against a mock. |
| Remove and add actions | Confirmed in client code | `ACTION_REMOVE_VIDEO` with `setVideoId`, and `ACTION_ADD_VIDEO` with `addedVideoId`. An add's answer names the new entry in `playlistEditResults[].playlistEditVideoAddedResultData`. |
| Remove button and Undo | Confirmed in Chromium, **not yet signed in** | Driven on a live public playlist page and its watch page with the playlist requests answered by a mock, on 2026-11-07: placement and centering on the ⋮ in both window widths, the watch page panel (`ytd-playlist-panel-video-renderer`, shown on hover), one request per click, undo back to the same place, failure messages, dark theme. Signed out, YouTube draws playlist page rows as `yt-lockup-view-model`. Your own playlists may still use `ytd-playlist-video-renderer`, which is supported but has only been checked in code. |
| Firefox | Confirmed in Firefox, signed in | Loaded in Firefox 162 as a temporary add-on on live youtube.com, with Watch later and the playlist requests answered by a mock, on 2026-12-16. The marks, the save buttons on thumbnails and under a video, the header panel, and the row buttons with a removal all worked with no errors. Then tested by hand, signed in, and everything worked. `web-ext lint` passes with no errors or warnings. |
| Firefox: styles and the theme | Confirmed in Firefox 162 and Chromium 149 | Firefox doesn't support `:host-context()`, which hid the Remove button in the panel beside a playing video and kept the button under a video light in the dark theme. Both now take a class or attribute set by script instead. Checked on 2026-12-16: the panel's Remove button shows on hover and hides again, and the button follows the dark theme, in both browsers. |
| Firefox: running in open tabs | Confirmed in Firefox 162 | Firefox runs the extension's files again in YouTube tabs that are already open when it's installed, updated or turned back on, which used to give those tabs a second copy, with two header buttons. A later copy now does nothing. On 2026-12-16, after a reinstall, an open playlist page still had one header button, one panel and the same marks, and the copy already running kept working. |
| Shared manifest in Chrome | Confirmed in Chromium 149 | `chrome://extensions` shows no warnings for `browser_specific_settings`, on 2026-12-16. |
| Batched moves | Confirmed by a signed-in test | Batches of 50 were applied in order on 2026-11-07, about 100 times faster than one move per request. YouTube's own client also sends its queued moves in one request. |

## Updating for YouTube changes

- Every undocumented name is in the frozen `INNERTUBE` block at the top of `src/core.js`. It lives there rather than in `innertube.js` because `core.js` loads first, needs the names itself, and must run under Node.
- If a response shape changes, adjust the parser in `src/core.js`, then add the new shape to `test/core.test.js`.
- Files in `fixtures/` are picked up by the tests automatically: `initial_data.json` and `browse_continuation.response.json`.
- The header button is placed after YouTube's visible action row, found by the selectors in the `YOUTUBE_DOM` block at the top of `src/ui.js`. If a redesign breaks them, the floating button appears instead after 3 seconds, so everything keeps working until the selector is updated.
- The marks and the save button find thumbnails with the selectors in the `YOUTUBE_THUMBNAILS` block at the top of `src/thumbnails.js`. If YouTube adds a new kind of thumbnail, add its element there. The same file names YouTube's hover preview (`PREVIEW`) and its own Watch later hover button (`OWN_SAVE_BUTTON`).
- The save button under a playing video finds YouTube's row of buttons with the selectors in the `YOUTUBE_ACTIONS` block at the top of `src/actionrow.js`. If a redesign breaks them, the button simply doesn't appear; nothing else is affected.
- The Remove buttons find rows and YouTube's ⋮ menu with the selectors in the `YOUTUBE_ROWS` block at the top of `src/rows.js`, one entry per kind of row. Each button is lined up with the ⋮ by measuring both, so a layout change moves it along. If a redesign breaks the selectors, the buttons simply don't appear; nothing else is affected.
- Storage keys and the `wls:config` setting keep the extension's original `wls` prefix, so backups and settings saved before the rename to Watch Later Tools stay readable. Don't rename them without migrating.

## Configuration

Defaults are in `src/innertube.js`. To override them, store JSON in `localStorage` and reload:

```js
localStorage.setItem('wls:config', JSON.stringify({ debug: true }));
```

| Key | Default | Purpose |
| --- | --- | --- |
| `delayMs` | `0` | Pause between requests, in milliseconds |
| `batchSize` | `50` | Moves per request. If YouTube rejects a batch, the run halves the size and carries on. |
| `maxRetries` | `3` | Retries for network errors, 5xx and 429 before pausing. None while offline. |
| `requestTimeoutMs` | `30000` | How long to wait for YouTube before treating a request as a network error |
| `transport` | `'fetch'` | Set to `'ytAction'` to let YouTube's own app send moves if auth keeps failing |
| `authParts` | all three | Which `SAPISID*HASH` parts to send |
| `sendClientHeaders` | `false` | Send `X-YouTube-Client-Name` and `X-YouTube-Client-Version` |
| `backupsToKeep` | `3` | Backups kept in `localStorage` per playlist, at least 2. The oldest is always one of them. |
| `debug` | `false` | Log progress and timings to the console |

## Console API

Everything the panel does is also available as `__wlTools` on any youtube.com page. It was called `__wlShuffle` before the rename.

| Function | Purpose |
| --- | --- |
| `fetchPlaylist(playlistId = 'WL')` | Returns the full item list |
| `saveToWatchLater(videoId)` | Saves a video, as the thumbnail button does |
| `removeFromWatchLater(videoId)` | Removes a video from Watch later, as the thumbnail button does |
| `run({ playlistId = 'WL' } = {})` | Full shuffle: confirm, backup, move, verify |
| `restore({ playlistId = 'WL' } = {})` | Restores the latest saved backup |
| `restoreFromBackup(backupObject)` | Restores from a backup object, such as an older saved backup |
| `cancel()` | Stops the current run |
| `resume()` | Continues a paused run, or retries one that ended with items out of place |
| `config` | The effective config |

A run started from the console still opens the panel, and asks its question there.

## Good to know

- **Keep the tab open until a run finishes.** It can be in the background.
- **Hidden and unavailable videos are not moved.** YouTube's count includes deleted and private videos but doesn't list them, so the question before a shuffle says how many will stay where they are.
- **Offline, nothing is sent.** With no connection, as on a plane, the save and Remove buttons say "You're offline" at once, a run pauses until you press Resume, and the marks on thumbnails keep showing your last known Watch later. Once you're back online, the extension reads Watch later again, and a playlist opened offline gets its Remove buttons.
- **Console output is quiet by default.** Only real failures are logged, so Chrome's extension Errors page stays meaningful. Set `debug` to see progress, and how long reading, moving and checking each took. Every line the extension logs starts with `[wlt]`. In Firefox that prefix is the way to spot them, because Firefox's console names the extension's code `<anonymous code>` instead of its files.
- **Reading takes about a third of a second per 100 videos.** YouTube serves 100 videos per page, and each page's link comes from the page before, so pages are read one after another.
- **You can browse elsewhere on YouTube during a run.** The panel stays visible and keeps going.
- **Backups live only in this browser,** in youtube.com's `localStorage`, so Chrome and Firefox each keep their own. Clearing YouTube's site data deletes them.
- **Restore does not create a new backup,** so repeated restores keep returning to the same order. After two shuffles, the newest backup is the first shuffled order: restore an older one to get further back.
