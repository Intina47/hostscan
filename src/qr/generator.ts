import * as QRCode from 'qrcode';

export interface QRCodeOptions {
    errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
    width?: number;
    margin?: number;
}

/**
 * Generates a QR code as a data URI from a URL
 * @param url The URL to encode in the QR code
 * @param options QR code generation options
 * @returns Promise resolving to a base64 data URI
 */
export async function generateQRCode(
    url: string,
    options: QRCodeOptions = {}
): Promise<string> {
    const defaultOptions = {
        errorCorrectionLevel: 'M' as const,
        width: 400,
        margin: 2,
        ...options
    };

    try {
        const dataUrl = await QRCode.toDataURL(url, defaultOptions);
        return dataUrl;
    } catch (error) {
        throw new Error(`Failed to generate QR code: ${error}`);
    }
}

/**
 * Builds a complete URL from components
 */
export function buildURL(
    protocol: string,
    ip: string,
    port: number,
    path: string = '/'
): string {
    // Ensure path starts with /
    if (!path.startsWith('/')) {
        path = '/' + path;
    }

    return `${protocol}://${ip}:${port}${path}`;
}
