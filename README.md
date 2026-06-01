WhatsApp Lead Triage Bot (Minimal)
=================================

This repository contains a minimal runnable webhook for the WhatsApp Lead Triage demo.

Quick start
-----------

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

Health check
------------

```bash
curl http://localhost:3000/health
```

Webhook (curl)
--------------

Bash / macOS / WSL:

```bash
curl -X POST "http://localhost:3000/webhook" \
  -H "Content-Type: application/json" \
  -d '{"from":"971500000000","body":"Hi","ts":"2026-06-01T10:00:00Z"}'
```

PowerShell (recommended):

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/webhook" -Method Post -ContentType "application/json" -Body '{"from":"971500000000","body":"Hi","ts":"2026-06-01T10:00:00Z"}'
```

Postman
-------

Import the collection file at `postman/WhatsAppLeadTriageChatbot.postman_collection.json` via Postman's Import UI.

Requests included:
- `GET /health`
- `POST /webhook` (example JSON body)

Notes
-----
- This repo currently contains a minimal echo-style webhook handler. More advanced services (classification, deduplication, cron jobs, and eval data) were removed per user request.
