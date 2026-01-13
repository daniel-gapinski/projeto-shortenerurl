import crypto from "crypto";
import Hashids from "hashids";

const hashids = new Hashids("mJoLnIr12@", 11);

export function generateShortCode(): string {
  const buffer = crypto.randomBytes(8);

  let num = 0n;
  for (const b of buffer) {
    num = (num << 8n) | BigInt(b);
  }

  const high = Number((num >> 32n) & 0xffffffffn);
  const low = Number(num & 0xffffffffn);

  return hashids.encode(high, low);
}
