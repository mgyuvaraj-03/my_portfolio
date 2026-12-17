#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# Deploy Yuva Raj portfolio to EC2 (Ubuntu) — run ON the instance as user `ubuntu`
# Prereq: a `portfolio-dist.tar.gz` next to this script (created locally), and
#         `portfolio.nginx.conf` next to this script.
#
# Usage:
#   chmod +x deploy-ec2.sh
#   ./deploy-ec2.sh
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ARCHIVE="$SCRIPT_DIR/portfolio-dist.tar.gz"
CONF_SRC="$SCRIPT_DIR/portfolio.nginx.conf"
APP_DIR="/var/www/portfolio"

echo "==> [1/5] Installing Nginx..."
sudo apt-get update -y
sudo apt-get install -y nginx

echo "==> [2/5] Preparing $APP_DIR ..."
sudo rm -rf "$APP_DIR"
sudo mkdir -p "$APP_DIR"

echo "==> [3/5] Extracting portfolio-dist.tar.gz ..."
if [[ ! -f "$ARCHIVE" ]]; then
  echo "ERROR: $ARCHIVE not found."
  echo "Create it locally from the project root:  tar -czf deploy/portfolio-dist.tar.gz -C dist ."
  exit 1
fi
sudo tar -xzf "$ARCHIVE" -C "$APP_DIR"

echo "==> [4/5] Installing Nginx config ..."
sudo cp "$CONF_SRC" /etc/nginx/sites-available/portfolio
sudo ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t

echo "==> [5/5] (Re)starting Nginx ..."
sudo systemctl restart nginx
sudo systemctl enable nginx

PUBLIC_IP="$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4 || echo '<your-ec2-public-ip>')"
echo ""
echo "✅ Portfolio deployed."
echo "   Open: http://$PUBLIC_IP"
echo "   (Make sure the EC2 Security Group allows inbound TCP port 80.)"
