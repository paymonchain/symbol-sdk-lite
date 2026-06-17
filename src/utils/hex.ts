export function hexToBytes(hex: string): Uint8Array {
    const clean = hex.toLowerCase().replace(/^0x/, "");

    if (clean.length % 2 !== 0) {
        throw new Error("Invalid hex string length");
    }

    const bytes = new Uint8Array(clean.length / 2);

    for (let i = 0; i < bytes.length; i++) {
        bytes[i] = Number.parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    }

    return bytes;
}

export function bytesToHex(bytes: Uint8Array): string {
    return Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase();
}

export function isHex(value: string): boolean {
    return /^[0-9a-fA-F]+$/.test(value);
}
