# Echo Setup — pupontech.com → GoToSocial

Private repo: contains `config.js` with a **live GoToSocial access token — do not make public**.

## What this is
[Echo](https://github.com/rknightuk/echo) (rknightuk/echo) posting new RSS items from [pupontech.com/rss/](https://pupontech.com/rss/) to the GoToSocial instance at **polymaths.social**, account **ay@polymaths.social**, as public posts.

## Files of interest
- `config.js` — live config (secrets!). Copied from `config.example.js` and filled in.
- `.gitignore` — ignores `node_modules/`, `data/`, `scratch.txt`.

## Configuration (config.js)
- Service: `MASTODON` (GoToSocial implements the Mastodon API)
- `instance: 'https://polymaths.social'`, `accessToken: <token>`, `visibility: 'public'`
- Site entry: name `pupontech`, feed `https://pupontech.com/rss/`, uses the 10 most recent feed items, formats each post as title + ~280-char excerpt + link.

## How it works
- `node index.js` — checks the feed, posts any items not yet seen.
- State (seen item IDs) is stored in `data/pupontech.txt`.
- `node index.js init` — marks all current feed items as already-posted without posting anything. Run this first so you don't flood your timeline with old posts.
- Dry run / no-post check: run with `DRY=true` (`DRY=true node index.js`) to print what would be posted without posting.

## Scheduling
Cron, every 30 minutes:

```
*/30 * * * * cd /root/echo && node index.js >> /root/echo/cron.log 2>&1
```

Install with `crontab -e`. Node must be on PATH for cron or set explicitly (e.g. `/usr/bin/node`).

## Getting the access token (OAuth out-of-band flow)
1. Register an app:
   ```
   curl -X POST https://polymaths.social/api/v1/apps \
     -d client_name=echo -d redirect_uris=urn:ietf:wg:oauth:2.0:oob \
     -d scopes=read write
   ```
   Response gives `client_id` and `client_secret`.
2. Authorize in a browser:
   ```
   https://polymaths.social/oauth/authorize?client_id=<id>&redirect_uri=urn:ietf:wg:oauth:2.0:oob&scope=read+write&response_type=code
   ```
   Approve as @ay; the out-of-band flow displays a code instead of redirecting.
3. Exchange code for token:
   ```
   curl -X POST https://polymaths.social/oauth/token \
     -d grant_type=authorization_code -d code=<code> \
     -d client_id=<id> -d client_secret=<secret> \
     -d redirect_uri=urn:ietf:wg:oauth:2.0:oob
   ```
4. Put the returned `access_token` into `config.js`.

## Local run
```
npm install
node index.js init   # once
node index.js        # or via cron
```
