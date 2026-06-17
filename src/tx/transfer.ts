import { Account } from "../model/Account";
import { Address } from "../model/Address";
import { NetworkConfig } from "../model/Network";
import { hexToBytes, bytesToHex } from "../utils/hex";
import { utf8ToBytes } from "../utils/bytes";
import { Writer } from "../utils/Writer";
import {
    TRANSACTION_HEADER_SIZE,
    TRANSFER_TRANSACTION_BODY_SIZE,
    TransactionType,
    TransactionVersion
} from "./constants";
import { createDeadline } from "./deadline";
import {SignedTransaction, signTransaction} from "./sign";

export type TransferMosaic = {
    mosaicId: bigint;
    amount: bigint;
};

export type CreateTransferTransactionParams = {
    account: Account;
    network: NetworkConfig;
    recipientAddress: string | Address;
    mosaics?: TransferMosaic[];
    message?: string;
    messageMode?: "raw" | "plain";
    maxFee?: bigint;
    deadline?: bigint;
    deadlineHours?: number;
};



export async function createAndSignTransferTransaction(
    params: CreateTransferTransactionParams
): Promise<SignedTransaction> {
    const unsignedBytes = serializeTransferTransaction({
        signerPublicKey: params.account.publicKey,
        networkType: params.network.type,
        recipientAddress: params.recipientAddress,
        mosaics: params.mosaics ?? [],
        message: params.message ?? "",
        messageMode: params.messageMode ?? "raw",
        maxFee: params.maxFee ?? 100000n,
        deadline:
            params.deadline ??
            createDeadline(
                params.network.epochAdjustment,
                params.deadlineHours ?? 2
            )
    });

    return signTransaction({
        unsignedTransactionBytes: unsignedBytes,
        privateKey: params.account.privateKey,
        publicKey: params.account.publicKey,
        generationHashSeed: params.network.generationHashSeed,
        type: TransactionType.TRANSFER
    });
}

export type SerializeTransferTransactionParams = {
    signerPublicKey: string;
    networkType: number;
    recipientAddress: string | Address;
    mosaics: TransferMosaic[];
    message: string;
    messageMode?: "raw" | "plain";
    maxFee: bigint;
    deadline: bigint;
};


export function serializeTransferTransaction(
    params: SerializeTransferTransactionParams,
): Uint8Array {
    const recipient =
        typeof params.recipientAddress === "string"
            ? Address.fromPlain(params.recipientAddress)
            : params.recipientAddress;

    const messageBytes = params.message
        ? params.messageMode === "plain"
            ? utf8ToBytesWithPlainMessageMarker(params.message)
            : utf8ToBytes(params.message)
        : new Uint8Array([]);


    const mosaics = [...params.mosaics].sort((a, b) => {
        if (a.mosaicId < b.mosaicId) return -1;
        if (a.mosaicId > b.mosaicId) return 1;
        return 0;
    });

    const size =
        TRANSACTION_HEADER_SIZE +
        TRANSFER_TRANSACTION_BODY_SIZE +
        mosaics.length * 16 +
        messageBytes.length;

    const writer = new Writer();

    writer.writeUint32LE(size);

    /**
     * verifiableEntityHeaderReserved_1
     */
    writer.writeUint32LE(0);

    /**
     * signature placeholder
     */
    writer.writeBytes(new Uint8Array(64));

    /**
     * signer public key
     */
    writer.writeBytes(hexToBytes(params.signerPublicKey));

    /**
     * entityBodyReserved_1
     */
    writer.writeUint32LE(0);

    /**
     * version, network, type
     */
    writer.writeUint8(TransactionVersion.TRANSFER);
    writer.writeUint8(params.networkType);
    writer.writeUint16LE(TransactionType.TRANSFER);

    writer.writeUint64LE(params.maxFee);
    writer.writeUint64LE(params.deadline);

    /**
     * Transfer body
     */
    writer.writeBytes(recipient.bytes);
    writer.writeUint16LE(messageBytes.length);
    writer.writeUint8(mosaics.length);

    /**
     * reserved fields
     */
    writer.writeUint8(0);
    writer.writeUint32LE(0);

    for (const mosaic of mosaics) {
        writer.writeUint64LE(mosaic.mosaicId);
        writer.writeUint64LE(mosaic.amount);
    }

    writer.writeBytes(messageBytes);

    const bytes = writer.toBytes();

    if (bytes.length !== size) {
        throw new Error(`Serialized size mismatch: expected ${size}, got ${bytes.length}`);
    }

    return bytes;
}

export function utf8ToBytesWithPlainMessageMarker(message: string): Uint8Array {
    const raw = utf8ToBytes(message);

    const result = new Uint8Array(raw.length + 1);
    result[0] = 0x00; // plain message marker
    result.set(raw, 1);

    return result;
}
