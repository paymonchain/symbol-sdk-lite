export type MosaicAmount = {
    mosaicId: bigint;
    amount: bigint;
};

export function absoluteToRelative(amount: bigint, divisibility: number): string {
    const divisor = 10n ** BigInt(divisibility);
    const whole = amount / divisor;
    const fraction = amount % divisor;

    if (divisibility === 0) {
        return whole.toString();
    }

    return `${whole}.${fraction.toString().padStart(divisibility, "0")}`;
}

export function relativeToAbsolute(amount: string | number, divisibility: number): bigint {
    const value = String(amount);

    const [wholeRaw, fractionRaw = ""] = value.split(".");
    const whole = BigInt(wholeRaw || "0");
    const fractionPadded = fractionRaw.padEnd(divisibility, "0").slice(0, divisibility);

    return whole * 10n ** BigInt(divisibility) + BigInt(fractionPadded || "0");
}
