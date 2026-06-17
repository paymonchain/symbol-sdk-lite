import { Address } from "./Address";
import { NetworkType } from "./Network";
import { createKeyPair, keyPairFromPrivateKey } from "../crypto/keys";

export class Account {
    readonly privateKey: string;
    readonly publicKey: string;
    readonly address: Address;
    readonly networkType: NetworkType;

    private constructor(params: {
        privateKey: string;
        publicKey: string;
        address: Address;
        networkType: NetworkType;
    }) {
        this.privateKey = params.privateKey;
        this.publicKey = params.publicKey;
        this.address = params.address;
        this.networkType = params.networkType;
    }

    static async generate(networkType: NetworkType): Promise<Account> {
        const keyPair = await createKeyPair();
        const address = Address.fromPublicKey(keyPair.publicKey, networkType);

        return new Account({
            privateKey: keyPair.privateKey,
            publicKey: keyPair.publicKey,
            address,
            networkType
        });
    }

    static async fromPrivateKey(
        privateKey: string,
        networkType: NetworkType
    ): Promise<Account> {
        const keyPair = await keyPairFromPrivateKey(privateKey);
        const address = Address.fromPublicKey(keyPair.publicKey, networkType);

        return new Account({
            privateKey: keyPair.privateKey,
            publicKey: keyPair.publicKey,
            address,
            networkType
        });
    }
}
