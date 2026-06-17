import { sha3_256 } from "@noble/hashes/sha3";
import { ripemd160 } from "@noble/hashes/ripemd160";
import { base32Decode, base32Encode } from "../utils/base32";
import { bytesToHex, hexToBytes } from "../utils/hex";
import { concatBytes } from "../utils/bytes";
import { NetworkType } from "./Network";

export class Address {
    readonly bytes: Uint8Array;
    readonly plain: string;

    private constructor(bytes: Uint8Array) {
        if (bytes.length !== 24) {
            throw new Error("Symbol address must be 24 bytes");
        }

        this.bytes = bytes;
        this.plain = base32Encode(bytes);
    }

    static fromPublicKey(publicKeyHex: string, networkType: NetworkType): Address {
        const publicKey = hexToBytes(publicKeyHex);

        if (publicKey.length !== 32) {
            throw new Error("Public key must be 32 bytes");
        }

        const publicKeyHash = ripemd160(sha3_256(publicKey));
        const versionPrefixedHash = concatBytes(
            new Uint8Array([networkType]),
            publicKeyHash
        );

        const checksum = sha3_256(versionPrefixedHash).slice(0, 3);
        const addressBytes = concatBytes(versionPrefixedHash, checksum);

        return new Address(addressBytes);
    }

    static fromPlain(address: string): Address {
        const clean = address.toUpperCase().replace(/-/g, "");
        const bytes = base32Decode(clean);

        if (bytes.length !== 24) {
            throw new Error("Invalid Symbol address length");
        }

        const body = bytes.slice(0, 21);
        const checksum = bytes.slice(21, 24);
        const expectedChecksum = sha3_256(body).slice(0, 3);

        if (bytesToHex(checksum) !== bytesToHex(expectedChecksum)) {
            throw new Error("Invalid Symbol address checksum");
        }

        return new Address(bytes);
    }

    pretty(): string {
        return this.plain.match(/.{1,6}/g)?.join("-") ?? this.plain;
    }

    networkType(): NetworkType {
        return this.bytes[0] as NetworkType;
    }

    toString(): string {
        return this.plain;
    }
}
