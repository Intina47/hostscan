# HostScan Quick Start Guide

## Testing the Extension Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Compile TypeScript
```bash
npm run compile
```

### 3. Run the Extension
1. Open this project in VS Code
2. Press `F5` to open the Extension Development Host
3. In the new VS Code window, you'll see HostScan loaded

### 4. Test the Extension
1. Open any project folder in the Extension Development Host
2. Start a local development server (e.g., with Live Server extension)
3. Click the QR icon (📱) in the status bar (bottom right)
4. Enter your server's port number (e.g., 5500, 3000)
5. A QR code will appear - scan it with your mobile device!

## Development Workflow

### Watch Mode
Run TypeScript in watch mode for automatic compilation:
```bash
npm run watch
```

### Testing Changes
1. Make changes to TypeScript files
2. Recompile (or use watch mode)
3. Reload the Extension Development Host window (Ctrl+R / Cmd+R)
4. Test your changes

## Project Structure

```
hostscan/
├── src/
│   ├── extension.ts          # Main entry point
│   ├── network/
│   │   ├── ipDetector.ts     # IP address detection
│   │   └── portDetector.ts   # Port detection
│   ├── qr/
│   │   └── generator.ts      # QR code generation
│   └── ui/
│       └── webview.ts        # Webview panel UI
├── out/                      # Compiled JavaScript
├── media/                    # Extension assets
├── package.json             # Extension manifest
└── tsconfig.json            # TypeScript config
```

## Key Files

- **src/extension.ts**: Main activation logic and command registration
- **src/network/ipDetector.ts**: Detects local IPv4 address from network interfaces
- **src/network/portDetector.ts**: Handles port detection and user prompts
- **src/qr/generator.ts**: Generates QR codes using the qrcode library
- **src/ui/webview.ts**: Creates and manages the webview panel

## Configuration

Test different configurations in VS Code settings:

```json
{
  "hostscan.defaultPort": 3000,
  "hostscan.protocol": "http",
  "hostscan.customPath": "/",
  "hostscan.autoDetectPort": true
}
```

## Debugging

1. Set breakpoints in TypeScript files
2. Run "Run Extension" from the Debug panel (F5)
3. Trigger the extension command
4. Debug panel shows variables and call stack

## Common Issues

### Port Already in Use
If port 5500 is already in use, choose a different port when prompted.

### No Network Connection
HostScan requires a network connection. If you see "Could not detect local IP", check your WiFi/Ethernet connection.

### QR Code Not Generating
Check the Debug Console (Help > Toggle Developer Tools) for error messages.

## Publishing Preparation

Before publishing to the VS Code Marketplace:

1. **Update package.json**:
   - Set your publisher name
   - Update repository URLs
   - Add appropriate keywords

2. **Add Extension Icon**:
   - Create a 128x128 PNG icon
   - Save it as `media/icon.png`
   - Reference it in package.json: `"icon": "media/icon.png"`

3. **Test Thoroughly**:
   - Test on Windows, Mac, and Linux
   - Test with different port numbers
   - Test with no network connection
   - Test with multiple network interfaces

4. **Package Extension**:
   ```bash
   npm install -g vsce
   vsce package
   ```

5. **Publish**:
   ```bash
   vsce publish
   ```

## Need Help?

- Check the main [README.md](README.md) for full documentation
- Review the [CHANGELOG.md](CHANGELOG.md) for version history
- Open an issue on GitHub for bugs or feature requests

---

Happy coding! 🚀
