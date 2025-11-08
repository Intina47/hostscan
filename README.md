# HostScan 📱

**Test your localhost on real mobile devices in seconds—no typing, no hassle.**

Stop manually typing `http://192.168.1.68:3000` into your phone. Just click, scan, and test.

---

## 🎬 See It in Action

https://github.com/Intina47/hostscan/raw/main/media/hostScan.mp4

> **One click. One scan. Your localhost loads on mobile.** No typing IP addresses, no external services.

*Can't see the video? [Download it here](https://github.com/Intina47/hostscan/raw/main/media/hostScan.mp4)*

---

## 🚀 Quick Start (60 seconds)

### Step 1: Install HostScan
1. Open VS Code Extensions (Ctrl+Shift+X / Cmd+Shift+X)
2. Search for **"HostScan"**
3. Click **Install**

### Step 2: Configure Your Dev Server ⚠️ IMPORTANT

**Your server must accept network connections.** By default, most dev servers only work on localhost.

#### For Next.js, Remix, or Node.js:

**Edit your `package.json`:**
```json
{
  "scripts": {
    "dev": "next dev -H 0.0.0.0"
  }
}
```

Then run:
```bash
npm run dev
```

You should see:
```
✓ Local:    http://localhost:3000
✓ Network:  http://192.168.x.x:3000  👈 This line confirms it's working!
```

#### For Other Frameworks:

<details>
<summary><strong>Vite / React / Vue</strong></summary>

```json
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
    host: '0.0.0.0'
  }
}
```
</details>

<details>
<summary><strong>Live Server (VS Code Extension)</strong></summary>

1. Open Settings (Ctrl+,)
2. Search for "Live Server"
3. Enable **"Use Local Ip"**
4. Restart Live Server
</details>

<details>
<summary><strong>Python</strong></summary>

```bash
python -m http.server 8000 --bind 0.0.0.0
```
</details>

<details>
<summary><strong>Angular</strong></summary>

```bash
ng serve --host 0.0.0.0
```
</details>

<details>
<summary><strong>Create React App</strong></summary>

Create `.env` file:
```
HOST=0.0.0.0
```
</details>

### Step 3: Generate QR Code

1. **Click the 📱 icon** in the bottom-right status bar
2. **Scan the QR code** with your phone's camera
3. **Done!** Your site opens on your phone 🎉

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎯 **One-Click Generation** | Click the QR icon—that's it! |
| 🤖 **Auto Port Detection** | Automatically finds Next.js (3000), Vite (5173), Live Server (5500), and more |
| 🌐 **Smart IP Detection** | Filters out virtual adapters (Docker, WSL, Hyper-V) to find your real network IP |
| 🔄 **Multi-Server Support** | Running multiple servers? Choose from a quick-pick menu |
| 📋 **Copy URL** | One-click copy to clipboard |
| 🎨 **Clean Interface** | Beautiful, easy-to-scan QR codes |
| 🔒 **Privacy First** | 100% local network—no external services, no data sent anywhere |
| 🖥️ **Cross-Platform** | Works on Windows, macOS, and Linux |

---

## 🎯 Supported Frameworks

HostScan automatically detects these development servers:

| Framework | Default Port | Auto-Detected |
|-----------|--------------|---------------|
| Next.js / React / Node.js | 3000 | ✅ |
| Vite | 5173 | ✅ |
| Live Server | 5500 | ✅ |
| webpack-dev-server | 8080 | ✅ |
| Angular | 4200 | ✅ |
| Create React App | 3000 | ✅ |
| Python / Django | 8000 | ✅ |
| Flask | 5000 | ✅ |
| Gatsby | 4000 | ✅ |
| Custom Server | Any | ✅ |

---

## 📖 How to Use

### Basic Usage

1. Start your dev server: `npm run dev`
2. Click the **📱 QR icon** in VS Code's status bar
3. Scan the QR code with your phone
4. Your site loads instantly!

### Using Command Palette

1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type: **"HostScan: Generate Mobile QR Code"**
3. Press Enter

### Multiple Servers Running?

If you have multiple dev servers running (e.g., frontend on 3000, backend on 8000), HostScan will show you a menu:

```
Select a port:
  ▸ Port 3000 (Next.js / React / Node.js)
  ▸ Port 8000 (Python / Django)
  ▸ Enter manually
```

---

## ⚙️ Configuration

Customize HostScan in VS Code settings (Ctrl+,):

```json
{
  "hostscan.defaultPort": 3000,
  "hostscan.customPath": "/",
  "hostscan.protocol": "http",
  "hostscan.autoDetectPort": true
}
```

### Settings Reference

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `hostscan.defaultPort` | number | `3000` | Fallback port if auto-detection fails |
| `hostscan.customPath` | string | `"/"` | Append a path (e.g., `"/dashboard"`) |
| `hostscan.protocol` | string | `"http"` | Use `"http"` or `"https"` |
| `hostscan.autoDetectPort` | boolean | `true` | Enable automatic port detection |

---

## 🔧 Troubleshooting

### ❌ "Can't connect" or timeout on phone

**Problem:** Your dev server is only listening on localhost, not your network.

**Solution:** Configure your server to bind to `0.0.0.0` (see [Step 2](#step-2-configure-your-dev-server--important) above)

**How to verify:**
1. Open browser on your computer
2. Go to the URL from the QR code (e.g., `http://192.168.1.145:3000`)
3. If it doesn't work on your computer, it won't work on your phone

### ❌ Windows Firewall blocking connections

**Solution:**
1. When you start your server, Windows may show a firewall prompt
2. **Check "Private networks"**
3. Click "Allow access"

If you missed the prompt:
- Windows Security → Firewall → Allow an app → Find Node.js/Python → Enable Private

### ❌ QR code won't scan

**Solutions:**
- Ensure phone and computer are on the **same WiFi network**
- Increase screen brightness
- Try different distances from the screen
- Make sure your phone isn't on guest WiFi (guest networks often block device-to-device)

### ❌ Wrong IP address detected

**Solution:**
HostScan prioritizes WiFi > Ethernet and filters virtual adapters. If you need to use a specific network:
1. Disconnect from other networks
2. Or manually set the IP in the generated URL

### ❌ No servers detected

**Solution:**
Make sure your dev server is running before clicking the QR icon. HostScan scans for active servers.

---

## 💡 Pro Tips

### Tip 1: Save Your Server Config
Add the `--host 0.0.0.0` flag to your `package.json` so you never have to remember it:

```json
{
  "scripts": {
    "dev": "next dev -H 0.0.0.0",
    "start": "next start -H 0.0.0.0"
  }
}
```

### Tip 2: Test Responsive Design Instantly
Instead of resizing browser windows:
1. Generate QR code
2. Scan with phone AND tablet
3. See real-device rendering side-by-side

### Tip 3: Demo to Clients
Generate a QR code during client calls:
- They scan with their phone
- They see the live site on their device
- Make changes and have them refresh

### Tip 4: Custom Paths
Testing a specific page? Set a custom path:

```json
{
  "hostscan.customPath": "/dashboard/settings"
}
```

Now the QR code goes directly to that page!

---

## 🆚 Comparison with Alternatives

| Method | Setup Time | Typing Required | External Service | Works Offline |
|--------|------------|-----------------|------------------|---------------|
| **HostScan** | 5 seconds | None | No | ✅ |
| Manual typing | 1-2 min | Yes (error-prone) | No | ✅ |
| ngrok/Pinggy | 5+ min | Account setup | Yes | ❌ |
| Browser DevTools | N/A | N/A | No | ⚠️ (Emulation only) |

---

## 🎬 Common Workflows

### Workflow 1: Next.js Development
```bash
# 1. Start Next.js
npm run dev

# 2. Click 📱 in VS Code status bar
# 3. Scan QR code
# 4. Phone shows your app!
```

### Workflow 2: Testing Responsive Design
```bash
# 1. Make CSS changes
# 2. Save file (auto-reloads on phone via hot reload)
# 3. See changes instantly on real device
```

### Workflow 3: Multi-Device Testing
```bash
# 1. Generate QR code once
# 2. Scan with iPhone, Android, tablet
# 3. Test across all devices simultaneously
```

---

## 🔒 Privacy & Security

- **100% Local:** Everything runs on your local network
- **No External Services:** No data sent to third parties
- **No Tracking:** HostScan doesn't collect any data
- **No Account Required:** Works completely offline

---

## 🤔 FAQ

<details>
<summary><strong>Does this work with HTTPS?</strong></summary>

Yes! Set `"hostscan.protocol": "https"` in settings. Note: You'll need a valid SSL certificate configured on your dev server.
</details>

<details>
<summary><strong>Can I use this on a guest WiFi network?</strong></summary>

Usually not. Guest networks typically block device-to-device communication for security. Use your regular WiFi network.
</details>

<details>
<summary><strong>Will this work with Docker containers?</strong></summary>

Yes, but make sure your Docker container exposes ports and binds to `0.0.0.0`. Example:
```bash
docker run -p 3000:3000 your-image
```
And your app inside the container should listen on `0.0.0.0:3000`.
</details>

<details>
<summary><strong>Does this slow down my computer?</strong></summary>

No. HostScan only runs when you click the QR icon. It uses minimal resources (just scanning for ports).
</details>

<details>
<summary><strong>Can multiple people scan the same QR code?</strong></summary>

Yes! Everyone on the same WiFi network can scan and access your local server.
</details>

---

## 🛠️ How It Works (Technical)

1. **IP Detection:** Uses Node.js `os.networkInterfaces()` to enumerate network adapters, filters out virtual adapters (vEthernet, Docker, WSL), and prioritizes WiFi/Ethernet

2. **Port Scanning:** Executes `netstat` (Windows) or `lsof`/`ss` (Unix) to find listening ports, filters for common dev server ports (3000, 5173, 5500, etc.)

3. **QR Generation:** Uses the `qrcode` library to encode `http://<ip>:<port><path>` as a QR code image

4. **Display:** Shows QR code in a VS Code webview panel with copy/refresh functionality

---

## 📦 Requirements

- **VS Code:** 1.80.0 or higher
- **Network:** Both devices on same WiFi/LAN
- **Server:** Development server running and bound to `0.0.0.0`

---

## 🗺️ Roadmap

- [ ] QR code history (recent scans)
- [ ] Custom QR code colors/branding
- [ ] Share QR code as image file
- [ ] Multiple URL generation (frontend + backend)
- [ ] Integration with VS Code port forwarding

---

## 🤝 Contributing

Found a bug? Have a feature idea? We'd love your input!

- 🐛 [Report a bug](https://github.com/yourusername/hostscan/issues)
- 💡 [Request a feature](https://github.com/yourusername/hostscan/issues)
- 🔧 [Submit a PR](https://github.com/yourusername/hostscan/pulls)

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

---

## ⭐ Support the Project

If HostScan saves you time:
- ⭐ **Star the repo** on GitHub
- 📝 **Leave a review** on the VS Code Marketplace
- 🐦 **Share it** with your team
- ☕ **Buy us a coffee** (coming soon!)

---

## 📞 Support

Need help?
- 📖 Read the [Troubleshooting Guide](TROUBLESHOOTING.md)
- 💬 [Open an issue](https://github.com/yourusername/hostscan/issues)
- 📧 Email: support@hostscan.dev (coming soon)

---

<div align="center">

**Made with ❤️ for developers who ship quality mobile experiences**

*Stop typing IP addresses. Start shipping better mobile UX.*

[⬆ Back to top](#hostscan-)

</div>
