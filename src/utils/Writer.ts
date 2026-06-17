export class Writer {
    private chunks: Uint8Array[] = [];

    writeBytes(bytes: Uint8Array): void {
        this.chunks.push(bytes);
    }

    writeUint8(value: number): void {
        this.writeBytes(new Uint8Array([value & 0xff]));
    }

    writeUint16LE(value: number): void {
        this.writeBytes(
            new Uint8Array([
                value & 0xff,
                (value >> 8) & 0xff
            ])
        );
    }

    writeUint32LE(value: number): void {
        this.writeBytes(
            new Uint8Array([
                value & 0xff,
                (value >> 8) & 0xff,
                (value >> 16) & 0xff,
                (value >> 24) & 0xff
            ])
        );
    }

    writeUint64LE(value: bigint): void {
        if (value < 0n) {
            throw new Error("uint64 cannot be negative");
        }

        const bytes = new Uint8Array(8);
        let temp = value;

        for (let i = 0; i < 8; i++) {
            bytes[i] = Number(temp & 0xffn);
            temp >>= 8n;
        }

        this.writeBytes(bytes);
    }

    toBytes(): Uint8Array {
        const total = this.chunks.reduce((sum, c) => sum + c.length, 0);
        const result = new Uint8Array(total);

        let offset = 0;

        for (const chunk of this.chunks) {
            result.set(chunk, offset);
            offset += chunk.length;
        }

        return result;
    }

    get length(): number {
        return this.chunks.reduce((sum, c) => sum + c.length, 0);
    }
}
