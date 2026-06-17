import * as ed from "@noble/ed25519";
import { bytesToHex, hexToBytes, isHex } from "../utils/hex";
import { randomBytes } from "./random";

export type KeyPair = {
    privateKey: string;
    publicKey: string;
};

export async function createKeyPair(): Promise<KeyPair> {
    const privateKeyBytes = randomBytes(32);
    const publicKeyBytes = await ed.getPublicKey(privateKeyBytes);

    return {
        privateKey: bytesToHex(privateKeyBytes),
        publicKey: bytesToHex(publicKeyBytes)
    };
}

export async function keyPairFromPrivateKey(privateKeyHex: string): Promise<KeyPair> {
    const clean = privateKeyHex.replace(/^0x/, "").toUpperCase();

    if (clean.length !== 64 || !isHex(clean)) {
        throw new Error("Private key must be 32 bytes hex");
    }

    const privateKeyBytes = hexToBytes(clean);
    const publicKeyBytes = await ed.getPublicKey(privateKeyBytes);

    return {
        privateKey: clean,
        publicKey: bytesToHex(publicKeyBytes)
    };
}
