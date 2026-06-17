import { Address } from "../model/Address";
import { NetworkType } from "../model/Network";

export type ReceiveQrPayload = {
    type: "symbol-address";
    networkType: NetworkType;
    address: string;
    label?: string;
    message?: string;
    amount?: string;
    mosaicId?: string;
};

export function createReceiveQrPayload(params: {
    address: string | Address;
    networkType: NetworkType;
    label?: string;
    message?: string;
    amount?: string;
    mosaicId?: bigint;
}): string {
    const plainAddress =
        typeof params.address === "string" ? params.address : params.address.plain;

    const payload: ReceiveQrPayload = {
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
