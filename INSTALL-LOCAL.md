# Installing HostScan Locally

The extension has been packaged as **hostscan-0.1.0.vsix**

## Method 1: Install via VS Code UI (Easiest)

1. Open VS Code
2. Go to Extensions panel (Ctrl+Shift+X / Cmd+Shift+X)
3. Click the "..." menu (three dots) at the top of the Extensions panel
4. Select "Install from VSIX..."
5. Navigate to: `C:\Users\mamba\hostscan\hostscan-0.1.0.vsix`
6. Click "Install"
7. Reload VS Code when prompted

## Method 2: Install via Command Line

```bash
code --install-extension hostscan-0.1.0.vsix
```

## Testing the Extension

### Step 1: Start a Local Server
Open any web project and start a development server. For example:

**Using Live Server Extension:**
- Right-click on `index.html`
- Select "Open with Live Server"
- Note the port (usually 5500)

**Using Python:**
```bash
python -m http.server 8000
```

**Using Node.js:**
```bash
npx http-server -p 3000
```

### Step 2: Generate QR Code
1. Look for the **QR icon (📱)** in the status bar (bottom right)
2. Click it
3. Enter your server's port number when prompted
4. A QR code will appear in a new panel

### Step 3: Test on Mobile
1. Make sure your phone is on the same WiFi network as your computer
2. Open your phone's camera app
3. Point it at the QR code
4. Tap the notification to open the website
5. Your localhost site should load on your phone!

## Verifying Installation

After installation, you should see:
- ✅ A QR icon (📱) in the status bar
- ✅ Command "HostScan: Generate Mobile QR Code" in Command Palette (Ctrl+Shift+P)
- ✅ HostScan settings in Settings > Extensions > HostScan

## Troubleshooting

### Extension Not Showing
- Reload VS Code window: Ctrl+Shift+P > "Reload Window"
- Check Extensions panel to verify HostScan is installed and enabled

### Can't Find QR Icon
- The QR icon appears in the status bar (bottom right corner)
- If hidden, try expanding the status bar by dragging

### Port Number Wrong
- You can change the default port in Settings:
  - Open Settings (Ctrl+,)
  - Search for "hostscan"
  - Set "Default Port" to your server's port

## Uninstalling

If you need to uninstall:
1. Go to Extensions panel
2. Find "HostScan - Mobile QR Testing"
3. Click the gear icon
4. Select "Uninstall"

## Next Steps

After testing, if you want to make changes:
1. Modify the source code in `src/`
2. Recompile: `npm run compile`
3. Repackage: `vsce package`
4. Reinstall the new .vsix file

---

**Quick Test Checklist:**
- [ ] Extension appears in Extensions list
- [ ] QR icon visible in status bar
- [ ] Click QR icon, enter port number
- [ ] QR code displays in webview
- [ ] Scan QR code with phone
- [ ] Website loads on phone
- [ ] Copy URL button works
- [ ] Refresh button works
