# JP Motors Backend

Express + SQLite + WhatsApp delivery for the JP Motors website.

## Quick start

```bash
cd backend
npm install            # already done
cp .env.example .env   # already done
npm run seed           # seed bikes/specs (run once or after edits to seed.js)
npm start              # start server on http://localhost:3000
# or `npm run dev` to auto-restart on file changes
```

## API

| Method | Path | Purpose |
|---|---|---|
| `GET`  | `/api/health` | Health check |
| `GET`  | `/api/bikes` | All 15 motorcycles |
| `GET`  | `/api/scooters` | `{scooter:[…], ev:[…]}` |
| `GET`  | `/api/vehicles/:slug` | One vehicle + full specs |
| `POST` | `/api/enquiries` | Submit contact form (rate-limited 20/hr/IP) |
| `GET`  | `/api/admin/enquiries` | List submissions — needs `X-Admin-Token` header |

### Submit an enquiry

```bash
curl -X POST http://localhost:3000/api/enquiries \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","phone":"+919999999999","email":"a@b.in","bike":"R15 V4","message":"hi"}'
```

Response:
```json
{
  "ok": true,
  "id": 1,
  "whatsapp": {
    "status": "sent" | "fallback" | "failed",
    "sid": "SMxxxxxxxxxxxxxxx",
    "fallbackUrl": "https://wa.me/...",
    "reason": null
  }
}
```

### View submitted enquiries

```bash
curl http://localhost:3000/api/admin/enquiries \
  -H "X-Admin-Token: change-me-to-a-long-random-string"
```

## WhatsApp delivery

Two strategies — flip in `.env`:

### A. Twilio WhatsApp Business API (recommended)

1. Sign up free at https://console.twilio.com/
2. Go to **Messaging → Try it out → Send a WhatsApp message** (sandbox)
3. Send the join code from your phone (e.g. `join brave-tiger`) to **+1 415 523 8886**
4. Set in `.env`:
   ```
   TWILIO_ACCOUNT_SID=ACxxxx…
   TWILIO_AUTH_TOKEN=…
   TWILIO_FROM=whatsapp:+14155238886
   WHATSAPP_TO=whatsapp:+919876543210   # your business phone with country code
   ```
5. Restart the server. Enquiries now arrive directly on WhatsApp.

For production, request access to a real WhatsApp sender + a message template.

### B. wa.me click-to-send (no setup)

If Twilio isn't configured, the API still works:
- Saves the enquiry to SQLite
- Returns a `fallbackUrl` like `https://wa.me/91…?text=*New%20Enquiry…*` — pre-filled
- The frontend opens this URL in a new tab so the **user can tap Send** to forward to your business

Set the destination in `.env`:
```
WA_FALLBACK_NUMBER=919876543210   # no `+`, no spaces
```

## Database

- File: `backend/jpmotors.db` (SQLite, WAL mode)
- Tables: `vehicles`, `specs`, `enquiries`
- To re-seed from `seed.js`: `npm run seed`

## Deploy

The backend is a regular Node/Express app. Recommended:

- **Render / Fly.io / Railway** — drop in, set env vars, point a domain
- **VPS + systemd** — `npm ci --omit=dev && node server.js`

Set `ALLOWED_ORIGINS=https://yourdomain.com` in `.env` for production CORS.
