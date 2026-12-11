import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../constants";
import { catalystFixture } from "../testHelpers";
import { selectTagMemberType } from "./selectTagMemberType";

const PATH = `${INTENT_API_BASE}/tag/member/type`;

const memberTypeResponse = {
  response: ["networkdevice", "interface"],
  version: "1.0",
};

describe("selectTagMemberType", () => {
  afterEach(() => nock.cleanAll());

  test("labels the member types the appliance publishes", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, memberTypeResponse);

    const { result } = await invokeDataSource(selectTagMemberType, {
      connection,
    });

    expect(result).toEqual([
      { key: "networkdevice", label: "Network Device" },
      { key: "interface", label: "Interface" },
    ]);
    for (const element of result) {
      expect(element).toHaveProperty("key");
      expect(element).toHaveProperty("label");
    }
    expect(scope.isDone()).toBe(true);
  });

  test("renders an unrecognized member type as itself", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, { response: ["networkprofile"] });

    const { result } = await invokeDataSource(selectTagMemberType, {
      connection,
    });

    expect(result).toEqual([
      { key: "networkprofile", label: "networkprofile" },
    ]);
  });

  test("returns an empty list when the response carries no member types", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, {});

    const { result } = await invokeDataSource(selectTagMemberType, {
      connection,
    });

    expect(result).toEqual([]);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(500, { message: "internal error" });

    await expect(
      invokeDataSource(selectTagMemberType, { connection }),
    ).rejects.toThrow();
  });
});
