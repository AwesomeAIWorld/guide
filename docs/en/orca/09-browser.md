---
title: Built-in Browser and Design Mode
---

# Built-in Browser and Design Mode

The most annoying part of frontend work is switching back and forth between the editor, terminal, and browser, and then describing "which button is off" to an agent in words. Orca puts a browser right inside each worktree: open your local server alongside to see the result, and when you spot a problem, use Design Mode to click the element, write a sentence, and send it to an agent to fix.

## Every worktree has its own browser

Orca's browser is real Chromium, with an address bar, history, and developer tools, embedded in a pane. The key point: **tabs are isolated per worktree**. Switch to another worktree and you see that worktree's own tabs and scroll positions, without interfering with each other.

So when you have three agents each building a version of the UI in three worktrees, each worktree can keep its own local server preview open.

### Steps to preview a local server

1. Start the dev server in the worktree's terminal (for example `npm run dev`) and note the address it gives, such as `http://localhost:5173`.
2. Press `Cmd-T` (macOS) to open a new browser tab; it belongs only to the current worktree. On macOS you can also press `Cmd-Option-B` to open the browser in a split on the right.
3. Type the local address in the address bar and press Enter. The address bar supports history and fuzzy completion, and anything that isn't a URL is searched with your default search engine.
4. After you change code, the page refreshes automatically once the dev server hot-reloads. If static assets are stuck in the cache, right-click the refresh button and choose **Hard Reload** to bypass the cache.

You can also click a link printed in the terminal, and it opens in the adjacent pane (whether it opens in Orca's built-in browser is set in **Settings → Browser & computer use → Link routing**).

### Common actions

- `Cmd-F`: find in page.
- `Cmd-Shift-T`: reopen the tab you just closed.
- **⋯ → Open browser devtools**: open developer tools, docked to one side of the pane or popped out into a separate window.
- The **⋯** menu also has zoom, **Fit to Width**, viewport size, and more. Set a custom viewport size to test responsive layouts without resizing the pane; the page's media queries apply to the emulated size.
- Agents can operate this browser too (through CLI commands like `orca browser snapshot` and `orca browser click`), using the same tabs as you. While it's working, its cursor and an activity indicator appear on the page.

![An agent driving the built-in browser tab next to it through the orca CLI](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/orca-browser-use.jpg)

::: tip Tabs you haven't looked at in a while
**Memory Saver** frees pages you haven't viewed in 4 hours by default. The tab stays, and it reloads when you switch back, but in-page state such as scroll position may reset. You can change the time or turn it off in **Settings → Browser & computer use**.
:::

## Use Design Mode to pick elements and have an agent fix the UI

Design Mode turns the browser into a "point at it and get it changed" tool: click elements on the page and add your comments, and Orca packages the element's selector, source file location (when a dev source map is available), and more, and sends it all to an agent. You no longer have to dig through the DOM or copy selectors yourself.

Here's a complete UI-fixing workflow.

### 1. Open the problem page

Open your local server in the worktree's browser pane and go to the page with the problem.

### 2. Enter Design Mode

Click **Annotate** on the browser toolbar. The cursor becomes a picker and highlights the element underneath as you hover.

The arrow menu next to **Annotate** has two more tools, and you can switch with shortcuts:

- `A`: annotate page elements (Annotate)
- `G`: grab a page element (**Grab page element**)
- `D`: draw on a screenshot (**Draw on screenshot**)

### 3. Pick an element and write your comment

Click the problem element and, in the input box that pops up, describe exactly what to change, for example: "The padding here is too tight; make it match the card above."

When you need to show something visually, you can paste images into the note, or switch to **Draw on screenshot** and draw it.

### 4. Mark several issues at once

Keep clicking other elements and writing notes; they collect in the annotation tray and are sent together at the end. Before sending, hover over a note in the tray and click **Edit** to change it, then click **Save** or **Cancel**.

### 5. Send to an agent

1. Open **Send** in the annotation tray or banner.
2. By default it sends a compact summary: page URL, element name, selector, source file (if any), text snippet, your notes, and images.
3. If the problem involves styling details, check **Include page details** to also attach the full DOM path, HTML snippet, computed CSS styles, dimensions, class names, React component names, and more. Orca remembers this choice.
4. In the **Send** menu, choose an existing agent (chat or terminal both work), or start a new one.

After a successful send, the sent annotations are cleared from the page automatically. Notes you added or changed while sending are kept.

### 6. Wait for the agent, then verify

The agent changes the source code and the dev server hot-reloads the browser pane. Inspect the changed elements with developer tools, and once everything looks right, press `Esc` or click **Done** to exit Design Mode, then commit and push.

::: tip Notes don't get lost easily
Unsent text notes survive a page refresh or an Orca restart; when you close a tab with unsent notes, Orca asks whether to discard them first.
:::

## Import your Chrome sign-ins

During development you often need to test pages while signed in, or have an agent reproduce a problem on a signed-in page. Rather than signing in again inside Orca, just import the cookies from your existing browser.

### Import cookies

1. Open **Settings → Browser & computer use → Session & cookies**, or use the entry on the browser toolbar.
2. Choose to import from Chrome, Edge, or Vivaldi (a cookie file is also supported).
3. Choose the scope: all sites, the current site, or specific sites you check.

The import only replaces cookies for the selected domains; sign-ins for other sites in the same profile aren't affected. If a sign-in expires later, you can refresh the imported sites in **Settings → Browser & computer use** or the page's **⋯** menu. Also, on a site's sign-in page, Orca sometimes offers to import a newer sign-in from another browser; accept and it imports and reloads the page.

::: warning Note
- **Google sign-ins usually don't import**: some Google cookies are bound to the device and won't be imported. Sign in to Google directly in Orca.
- **It's the same session**: importing cookies copies the original browser's session tokens; it isn't a new sign-in. If you sign out or sign in again in Chrome, the session in Orca may stop working too.
:::

### Create a separate profile for agents

If an agent needs to use a sign-in long-term and unattended, a safer approach is to create a separate browser profile and sign in directly in Orca:

1. Open **Settings → Browser & computer use → Session & cookies**.
2. Click **Add profile** and give it a name, such as `Agent`.
3. Sign in to the sites you need in this profile, and set it as the default profile.

Each profile has its own cookies, local storage, and cache, kept separate from the others. You can switch the profile the current pane uses on the browser toolbar, and browser commands from agents use the current profile as well.

For more details, see the official docs: [Per-worktree browser](https://orca.dev/docs/browser/overview), [Design Mode](https://orca.dev/docs/browser/design-mode), [Browser-use profiles](https://orca.dev/docs/browser/profiles).
