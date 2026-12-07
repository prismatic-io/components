import type { IFunction } from "@intacct/intacct-sdk/dist/Functions";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { cleanFieldsList } from "../util/clean";
import { getCustomer } from "./customers/getCustomer";
import { queryAndList } from "./misc/queryAndList";

const { sent } = vi.hoisted(() => ({ sent: [] as IFunction[] }));
vi.mock("../client", () => ({
  createSdkClient: () => ({
    execute: async (fn: IFunction) => {
      sent.push(fn);
      return {
        getResult: () => ({ data: [], numRemaining: 0, resultId: null }),
      };
    },
  }),
}));

const writtenFields = (fn: IFunction) => {
  const elements: Record<string, unknown> = {};
  const xml = new Proxy(
    {},
    {
      get: (_target, method) =>
        method === "writeElement"
          ? (name: string, value: unknown) => {
              elements[name] = value;
            }
          : () => undefined,
    },
  );
  fn.writeXml(xml as never);
  return elements.fields;
};

const context = { debug: { enabled: false } } as never;

beforeEach(() => {
  sent.length = 0;
});

describe.each([[undefined], [[]]])("Fields left empty (%j)", (rawFields) => {
  test("Get Customer requests all fields", async () => {
    await getCustomer.perform(context, {
      connection: {},
      fieldsInput: cleanFieldsList(rawFields),
      recordNoInput: "10",
    } as never);
    expect(writtenFields(sent[0])).toBe("*");
  });

  test("Query and List Records requests all fields", async () => {
    await queryAndList.perform(context, {
      connection: {},
      fieldsInput: cleanFieldsList(rawFields),
      objectNameInput: "CUSTOMER",
      queryInput: "",
    } as never);
    expect(writtenFields(sent[0])).toBe("*");
  });
});
