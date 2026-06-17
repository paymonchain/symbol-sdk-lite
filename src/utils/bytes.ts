export function concatBytes(...arrays: Uint8Array[]): Uint8Array {
    const totalLength = arrays.reduce((sum, arr) => sum + arr.length, 0);
    const result = new Uint8Array(totalLength);

    let offset = 0;

    for (const arr of arrays) {
        result.set(arr, offset);
        offset += arr.length;
    }

    return result;
}

export function utf8ToBytes(value: string): Uint8Array {
    return new TextEncoder().encode(value);
}

export function bytesToUtf8(bytes: Uint8Array): string {
    return new TextDecoder().decode(bytes);
}

export function numberToUint8(value: number): Uint8Array {
    return new Uint8Array([value & 0xff]);
}

export function uint16ToBytesLE(value: number): Uint8Array {
    return new Uint8Array([
        value & 0xff,
        (value >> 8) & 0xff
    ]);
}

export function uint32ToBytesLE(value: number): Uint8Array {
    return new Uint8Array([
        value & 0xff,
        (value >> 8) & 0xff,
        (value >> 16) & 0xff,
        (value >> 24) & 0xff
    ]);
}
