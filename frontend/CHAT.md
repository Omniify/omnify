# Test Omnify chat

Use the feature/omnify-chat branch of both repositories and start the local database and API as described in the backend CHAT.md. Use Node 24 or newer.

- Run `npm ci`, `npm test` and `npm run dev` in frontend. Expect six passing unit tests and the site on http://localhost:3000. In Windows PowerShell, use npm.cmd when needed.
- For a production build use `npm run build`, then `npm start`. For a remote backend set NEXT_PUBLIC_BACKEND_URL in .env.local before building. This is a public origin, never a secret.
- Open /register in a regular and a private browser window. Create two accounts using different test emails, then sign in. After login you will land on Home. Choose Messages from the dashboard or the navigation menu and search for the other name or their exact email. Click the result, send a message and open it from the other window. One tick means sent, two mean delivered, blue means read. Use the dots next to each bubble to reply or change your own messages. Use the magnifier in a conversation to search its history. Press Shift+Enter for a line break.
- For automated desktop/mobile testing, install Python Playwright with `python -m pip install playwright` and `python -m playwright install chromium`. While both local servers are running, use `python tests/chat_browser.py`. Expect six PASS lines. This test creates two randomized local accounts. Use only a test database.

The first version supports one-to-one text and emoji chats. No media upload, group messaging, calls or end-to-end encryption. Use dummy information in the shared test environment.
