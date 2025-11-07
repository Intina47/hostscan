import * as os from 'os';

export interface NetworkInterface {
    name: string;
    address: string;
    family: string;
    internal: boolean;
}

/**
 * Checks if an IP address is a virtual/private network address
 * Filters out Docker, WSL, Hyper-V, VirtualBox, etc.
 */
function isVirtualOrPrivateIP(ip: string): boolean {
    // Filter out common virtual network ranges
    const parts = ip.split('.').map(Number);

    // Docker default: 172.17-31.x.x
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) {
        return true;
    }

    // Link-local: 169.254.x.x
    if (parts[0] === 169 && parts[1] === 254) {
        return true;
    }

    return false;
}

/**
 * Checks if interface name suggests it's virtual
 */
function isVirtualInterface(name: string): boolean {
    const lowerName = name.toLowerCase();
    const virtualKeywords = [
        'vethernet',        // Hyper-V
        'vmware',           // VMware
        'virtualbox',       // VirtualBox
        'vboxnet',          // VirtualBox
        'docker',           // Docker
        'wsl',              // WSL
        'hyper-v',          // Hyper-V
        'loopback',         // Loopback
        'tunnel',           // Tunnels
        'bridge',           // Bridges
        'tap',              // TAP adapters
        'tun'               // TUN adapters
    ];

    return virtualKeywords.some(keyword => lowerName.includes(keyword));
}

/**
 * Detects the primary local IPv4 address for network access
 * Prioritizes WiFi and Ethernet connections over other interfaces
 * Filters out virtual adapters (Docker, WSL, Hyper-V, etc.)
 */
export function detectLocalIP(): string | null {
    const interfaces = os.networkInterfaces();
    const candidates: NetworkInterface[] = [];

    // Collect all valid IPv4 addresses
    for (const [name, addresses] of Object.entries(interfaces)) {
        if (!addresses) continue;

        // Skip virtual interfaces
        if (isVirtualInterface(name)) {
            continue;
        }

        for (const addr of addresses) {
            // Filter: IPv4, not internal (not 127.x.x.x), and address exists
            if (addr.family === 'IPv4' && !addr.internal && addr.address) {
                // Skip virtual/private network IPs
                if (isVirtualOrPrivateIP(addr.address)) {
                    continue;
                }

                candidates.push({
                    name: name.toLowerCase(),
                    address: addr.address,
                    family: addr.family,
                    internal: addr.internal
                });
            }
        }
    }

    if (candidates.length === 0) {
        return null;
    }

    // Priority: WiFi > Ethernet > Others
    const wifiInterface = candidates.find(c =>
        c.name.includes('wi-fi') ||
        c.name.includes('wifi') ||
        c.name.includes('wlan') ||
        c.name.includes('wireless')
    );

    if (wifiInterface) {
        return wifiInterface.address;
    }

    const ethernetInterface = candidates.find(c =>
        c.name.includes('ethernet') ||
        c.name.includes('eth') ||
        c.name.includes('en0') ||
        c.name.includes('en1')
    );

    if (ethernetInterface) {
        return ethernetInterface.address;
    }

    // Return the first valid candidate if no priority match
    return candidates[0].address;
}

/**
 * Gets all available local IPv4 addresses
 */
export function getAllLocalIPs(): string[] {
    const interfaces = os.networkInterfaces();
    const addresses: string[] = [];

    for (const addresses_list of Object.values(interfaces)) {
        if (!addresses_list) continue;

        for (const addr of addresses_list) {
            if (addr.family === 'IPv4' && !addr.internal && addr.address) {
                addresses.push(addr.address);
            }
        }
    }

    return addresses;
}
