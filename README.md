# DeepThought Frontend Assignment

Simple static website made with **HTML, CSS, and Vanilla JavaScript**.

## What’s Included

- Landing page UI (based on the given design)
- Dynamic “Mindset” section rendered from JSON (`assets/data.json`)

## Folder Structure

```
index.html
README.md
assets/
  data.json
  css/
    style.css
  js/
    script.js
```

## How to Run (Recommended)

Because the page uses `fetch()` to load `assets/data.json`, you should run it using a local web server.

### Option A: VS Code “Go Live” (Live Server)

1. Open the folder in VS Code.
2. Click **Go Live**.
3. Open the URL it provides (usually like `http://127.0.0.1:5501/`).

### Option B: Python HTTP Server

From the project folder:

```powershell
cd "C:\Users\iampr\OneDrive\Desktop\assignment"
./.venv/Scripts/python.exe -m http.server 5501 --bind 127.0.0.1
```

Then open:

- `http://127.0.0.1:5501/`
- `http://localhost:5501/`

Keep the terminal running while you use the site. To stop the server, press `Ctrl + C`.

> Note: If your terminal shows `Serving HTTP on :: ...`, still open using `http://localhost:PORT/` or `http://127.0.0.1:PORT/`.

## Notes

- If you open `index.html` directly (using `file:///...`), some browsers may block `fetch()`.
- Running via Live Server / Python server avoids that problem.
