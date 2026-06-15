# Portfolio backend

This folder contains a minimal Express backend to serve the static portfolio and accept contact form submissions.

Quick start

1. Install dependencies

```bash
cd /Users/SyedJawad/portfolio
npm install
```

2. Run the server

```bash
npm start
```

3. Open in browser

Visit http://localhost:3000 to view the portfolio. The contact form posts to `/api/contact` and stored submissions are appended to `data/contacts.json`.

Notes
- This is intentionally minimal. For production, add validation, rate-limiting, authentication, and a proper persistence layer (database or email integration).
