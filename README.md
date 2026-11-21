# Pulse

A minimal Chrome new tab that refreshes with something worth learning, plus **Switch**, a keyboard launcher for getting to the sites, tabs and bookmarks you want next.

Every new tab shows one card: a rare English word, a quick tech read, or a keyboard shortcut. Press `Alt+J` (`⌥J` on macOS) from any page and Switch takes you anywhere in a keystroke or two.

- [New tab](#new-tab)
- [Switch](#switch)
  - [Shortcuts: one key per site](#shortcuts-one-key-per-site)
  - [Search](#search)
  - [Search inside a web app](#search-inside-a-web-app)
  - [Tab commands](#tab-commands)
  - [Tasks](#tasks)
  - [Keyboard reference](#keyboard-reference)
- [Privacy](#privacy)
- [Install](#install)
- [Development](#development)
- [Troubleshooting](#troubleshooting)

---

## New tab

### Daily cards

Pulse replaces Chrome's new tab with a single card from one of three sources:

| Source                 | What you get                                                             | New card every |
| ---------------------- | ------------------------------------------------------------------------ | -------------- |
| **Vocabulary**         | A rare English word with its definition and an example sentence          | 12 hours       |
| **Tech bytes**         | A short tech read with tags and a link preview (image, site, summary)    | 4 hours        |
| **Keyboard shortcuts** | A handy shortcut with its macOS and Windows keys, grouped by app or tool | 12 hours       |

- **Rotates through sources.** Each new tab moves on to the next source you have turned on, so back-to-back tabs show different kinds of cards.
- **History.** Pulse keeps the last 50 cards per source. Use the ◀ ▶ arrows under a card to go back to earlier ones.
- **Next reset.** The card's footer shows when its source fetches the next card ("Next reset in 3 hours").
- **Works offline.** Cards are cached locally, so the new tab loads instantly. If a fetch fails, the last card stays up with a short error note.
- **Safe rendering.** Cards are built from structured data, never from remote HTML, and broken preview images are removed instead of showing a broken icon.

### Header

- **Live clock** with the date (`Fri 20 Nov · 4:05 pm`).
- **Switch button** showing your current Switch key. If another extension holds that key, a **Set key** button appears that opens Chrome's shortcut settings.
- **Settings.**

### Settings

- **Sources:** turn each source on or off. Each one lists what it shows and how often it refreshes. With every source off, the new tab shows a hint to turn one back on.
- **Switch keys:** the live keys for every Switch command, with a **Change keys** link to `chrome://extensions/shortcuts`. Keys another extension has taken are marked **Not set**.

---

## Switch

Switch is a keyboard launcher built into Pulse, ported from the standalone QuickSwitch extension and redesigned.

- **On Pulse's new tab** it opens as a modal over the card (header button or `Alt+J`).
- **On any other page** it opens as the toolbar popup (`Alt+J` or the Pulse toolbar icon). When Chrome won't show the popup (no focused window, for example), Switch opens in a small window instead.
- **`Alt+J` toggles it.** Pressing it again closes an open Switch.

Switch has two home views, **Search** and **Shortcuts**. `Tab` flips between them, and Switch reopens on the one you used last.

### Shortcuts: one key per site

The Shortcuts view is an on-screen QWERTY keyboard. Give any site a letter, then open Switch and press that letter to get there.

- **Smart switching.** If the site is already open, Switch jumps to the tab you used most recently. If not, it opens the site, reusing the current tab when it's a blank new tab.
- **At a glance.** Assigned keys show the site name, a blue badge counts its open tabs, and a star marks favorites. The header shows how many of the 26 keys are assigned.
- **Arrow keys** walk the keyboard; the strip below it describes the selected key.
- **Adding.** Press `+`, click a free key, or press `Shift` + a free letter. The form is prefilled with the name and URL of the page you opened Switch on. Hotkeys are A–Z only, and Switch tells you if a letter is already taken.
- **Details.** `Shift` + a letter opens a shortcut's details: every open tab for that site (most recent first, `↵` to switch), `E` to edit, and Delete with a confirm step.
- **Favorites.** Star a shortcut in its form to include its tabs in the [Cycle favorite tabs](#tab-commands) command.

URL matching ignores `http(s)://`, `www.` and trailing slashes, and respects boundaries, so `github.com` never matches `github.community`.

### Search

Type to search everything Switch knows about. Every word you type must match, in any order (`gh pull` finds GitHub › Pull Requests). Matches are highlighted, results are numbered, and `↑` `↓` `↵` drive everything.

Without a query, Search shows these sections:

| Section           | What's in it                                                                                                                                                                                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Recently used** | The last 5 links you opened from Switch                                                                                                                                                                                                                                                                                   |
| **Favorites**     | Links you starred. Hover or select a web app, global or Chrome link and click ☆ to add it                                                                                                                                                                                                                                 |
| **Commands**      | [Tab commands](#tab-commands): sort tabs, cycle same-site tabs, cycle favorite tabs, each with its key                                                                                                                                                                                                                    |
| **Navigation**    | 16 web apps as expandable groups (`→` opens one, `←` closes it): YouTube (Watch Later, Liked Videos, Playlists, Subscriptions, History), Gmail (Compose, Starred, Sent, Drafts, All Mail), Google Drive, GitHub, LinkedIn, X, Instagram, Reddit, Facebook, Amazon, Netflix, Spotify, Flipkart, Paytm, Zomato and TikTok |
| **Global**        | 49 links: Google's apps (Calendar, Docs, Meet, Maps…), WhatsApp Web, new Claude, ChatGPT and Gemini chats, and `.new` shortcuts (`doc.new`, `repo.new`, `figma.new`, `pen.new`, `uuid.new`, `password.new`…)                                                                                                             |
| **Chrome**        | Actions Switch runs on the current tab (new window, new Incognito window, open page in Incognito, duplicate, pin/unpin, mute/unmute, move to a new window, full screen), 20 `chrome://` pages (history, downloads, passwords, clear browsing data, flags…), and Chrome's own keyboard shortcuts. Each shows Chrome's key for it on your OS |
| **Open tabs**     | Every tab in the window. Pick one to jump to it                                                                                                                                                                                                                                                                           |
| **Bookmarks**     | Your bookmark folders as expandable groups, subfolders flattened (`Tools › CLI · github.com/acme`)                                                                                                                                                                                                                        |
| **Tasks**         | One-off [tasks](#tasks) like resetting Switch data                                                                                                                                                                                                                                                                        |

While you type, a **Shortcuts** section also appears at the top with matching keyboard shortcut cards Pulse has shown you on the new tab. Press `↵` on one to copy its keys.

Search also:

- **Orders by recency.** Links you used most recently come first, and groups (web apps, bookmark folders) are ordered by their latest use. With a query, a web app's home page still leads its group.
- **Keeps long sections short.** Before you type, Global and Chrome show 5 rows until you pick "Show N more". Bookmark matches stop at 20 the same way.
- **Falls back to Google.** With no matches, `↵` searches Google for your query.
- **Lets you filter sections.** The funnel icon in the search bar hides sections you don't use (say, Bookmarks or Chrome). Recently used, Favorites and Shortcuts always show.

### Search inside a web app

Each web app has a short alias. Type the alias followed by `.` to scope the search to that app:

- `yt.` limits results to YouTube: its pages, your imported playlists, its open tabs, bookmarks on youtube.com, and its tasks.
- `yt.lofi` then offers **Search YouTube for "lofi"**, which runs the app's own search (or a `site:` Google search for apps without one).
- Typing an alias on its own (`gh`) suggests "Search in GitHub" at the top.
- `Backspace` in the empty box, or `Esc`, leaves the scope.

| App          | Alias         | App      | Alias |
| ------------ | ------------- | -------- | ----- |
| YouTube      | `yt`          | Reddit   | `rd`  |
| Gmail        | `gm`          | Facebook | `fb`  |
| Google Drive | `gd`          | Amazon   | `az`  |
| GitHub       | `gh`, `git`   | Netflix  | `nf`  |
| LinkedIn     | `ln`, `li`    | Spotify  | `sp`  |
| X            | `x`           | Flipkart | `fk`  |
| Instagram    | `ig`, `insta` | Paytm    | `pt`  |
| TikTok       | `tt`          | Zomato   | `zo`  |

### Tab commands

These work from any page with their own keys, and from Search › Commands:

| Command                    | Default key   | What it does                                                                    |
| -------------------------- | ------------- | ------------------------------------------------------------------------------- |
| **Open Switch**            | `Alt+J`       | Opens (or closes) Switch                                                        |
| **Sort tabs**              | `Alt+Shift+J` | Groups the window's tabs by site, then orders them by URL. Pinned tabs stay put |
| **Cycle same-domain tabs** | `Alt+Shift+K` | Jumps to the next tab on the same site as the current one                       |
| **Cycle favorite tabs**    | `Alt+K`       | Steps through the open tabs of your starred shortcuts                           |

Change any of them at `chrome://extensions/shortcuts`, also linked from Settings.

### Tasks

- **YouTube › Fetch playlists.** Open `youtube.com/feed/playlists`, open Switch there and run this task. Your playlists are added to search under YouTube › Playlists (try `yt.p`). Run it again any time to refresh them.
- **Reset imported links.** Removes imported links such as playlists. Only listed once you have some.
- **Reset Switch data.** Deletes your shortcuts, imported links, favorites, section filters and usage history. Run it twice to confirm.

### Keyboard reference

| Where              | Key               | Action                                          |
| ------------------ | ----------------- | ----------------------------------------------- |
| Anywhere in Switch | `Tab`             | Flip between Search and Shortcuts               |
|                    | `Esc`             | Clear the query, then leave a scope, then close |
| Search             | `↑` `↓`           | Select a result                                 |
|                    | `↵`               | Open, run, expand, or copy keys                 |
|                    | `→` / `←`         | Expand / collapse a group                       |
|                    | `alias.`          | Search inside a web app                         |
|                    | `Backspace`       | Leave the web app (in the empty box)            |
| Shortcuts          | `A`–`Z`           | Switch to that shortcut's site                  |
|                    | `Shift` + `A`–`Z` | Shortcut details, or add one on a free key      |
|                    | `+`               | Add a shortcut                                  |
|                    | Arrows, `↵`       | Move around the keyboard, open the selected key |
| Shortcut details   | `↑` `↓`, `↵`      | Pick an open tab and switch to it               |
|                    | `E`               | Edit                                            |

Switch stays in sync everywhere: edits in one window show up in every other open Switch, and new keyboard shortcut cards from the new tab land in search automatically.

---

## Privacy

Everything you create stays in your browser, in `chrome.storage.local`: shortcuts, favorites, imported links, section filters and usage counts. Tabs and bookmarks are read on the fly and never stored or sent anywhere. The only network request Pulse makes is to its content API, to fetch new cards. Page scripting runs only when you run Fetch playlists on YouTube's playlists page.

See [PRIVACY_POLICY.md](PRIVACY_POLICY.md) and [CHROME_STORE_PRIVACY.md](CHROME_STORE_PRIVACY.md) for the full policy and permission justifications.

---

## Install

### From source

1. Install dependencies:

   ```bash
   npm install
   ```

2. Build against the live content API (this skips the version bump that `npm run build` makes):

   ```bash
   npx cross-env API_ENV=production webpack --mode production
   ```

3. Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and pick the `dist` folder.
4. Open a new tab.

If you used the old QuickSwitch extension, disable it first, or Chrome keeps `Alt+J` bound to it (see [Troubleshooting](#troubleshooting)).

---

## Development

Requires Node.js 18+ and Chrome.

| Command             | What it does                                                                                                                                                   |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`       | Development build in watch mode. Cards come from the content API at `http://localhost:7000` and refresh every minute                                          |
| `npm run build:dev` | One-off development build                                                                                                                                      |
| `npm run build`     | **Release build.** Bumps the minor version in `manifest.json` and commits it, builds for production, and zips `dist/` into `dist.zip` for the Chrome Web Store |
| `npm run lint`      | ESLint (`npm run lint:fix` to auto-fix)                                                                                                                        |
| `npm run clean`     | Removes `dist/` and `.turbo/`                                                                                                                                  |

After a rebuild, reload the extension on `chrome://extensions` to pick up background and popup changes.

### Stack

React 18, Mantine 8, Tailwind CSS 4, Zustand, Phosphor icons, dayjs, and Geist Sans and Mono, bundled with webpack. Manifest V3 with a module service worker.

### Project structure

```
manifest.json          Permissions, commands (keys), new tab override, toolbar popup
index.html             New tab page
switch.html            Toolbar popup (and its fallback window)
src/
├── index.jsx          New tab entry
├── App.jsx            New tab: header, active card, Settings, Switch modal
├── background.js      Service worker: keeps sources current on update, loads Switch's worker
├── config.js          Content sources, refresh intervals, storage keys, API base URL
├── store.js           New tab state (sources, active source, dialogs)
├── components/
│   ├── Header.jsx         Logo, clock, Switch button, Settings button
│   ├── Settings.jsx       Source toggles and Switch keys
│   ├── DynamicEntity.jsx  Card shell: loading, errors, history arrows, next reset
│   └── CardContent.jsx    Vocabulary, Tech bytes and Keyboard shortcut cards
├── hooks/
│   └── useDynamicEntity.js  Fetches and caches a source on its refresh interval
├── switch/
│   ├── catalog.js     Web apps, aliases, global links, Chrome actions/pages/shortcuts, tasks
│   ├── search.js      Builds Search's sections, ordering, scoping and limits
│   ├── store.js       Switch state, saved data and cross-window sync
│   ├── actions.js     What picking a row does (open, switch, run, copy)
│   ├── commands.js    Tab commands, Chrome actions, YouTube playlist import
│   ├── background.js  Keyboard commands and opening Switch (modal, popup or window)
│   ├── SwitchModal.jsx  Switch on the new tab
│   ├── popup.jsx      Switch in the toolbar popup
│   └── components/    Search, Shortcuts, shortcut form and details, section filter
└── utils/             Tabs, bookmarks, URLs, keys, storage, text and time helpers
```

To add a content source, add an entry to `buildDefaultEntities()` in `src/config.js` and a card component to `CARDS` in `src/components/CardContent.jsx`. To add a web app to Switch, add it to `WEBAPPS` in `src/switch/catalog.js`.

---

## Troubleshooting

**The Switch key shows "Set key" or "Not set".** Chrome gives a key to the first extension that asks for it, often the old QuickSwitch extension. Disable that extension, or pick a new key at `chrome://extensions/shortcuts`. On the new tab, `Alt+J` still opens Switch while it's unassigned.

**Fetch playlists says to open the playlists page.** It reads the page you opened Switch on, so open `youtube.com/feed/playlists` first and run the task from there.

**A card shows an error.** Pulse keeps showing the last cached card and tries again on the next refresh. Check your connection, or that the local content API is running for development builds.

**Changes don't show up.** Rebuild, then click reload on the Pulse card in `chrome://extensions`.

---

## Roadmap

See [ROADMAP.md](ROADMAP.md).

## License

MIT
