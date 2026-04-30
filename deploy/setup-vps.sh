#!/usr/bin/env bash
#
# One-time VPS setup for Ubuntu 24.04.
# Run this on the VPS as root the first time.
#
# Usage (on VPS):
#   curl -fsSL https://raw.githubusercontent.com/Jerdyy/isr-thailand/main/deploy/setup-vps.sh | bash
# OR (after cloning):
#   bash deploy/setup-vps.sh

set -euo pipefail

REPO_URL="https://github.com/Jerdyy/isr-thailand.git"
APP_DIR="/var/www/isr-thailand"
NODE_MAJOR=20

echo "▶ Updating apt"
apt-get update -y

echo "▶ Installing prerequisites"
apt-get install -y curl ca-certificates gnupg git nginx ufw

echo "▶ Installing Node.js ${NODE_MAJOR}"
if ! command -v node >/dev/null 2>&1 || ! node --version | grep -q "v${NODE_MAJOR}"; then
  curl -fsSL https://deb.nodesource.com/setup_${NODE_MAJOR}.x | bash -
  apt-get install -y nodejs
fi
node --version
npm --version

echo "▶ Installing PM2 globally"
npm install -g pm2

echo "▶ Cloning / updating repo at ${APP_DIR}"
mkdir -p /var/www
if [ -d "${APP_DIR}/.git" ]; then
  cd "${APP_DIR}"
  git pull
else
  git clone "${REPO_URL}" "${APP_DIR}"
  cd "${APP_DIR}"
fi

echo "▶ Installing dependencies"
npm ci || npm install

echo "▶ Writing .env.local (Sanity project ID)"
cat > "${APP_DIR}/.env.local" <<EOF
NEXT_PUBLIC_SANITY_PROJECT_ID=o5j0cm9b
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-10-01
EOF

echo "▶ Building"
npm run build

echo "▶ Starting with PM2"
mkdir -p /var/log/pm2
pm2 delete isr-thailand 2>/dev/null || true
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd -u root --hp /root | tail -1 | bash || true

echo "▶ Configuring nginx"
cp "${APP_DIR}/deploy/nginx.conf" /etc/nginx/sites-available/isr-thailand
ln -sf /etc/nginx/sites-available/isr-thailand /etc/nginx/sites-enabled/isr-thailand
# Disable default site if it exists
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

echo "▶ Configuring firewall (allow SSH + HTTP/HTTPS)"
ufw allow OpenSSH || true
ufw allow 'Nginx Full' || true
echo "y" | ufw enable || true

echo
echo "✓ Setup complete."
echo "  Site: http://$(curl -s ifconfig.me)/"
echo "  Logs: pm2 logs isr-thailand"
echo "  Restart: pm2 restart isr-thailand"
