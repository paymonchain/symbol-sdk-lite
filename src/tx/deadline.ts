// deadline = currentUnixTimestampSeconds - epochAdjustment + hours * 3600
// deadline = BigInt(Date.now() - epochAdjustment * 1000 + hours * 60 * 60 * 1000)

export function createDeadline(
    epochAdjustment: number,
    hours = 2,
    nowMs = Date.now()
): bigint {
    if (hours <= 0) {
        throw new Error("Deadline hours must be positive");
    }

    return BigInt(
        nowMs - epochAdjustment * 1000 + hours * 60 * 60 * 1000
    );
}
