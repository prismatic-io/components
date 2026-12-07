import { DescribeTableCommand, UpdateItemCommand } from "@aws-sdk/client-dynamodb";
import type { MockedFunction } from "vitest";
import { createDynamoClient } from "../auth";
import { updateItem } from "./updateItem";

vi.mock("../auth");

const mockedCreateDynamoClient = createDynamoClient as MockedFunction<typeof createDynamoClient>;

const context = { debug: { enabled: false }, logger: { info: vi.fn() } } as never;

const mockClient = () => {
  const send = vi.fn(async (command: unknown) => {
    if (command instanceof DescribeTableCommand) {
      return {
        Table: {
          KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
          AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
        },
      };
    }
    return { Attributes: {} };
  });
  mockedCreateDynamoClient.mockResolvedValue({ send } as never);
  return send;
};

const updateInput = (send: ReturnType<typeof mockClient>) => {
  const command = send.mock.calls
    .map(([sent]) => sent)
    .find((sent) => sent instanceof UpdateItemCommand) as UpdateItemCommand;
  return command.input;
};

const baseParams = {
  awsConnection: {},
  awsRegion: "us-east-1",
  tableName: "people",
  value: "1",
  rangeKeyValue: undefined,
  conditionExpression: undefined,
};

beforeEach(() => vi.clearAllMocks());

describe("Update Item", () => {
  test.each([
    ["undefined", undefined, undefined],
    ["empty", [], []],
  ])("sends a REMOVE expression with %s attribute values", async (_label, values, types) => {
    const send = mockClient();
    await updateItem.perform(context, {
      ...baseParams,
      query: "REMOVE nickname",
      queryParams: values,
      queryParamTypes: types,
    } as never);

    const input = updateInput(send);
    expect(input.UpdateExpression).toBe("REMOVE nickname");
    expect(input.ExpressionAttributeValues).toBeUndefined();
    expect(input.Key).toEqual({ id: { S: "1" } });
  });

  test("converts the attribute values with their types", async () => {
    const send = mockClient();
    await updateItem.perform(context, {
      ...baseParams,
      query: "SET age = :age",
      queryParams: [{ key: ":age", value: "42" }],
      queryParamTypes: [{ key: ":age", value: "N" }],
    } as never);

    expect(updateInput(send).ExpressionAttributeValues).toEqual({ ":age": { N: "42" } });
  });

  test("still rejects values without matching types", async () => {
    mockClient();
    await expect(
      updateItem.perform(context, {
        ...baseParams,
        query: "SET age = :age",
        queryParams: [{ key: ":age", value: "42" }],
        queryParamTypes: undefined,
      } as never),
    ).rejects.toThrow("The number of items and item types must be the same.");
  });
});
