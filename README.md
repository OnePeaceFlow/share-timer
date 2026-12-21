# Share Timer

A gentle, silent visual timer for empathy shares and listening circles.

Turn the number wheel to set a length, press Start share, and the screen slowly fills with a gently rolling tide of color: soft waves that surge in one after another on longer shares. There is no clock and no ticking; faint marks show the time passing, changing color as the water covers them. When time is up, one short birdsong or a singing bowl (Bird, Short bell or Long bell) plays once (or nothing, with Silent), the color stays, and a soft shape breathes in the middle of the screen: a fingertip gathers, then opens into a ring that spreads out. Many people find it prompts a breath of their own. Tap anywhere to return.

Under **Reflection**, choose **Flow in** to follow each share with a reflection time for the listener (up to 60 minutes, like the share), shown as a second tide in its own color. Choose **Tap in** to pause between them: when the share ends, the sound plays and the breathing shape holds until someone taps, and that tap starts the reflection.

It speaks 12 languages: English, Español, Português (Brasil), Français, Deutsch, Русский, Українська, 中文 (简体), 日本語, 한국어, Tiếng Việt and Tagalog. It opens in the phone's own language when it's one of these (otherwise English); to change it, tap **More info / Languages**. The choice is remembered on that device. On an iPhone, the Home Screen icon keeps its own settings apart from Safari, so choose the language once more there.

## Tips for facilitators

- Prop the phone or tablet so its screen faces the person sharing. The rising color is meant for them; nobody needs to watch a clock.
- Turn the media volume up before the circle starts, and tap a sound to hear it. The sound plays even with the ringer switched off.
- Use **Flow in** or **Tap in** for empathy pairs: the speaker shares, then the listener reflects back what they heard. **Tap in** leaves room for a breath, or a moment to settle, before the reflection begins.
- Pick **Silent** when any sound feels like too much; the color and the breathing shape still mark the end.
- On a computer, click a number wheel and use the arrow keys, or scroll over it.
- With VoiceOver or TalkBack, swipe up or down on a length to change it. During a share, choose **Show share controls** to hear the time left and reach Pause, End and +1 min.
- During a share, tap anywhere to see the time left and to pause, end, or add a minute. Pausing returns to the menu, with **Resume** and **Reset** side by side; to change the time while paused, tap Reset (or turn a wheel twice).
- The screen stays awake during a share. If it ever dims, set Auto-Lock to Never for the session.
- On a phone turned sideways, the color fills from left to right.

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `share-timer`). It can be public.
2. Upload everything in this folder to the repository: `index.html`, `sw.js`, `README.md`, both `.webmanifest` files, and the `icons` and `sounds` folders. Drag the folders themselves, not just the files inside them.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/share-timer/`.

## Add it to a phone's Home Screen

- **iPhone:** open the link in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** open the link in Chrome, open the menu, then **Install app** or **Add to Home screen**.

On iPhone and Android, an **Add to Home Screen** button appears on the start page when the timer is opened in a browser. On Android it opens the phone's install box; on iPhone it shows the steps. It disappears once the timer is opened from the Home Screen.

The Home Screen icon matches the color (warm or cool) selected on the timer when it's added. After the first visit, the timer also works with no internet connection.

From the Home Screen, the timer opens like an app with no browser bars. On Android it fills the whole screen; on iPhone the clock and battery bar stay visible at the top. In a browser on Android, iPad or a computer, the corner button switches to full screen (iPhone browsers don't allow this).

## Updating it later

1. Upload the changed files. Upload them with their exact names: if your computer saved a download as `index (1).html`, rename it to `index.html` first, or the site keeps using the old file.
2. In `sw.js`, change `VERSION` (for example `share-timer-v13` to `share-timer-v14`) and upload that too.

`index.html` has a security setting (a content security policy) that only lets the page run its own script, matched by a fingerprint. If you edit the script inside `index.html` by hand, the fingerprint no longer matches and the timer won't start. Either update the `sha256-…` value in the `Content-Security-Policy` line, or delete that one line.

Phones pick up the new version the next time the timer is opened with a connection.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole timer |
| `sounds/` | The bowl and birdsong sounds |
| `sw.js` | Saves the timer on the phone so it works offline |
| `manifest-warm.webmanifest`, `manifest-cool.webmanifest` | Name, colors and icon for the Home Screen app |
| `icons/` | App icons in warm and cool colors |

## Credits

- **Singing bowl, common blackbird and European robin:** [BigSoundBank](https://bigsoundbank.com), released under CC0 (public domain). No credit is required, but thank you to BigSoundBank.
- **Swainson's thrush:** B Whyte, [XC893656](https://xeno-canto.org/893656), from xeno-canto. Licensed [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- **Hermit thrush:** Aurélien Audevard, [XC750449](https://xeno-canto.org/750449), from xeno-canto. Licensed [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

The thrush clips were trimmed, faded and leveled for this timer. Because of their license, those clips are shared under the same CC BY-NC-SA 4.0 license and may not be used commercially. Credits also appear in the timer under **More info**, along with a link to send feedback (a short form; no account needed).

Font: each phone's own built-in font, so the timer loads nothing from other sites.

Privacy: the timer collects nothing and loads nothing from other sites (the feedback link only opens a form if someone taps it). Its only memory is the chosen length, color, sound and reflect setting, saved in each person's own browser. It also tells browsers not to share where visitors came from.
