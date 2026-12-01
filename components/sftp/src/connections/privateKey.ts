import { onPremConnection } from "@prismatic-io/spectral";

export const privateKey = onPremConnection({
  key: "privateKey",
  display: {
    label: "Private Key",
    description: "Authenticate using SSH private key.",
  },
  inputs: {
    username: {
      label: "Username",
      type: "string",
      required: true,
      placeholder: "Enter username",
      comments: "The username for SFTP authentication.",
      example: "john.doe",
    },
    privateKey: {
      label: "Private Key",
      type: "text",
      required: true,
      placeholder: "Enter private key",
      comments: "The SSH private key for authentication.",
      example: "-----BEGIN OPENSSH PRIVATE KEY-----\nabc123...",
    },
    passphrase: {
      label: "Key Passphrase",
      type: "password",
      required: false,
      placeholder: "Enter passphrase",
      comments: "The passphrase for the private key. Leave blank if none.",
      example: "p@s$PHr@$3",
    },
    password: {
      label: "Password",
      type: "password",
      required: false,
      placeholder: "Enter password",
      comments:
        "Though uncommon, some SFTP servers that use private keys may also require a password. Leave blank if none.",
      example: "p@s$W0Rd",
    },
    host: {
      label: "Host",
      type: "string",
      required: true,
      placeholder: "Enter host",
      comments:
        "The address of the SFTP server. This should be either an IP address or hostname.",
      example: "sftp.example.com",
      onPremControlled: true,
    },
    port: {
      label: "Port",
      type: "string",
      required: true,
      placeholder: "Enter port",
      default: "22",
      comments: "The port of the SFTP server.",
      example: "2222",
      onPremControlled: true,
    },
    timeout: {
      label: "Timeout",
      type: "string",
      required: false,
      placeholder: "Enter timeout",
      default: "3000",
      comments: "How long the client will await a request.",
      example: "4000",
    },
    enableUnsecureServerHostKeyAlgorithms: {
      label: "Enable Unsecure Server Host Key Algorithms",
      type: "boolean",
      required: false,
      comments:
        "When true, unsecure server host key algorithms will be added to the connection.",
    },
    enableUnsecureCiphers: {
      label: "Enable Unsecure Ciphers",
      type: "boolean",
      required: false,
      comments: "When true, CBC ciphers will be added to the connection.",
    },
    customServerHostKeyAlgorithms: {
      label: "Custom Server Host Key Algorithms",
      type: "string",
      required: false,
      placeholder: "Enter algorithms",
      comments:
        "A comma-separated list of custom server host key algorithms. Overrides the default server host key algorithms. Algorithm order matters. Advanced setting.",
      example: ["ssh-rsa", "ssh-dss"].join(", "),
    },
    customCiphers: {
      label: "Custom Ciphers",
      type: "string",
      required: false,
      placeholder: "Enter ciphers",
      comments:
        "A comma-separated list of custom ciphers. Overrides the default ciphers. Cipher order matters. Advanced setting.",
      example: ["aes128-ctr", "aes192-ctr", "aes256-ctr"].join(", "),
    },
    customKexAlgorithms: {
      label: "Custom KEX Algorithms",
      type: "string",
      required: false,
      placeholder: "Enter KEX algorithms",
      comments:
        "A comma-separated list of custom key exchange algorithms. Algorithm order matters. Advanced setting.",
      example: [
        "diffie-hellman-group14-sha1",
        "diffie-hellman-group14-sha256",
      ].join(", "),
    },
  },
});
