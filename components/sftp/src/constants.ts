import type { CipherAlgorithm, ServerHostKeyAlgorithm } from "ssh2";

export const DEFAULT_READY_TIMEOUT_MS = 3000;

export const secureServerHostKeyAlgorithms = [
  "ssh-ed25519",
  "ecdsa-sha2-nistp256",
  "ecdsa-sha2-nistp384",
  "ecdsa-sha2-nistp521",
  "rsa-sha2-512",
  "rsa-sha2-256",
] as ServerHostKeyAlgorithm[];

export const unsecureServerHostKeyAlgorithms = [
  "ssh-rsa",
  "ssh-dss",
] as ServerHostKeyAlgorithm[];

export const secureCipherAlgorithms = [
  "chacha20-poly1305@openssh.com",
  "aes128-gcm@openssh.com",
  "aes256-gcm@openssh.com",
  "aes128-ctr",
  "aes192-ctr",
  "aes256-ctr",
] as CipherAlgorithm[];

export const unsecureCipherAlgorithms = ["aes256-cbc"] as CipherAlgorithm[];
