export function randomBytes(length: number): Uint8Array {
    const globalCrypto = globalThis.crypto;

    if (!globalCrypto?.getRandomValues) {
        throw new Error(
            "crypto.getRandomValues is not available. Please provide a secure random polyfill."
        );
    }

    const bytes = new Uint8Array(length);
    globalCrypto.getRandomValues(bytes);
    return bytes;
}
