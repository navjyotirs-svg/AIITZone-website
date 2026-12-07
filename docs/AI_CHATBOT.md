# AIITZone AI Assistant

A floating "Ask AI" assistant on every page (except `/admin`). It answers visitor questions about
services, packages and prices, industries, process, careers, support and contact details. All answers
come from the website's own content.

## How it works

| Piece | File | Role |
|---|---|---|
| Knowledge base | `src/lib/chatbot/knowledge.ts` → `/chatbot-knowledge.json` | Built by `next build` from `src/data/*` (services, solutions, industries, packages, pricing, FAQs, docs, blog, company, careers). Edit the data files and the assistant learns it on the next build. |
| Widget | `src/components/chatbot/*` | Chat UI, markdown answers, suggestions, quick actions (demo / WhatsApp / call), dark mode, mobile full-screen, keyboard and screen-reader support. |
| Local engine | `src/lib/chatbot/engine.ts` | Ranks the relevant pages for each question. Answers on its own when the AI service is off or unreachable, so the widget always works. |
| AI endpoint | `backend/api/chat/ask.php` | Sends the question with the relevant pages to Claude (`claude-opus-5-5`) and returns the answer. The API key stays on the server. Includes origin checks, input limits and per-visitor rate limiting. |
| SDK | `backend/chat-sdk/` | The official Anthropic PHP SDK, kept separate from `backend/vendor`. Its PHP 8.2 requirement can never affect the payment, contact or customer endpoints. |

## Enable AI answers on GoDaddy

1. Create an API key at https://platform.claude.com (Settings → API keys).
2. In `backend/.env` on the server, add:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```
   Optional: `CHATBOT_MODEL` (default `claude-opus-5-5`), `CHATBOT_EFFORT` (`low`/`medium`/`high`, default `low`)
   and `CHATBOT_RATE_LIMIT` (requests per visitor per 10 minutes, default 20).
3. Upload `backend/api/chat/` next to the other API folders (`public_html/api/chat/`), and upload
   `backend/chat-sdk/` next to the `vendor` folder that `api/bootstrap.php` loads
   (`public_html/chat-sdk/`). Its `.htaccess` blocks direct web access.
4. In cPanel → *Select PHP Version*, use **PHP 8.2 or newer**. On older PHP the widget keeps working
   from the local knowledge base only.

Until these steps are done, the widget answers from the built-in knowledge base.

## Test locally

```bash
npm run build
APP_ENV=development ANTHROPIC_API_KEY=sk-ant-... php -d variables_order=EGPCS -S 127.0.0.1:8000 -t backend
npx serve out   # or any static server, then open the site and click "Ask AI"
```
