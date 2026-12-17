# Deploy Portfolio to EC2 (Ubuntu) — Step-by-Step

Your production build is ready and packaged. Follow these steps in order.

## What you already have (created for you)

| File | Purpose |
|---|---|
| `deploy/portfolio-dist.tar.gz` | Your built site (from `dist/`) — upload this |
| `deploy/portfolio.nginx.conf` | Nginx server config for port 80 |
| `deploy/deploy-ec2.sh` | One-shot script: installs Nginx, extracts site, starts server |

---

## Step 1 — Create the EC2 instance (skip if you already have one)

1. AWS Console → **EC2 → Instances → Launch instances**
2. Name: `portfolio` · OS image: **Ubuntu Server 24.04 LTS** (or 22.04 LTS), type **t2.micro / t3.micro** (free tier)
3. Key pair: **Create new key pair** → name it `portfolio-key`, type **RSA**, format **.pem** → download and save it safely
4. Firewall (Security Group) → for now just allow SSH (port 22). You'll add HTTP in Step 2.
5. Launch instance, wait until state = **Running**, and copy its **Public IPv4 address**

## Step 2 — Open port 80 in the Security Group

1. Select your instance → **Security** tab → click the Security Group link
2. **Edit inbound rules → Add rule:**
   - Type: **HTTP**, Protocol: TCP, Port: **80**, Source: **Anywhere (0.0.0.0/0)**
3. Save rules. *(Without this, the site is unreachable from the browser.)*

## Step 3 — Connect to the instance (from your Windows PC)

Open **PowerShell** and run (replace paths/IP with yours):

```powershell
ssh -i "C:\path\to\portfolio-key.pem" ubuntu@<YOUR_EC2_PUBLIC_IP>
```

> First connection will ask `Are you sure you want to continue connecting?` — type `yes`.
> If you get "permission denied / too open": in PowerShell run
> `icacls "C:\path\to\portfolio-key.pem" /inheritance:r /grant:r "$env:USERNAME:F"` then retry.

## Step 4 — Upload the deploy folder

Leave the SSH window open. Open a **second** PowerShell window and run:

```powershell
scp -i "C:\path\to\portfolio-key.pem" -r "D:\workspace\yuvi-workspace\Portfolio\deploy" ubuntu@<YOUR_EC2_PUBLIC_IP>:~
```

This uploads the tarball, nginx config, and deploy script into your home folder on EC2.

## Step 5 — Run the deploy script (in the SSH window)

```bash
cd ~/deploy
chmod +x deploy-ec2.sh
./deploy-ec2.sh
```

The script installs Nginx, extracts your site to `/var/www/portfolio`, installs the
config, tests it, and restarts Nginx. It prints your site URL at the end.

## Step 6 — Verify

Open in your browser:

```
http://<YOUR_EC2_PUBLIC_IP>
```

You should see your portfolio. (You can also check inside EC2: `curl -I http://localhost` should return `200 OK`.)

---

## Updating the site later (after you change design/content)

From your PC, rebuild + repackage + re-upload + redeploy:

```powershell
npm run build
```

```powershell
tar -czf deploy/portfolio-dist.tar.gz -C dist .
scp -i "C:\path\to\portfolio-key.pem" "D:\workspace\yuvi-workspace\Portfolio\deploy\portfolio-dist.tar.gz" ubuntu@<YOUR_EC2_PUBLIC_IP>:~/deploy/
```

Then in SSH:

```bash
cd ~/deploy && ./deploy-ec2.sh
```

## Troubleshooting

| Symptom | Fix |
|---|---|
| Browser times out | Security Group missing HTTP/80 rule (Step 2) — or instance stopped |
| "Welcome to nginx" page instead of portfolio | Stale default server block — the script removes it; re-run `./deploy-ec2.sh` |
| `502 Bad Gateway` | Run `sudo nginx -t` and `sudo systemctl status nginx` on EC2 |
| SSH "Permission denied (publickey)" | Wrong key path/user — user is `ubuntu` for Ubuntu images; check the .pem matches the instance's key pair |
| Site loads but unstyled | Hard-refresh (Ctrl+F5) — browser cached old assets |

## Optional next steps

- **Custom domain + HTTPS:** point your domain's A record to the EC2 Elastic IP, then run `sudo apt install certbot python3-certbot-nginx && sudo certbot --nginx` on EC2.
- **Elastic IP:** EC2 → Elastic IPs → Allocate → Associate with instance, so your public IP doesn't change on restart. Update `server_name` in the nginx config if you add a domain.
