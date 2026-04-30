# Deployment — Hostinger VPS

Stack: **Ubuntu 24.04 + Node 20 + PM2 + nginx**.

VPS: `72.61.123.135`
Repo: `https://github.com/Jerdyy/isr-thailand`

---

## First-time setup (one command)

After SSH key is configured on the VPS, run **on the VPS**:

```bash
curl -fsSL https://raw.githubusercontent.com/Jerdyy/isr-thailand/main/deploy/setup-vps.sh | bash
```

This installs Node 20, PM2, nginx, clones the repo, builds, starts the app, and configures nginx + UFW. End-to-end ~3 minutes.

---

## Redeploy after a code change

From your laptop:

```bash
git add . && git commit -m "your message" && git push
```

Then on the VPS:

```bash
bash /var/www/isr-thailand/deploy/redeploy.sh
```

Or as a one-liner from your laptop (after key auth set up):

```bash
ssh root@72.61.123.135 "bash /var/www/isr-thailand/deploy/redeploy.sh"
```

---

## Useful PM2 commands (on VPS)

```bash
pm2 status              # see if app is running
pm2 logs isr-thailand   # tail logs
pm2 restart isr-thailand
pm2 stop isr-thailand
pm2 monit               # live dashboard
```

---

## Adding a domain later

1. Point a domain (e.g. `new.isrthailand.com`) at `72.61.123.135` via your DNS provider's A record.
2. Edit `/etc/nginx/sites-available/isr-thailand` — change `server_name _;` to `server_name new.isrthailand.com;`.
3. Reload nginx: `nginx -t && systemctl reload nginx`.
4. Issue SSL: `apt install certbot python3-certbot-nginx -y && certbot --nginx -d new.isrthailand.com`.
5. **Important:** add `https://new.isrthailand.com/studio` to Sanity CORS at <https://www.sanity.io/manage>.

---

## Sanity CORS (do this after first deploy)

The embedded Sanity Studio at `/studio` won't load in the browser unless the domain is on Sanity's CORS allow-list:

1. Go to <https://www.sanity.io/manage> → ISR Thailand project → API → CORS Origins.
2. Add `http://72.61.123.135` (and later your real domain).
3. Tick **Allow credentials**.

---

## Troubleshooting

- **502 Bad Gateway** → app crashed; check `pm2 logs isr-thailand`.
- **Build OOM** → 1 GB VPS may need a swap file: `fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile`. Then `npm run build` again.
- **nginx test fails** → `nginx -t` shows the line; usually a typo in the config file.
