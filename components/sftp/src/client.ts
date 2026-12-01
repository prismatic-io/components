import Client from "ssh2-sftp-client";
import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import { basic, privateKey } from "./connections";
import {
  DEFAULT_READY_TIMEOUT_MS,
  secureCipherAlgorithms,
  secureServerHostKeyAlgorithms,
  unsecureCipherAlgorithms,
  unsecureServerHostKeyAlgorithms,
} from "./constants";

import type {
  CipherAlgorithm,
  KexAlgorithm,
  ServerHostKeyAlgorithm,
} from "ssh2";

export const getAuthParams = (connection: Connection) => {
  switch (connection.key) {
    case basic.key:
      return {
        username: util.types.toString(connection.fields.username),
        password: util.types.toString(connection.fields.password),
      };
    case privateKey.key:
      return {
        username: util.types.toString(connection.fields.username),
        privateKey: util.types.toString(connection.fields.privateKey),
        passphrase: util.types.toString(connection.fields.passphrase),
        password: util.types.toString(connection.fields.password),
      };
    default:
      throw new ConnectionError(
        connection,
        "Unknown Connection type provided.",
      );
  }
};

export const getSftpClient = async (connection: Connection, debug: boolean) => {
  const sftp = new Client();

  sftp.on(
    "keyboard-interactive",
    (_name, _instructions, _instructionsLang, _prompts, finish) => {
      if (debug) {
        console.debug(
          "This SFTP server requires keyboard-interactive login. Falling back to keyboard-interactive.",
        );
      }
      finish([connection.fields.password]);
    },
  );

  const {
    host,
    port,
    timeout,
    enableUnsecureCiphers,
    enableUnsecureServerHostKeyAlgorithms,
    customServerHostKeyAlgorithms,
    customCiphers,
    customKexAlgorithms,
  } = connection.fields;

  try {
    let cipher = util.types.toBool(enableUnsecureCiphers)
      ? [...secureCipherAlgorithms, ...unsecureCipherAlgorithms]
      : secureCipherAlgorithms;

    let serverHostKey = util.types.toBool(enableUnsecureServerHostKeyAlgorithms)
      ? [...secureServerHostKeyAlgorithms, ...unsecureServerHostKeyAlgorithms]
      : secureServerHostKeyAlgorithms;

    const customServerHostKeyAlgorithmsString = util.types.toString(
      customServerHostKeyAlgorithms,
    );

    if (customServerHostKeyAlgorithmsString) {
      serverHostKey = customServerHostKeyAlgorithmsString
        .replace(/\s+/g, "")
        .split(",") as ServerHostKeyAlgorithm[];
    }

    const customCiphersString = util.types.toString(customCiphers);

    if (customCiphersString) {
      cipher = customCiphersString
        .replace(/\s+/g, "")
        .split(",") as CipherAlgorithm[];
    }

    const customKexAlgorithmsString = util.types.toString(customKexAlgorithms);
    const kex = customKexAlgorithmsString
      ? (customKexAlgorithmsString
          .replace(/\s+/g, "")
          .split(",") as KexAlgorithm[])
      : undefined;

    await sftp.connect({
      host: util.types.toString(host),
      port: util.types.toInt(port),
      readyTimeout: util.types.toInt(timeout) || DEFAULT_READY_TIMEOUT_MS,
      tryKeyboard: true,
      debug: (msg) => {
        if (debug) {
          console.debug(msg);
        }
      },
      algorithms: {
        serverHostKey,
        cipher,
        ...(kex ? { kex } : {}),
      },
      ...getAuthParams(connection),
    });
  } catch (err) {
    throw new ConnectionError(
      connection,
      `Unable to connect to SFTP server. ${err}`,
    );
  }

  return sftp;
};
