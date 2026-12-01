import { onPremConnection } from "@prismatic-io/spectral";

export const basic = onPremConnection({
  key: "basic",
  display: {
    label: "Basic Authentication",
    description: "Authenticate using username and password.",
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
    password: {
      label: "Password",
      type: "password",
      required: true,
      placeholder: "Enter password",
      comments: "The password for SFTP authentication.",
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
