import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { createProductGqlExamplePayload } from "../../../examplePayloads";
import { createProductGql } from "./createProductGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const requiredInputs = {
  shopifyConnection,
  title: "Example Product",
  descriptionHtml: "<p>This is an example product.</p>",
  productType: "T-shirt",
  vendor: "Burton inc.",
  productStatus: "ACTIVE",
};

const captureVariables = (reply: unknown) => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, reply);
  return { sent, scope };
};

const productCreateReply = { data: { productCreate: createProductGqlExamplePayload.graphql.data } };

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Create Product", () => {
  test("sends every input, the image as media, and Additional Fields merged into the input", async () => {
    const { sent, scope } = captureVariables(productCreateReply);

    const { result } = await invoke(createProductGql, {
      ...requiredInputs,
      imageUrl: "https://example.com/image.png",
      imageAlt: "Front view",
      tags: ["Style"],
      additionalFields: { handle: "example-product" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      input: {
        title: "Example Product",
        descriptionHtml: "<p>This is an example product.</p>",
        vendor: "Burton inc.",
        productType: "T-shirt",
        tags: ["Style"],
        status: "ACTIVE",
        handle: "example-product",
      },
      media: [
        {
          originalSource: "https://example.com/image.png",
          alt: "Front view",
          mediaContentType: "IMAGE",
        },
      ],
    });
    expect(result.data).toEqual(createProductGqlExamplePayload.restMap.data);
  });

  test("sends no media and an empty tag list when the optional inputs are blank", async () => {
    const { sent, scope } = captureVariables(productCreateReply);

    await invoke(createProductGql, {
      ...requiredInputs,
      imageUrl: undefined,
      imageAlt: undefined,
      tags: [],
      additionalFields: {},
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      input: {
        title: "Example Product",
        descriptionHtml: "<p>This is an example product.</p>",
        vendor: "Burton inc.",
        productType: "T-shirt",
        tags: [],
        status: "ACTIVE",
      },
    });
  });

  test("fails with the message of each user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          productCreate: {
            product: null,
            userErrors: [{ field: ["title"], message: "Title can't be blank" }],
          },
        },
      });

    await expect(
      invoke(createProductGql, {
        ...requiredInputs,
        imageUrl: undefined,
        imageAlt: undefined,
        tags: [],
        additionalFields: {},
      }),
    ).rejects.toThrow("Title can't be blank");
  });
});
