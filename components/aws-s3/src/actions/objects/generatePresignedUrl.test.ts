vi.mock("aws-utils", async () => {
  const { input } = await import("@prismatic-io/spectral");
  return {
    assumeRoleConnection: { key: "awsAssumeRole" },
    awsRegion: input({ label: "AWS Region", type: "string", required: false }),
    dynamicAccessAllInputs: {},
  };
});

vi.mock("../../client", async () => {
  const { S3Client } = await import("@aws-sdk/client-s3");
  return {
    createS3Client: vi.fn(
      async () =>
        new S3Client({
          region: "us-east-2",
          credentials: { accessKeyId: "AKIDEXAMPLE", secretAccessKey: "secret" },
        }),
    ),
  };
});

import { util } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { accessKeySecretPair } from "../../connections";
import { generatePresignedUrl } from "./generatePresignedUrl";

const baseInputs = {
  awsRegion: "us-east-2",
  accessKey: createConnection(accessKeySecretPair, {
    accessKeyId: "fakeKey",
    secretAccessKey: "fakeSecret",
  }),
  bucket: "example-bucket",
  objectKey: "example/object.txt",
  expirationSeconds: 3600,
  dynamicAccessKeyId: "",
  dynamicSecretAccessKey: "",
  dynamicSessionToken: "",
};

const signedQuery = async (inputs: { actionType: string; versionId: string | undefined }) => {
  const { result } = await invoke(generatePresignedUrl, { ...baseInputs, ...inputs });
  return new URL(util.types.toString(result.data)).searchParams;
};

describe("generatePresignedUrl (real presigner)", () => {
  test("signs versionId into a download URL", async () => {
    const query = await signedQuery({ actionType: "download", versionId: "3/L4kqtJ+rmSp" });
    expect(query.get("versionId")).toBe("3/L4kqtJ+rmSp");
  });

  test("omits versionId from a download URL when the input is blank", async () => {
    const query = await signedQuery({
      actionType: "download",
      versionId: generatePresignedUrl.inputs.versionId.clean(""),
    });
    expect(query.has("versionId")).toBe(false);
  });

  test("omits versionId from an upload URL even when a version ID is provided", async () => {
    const query = await signedQuery({ actionType: "upload", versionId: "3/L4kqtJ+rmSp" });
    expect(query.has("versionId")).toBe(false);
  });
});
