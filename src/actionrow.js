// A Watch later button under the video being played, in the row with
// YouTube's like, share and save buttons. It saves the video to Watch later,
// or, for a video that is already saved, removes it. Saving it again then
// puts it back in its old place, as the button on thumbnails does.
//
// It goes just after YouTube's buttons, not among them. When that row runs
// short of room, YouTube moves its less used buttons, such as Save, into its
// "More actions" menu, but it only checks when the size of its part of the
// row changes. A button added among YouTube's own doesn't change that size,
// so it would push the "More actions" button out of view. One added after
// them takes room from YouTube's part, and YouTube makes room at once. When
// even that isn't enough, in a narrow window, the button steps aside, so
// YouTube's own buttons always stay in view.
//
// This file only decides when and where the button shows. Its look comes from
// indicator.js; main.js hands in that and everything else it uses.
(function (root) {
  const ns = root.__wlTools;
  if (ns.loaded) return; // A copy already runs in this page: see main.js.

  // YouTube's own element names, kept here so a redesign is a one-place fix.
  // The button goes in `row`, right after `buttons`, which holds YouTube's
  // like, share, save and "More actions" buttons. `bounds` is what the row
  // has to fit in.
  const YOUTUBE_ACTIONS = Object.freeze({
    row: 'ytd-watch-metadata #actions',
    buttons: ':scope > #actions-inner',
    bounds: '#top-row'
  });
  const SCAN_EVERY_MS = 500;
  // Checks in a row that must find it too narrow before the button steps
  // aside: YouTube can take a moment to make room after the button appears.
  const MISFITS_TO_HIDE = 2;

  // { saved, createButton, canSave, save, remove }, from mount().
  let source = null;
  let button = null;
  // The video the button is for.
  let current = null;
  // videoId -> { state, message } while a save or removal is under way, and
  // after a save or a failure, until the pointer leaves the button. After
  // that, `settled` outcomes hold the result of this button's own change
  // until the list of saved videos, which hears of it a moment later, agrees.
  const outcomes = new Map();
  const SAVED = Object.freeze({ state: 'remove', message: '', settled: true });
  const NOT_SAVED = Object.freeze({ state: 'save', message: '', settled: true });
  // How wide the row was, with the button aside, when the button last didn't
  // fit, for this video. While the row is no wider, the button stays aside;
  // with more room it tries again. The row's own width, not the window's,
  // since in a narrow window YouTube puts the row on a line of its own.
  let crowdedAt = 0;
  let misfits = 0;

  function isShown(node) {
    const rect = node.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  // The video playing on this page, from the address, or null.
  function playingVideo() {
    const { pathname, search } = root.location;
    if (pathname !== '/watch') return null;
    return new URLSearchParams(search).get('v') || null;
  }

  // YouTube's row under the playing video, when it is on the page.
  function findRow() {
    const row = [...document.querySelectorAll(YOUTUBE_ACTIONS.row)].find(isShown);
    const buttons = row?.querySelector(YOUTUBE_ACTIONS.buttons);
    if (!buttons) return null;
    return { row, buttons, bounds: row.closest(YOUTUBE_ACTIONS.bounds) ?? row.parentElement };
  }

  // YouTube's visible buttons in its part of the row.
  function theirButtons(buttons) {
    return [...buttons.querySelectorAll('button')].map((node) => node.getBoundingClientRect())
      .filter((rect) => rect.width > 0 && rect.height > 0);
  }

  // Whether every button fits: YouTube's within their part of the row, and
  // the row and this button within the bounds.
  function fits({ buttons, bounds }) {
    const within = (rect, box) => rect.left >= box.left - 1 && rect.right <= box.right + 1;
    const box = bounds.getBoundingClientRect();
    const theirs = buttons.getBoundingClientRect();
    return within(theirs, box) && within(button.host.getBoundingClientRect(), box)
      && theirButtons(buttons).every((rect) => within(rect, theirs));
  }

  // Lines the button up with YouTube's, which can sit a pixel or two apart.
  function align({ buttons }) {
    const theirs = theirButtons(buttons)[0];
    if (!theirs) return;
    const ours = button.host.getBoundingClientRect();
    const shift = `${Math.round(theirs.top + theirs.height / 2 - (ours.top + ours.height / 2))}px`;
    if (button.host.style.getPropertyValue('--wlt-shift') !== shift) button.host.style.setProperty('--wlt-shift', shift);
  }

  // Ends a check mark or an error: a check mark becomes the saved look.
  function settle(videoId) {
    const state = outcomes.get(videoId)?.state;
    if (state === 'done') outcomes.set(videoId, SAVED);
    else if (state === 'failed') outcomes.delete(videoId);
  }

  function isPointedAt() {
    return button.host.matches(':hover');
  }

  // Puts the button where it belongs, or takes it away, and shows its state.
  // Returns the row it is in, or null.
  function update() {
    const videoId = playingVideo();
    // Until the list is known, a saved video would look unsaved.
    const usable = videoId !== null && source.canSave() && source.saved.isKnown();
    const found = usable ? findRow() : null;
    const showing = found ? videoId : null;
    if (showing !== current) {
      settle(current);
      current = showing;
      crowdedAt = 0;
      misfits = 0;
    }
    if (!found) {
      button.host.remove();
      return null;
    }
    const { row, buttons } = found;
    if (button.host.parentNode !== row || button.host.previousElementSibling !== buttons) buttons.after(button.host);
    button.host.hidden = row.getBoundingClientRect().width <= crowdedAt;
    const idle = source.saved.has(videoId) ? SAVED : NOT_SAVED;
    const outcome = outcomes.get(videoId);
    if (outcome?.settled && outcome.state === idle.state) outcomes.delete(videoId);
    const { state, message } = outcomes.get(videoId) ?? idle;
    button.show(state, message);
    if (!button.host.hidden) align(found);
    return found;
  }

  // Runs every SCAN_EVERY_MS, and only then, since that is what spaces out
  // the checks for room: steps the button aside when the row is too narrow.
  function scan() {
    // In case the pointer left without the button hearing of it.
    if (outcomes.get(current)?.state === 'done' && !isPointedAt()) settle(current);
    const found = update();
    if (!found || button.host.hidden) return;
    misfits = fits(found) ? 0 : misfits + 1;
    if (misfits < MISFITS_TO_HIDE) return;
    misfits = 0;
    button.host.hidden = true;
    crowdedAt = found.row.getBoundingClientRect().width;
  }

  async function press() {
    const videoId = current;
    if (!videoId || outcomes.get(videoId)?.state === 'busy') return;
    const removing = source.saved.has(videoId);
    outcomes.set(videoId, { state: 'busy', message: '' });
    update();
    try {
      if (removing) {
        await source.remove(videoId);
        // The button goes back to saving, which also undoes a slip.
        outcomes.set(videoId, NOT_SAVED);
      } else {
        await source.save(videoId);
        outcomes.set(videoId, { state: 'done', message: '' });
      }
    } catch (err) {
      outcomes.set(videoId, { state: 'failed', message: err.message });
    }
    // The check mark only shows while the button is pointed at. An error
    // stays until the pointer has been on the button and left.
    if (outcomes.get(videoId)?.state === 'done' && (current !== videoId || !isPointedAt())) settle(videoId);
    update();
  }

  // `saved` answers isKnown() and has(videoId); `createButton(onPress)` makes
  // the button; `canSave()` says whether saving is possible at all; and
  // `save(videoId)` and `remove(videoId)` do the work.
  function mount(next) {
    if (source) return;
    source = next;
    button = source.createButton(press);
    // A check mark or an error lasts until the pointer leaves.
    button.host.addEventListener('pointerleave', () => {
      settle(current);
      update();
    });
    // A save made elsewhere, for example with YouTube's own Save menu.
    source.saved.subscribe(update);
    document.addEventListener('yt-navigate-finish', () => update());
    setInterval(scan, SCAN_EVERY_MS);
    scan();
  }

  ns.actionRow = { mount };
})(globalThis);
