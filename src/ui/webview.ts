import * as vscode from 'vscode';

export class QRCodePanel {
    private static currentPanel: QRCodePanel | undefined;
    private readonly panel: vscode.WebviewPanel;
    private disposables: vscode.Disposable[] = [];

    private constructor(panel: vscode.WebviewPanel) {
        this.panel = panel;

        // Handle panel disposal
        this.panel.onDidDispose(() => this.dispose(), null, this.disposables);
    }

    /**
     * Creates or shows the QR code panel
     */
    public static createOrShow(
        extensionUri: vscode.Uri,
        qrCodeDataUrl: string,
        url: string
    ): QRCodePanel {
        const column = vscode.window.activeTextEditor
            ? vscode.window.activeTextEditor.viewColumn
            : undefined;

        // If we already have a panel, show it
        if (QRCodePanel.currentPanel) {
            QRCodePanel.currentPanel.panel.reveal(column);
            QRCodePanel.currentPanel.update(qrCodeDataUrl, url);
            return QRCodePanel.currentPanel;
        }

        // Otherwise, create a new panel
        const panel = vscode.window.createWebviewPanel(
            'hostscanQR',
            'Mobile QR Code',
            column || vscode.ViewColumn.Two,
            {
                enableScripts: true,
                localResourceRoots: [vscode.Uri.joinPath(extensionUri, 'media')]
            }
        );

        QRCodePanel.currentPanel = new QRCodePanel(panel);
        QRCodePanel.currentPanel.update(qrCodeDataUrl, url);

        return QRCodePanel.currentPanel;
    }

    /**
     * Updates the webview content with a new QR code
     */
    public update(qrCodeDataUrl: string, url: string): void {
        this.panel.webview.html = this.getWebviewContent(qrCodeDataUrl, url);
    }

    /**
     * Disposes the panel
     */
    public dispose(): void {
        QRCodePanel.currentPanel = undefined;

        this.panel.dispose();

        while (this.disposables.length) {
            const disposable = this.disposables.pop();
            if (disposable) {
                disposable.dispose();
            }
        }
    }

    /**
     * Generates the HTML content for the webview
     */
    private getWebviewContent(qrCodeDataUrl: string, url: string): string {
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mobile QR Code</title>
    <style>
        body {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            font-family: var(--vscode-font-family);
            background-color: var(--vscode-editor-background);
            color: var(--vscode-editor-foreground);
        }

        .container {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
            max-width: 500px;
        }

        .qr-code {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .qr-code img {
            display: block;
            width: 100%;
            height: auto;
            max-width: 400px;
        }

        .url-display {
            background-color: var(--vscode-input-background);
            border: 1px solid var(--vscode-input-border);
            padding: 12px 16px;
            border-radius: 4px;
            width: 100%;
            box-sizing: border-box;
            text-align: center;
            word-break: break-all;
            font-family: var(--vscode-editor-font-family);
            font-size: 14px;
        }

        .button-group {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            justify-content: center;
        }

        button {
            background-color: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            font-family: var(--vscode-font-family);
            transition: background-color 0.2s;
        }

        button:hover {
            background-color: var(--vscode-button-hoverBackground);
        }

        button:active {
            opacity: 0.8;
        }

        .instructions {
            text-align: center;
            opacity: 0.8;
            font-size: 14px;
            max-width: 400px;
            line-height: 1.5;
        }

        .title {
            font-size: 24px;
            font-weight: 600;
            margin: 0;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1 class="title">Scan to Test on Mobile</h1>

        <div class="qr-code">
            <img src="${qrCodeDataUrl}" alt="QR Code" />
        </div>

        <div class="url-display" id="urlDisplay">${url}</div>

        <div class="button-group">
            <button onclick="copyUrl()">Copy URL</button>
            <button onclick="refresh()">Refresh</button>
        </div>

        <p class="instructions">
            Open your phone's camera app and point it at the QR code to open this page on your mobile device.
            Make sure your phone is connected to the same network.
        </p>
    </div>

    <script>
        const vscode = acquireVsCodeApi();

        function copyUrl() {
            const url = document.getElementById('urlDisplay').textContent;
            navigator.clipboard.writeText(url).then(() => {
                // Visual feedback
                const btn = event.target;
                const originalText = btn.textContent;
                btn.textContent = 'Copied!';
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 2000);
            });
        }

        function refresh() {
            vscode.postMessage({ command: 'refresh' });
        }
    </script>
</body>
</html>`;
    }
}
