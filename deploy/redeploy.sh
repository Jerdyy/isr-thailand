#!/usr/bin/env bash
#
# Redeploy after pushing changes to GitHub.
# Run this on the VPS as root after `git push` from your laptop.

set -euo pipefail
cd /var/www/isr-thailand
echo "▶ Pulling latest"
git pull
echo "▶ Installing"
npm ci || npm install
echo "▶ Building"
npm run build
echo "▶ Restarting PM2"
pm2 restart isr-thailand
echo "✓ Redeployed."
