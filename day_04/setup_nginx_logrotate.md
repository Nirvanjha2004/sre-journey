Bhai, ye raha complete workflow — **Nginx Reverse Proxy + Logrotate**, step by step.

## **1. Install Nginx**

```
sudo apt update
sudo apt install nginx -y
sudo systemctl enable --now nginx
```

- Nginx install aur start hoga.
- `enable` → boot par automatically start.

## **2. Create Nginx configuration**

```
sudo vim /etc/nginx/sites-available/health-app
```

Add:

```
server {
    listen 80 default_server;
    server_name localhost;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Purpose:** Nginx port 80 par requests receive karega aur Express port 3000 par forward karega.

## **3. Enable the configuration**

```
sudo ln -s /etc/nginx/sites-available/health-app /etc/nginx/sites-enabled/
```

- `sites-available` → Configurations stored.
- `sites-enabled` → Active configurations.
- `ln -s` → Shortcut/symbolic link create karta hai.

## **4. Make health-app the default server**

Agar default config bhi port 80 par `default_server` hai, toh uska `default_server` flag remove karo.

Health-app mein:

```
listen 80 default_server;
```

## **5. Test and reload Nginx**

```
sudo nginx -t
sudo systemctl reload nginx
```

- `nginx -t` → Configuration validate.
- `reload` → New configuration apply.

## **6. Test reverse proxy**

```
# Direct Express test
curl http://localhost:3000/health

# Through Nginx
curl http://localhost/health
```

Expected response:

```
{
    "status": "healthy",
    "uptime": 123.45
}
```

## **7. Check Nginx logs**

```
# Access logs
sudo tail -f /var/log/nginx/access.log

# Error logs
sudo tail -f /var/log/nginx/error.log
```

- Access log → Incoming requests.
- Error log → Nginx errors.

## **8. Configure logrotate**

Ubuntu mein Nginx ka config usually already available hota hai:

```
cat /etc/logrotate.d/nginx
```

Important settings:

| Directive                  | Purpose                       |
| -------------------------- | ----------------------------- |
| `daily`                    | Daily rotation                |
| `rotate 14`                | 14 old logs retain            |
| `compress`                 | Old logs compress             |
| `delaycompress`            | Compression next rotation par |
| `missingok`                | Missing file par error nahi   |
| `notifempty`               | Empty logs skip               |
| `create 0640 www-data adm` | New log file create           |

## **9. Test logrotate**

```
# Dry run (no actual changes)
sudo logrotate -d /etc/logrotate.d/nginx

# Force actual rotation
sudo logrotate -f /etc/logrotate.d/nginx
```

`-d` → Debug/dry run.

`-f` → Force rotation.

## **Final architecture**

**Client**

HTTP request

**Nginx — Port 80**

Reverse proxy + access/error logs

**Express — Port 3000**

Health API

**Logrotate**

Rotates, compresses and retains Nginx logs.

**SRE concepts covered:** Reverse Proxy, Linux services, systemd, HTTP routing, access/error logs, log rotation and disk management.
