TARBIYAH — D1 REQUIRED-NAME BUILD

This changes Tarbiyah from assets-only to Worker + Static Assets + Cloudflare D1.

First-time visitors cannot receive the main Tarbiyah HTML until they enter a valid first name or nickname. The Worker stores the submitted name in D1 and sets an HttpOnly cookie. The main site is then served. Settings can update the same stored name. Worship progress and preferences remain localStorage-only.

Before deploy:
1. Create a D1 database named tarbiyah-visitors.
2. Put its database ID into wrangler.jsonc.
3. Run schema.sql against the remote database.
4. Deploy the whole project with Wrangler.

Do NOT deploy only the public folder; that would remove the server-side name gate.
