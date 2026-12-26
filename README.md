# Mahek Ara — Developer Relations

[Visit the portfolio](https://mahekara.vercel.app/)

A personal desktop for Mahek’s developer tools, technical writing and demos. The profile introduces her interest in AI agents, voice AI, devtools and sharing what she learns. The window can move, minimize, close and expand. The site uses local assets in dark and light themes.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 -p 3157
```

Open [the local portfolio](http://127.0.0.1:3157/). The desktop stays in place as you switch between four separate pages.

For the Windows preview in the Codex browser, use `npm run build` followed by `npm run preview:windows` in place of the dev server. This uses the same local port. When a browser refuses automatic playback at the end of the intro, the preview plays the bundled greeting through Windows on this PC. It uses the Windows output volume, independently of tab audio. Closing the preview server stops the helper. The public website and normal Next.js servers rely on browser autoplay permissions.

For a separate local preview with WebKit, run `npx playwright install webkit` once, then `npm run preview` while the server is running. This opens the same site and port with WebKit's default audio behavior. It leaves your regular browser settings alone. The web app manifest also lets supported browsers install the portfolio with the existing flower icon.

Next.js App Router, React and TypeScript. The interface uses self-hosted Instrument Sans and Fraunces. Plex Mono remains for code and small technical labels. Fonts, icons and the portrait are served locally. No analytics, external font requests or social API calls are needed to render the site.

## Routes and content

| Route | Contents |
| --- | --- |
| `/` | Personal bio, portrait and Pip the panda |
| `/blog` | Notes on agent reliability, infrastructure, latency, Context Relay and inference evaluation |
| `/blog/agent-reliability-debt` | Agent reliability discussion with an interactive probability chart |
| `/blog/agent-cloud-workload` | An Agent Is Becoming a Cloud Workload, with the original architecture illustration |
| `/blog/agent-latency` | The Model Was Fast. Why Did the Agent Take 12 Seconds?, with the original animated illustration |
| `/blog/context-relay` | Statically generated article with architecture diagrams, contents links and source references |
| `/blog/inference-provider-evaluation` | Workload-first inference comparison with timing diagram, market map and a blank measurement sheet |
| `/projects` | Context Relay, Handoff Guard, Aura for LinkedIn and Build, Buy or Borrow |
| `/contact` | Email, GitHub, X and LinkedIn |
| `/desktop` | Closed-window view; folders remain available |
| `/about` | Permanent redirect to the introduction |

The shared layout is `app/components/site-shell.tsx`. Red closes the window, yellow minimizes it, and green maximizes or restores it. Minimizing keeps the content and reading position; the footer or the app icon reopens the window. Closing shows a pixel-flower sketch with a link back to the introduction and returns focus to the app. Escape restores a maximized window, then closes a floating one.

Drag the title bar to move a window within the workspace. The four app icons stay in place. With the title focused, arrow keys move the window; Shift makes smaller moves. Reset window restores its default position. Window position survives page navigation; resizing the viewport restores the default to keep controls reachable. Only the window’s content scrolls. New pages start at the top, while Back/Forward restores reading positions. Ordinary links and reading work without JavaScript.

## Profile and interactions

Every fresh page load starts in Graphite. The menu-bar control switches to Soft ivory for the current visit, including navigation between folders. Maximizing About gives it a continuous background in either theme. The four original sage shortcuts and pixel flower remain in both themes. The desktop grid only responds to a fine pointer and stays still with reduced motion.

- Fresh homepage loads start with a brief name animation. The name moves into the About window as sliding panels reveal the desktop and folders. Click or tap anywhere, or press Escape, Enter, Space or Tab to skip. Reload the homepage to replay. Opening another page directly or moving between folders bypasses the intro.
- `app/components/desktop-intro.tsx` and `app/welcome.css` control the intro. The desktop appears immediately with reduced motion or JavaScript disabled.
- Pip tries to say “Hi!” as the desktop appears. If the browser blocks autoplay, a tap or keyboard interaction during the opening wave gives the greeting one more chance to play. After the wave, only Pip and the portrait replay the greeting. Both buttons support keyboard activation. The shared player in `app/components/pip-voice.tsx` uses one half-second clip from `public/audio/pip-hi.wav` so rapid taps restart the greeting without layering voices.
- `app/intro.css` uses the window’s own container dimensions. `app/interactions.css` handles animated labels, link underlines, route entrances and reading progress in browsers supporting scroll timelines. Operating-system reduced motion disables transitions and automatic movement.
- Each entry in Writing has a small diagram from `app/components/note-glyph.tsx`. Its lines draw on hover or keyboard focus. The diagram also appears above the article.
- On desktop, switching folders slides the content inside the open window. On touchscreens and windows up to 700px wide, a shorter intro and a 160ms slide on the incoming page keep the folders tappable without capturing full screens. The browser checks include a burst of seven taps during navigation.
- The Projects window shows only the four entries selected in `app/projects/page.tsx` in one responsive grid. Each card has a direct anchor. Covers track the pointer and reveal an action on hover or focus. The text links stay available on touchscreens.
- Handoff Guard opens with a three-step example. Correct the conflicting wording, approve that revision and reset the comparison. This local illustration makes no model requests and releases no data. The demo and walkthrough open the project’s own site.
- Hover over the envelope on Contact to lift its letter. Select it to open a new email. You can also copy the address.

The Projects page uses the npm banner from the Context Relay repository, Aura’s four-theme gallery and a screenshot of the Build, Buy or Borrow scenario studio. See [`public/projects/ASSETS.md`](public/projects/ASSETS.md) for the covers and their sources.

- `app/lib/writing.ts`: the cloud-workload, agent-latency, Context Relay and inference evaluation articles, source references and reading-time calculation.
- `public/images/agent-cloud-workload/`: the author’s original architecture illustration, served locally.
- `public/images/agent-latency/`: the author’s original animated illustration and a still frame for reading without motion.
- `public/downloads/inference-run-sheet.csv`: blank controlled-run log; methodology in `docs/inference-evaluation-method.md`.
- `app/lib/content.ts`: project descriptions, scope, pinned evidence and contact links.
- `app/lib/github-snapshot.json`: optional public repository metadata snapshot.
- `docs/desktop-studio.md` records the earlier visual design and asset provenance.

Past visual-study components and their data remain in the repository as retired experiments; active routes do not import them. Existing artifact/content unit tests remain available.

## Verify and deploy

```sh
npm run lint
npm run build
npm run start -- --hostname 127.0.0.1 -p 3157
# In another terminal with BASE_URL set to http://127.0.0.1:3157
npx playwright install chromium
npm run verify
```

Set `BASE_URL` if the server uses another port. `PLAYWRIGHT_EXECUTABLE_PATH` can select an installed browser. Browser checks cover desktop, 320px and short landscape layouts, both appearances, keyboard theme switching, dark startup and theme continuity across folders, fixed icon positions, window dragging and keyboard placement, project order and artwork, window reset, minimize/restore, internal scrolling, maximize/restore, keyboard navigation, close/reopen focus, reading-position history, project anchors, the Context Relay article, clipboard actions, the portrait, panda greeting, keyboard and touch interaction, email copy, no-JavaScript reading, 404s and WCAG A/AA rules. Reports and screenshots are written to the ignored `.qa/` folder.

The existing Vercel integration deploys `main`. Branch pushes create previews. No new hosting account or deployment credentials are required.

## Source review

Project claims refer to public code and include implementation limits. Context Relay is a public npm beta; live model-quality evaluation is pending. Build, Buy or Borrow uses fictional scenarios. Aura for LinkedIn is a locally loaded Chrome extension; its four-theme gallery is copied from the source repository's `docs/images/theme-collection.jpg`, with image provenance in [`public/projects/ASSETS.md`](public/projects/ASSETS.md). Its current version still needs installed LinkedIn verification.

Refresh optional repository metadata with `npm run content:refresh` (or `-- --force`). This is a local refresh-and-deploy workflow. It does not change reviewed descriptions or pinned evidence automatically. See the original [content audit](docs/content-audit.md) for the earlier repository review.
