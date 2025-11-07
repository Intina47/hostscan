import * as vscode from 'vscode';
import { detectLocalIP } from './network/ipDetector';
import { getPort } from './network/portDetector';
import { generateQRCode, buildURL } from './qr/generator';
import { QRCodePanel } from './ui/webview';

/**
 * Main activation function for the HostScan extension
 */
export function activate(context: vscode.ExtensionContext) {
    console.log('HostScan extension is now active');

    // Register the main command
    const generateQRCommand = vscode.commands.registerCommand(
        'hostscan.generateQR',
        async () => {
            await generateQRCodeCommand(context);
        }
    );

    context.subscriptions.push(generateQRCommand);

    // Create status bar item
    const statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Right,
        100
    );
    statusBarItem.text = '$(device-mobile) QR';
    statusBarItem.tooltip = 'Generate QR Code for Mobile Testing';
    statusBarItem.command = 'hostscan.generateQR';
    statusBarItem.show();

    context.subscriptions.push(statusBarItem);
}

/**
 * Handles the QR code generation command
 */
async function generateQRCodeCommand(context: vscode.ExtensionContext) {
    try {
        // Step 1: Detect local IP address
        const localIP = detectLocalIP();

        if (!localIP) {
            vscode.window.showErrorMessage(
                'HostScan: Could not detect local IP address. Please check your network connection.'
            );
            return;
        }

        // Step 2: Get port number
        const port = await getPort();

        if (!port) {
            // User cancelled port input
            return;
        }

        // Step 3: Get configuration
        const config = vscode.workspace.getConfiguration('hostscan');
        const protocol = config.get<string>('protocol', 'http');
        const customPath = config.get<string>('customPath', '/');

        // Step 4: Build URL
        const url = buildURL(protocol, localIP, port, customPath);

        // Step 5: Generate QR code
        vscode.window.withProgress(
            {
                location: vscode.ProgressLocation.Notification,
                title: 'Generating QR code...',
                cancellable: false
            },
            async () => {
                try {
                    const qrCodeDataUrl = await generateQRCode(url);

                    // Step 6: Show QR code in webview
                    QRCodePanel.createOrShow(
                        context.extensionUri,
                        qrCodeDataUrl,
                        url
                    );

                    vscode.window.showInformationMessage(
                        `HostScan: QR code generated for ${url}`
                    );
                } catch (error) {
                    throw error;
                }
            }
        );

    } catch (error) {
        vscode.window.showErrorMessage(
            `HostScan: Failed to generate QR code - ${error}`
        );
        console.error('HostScan error:', error);
    }
}

/**
 * Deactivation function
 */
export function deactivate() {
    console.log('HostScan extension is now deactivated');
}
