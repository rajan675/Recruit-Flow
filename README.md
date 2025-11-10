RecruitFlow - NoDB Prototype (single-folder)
===========================================

This project is a single-folder MERN-like prototype that requires NO database.
It uses Express as backend and a simple HTML/CSS/JS frontend that calls backend APIs.
Data is stored in server memory and will reset when the server restarts.

How to run (VS Code):
1. Open the project folder in VS Code.
2. Open a terminal in VS Code (Ctrl+`).
3. Install dependencies:
   npm install
4. Start the server:
   npm start
5. Open browser at: http://localhost:5000

What it includes:
- server.js : Express server + in-memory candidates + API endpoints
- public/ : frontend (index.html, styles.css, main.js) using Chart.js CDN

Notes:
- No .env or database required.
- For a persistent prototype, we can add a simple JSON-file persistence or integrate MongoDB later.
