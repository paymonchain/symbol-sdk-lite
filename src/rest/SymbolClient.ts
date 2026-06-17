import { Address } from "../model/Address";

export type FetchLike = typeof fetch;

export type SymbolClientOptions = {
    nodeUrl: string;
    fetchImpl?: FetchLike;
};

export type AccountInfoResponse = {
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

export type TransactionSearchResponse = {
    data: unknown[];
    pagination: {
        pageNumber: number;
        pageSize: number;
        totalEntries: number;
        totalPages: number;
    };
};

export class SymbolClient {
    readonly nodeUrl: string;
    private readonly fetchImpl: FetchLike;

    constructor(options: SymbolClientOptions) {
        this.nodeUrl = options.nodeUrl.replace(/\/$/, "");
        this.fetchImpl = options.fetchImpl ?? fetch;
    }

    private async request<T>(path: string, init?: RequestInit): Promise<T> {
        const response = await this.fetchImpl(`${this.nodeUrl}${path}`, {
            ...init,
            headers: {
                "content-type": "application/json",
                ...(init?.headers ?? {})
            }
        });

        if (!response.ok) {
            const text = await response.text().catch(() => "");
            throw new Error(`Symbol REST error ${response.status}: ${text}`);
        }

        return response.json() as Promise<T>;
    }

    async getNodeInfo(): Promise<any> {
        return this.request("/node/info");
    }

    async getNetworkProperties(): Promise<any> {
        return this.request("/network/properties");
    }

    async getAccountInfo(address: string | Address): Promise<AccountInfoResponse> {
        const plain = typeof address === "string" ? address : address.plain;
        return this.request<AccountInfoResponse>(`/accounts/${plain}`);
    }

    async getMosaics(address: string | Address): Promise<Array<{ id: string; amount: string }>> {
        const info = await this.getAccountInfo(address);
        return info.account.mosaics;
    }

    async getTransactions(address: string | Address, pageSize = 20): Promise<TransactionSearchResponse> {
        const plain = typeof address === "string" ? address : address.plain;

        const query = new URLSearchParams({
            address: plain,
            pageSize: String(pageSize),
            order: "desc"
        });

        return this.request<TransactionSearchResponse>(
            `/transactions/confirmed?${query.toString()}`
        );
    }

    async announce(payload: string): Promise<{ message: string }> {
        return this.request<{ message: string }>("/transactions", {
            method: "PUT",
            body: JSON.stringify({ payload })
        });
    }
}
