import * as vscode from 'vscode';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

/**
 * Common ports used by popular development servers
 * Ordered by priority (most common first)
 */
const COMMON_DEV_PORTS = [
    { port: 3000, name: 'Next.js / React / Node.js' },
    { port: 5173, name: 'Vite' },
    { port: 5500, name: 'Live Server' },
    { port: 8080, name: 'webpack-dev-server' },
    { port: 4200, name: 'Angular' },
    { port: 8000, name: 'Python / Django' },
    { port: 3001, name: 'Node.js (alt)' },
    { port: 5000, name: 'Flask / Create React App' },
    { port: 4000, name: 'Gatsby' },
    { port: 9000, name: 'PHP / Other' },
];

/**
 * Detects all listening ports on the local machine
 */
async function getListeningPorts(): Promise<number[]> {
    try {
        const platform = process.platform;
        let command: string;

        if (platform === 'win32') {
            // Windows: use netstat
            command = 'netstat -ano | findstr LISTENING';
        } else if (platform === 'darwin') {
            // macOS: use lsof
            command = 'lsof -iTCP -sTCP:LISTEN -n -P';
        } else {
            // Linux: use ss or netstat
            command = 'ss -tlnp 2>/dev/null || netstat -tlnp 2>/dev/null';
        }

        const { stdout } = await execAsync(command);
        const ports = new Set<number>();

        // Parse output to extract port numbers
        const lines = stdout.split('\n');

        for (const line of lines) {
            // Match port numbers in various formats
            // Windows: 0.0.0.0:3000, 127.0.0.1:3000, [::]:3000
            // Unix: *:3000, 127.0.0.1:3000, :::3000
            const portMatch = line.match(/:(\d+)\s/);

            if (portMatch) {
                const port = parseInt(portMatch[1], 10);
                if (port >= 1 && port <= 65535) {
                    ports.add(port);
                }
            }
        }

        return Array.from(ports).sort((a, b) => a - b);
    } catch (error) {
        console.error('Error detecting listening ports:', error);
        return [];
    }
}

/**
 * Filters listening ports to only include common development server ports
 */
function filterDevServerPorts(allPorts: number[]): number[] {
    const commonPortNumbers = COMMON_DEV_PORTS.map(p => p.port);
    return allPorts.filter(port => commonPortNumbers.includes(port));
}

/**
 * Attempts to auto-detect the port from running development servers
 */
export async function detectPortFromRunningServers(): Promise<number | null> {
    const config = vscode.workspace.getConfiguration('hostscan');
    const autoDetect = config.get<boolean>('autoDetectPort', true);

    if (!autoDetect) {
        return null;
    }

    const allPorts = await getListeningPorts();
    const devPorts = filterDevServerPorts(allPorts);

    if (devPorts.length === 0) {
        return null;
    }

    // If only one dev server port is running, auto-select it
    if (devPorts.length === 1) {
        return devPorts[0];
    }

    // Multiple dev servers running - let user choose
    return await promptForPortSelection(devPorts);
}

/**
 * Shows a quick pick menu for selecting from multiple detected ports
 */
async function promptForPortSelection(ports: number[]): Promise<number | null> {
    const items = ports.map(port => {
        const portInfo = COMMON_DEV_PORTS.find(p => p.port === port);
        return {
            label: `Port ${port}`,
            description: portInfo ? portInfo.name : 'Development Server',
            port: port
        };
    });

    // Add manual entry option
    items.push({
        label: '$(edit) Enter manually',
        description: 'Type a custom port number',
        port: -1
    });

    const selected = await vscode.window.showQuickPick(items, {
        placeHolder: 'Multiple servers detected. Select a port:',
        ignoreFocusOut: true
    });

    if (!selected) {
        return null;
    }

    if (selected.port === -1) {
        return await promptForManualPort();
    }

    return selected.port;
}

/**
 * Prompts the user to manually enter a port number
 */
export async function promptForManualPort(): Promise<number | null> {
    const config = vscode.workspace.getConfiguration('hostscan');
    const defaultPort = config.get<number>('defaultPort', 3000);

    const input = await vscode.window.showInputBox({
        prompt: 'Enter the port number of your local server',
        placeHolder: `e.g., ${defaultPort}`,
        value: defaultPort.toString(),
        validateInput: (value) => {
            const port = parseInt(value, 10);
            if (isNaN(port) || port < 1 || port > 65535) {
                return 'Please enter a valid port number (1-65535)';
            }
            return null;
        }
    });

    if (!input) {
        return null;
    }

    return parseInt(input, 10);
}

/**
 * Gets the port to use for the QR code URL
 * Priority: Auto-detected > Manual input
 */
export async function getPort(): Promise<number | null> {
    // Try to auto-detect first
    const detectedPort = await detectPortFromRunningServers();

    if (detectedPort) {
        return detectedPort;
    }

    // No servers detected - show helpful message and prompt
    const allPorts = await getListeningPorts();

    if (allPorts.length === 0) {
        vscode.window.showWarningMessage(
            'HostScan: No local servers detected. Make sure your development server is running.'
        );
    } else {
        vscode.window.showInformationMessage(
            `HostScan: Found ${allPorts.length} listening port(s), but none are common dev servers.`
        );
    }

    // Fall back to manual input
    return await promptForManualPort();
}
