# Troubleshooting: Can't Connect from Mobile Device

## Problem: QR Code Scans but Browser Can't Connect

If your phone's browser opens but shows "Can't connect" or times out, your development server is likely **only listening on localhost** and not accepting network connections.

---

## Quick Fix: Configure Your Server

### Option 1: VS Code Live Server Extension

**If using Live Server:**

1. Open VS Code Settings (Ctrl+,)
2. Search for "Live Server"
3. Find "Live Server > Settings: Use Local Ip"
4. **Check the box** to enable it
5. **Restart Live Server**

**OR manually configure:**

Settings JSON:
```json
{
  "liveServer.settings.host": "0.0.0.0",
  "liveServer.settings.useLocalIp": true
}
```

### Option 2: Python HTTP Server

**DON'T use:**
```bash
python -m http.server 8000  # Only listens on localhost
```

**DO use:**
```bash
python -m http.server 8000 --bind 0.0.0.0  # Accepts network connections
```

### Option 3: Node.js / npm Servers

**Vite:**
```bash
# package.json
{
  "scripts": {
    "dev": "vite --host 0.0.0.0"
  }
}
```

Or in `vite.config.js`:
```js
export default {
  server: {
    host: '0.0.0.0',
    port: 5173
  }
}
```

**webpack-dev-server:**
```bash
webpack serve --host 0.0.0.0
```

Or in `webpack.config.js`:
```js
module.exports = {
  devServer: {
    host: '0.0.0.0',
    port: 8080
  }
}
```

**http-server:**
```bash
npx http-server -a 0.0.0.0 -p 8080
```

**React (Create React App):**
```bash
# In .env file
HOST=0.0.0.0
```

**Next.js:**
```bash
next dev -H 0.0.0.0
```

**Angular:**
```bash
ng serve --host 0.0.0.0
```

---

## Other Common Issues

### Issue 2: Windows Firewall Blocking

**Symptoms:** Connection times out, firewall popup appears

**Solution:**

1. When you start your server, Windows might show a firewall prompt
2. **Check "Private networks"** (your home WiFi)
3. Click "Allow access"

**If you missed the prompt:**

1. Open Windows Security
2. Go to Firewall & network protection
3. Click "Allow an app through firewall"
4. Find Node.js, Python, or your server
5. Check both "Private" and "Public" boxes
6. Click OK

### Issue 3: Not on Same WiFi Network

**Symptoms:** QR code works but connection fails

**Check:**
- Computer WiFi: Check your WiFi name
- Phone WiFi: Must be on **exact same network**
- Guest networks usually block device-to-device communication

**Solution:** Connect both to the same WiFi network (not guest network)

### Issue 4: VPN Running

**Symptoms:** Everything else works but can't connect

**Solution:** Temporarily disable VPN on your computer while testing

---

## Testing Your Server Configuration

### Step 1: Check What Your Server is Listening On

After starting your server, look at the output:

**❌ BAD (won't work on mobile):**
```
Server running at http://localhost:5500
Server running at http://127.0.0.1:5500
```

**✅ GOOD (will work on mobile):**
```
Server running at http://0.0.0.0:5500
Server running at http://192.168.1.68:5500
Network: http://192.168.1.68:5500
```

### Step 2: Test from Your Computer First

Before using your phone:

1. Get your IP address (what HostScan detected, e.g., 192.168.1.68)
2. Open a browser **on your computer**
3. Go to `http://192.168.1.68:5500` (your IP + port)
4. If it doesn't work on your computer, it won't work on your phone

**If this fails:**
- Your server isn't bound to 0.0.0.0
- Go back to "Configure Your Server" section

**If this works:**
- Try on your phone
- If still fails, check firewall

---

## Quick Diagnostic

Run this test:

```bash
# Find out what your server is listening on
netstat -an | grep LISTEN | grep <your-port>
```

**Example:**
```bash
netstat -an | grep LISTEN | grep 5500
```

**Good output:**
```
0.0.0.0:5500    # Listening on all interfaces ✅
```

**Bad output:**
```
127.0.0.1:5500  # Only listening on localhost ❌
```

---

## Still Not Working?

### Last Resort: Check Everything

1. ✅ Server is running
2. ✅ Server is bound to 0.0.0.0 (not localhost)
3. ✅ Both devices on same WiFi
4. ✅ Firewall allows the connection
5. ✅ No VPN running
6. ✅ Can access from computer browser using local IP

### Example Complete Setup

**Using Python HTTP Server:**

```bash
# 1. Navigate to your project
cd C:\Users\mamba\my-project

# 2. Start server on all interfaces
python -m http.server 5500 --bind 0.0.0.0

# 3. You should see:
# Serving HTTP on 0.0.0.0 port 5500 (http://0.0.0.0:5500/)

# 4. Test in computer browser:
# Go to http://192.168.1.68:5500 (use YOUR IP)

# 5. If that works, use HostScan to generate QR
# Click QR icon, enter 5500

# 6. Scan with phone - it should work!
```

---

## Pro Tip: Create a Quick Server Script

Save this as `start-server.bat`:

```bat
@echo off
echo Starting server on all network interfaces...
python -m http.server 5500 --bind 0.0.0.0
```

Double-click to start your server ready for mobile testing!

---

## Summary

**The #1 fix:** Make sure your server listens on `0.0.0.0` instead of `localhost`

**How to check:** Look at the server startup message - it should say `0.0.0.0` or your actual IP address

**Test first:** Try accessing from your computer's browser using your local IP before testing on phone
