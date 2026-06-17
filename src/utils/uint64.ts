export function uint64ToBytesLE(value: bigint): Uint8Array {
    if (value < 0n) {
        throw new Error("uint64 cannot be negative");
    }

    const bytes = new Uint8Array(8);
    let temp = value;

    for (let i = 0; i < 8; i++) {
        bytes[i] = Number(temp & 0xffn);
        temp >>= 8n;
    }

    return bytes;
}

export function bytesToUint64LE(bytes: Uint8Array): bigint {
    if (bytes.length !== 8) {
        throw new Error("uint64 requires exactly 8 bytes");
    }

    let result = 0n;

    for (let i = 7; i >= 0; i--) {
        result = (result << 8n) + BigInt(bytes[i]);
    }

    return result;
}
