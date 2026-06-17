"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Account: () => Account,
  Address: () => Address,
  MAINNET: () => MAINNET,
  NetworkType: () => NetworkType,
  SymbolClient: () => SymbolClient,
  TESTNET: () => TESTNET,
  TRANSACTION_HEADER_SIZE: () => TRANSACTION_HEADER_SIZE,
  TRANSFER_TRANSACTION_BODY_SIZE: () => TRANSFER_TRANSACTION_BODY_SIZE,
  TransactionType: () => TransactionType,
  TransactionVersion: () => TransactionVersion,
  absoluteToRelative: () => absoluteToRelative,
  bytesToHex: () => bytesToHex,
  bytesToUint64LE: () => bytesToUint64LE,
  bytesToUtf8: () => bytesToUtf8,
  concatBytes: () => concatBytes,
  createAndSignTransferTransaction: () => createAndSignTransferTransaction,
  createDeadline: () => createDeadline,
  createReceiveQrPayload: () => createReceiveQrPayload,
  hexToBytes: () => hexToBytes,
  isHex: () => isHex,
  numberToUint8: () => numberToUint8,
  relativeToAbsolute: () => relativeToAbsolute,
  serializeTransferTransaction: () => serializeTransferTransaction,
  uint16ToBytesLE: () => uint16ToBytesLE,
  uint32ToBytesLE: () => uint32ToBytesLE,
  uint64ToBytesLE: () => uint64ToBytesLE,
  utf8ToBytes: () => utf8ToBytes,
  utf8ToBytesWithPlainMessageMarker: () => utf8ToBytesWithPlainMessageMarker
});
module.exports = __toCommonJS(index_exports);

// src/model/Network.ts
var NetworkType = /* @__PURE__ */ ((NetworkType2) => {
  NetworkType2[NetworkType2["MAINNET"] = 104] = "MAINNET";
  NetworkType2[NetworkType2["TESTNET"] = 152] = "TESTNET";
  return NetworkType2;
})(NetworkType || {});
var MAINNET = {
  type: 104 /* MAINNET */,
  name: "mainnet",
  epochAdjustment: 1615853185,
  currencyMosaicId: 0x6BED913FA20223F8n,
  generationHashSeed: ""
};
var TESTNET = {
  type: 152 /* TESTNET */,
  name: "testnet",
  /**
   * مقدار دقیق testnet ممکن است بسته به testnet فعلی تغییر کند.
   * بهتر است از REST node خوانده شود.
   */
  epochAdjustment: 0,
  currencyMosaicId: 0x72C0212E67A08BCEn,
  generationHashSeed: "96FAA65899ED0EF309D17D7456C052BB2D7618B239C03BEDDCCBDEC6D82CBC0F"
};

// src/model/Address.ts
var import_sha3 = require("@noble/hashes/sha3");
var import_ripemd160 = require("@noble/hashes/ripemd160");

// src/utils/base32.ts
var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function base32Encode(bytes) {
  let bits = 0;
  let value = 0;
  let output = "";
  for (const byte of bytes) {
    value = value << 8 | byte;
    bits += 8;
    while (bits >= 5) {
      output += ALPHABET[value >>> bits - 5 & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += ALPHABET[value << 5 - bits & 31];
  }
  return output;
}
function base32Decode(input) {
  const clean = input.toUpperCase().replace(/-/g, "").replace(/=/g, "");
  let bits = 0;
  let value = 0;
  const output = [];
  for (const char of clean) {
    const index = ALPHABET.indexOf(char);
    if (index === -1) {
      throw new Error(`Invalid base32 character: ${char}`);
    }
    value = value << 5 | index;
    bits += 5;
    if (bits >= 8) {
      output.push(value >>> bits - 8 & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(output);
}

// src/utils/hex.ts
function hexToBytes(hex) {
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
function bytesToHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}
function isHex(value) {
  return /^[0-9a-fA-F]+$/.test(value);
}

// src/utils/bytes.ts
function concatBytes(...arrays) {
  const totalLength = arrays.reduce((sum, arr) => sum + arr.length, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const arr of arrays) {
    result.set(arr, offset);
    offset += arr.length;
  }
  return result;
}
function utf8ToBytes(value) {
  return new TextEncoder().encode(value);
}
function bytesToUtf8(bytes) {
  return new TextDecoder().decode(bytes);
}
function numberToUint8(value) {
  return new Uint8Array([value & 255]);
}
function uint16ToBytesLE(value) {
  return new Uint8Array([
    value & 255,
    value >> 8 & 255
  ]);
}
function uint32ToBytesLE(value) {
  return new Uint8Array([
    value & 255,
    value >> 8 & 255,
    value >> 16 & 255,
    value >> 24 & 255
  ]);
}

// src/model/Address.ts
var Address = class _Address {
  constructor(bytes) {
    if (bytes.length !== 24) {
      throw new Error("Symbol address must be 24 bytes");
    }
    this.bytes = bytes;
    this.plain = base32Encode(bytes);
  }
  static fromPublicKey(publicKeyHex, networkType) {
    const publicKey = hexToBytes(publicKeyHex);
    if (publicKey.length !== 32) {
      throw new Error("Public key must be 32 bytes");
    }
    const publicKeyHash = (0, import_ripemd160.ripemd160)((0, import_sha3.sha3_256)(publicKey));
    const versionPrefixedHash = concatBytes(
      new Uint8Array([networkType]),
      publicKeyHash
    );
    const checksum = (0, import_sha3.sha3_256)(versionPrefixedHash).slice(0, 3);
    const addressBytes = concatBytes(versionPrefixedHash, checksum);
    return new _Address(addressBytes);
  }
  static fromPlain(address) {
    const clean = address.toUpperCase().replace(/-/g, "");
    const bytes = base32Decode(clean);
    if (bytes.length !== 24) {
      throw new Error("Invalid Symbol address length");
    }
    const body = bytes.slice(0, 21);
    const checksum = bytes.slice(21, 24);
    const expectedChecksum = (0, import_sha3.sha3_256)(body).slice(0, 3);
    if (bytesToHex(checksum) !== bytesToHex(expectedChecksum)) {
      throw new Error("Invalid Symbol address checksum");
    }
    return new _Address(bytes);
  }
  pretty() {
    return this.plain.match(/.{1,6}/g)?.join("-") ?? this.plain;
  }
  networkType() {
    return this.bytes[0];
  }
  toString() {
    return this.plain;
  }
};

// src/crypto/keys.ts
var ed = __toESM(require("@noble/ed25519"));

// src/crypto/random.ts
function randomBytes(length) {
  const globalCrypto = globalThis.crypto;
  if (!globalCrypto?.getRandomValues) {
    throw new Error(
      "crypto.getRandomValues is not available. Please provide a secure random polyfill."
    );
  }
  const bytes = new Uint8Array(length);
  globalCrypto.getRandomValues(bytes);
  return bytes;
}

// src/crypto/keys.ts
async function createKeyPair() {
  const privateKeyBytes = randomBytes(32);
  const publicKeyBytes = await ed.getPublicKey(privateKeyBytes);
  return {
    privateKey: bytesToHex(privateKeyBytes),
    publicKey: bytesToHex(publicKeyBytes)
  };
}
async function keyPairFromPrivateKey(privateKeyHex) {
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

// src/model/Account.ts
var Account = class _Account {
  constructor(params) {
    this.privateKey = params.privateKey;
    this.publicKey = params.publicKey;
    this.address = params.address;
    this.networkType = params.networkType;
  }
  static async generate(networkType) {
    const keyPair = await createKeyPair();
    const address = Address.fromPublicKey(keyPair.publicKey, networkType);
    return new _Account({
      privateKey: keyPair.privateKey,
      publicKey: keyPair.publicKey,
      address,
      networkType
    });
  }
  static async fromPrivateKey(privateKey, networkType) {
    const keyPair = await keyPairFromPrivateKey(privateKey);
    const address = Address.fromPublicKey(keyPair.publicKey, networkType);
    return new _Account({
      privateKey: keyPair.privateKey,
      publicKey: keyPair.publicKey,
      address,
      networkType
    });
  }
};

// src/model/Mosaic.ts
function absoluteToRelative(amount, divisibility) {
  const divisor = 10n ** BigInt(divisibility);
  const whole = amount / divisor;
  const fraction = amount % divisor;
  if (divisibility === 0) {
    return whole.toString();
  }
  return `${whole}.${fraction.toString().padStart(divisibility, "0")}`;
}
function relativeToAbsolute(amount, divisibility) {
  const value = String(amount);
  const [wholeRaw, fractionRaw = ""] = value.split(".");
  const whole = BigInt(wholeRaw || "0");
  const fractionPadded = fractionRaw.padEnd(divisibility, "0").slice(0, divisibility);
  return whole * 10n ** BigInt(divisibility) + BigInt(fractionPadded || "0");
}

// src/rest/SymbolClient.ts
var SymbolClient = class {
  constructor(options) {
    this.nodeUrl = options.nodeUrl.replace(/\/$/, "");
    this.fetchImpl = options.fetchImpl ?? fetch;
  }
  async request(path, init) {
    const response = await this.fetchImpl(`${this.nodeUrl}${path}`, {
      ...init,
      headers: {
        "content-type": "application/json",
        ...init?.headers ?? {}
      }
    });
    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new Error(`Symbol REST error ${response.status}: ${text}`);
    }
    return response.json();
  }
  async getNodeInfo() {
    return this.request("/node/info");
  }
  async getNetworkProperties() {
    return this.request("/network/properties");
  }
  async getAccountInfo(address) {
    const plain = typeof address === "string" ? address : address.plain;
    return this.request(`/accounts/${plain}`);
  }
  async getMosaics(address) {
    const info = await this.getAccountInfo(address);
    return info.account.mosaics;
  }
  async getTransactions(address, pageSize = 20) {
    const plain = typeof address === "string" ? address : address.plain;
    const query = new URLSearchParams({
      address: plain,
      pageSize: String(pageSize),
      order: "desc"
    });
    return this.request(
      `/transactions/confirmed?${query.toString()}`
    );
  }
  async announce(payload) {
    return this.request("/transactions", {
      method: "PUT",
      body: JSON.stringify({ payload })
    });
  }
};

// src/qr/symbolQr.ts
function createReceiveQrPayload(params) {
  const plainAddress = typeof params.address === "string" ? params.address : params.address.plain;
  const payload = {
    type: "symbol-address",
    networkType: params.networkType,
    address: plainAddress,
    label: params.label,
    message: params.message,
    amount: params.amount,
    mosaicId: params.mosaicId?.toString()
  };
  return JSON.stringify(payload);
}

// src/utils/uint64.ts
function uint64ToBytesLE(value) {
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
function bytesToUint64LE(bytes) {
  if (bytes.length !== 8) {
    throw new Error("uint64 requires exactly 8 bytes");
  }
  let result = 0n;
  for (let i = 7; i >= 0; i--) {
    result = (result << 8n) + BigInt(bytes[i]);
  }
  return result;
}

// src/tx/deadline.ts
function createDeadline(epochAdjustment, hours = 2, nowMs = Date.now()) {
  if (hours <= 0) {
    throw new Error("Deadline hours must be positive");
  }
  return BigInt(
    nowMs - epochAdjustment * 1e3 + hours * 60 * 60 * 1e3
  );
}

// src/tx/constants.ts
var TRANSACTION_HEADER_SIZE = 128;
var TRANSFER_TRANSACTION_BODY_SIZE = 32;
var TransactionType = /* @__PURE__ */ ((TransactionType2) => {
  TransactionType2[TransactionType2["TRANSFER"] = 16724] = "TRANSFER";
  return TransactionType2;
})(TransactionType || {});
var TransactionVersion = /* @__PURE__ */ ((TransactionVersion2) => {
  TransactionVersion2[TransactionVersion2["TRANSFER"] = 1] = "TRANSFER";
  return TransactionVersion2;
})(TransactionVersion || {});

// src/utils/Writer.ts
var Writer = class {
  constructor() {
    this.chunks = [];
  }
  writeBytes(bytes) {
    this.chunks.push(bytes);
  }
  writeUint8(value) {
    this.writeBytes(new Uint8Array([value & 255]));
  }
  writeUint16LE(value) {
    this.writeBytes(
      new Uint8Array([
        value & 255,
        value >> 8 & 255
      ])
    );
  }
  writeUint32LE(value) {
    this.writeBytes(
      new Uint8Array([
        value & 255,
        value >> 8 & 255,
        value >> 16 & 255,
        value >> 24 & 255
      ])
    );
  }
  writeUint64LE(value) {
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
  toBytes() {
    const total = this.chunks.reduce((sum, c) => sum + c.length, 0);
    const result = new Uint8Array(total);
    let offset = 0;
    for (const chunk of this.chunks) {
      result.set(chunk, offset);
      offset += chunk.length;
    }
    return result;
  }
  get length() {
    return this.chunks.reduce((sum, c) => sum + c.length, 0);
  }
};

// src/tx/sign.ts
var import_sha32 = require("@noble/hashes/sha3");
var import_tweetnacl = __toESM(require("tweetnacl"));
var TRANSACTION_DATA_BUFFER_START = 108;
var SIGNATURE_START = 8;
var SIGNATURE_END = 72;
var SIGNER_PUBLIC_KEY_START = 72;
var SIGNER_PUBLIC_KEY_END = 104;
function getTransactionDataBuffer(params) {
  const offset = params.signingPayloadOffset ?? TRANSACTION_DATA_BUFFER_START;
  return params.transactionBytes.slice(offset);
}
async function signTransaction(params) {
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
      `transactionBytes is too short. Expected at least ${TRANSACTION_DATA_BUFFER_START} bytes, got ${transactionBytes.length}`
    );
  }
  transactionBytes.set(publicKeyBytes, SIGNER_PUBLIC_KEY_START);
  const transactionDataBuffer = getTransactionDataBuffer({
    transactionBytes,
    type: params.type,
    signingPayloadOffset: params.signingPayloadOffset
  });
  const signingBytes = concatBytes(generationHashBytes, transactionDataBuffer);
  console.log(
    "TRANSACTION_DATA_BUFFER_OFFSET:",
    params.signingPayloadOffset ?? TRANSACTION_DATA_BUFFER_START
  );
  console.log(
    "TRANSACTION_DATA_BUFFER_HEX:",
    bytesToHex(transactionDataBuffer)
  );
  console.log("TRANSACTION_DATA_BUFFER_LENGTH:", transactionDataBuffer.length);
  console.log("SIGNING_INPUT_HEX:", bytesToHex(signingBytes));
  console.log("SIGNING_INPUT_LENGTH:", signingBytes.length);
  const keyPair = import_tweetnacl.default.sign.keyPair.fromSeed(privateKeyBytes);
  const derivedPublicKeyHex = bytesToHex(keyPair.publicKey).toUpperCase();
  const expectedPublicKeyHex = params.publicKey.toUpperCase();
  if (derivedPublicKeyHex !== expectedPublicKeyHex) {
    throw new Error(
      `publicKey does not match privateKey. Derived ${derivedPublicKeyHex}, got ${expectedPublicKeyHex}`
    );
  }
  const signatureBytes = import_tweetnacl.default.sign.detached(signingBytes, keyPair.secretKey);
  transactionBytes.set(signatureBytes, SIGNATURE_START);
  const hashBytes = createTransactionHash({
    transactionBytes,
    generationHashBytes,
    type: params.type,
    signingPayloadOffset: params.signingPayloadOffset
  });
  return {
    payload: bytesToHex(transactionBytes),
    hash: bytesToHex(hashBytes),
    signerPublicKey: expectedPublicKeyHex,
    type: params.type,
    signature: bytesToHex(signatureBytes)
  };
}
function createTransactionHash(params) {
  const signature = params.transactionBytes.slice(
    SIGNATURE_START,
    SIGNATURE_END
  );
  const signerPublicKey = params.transactionBytes.slice(
    SIGNER_PUBLIC_KEY_START,
    SIGNER_PUBLIC_KEY_END
  );
  const transactionDataBuffer = getTransactionDataBuffer({
    transactionBytes: params.transactionBytes,
    type: params.type,
    signingPayloadOffset: params.signingPayloadOffset
  });
  return (0, import_sha32.sha3_256)(
    concatBytes(
      signature,
      signerPublicKey,
      params.generationHashBytes,
      transactionDataBuffer
    )
  );
}

// src/tx/transfer.ts
async function createAndSignTransferTransaction(params) {
  const unsignedBytes = serializeTransferTransaction({
    signerPublicKey: params.account.publicKey,
    networkType: params.network.type,
    recipientAddress: params.recipientAddress,
    mosaics: params.mosaics ?? [],
    message: params.message ?? "",
    messageMode: params.messageMode ?? "raw",
    maxFee: params.maxFee ?? 100000n,
    deadline: params.deadline ?? createDeadline(
      params.network.epochAdjustment,
      params.deadlineHours ?? 2
    )
  });
  return signTransaction({
    unsignedTransactionBytes: unsignedBytes,
    privateKey: params.account.privateKey,
    publicKey: params.account.publicKey,
    generationHashSeed: params.network.generationHashSeed,
    type: 16724 /* TRANSFER */
  });
}
function serializeTransferTransaction(params) {
  const recipient = typeof params.recipientAddress === "string" ? Address.fromPlain(params.recipientAddress) : params.recipientAddress;
  const messageBytes = params.message ? params.messageMode === "plain" ? utf8ToBytesWithPlainMessageMarker(params.message) : utf8ToBytes(params.message) : new Uint8Array([]);
  const mosaics = [...params.mosaics].sort((a, b) => {
    if (a.mosaicId < b.mosaicId) return -1;
    if (a.mosaicId > b.mosaicId) return 1;
    return 0;
  });
  const size = TRANSACTION_HEADER_SIZE + TRANSFER_TRANSACTION_BODY_SIZE + mosaics.length * 16 + messageBytes.length;
  const writer = new Writer();
  writer.writeUint32LE(size);
  writer.writeUint32LE(0);
  writer.writeBytes(new Uint8Array(64));
  writer.writeBytes(hexToBytes(params.signerPublicKey));
  writer.writeUint32LE(0);
  writer.writeUint8(1 /* TRANSFER */);
  writer.writeUint8(params.networkType);
  writer.writeUint16LE(16724 /* TRANSFER */);
  writer.writeUint64LE(params.maxFee);
  writer.writeUint64LE(params.deadline);
  writer.writeBytes(recipient.bytes);
  writer.writeUint16LE(messageBytes.length);
  writer.writeUint8(mosaics.length);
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
function utf8ToBytesWithPlainMessageMarker(message) {
  const raw = utf8ToBytes(message);
  const result = new Uint8Array(raw.length + 1);
  result[0] = 0;
  result.set(raw, 1);
  return result;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Account,
  Address,
  MAINNET,
  NetworkType,
  SymbolClient,
  TESTNET,
  TRANSACTION_HEADER_SIZE,
  TRANSFER_TRANSACTION_BODY_SIZE,
  TransactionType,
  TransactionVersion,
  absoluteToRelative,
  bytesToHex,
  bytesToUint64LE,
  bytesToUtf8,
  concatBytes,
  createAndSignTransferTransaction,
  createDeadline,
  createReceiveQrPayload,
  hexToBytes,
  isHex,
  numberToUint8,
  relativeToAbsolute,
  serializeTransferTransaction,
  uint16ToBytesLE,
  uint32ToBytesLE,
  uint64ToBytesLE,
  utf8ToBytes,
  utf8ToBytesWithPlainMessageMarker
});
