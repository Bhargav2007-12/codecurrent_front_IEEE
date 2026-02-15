# How to Run & Test CODE CURRENT

## Prerequisites

- **Node.js** (v18 or newer recommended)
- **npm** (comes with Node.js)

Check versions:

```bash
node -v
npm -v
```

---

## 1. Install dependencies

From the project root (`my-react-app`):

```bash
npm install
```

---

## 2. Run the development server

```bash
npm run dev
```

You should see something like:

```
  VITE v7.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

- Open **http://localhost:5173/** in your browser to view the site.
- The app will hot-reload when you change code.

---

## 3. Build for production

To create an optimized build:

```bash
npm run build
```

Output goes to the **`dist/`** folder. You can deploy this folder to Vercel, Netlify, or any static host.

---

## 4. Preview the production build locally

After running `npm run build`:

```bash
npm run preview
```

This serves the contents of `dist/` (e.g. at http://localhost:4173/). Use this to test the production build on your machine.

---

## Quick test checklist

1. **Run** `npm run dev` and open http://localhost:5173/
2. **Hero** – See “CODE CURRENT”, typewriter subtitle, and “Register Now” / “View Timeline” buttons.
3. **Theme switcher** – In the navbar, click **D** (Dark), **L** (Light), **N** (Neon), **G** (Gradient) and confirm the theme changes.
4. **Sections** – Scroll and check: About, Timeline, Register form, Submission upload, Rules accordion, Judges (hover to flip), Prizes (counters), Footer.
5. **Register** – Fill the form and submit; you should see the success message (no real backend).
6. **Submission** – Drag a file or click the zone; progress bar and success tick should appear. Enter a GitHub URL to see validation.

---

## Troubleshooting

| Issue | What to do |
|-------|------------|
| Port 5173 in use | Vite will try the next port (e.g. 5174). Check the terminal for the actual URL. |
| Blank page | Open DevTools (F12) → Console for errors. Ensure you ran `npm install`. |
| Styles missing | Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac). |
| `npm run dev` fails | Delete `node_modules` and run `npm install` again. |

---

## Scripts summary

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (default http://localhost:5173) |
| `npm run build` | Build for production → `dist/` |
| `npm run preview` | Serve production build locally |
| `npm run lint` | Run ESLint |
