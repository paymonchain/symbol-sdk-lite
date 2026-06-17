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

import { sha3_256 } from "@noble/hashes/sha3";
import { concatBytes } from "../utils/bytes";
import { bytesToHex, hexToBytes } from "../utils/hex";
import { TransactionType } from "./constants";
import nacl from "tweetnacl";

export type SignTransactionParams = {
  unsignedTransactionBytes: Uint8Array;
  privateKey: string;
  publicKey: string;
  generationHashSeed: string;
  type: TransactionType;
  signingPayloadOffset?: number;
};

export type SignedTransaction = {
  payload: string;
  hash: string;
  signerPublicKey: string;
  type: TransactionType;
  signature: string;
};

const TRANSACTION_DATA_BUFFER_START = 108;
const SIGNATURE_START = 8;
const SIGNATURE_END = 72;

const SIGNER_PUBLIC_KEY_START = 72;
const SIGNER_PUBLIC_KEY_END = 104;

export function getTransactionDataBuffer(params: {
  transactionBytes: Uint8Array;
  type: TransactionType;
  signingPayloadOffset?: number;
}): Uint8Array {
  const offset = params.signingPayloadOffset ?? TRANSACTION_DATA_BUFFER_START;

  /**
   * برای تراکنش‌های معمولی:
   * offset = 108
   *
   * نکته:
   * offset = 128 فقط body بعد از maxFee/deadline را می‌دهد و برای signTransaction رسمی کافی نیست.
   */
  return params.transactionBytes.slice(offset);
}
export async function signTransaction(
  params: SignTransactionParams,
): Promise<SignedTransaction> {
  const generationHashBytes = hexToBytes(params.generationHashSeed);
  const privateKeyBytes = hexToBytes(params.privateKey);
  const publicKeyBytes = hexToBytes(params.publicKey);
  const transactionBytes = params.unsignedTransactionBytes.slice();

  if (privateKeyBytes.length !== 32) {
    throw new Error("generationHashSeed must be 32 bytes hex");
  }

  if (publicKeyBytes.length !== 32) {
    throw new Error("privateKey must be 32 bytes hex");
  }

  if (generationHashBytes.length !== 32) {
    throw new Error("generationHashSeed must be 32 bytes hex");
  }

  if (transactionBytes.length < TRANSACTION_DATA_BUFFER_START) {
    throw new Error(
      `transactionBytes is too short. Expected at least ${TRANSACTION_DATA_BUFFER_START} bytes, got ${transactionBytes.length}`,
    );
  }

  transactionBytes.set(publicKeyBytes, SIGNER_PUBLIC_KEY_START);

  const transactionDataBuffer = getTransactionDataBuffer({
    transactionBytes,
    type: params.type,
    signingPayloadOffset: params.signingPayloadOffset,
  });

  const signingBytes = concatBytes(generationHashBytes, transactionDataBuffer);

  console.log(
    "TRANSACTION_DATA_BUFFER_OFFSET:",
    params.signingPayloadOffset ?? TRANSACTION_DATA_BUFFER_START,
  );
  console.log(
    "TRANSACTION_DATA_BUFFER_HEX:",
    bytesToHex(transactionDataBuffer),
  );
  console.log("TRANSACTION_DATA_BUFFER_LENGTH:", transactionDataBuffer.length);
  console.log("SIGNING_INPUT_HEX:", bytesToHex(signingBytes));
  console.log("SIGNING_INPUT_LENGTH:", signingBytes.length);

  const keyPair = nacl.sign.keyPair.fromSeed(privateKeyBytes);

  const derivedPublicKeyHex = bytesToHex(keyPair.publicKey).toUpperCase();
  const expectedPublicKeyHex = params.publicKey.toUpperCase();

  if (derivedPublicKeyHex !== expectedPublicKeyHex) {
    throw new Error(
      `publicKey does not match privateKey. Derived ${derivedPublicKeyHex}, got ${expectedPublicKeyHex}`,
    );
  }

  const signatureBytes = nacl.sign.detached(signingBytes, keyPair.secretKey);
  transactionBytes.set(signatureBytes, SIGNATURE_START);

  const hashBytes = createTransactionHash({
    transactionBytes,
    generationHashBytes,
    type: params.type,
    signingPayloadOffset: params.signingPayloadOffset,
  });

  return {
    payload: bytesToHex(transactionBytes),
    hash: bytesToHex(hashBytes),
    signerPublicKey: expectedPublicKeyHex,
    type: params.type,
    signature: bytesToHex(signatureBytes),
  };
}

export function createTransactionHash(params: {
  transactionBytes: Uint8Array;
  generationHashBytes: Uint8Array;
  type: TransactionType;
  signingPayloadOffset?: number;
}): Uint8Array {
  const signature = params.transactionBytes.slice(
    SIGNATURE_START,
    SIGNATURE_END,
  );
  const signerPublicKey = params.transactionBytes.slice(
    SIGNER_PUBLIC_KEY_START,
    SIGNER_PUBLIC_KEY_END,
  );

  /**
   * نکته مهم:
   * SDK رسمی اینجا body از 128 نمی‌گیرد.
   * از transactionDataBuffer می‌گیرد که برای تراکنش معمولی از 108 شروع می‌شود.
   */
  const transactionDataBuffer = getTransactionDataBuffer({
    transactionBytes: params.transactionBytes,
    type: params.type,
    signingPayloadOffset: params.signingPayloadOffset,
  });

  return sha3_256(
    concatBytes(
      signature,
      signerPublicKey,
      params.generationHashBytes,
      transactionDataBuffer,
    ),
  );
}
