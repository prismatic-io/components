import { createHash, timingSafeEqual } from "node:crypto";

export const secretsMatch = (received: string, expected: string): boolean => {
  const receivedDigest = createHash("sha256").update(received).digest();
  const expectedDigest = createHash("sha256").update(expected).digest();

  return timingSafeEqual(receivedDigest, expectedDigest);
};
