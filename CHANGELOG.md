# Change Log

All notable changes to the "HostScan" extension will be documented in this file.

## [0.1.0] - 2024-11-07

### Added
- Initial release of HostScan
- One-click QR code generation for mobile testing
- **Automatic port detection** - Scans for running dev servers (Next.js, Vite, Live Server, etc.)
- **Smart IP detection** - Filters out virtual adapters (Docker, WSL, Hyper-V, VirtualBox)
- Multi-server support with quick pick menu
- Clean webview interface for QR code display
- Status bar button for quick access
- Configuration settings for default port, protocol, and custom paths
- Copy URL to clipboard functionality
- Refresh QR code functionality
- Cross-platform support (Windows, macOS, Linux)

### Features
- Automatic port scanning using netstat/lsof/ss
- Detects common dev server ports (3000, 5173, 5500, 8080, 4200, etc.)
- Smart IP detection (prioritizes WiFi > Ethernet, filters virtual adapters)
- Support for HTTP and HTTPS protocols
- Customizable URL paths
- User-friendly error messages
- Zero external dependencies (pure local network)

## [Unreleased]

### Planned
- QR code styling options
- Generation history
- Enhanced HTTPS support
- Port forwarding detection
- Custom domain support
