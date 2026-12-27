# Test Omnify chat

Use matching versions of the frontend and omnify-backend and start the local database and API as described in the backend CHAT.md. Use Node 24 or newer.

- Run `npm ci`, `npm test` and `npm run dev` in frontend. Expect six passing unit tests and the site on http://localhost:3000. In Windows PowerShell, use npm.cmd when needed.
- For a production build use `npm run build`, then `npm start`. For a remote backend set NEXT_PUBLIC_BACKEND_URL in .env.local before building. This is a public origin, never a secret.
- Open /register in a regular and a private browser window. Create two accounts using different test emails, then sign in. After login you will land on Home. Choose Messages from the dashboard or the navigation menu and search for the other name or their exact email. Click the result, send a message and open it from the other window. One tick means sent, two mean delivered, blue means read. Use the dots next to each bubble to reply or change your own messages. Use the magnifier in a conversation to search its history. Press Shift+Enter for a line break.
- For automated desktop/mobile testing, install Python Playwright with `python -m pip install playwright` and `python -m playwright install chromium`. While both local servers are running, use `python tests/chat_browser.py`. Expect seven PASS lines. This test creates two randomized local accounts. Use only a test database.

The first version supports one-to-one text and emoji chats. No media upload, group messaging, calls or end-to-end encryption. Use dummy information in the shared test environment.

## Reading a chat in your language

Use the accompanying backend with the 0003_chat_translation.sql migration. In Messages, click the language icon next to your name or in the conversation header. Choose a reading language and mode, then save. Only available modes are shown. When account sync is unavailable, this browser stores the selected language and local mode separately for each account. Only incoming text bubbles in the open conversation are translated. Search, quotes, previews and outgoing messages retain the original wording.

- On uses the browser's Language Detector and Translator APIs on HTTPS or localhost. Browser support and language pairs vary. Choose Download language pack if prompted. This mode never falls back to Google Cloud.
- Translate with Google requires server configuration documented in the backend CHAT.md. Opting in sends visible incoming text for translation. The attribution sprite comes from https://docs.cloud.google.com/static/translate/images/text-attribution.png.
- Choose Show original to check a translation or Off to stop translating. If translation fails, the original remains readable.
- Verify with two test accounts and different preferences. The browser test substitutes deterministic local models. For a live check use a supported browser or configure the backend provider, then test a new message, an edit, a reload and a language change.
