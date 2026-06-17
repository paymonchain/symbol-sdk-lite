export const TRANSACTION_HEADER_SIZE = 128;
export const TRANSFER_TRANSACTION_BODY_SIZE = 32;

export enum TransactionType {
    TRANSFER = 0x4154
}

export enum TransactionVersion {
    TRANSFER = 1
}

// Header = 4 + 4 + 64 + 32 + 4 + 1 + 1 + 2 + 8 + 8 = 128?

// size 4
// reserved 4
// signature 64
// signerPublicKey 32
// reserved 4
// version 1
// network 1
// type 2
// maxFee 8
// deadline 8
//              = 128 bytes
