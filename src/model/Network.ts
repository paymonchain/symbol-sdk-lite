export enum NetworkType {
    MAINNET = 0x68,
    TESTNET = 0x98
}

export type NetworkConfig = {
    type: NetworkType;
    name: "mainnet" | "testnet";
    epochAdjustment: number;
    currencyMosaicId: bigint;
    generationHashSeed: string;
};

export const MAINNET: NetworkConfig = {
    type: NetworkType.MAINNET,
    name: "mainnet",
    epochAdjustment: 1615853185,
    currencyMosaicId: 0x6BED913FA20223F8n,
    generationHashSeed: ""
};

export const TESTNET: NetworkConfig = {
    type: NetworkType.TESTNET,
    name: "testnet",

    /**
     * مقدار دقیق testnet ممکن است بسته به testnet فعلی تغییر کند.
     * بهتر است از REST node خوانده شود.
     */
    epochAdjustment: 0,

    currencyMosaicId: 0x72C0212E67A08BCEn,
    generationHashSeed: "96FAA65899ED0EF309D17D7456C052BB2D7618B239C03BEDDCCBDEC6D82CBC0F"
};
