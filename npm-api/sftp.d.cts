interface FileStats {
  mode: number;
  uid: number;
  gid: number;
  size: number;
  accessTime: number;
  modifyTime: number;
  isDirectory: boolean;
  isFile: boolean;
  isBlockDevice: boolean;
  isCharacterDevice: boolean;
  isSymbolicLink: boolean;
  isFIFO: boolean;
  isSocket: boolean;
}
declare const _default: import("@prismatic-io/spectral").CallableComponent<{
  key: "sftp";
  documentationUrl: "https://prismatic.io/docs/components/sftp/";
  public: true;
  display: {
    label: string;
    description: string;
    iconPath: string;
    category: "Data Platforms";
  };
  actions: {
    createDirectory: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      path: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      recursive: {
        label: string;
        comments: string;
        type: "boolean";
        required: false;
        default: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: string;
    }>;
    listDirectory: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      path: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      pattern: {
        label: string;
        default: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      includeSubdirectories: {
        label: string;
        default: string;
        type: "boolean";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      includeDirectories: {
        label: string;
        default: string;
        type: "boolean";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: string[];
    }>;
    readFile: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      inputPath: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      returnBuffer: {
        label: string;
        type: "boolean";
        required: true;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: string | NodeJS.WritableStream | Buffer<ArrayBufferLike>;
      contentType: string;
    }>;
    fastGet: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      inputPath: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      returnBuffer: {
        label: string;
        required: false;
        comments: string;
        type: "boolean";
        default: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      detectContentType: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: NonSharedBuffer;
      contentType: string;
    }>;
    statFile: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      inputPath: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: FileStats;
    }>;
    writeFile: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      outputPath: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      data: {
        label: string;
        placeholder: string;
        type: "text";
        required: true;
        comments: string;
        clean: (value: unknown) => Buffer;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: string;
    }>;
    appendFile: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      outputPath: {
        placeholder: string;
        comments: string;
        example: string;
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      data: {
        placeholder: string;
        comments: string;
        label: string;
        type: "text";
        required: true;
        clean: (value: unknown) => Buffer;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: string;
    }>;
    deleteFile: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      path: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
    moveFile: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      sourcePath: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      destinationPath: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
  };
  triggers: {
    newOrModifiedFiles: import("@prismatic-io/spectral").PollingTriggerDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      path: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      pattern: {
        label: string;
        default: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      includeSubdirectories: {
        label: string;
        default: string;
        type: "boolean";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, import("@prismatic-io/spectral").TriggerPayload<Record<string, unknown>>, boolean, import("@prismatic-io/spectral").TriggerBaseResult<import("@prismatic-io/spectral").TriggerPayload<Record<string, unknown>>>, import("@prismatic-io/spectral").Inputs>;
  };
  connections: (import("@prismatic-io/spectral").KeyedConnection<{
    key: "basic";
    display: {
      label: string;
      description: string;
    };
    inputs: {
      username: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
      };
      password: {
        label: string;
        type: "password";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
      };
      host: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
        onPremControlled: true;
      };
      port: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        default: string;
        comments: string;
        example: string;
        onPremControlled: true;
      };
      timeout: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        default: string;
        comments: string;
        example: string;
      };
      enableUnsecureServerHostKeyAlgorithms: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
      };
      enableUnsecureCiphers: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
      };
      customServerHostKeyAlgorithms: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
      };
      customCiphers: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
      };
      customKexAlgorithms: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
      };
    };
  }, "basic"> | import("@prismatic-io/spectral").KeyedConnection<{
    key: "privateKey";
    display: {
      label: string;
      description: string;
    };
    inputs: {
      username: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
      };
      privateKey: {
        label: string;
        type: "text";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
      };
      passphrase: {
        label: string;
        type: "password";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
      };
      password: {
        label: string;
        type: "password";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
      };
      host: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
        onPremControlled: true;
      };
      port: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        default: string;
        comments: string;
        example: string;
        onPremControlled: true;
      };
      timeout: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        default: string;
        comments: string;
        example: string;
      };
      enableUnsecureServerHostKeyAlgorithms: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
      };
      enableUnsecureCiphers: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
      };
      customServerHostKeyAlgorithms: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
      };
      customCiphers: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
      };
      customKexAlgorithms: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
      };
    };
  }, "privateKey">)[];
}>;
export = _default;