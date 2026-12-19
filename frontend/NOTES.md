# Built-in Notes

After signing in, open Notes from the dashboard, sidebar or app search. Notes stay inside Omnify and are private to the signed-in account.

Features include text and checklist notes, six colors, labels, pinned notes, search, grid/list views, sorting, templates, duplicates, Markdown downloads, archive, trash and restore. Due dates appear in the in-app Due now filter. There are no scheduled email or push reminders.

Edits autosave after a pause. A recovery draft is stored on this device if a save fails. Conflicting edits are preserved for saving as a separate copy. Unsaved drafts are not a full offline notes library.

## Setup

Use the backend's existing JWT authentication and `NEXT_PUBLIC_BACKEND_URL`. Apply `supabase/migrations/0002_notes.sql` from Omniify/omnify-backend to the backend database. The backend database role needs SELECT, INSERT, UPDATE and DELETE on `public.notes`. Requests set an account context inside a transaction for the row-level security policy. No database credentials belong in the frontend.

## Verification

Run `npm test` and `npm run build` in this directory. Run the backend's test command with an isolated test database to exercise ownership isolation, validation, conflicting updates and trash behavior.

`tests/notes_browser.py` uses Python Playwright and Chromium. Set `CHROMIUM_PATH` to your Chromium executable and `TEST_SITE` to the frontend URL. It creates a unique test account, signs in, and checks saving, checklists, filters, export, archive, duplicate, trash, offline retry and mobile layout. When TEST_SITE is set, the test account suffix is written to `/tmp/notes-test-id` so the account can be removed afterwards. Run only against an environment where creating test accounts is permitted. Account email is `notes.<suffix>@example.test`.

Expected output is four PASS lines covering the scenarios above. This test leaves its account and notes for inspection. Clean up only that test account using your backend database admin access.
