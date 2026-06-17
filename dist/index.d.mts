declare enum NetworkType {
    MAINNET = 104,
    TESTNET = 152
}
type NetworkConfig = {
    type: NetworkType;
    name: "mainnet" | "testnet";
    epochAdjustment: number;
    currencyMosaicId: bigint;
    generationHashSeed: string;
};
declare const MAINNET: NetworkConfig;
declare const TESTNET: NetworkConfig;

declare class Address {
    readonly bytes: Uint8Array;
    readonly plain: string;
    private constructor();
    static fromPublicKey(publicKeyHex: string, networkType: NetworkType): Address;
    static fromPlain(address: string): Address;
    pretty(): string;
    networkType(): NetworkType;
    toString(): string;
}

declare class Account {
    readonly privateKey: string;
    readonly publicKey: string;
    readonly address: Address;
    readonly networkType: NetworkType;
    private constructor();
    static generate(networkType: NetworkType): Promise<Account>;
    static fromPrivateKey(privateKey: string, networkType: NetworkType): Promise<Account>;
}

type MosaicAmount = {
    mosaicId: bigint;
    amount: bigint;
};
declare function absoluteToRelative(amount: bigint, divisibility: number): string;
declare function relativeToAbsolute(amount: string | number, divisibility: number): bigint;

type FetchLike = typeof fetch;
type SymbolClientOptions = {
    nodeUrl: string;
    fetchImpl?: FetchLike;
};
type AccountInfoResponse = {
    account: {
        version: number;
        address: string;
        addressHeight: string;
        publicKey: string;
        publicKeyHeight: string;
        accountType: number;
        supplementalPublicKeys?: unknown;
        activityBuckets?: unknown[];
        mosaics: Array<{
            id: string;
            amount: string;
        }>;
        importance: string;
        importanceHeight: string;
    };
    id: string;
};
type TransactionSearchResponse = {
    data: unknown[];
    pagination: {
        pageNumber: number;
        pageSize: number;
        totalEntries: number;
        totalPages: number;
    };
};
declare class SymbolClient {
    readonly nodeUrl: string;
    private readonly fetchImpl;
    constructor(options: SymbolClientOptions);
    private request;
    getNodeInfo(): Promise<any>;
    getNetworkProperties(): Promise<any>;
    getAccountInfo(address: string | Address): Promise<AccountInfoResponse>;
    getMosaics(address: string | Address): Promise<Array<{
        id: string;
        amount: string;
    }>>;
    getTransactions(address: string | Address, pageSize?: number): Promise<TransactionSearchResponse>;
    announce(payload: string): Promise<{
        message: string;
    }>;
}

type ReceiveQrPayload = {
    type: "symbol-address";
    networkType: NetworkType;
    address: string;
    label?: string;
    message?: string;
    amount?: string;
    mosaicId?: string;
};
declare function createReceiveQrPayload(params: {
    address: string | Address;
    networkType: NetworkType;
    label?: string;
    message?: string;
    amount?: string;
    mosaicId?: bigint;
}): string;

declare function hexToBytes(hex: string): Uint8Array;
declare function bytesToHex(bytes: Uint8Array): string;
declare function isHex(value: string): boolean;

declare function concatBytes(...arrays: Uint8Array[]): Uint8Array;
declare function utf8ToBytes(value: string): Uint8Array;
declare function bytesToUtf8(bytes: Uint8Array): string;
declare function numberToUint8(value: number): Uint8Array;
declare function uint16ToBytesLE(value: number): Uint8Array;
declare function uint32ToBytesLE(value: number): Uint8Array;

declare function uint64ToBytesLE(value: bigint): Uint8Array;
declare function bytesToUint64LE(bytes: Uint8Array): bigint;

declare function createDeadline(epochAdjustment: number, hours?: number, nowMs?: number): bigint;

declare const TRANSACTION_HEADER_SIZE = 128;
declare const TRANSFER_TRANSACTION_BODY_SIZE = 32;
declare enum TransactionType {
    TRANSFER = 16724
}
declare enum TransactionVersion {
    TRANSFER = 1
}

/**
 * Symbol transaction signing rules:
 *
 * signingPayload = generationHashSeed + transactionBytes.slice(108)
 *
 * transactionHash = sha3_256(
 *   signature +
 *   signerPublicKey +
 *   generationHashSeed +
 *   transactionBytes.slice(108)
 * )
 *
 */

type SignedTransaction = {
    payload: string;
    hash: string;
    signerPublicKey: string;
    type: TransactionType;
    signature: string;
};

type TransferMosaic = {
    mosaicId: bigint;
    amount: bigint;
};
type CreateTransferTransactionParams = {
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
declare function createAndSignTransferTransaction(params: CreateTransferTransactionParams): Promise<SignedTransaction>;
type SerializeTransferTransactionParams = {
    signerPublicKey: string;
    networkType: number;
    recipientAddress: string | Address;
    mosaics: TransferMosaic[];
    message: string;
    messageMode?: "raw" | "plain";
    maxFee: bigint;
    deadline: bigint;
};
declare function serializeTransferTransaction(params: SerializeTransferTransactionParams): Uint8Array;
declare function utf8ToBytesWithPlainMessageMarker(message: string): Uint8Array;

export { Account, type AccountInfoResponse, Address, type CreateTransferTransactionParams, type FetchLike, MAINNET, type MosaicAmount, type NetworkConfig, NetworkType, type ReceiveQrPayload, type SerializeTransferTransactionParams, SymbolClient, type SymbolClientOptions, TESTNET, TRANSACTION_HEADER_SIZE, TRANSFER_TRANSACTION_BODY_SIZE, type TransactionSearchResponse, TransactionType, TransactionVersion, type TransferMosaic, absoluteToRelative, bytesToHex, bytesToUint64LE, bytesToUtf8, concatBytes, createAndSignTransferTransaction, createDeadline, createReceiveQrPayload, hexToBytes, isHex, numberToUint8, relativeToAbsolute, serializeTransferTransaction, uint16ToBytesLE, uint32ToBytesLE, uint64ToBytesLE, utf8ToBytes, utf8ToBytesWithPlainMessageMarker };
