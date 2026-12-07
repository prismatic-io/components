import { tags as restTags } from "./common";
import { updateCustomerInputs } from "./graphql/customers";
import { updateProductInputs } from "./graphql/products";

type Clean = (value: unknown) => unknown;
const cleanOf = (definition: { clean?: unknown }) => definition.clean as Clean;

describe("REST tags (Create Customer)", () => {
  test("keeps every tag of the list", () => {
    expect(cleanOf(restTags)(["vip", "wholesale"])).toEqual(["vip", "wholesale"]);
  });

  test("an empty list stays empty", () => {
    expect(cleanOf(restTags)(undefined)).toEqual([]);
  });
});

describe("Update Product tags", () => {
  test("keeps every tag of the list", () => {
    expect(cleanOf(updateProductInputs.tags)(["summer", "sale"])).toEqual(["summer", "sale"]);
  });

  test("a blank value is left out so the product keeps its tags", () => {
    expect(cleanOf(updateProductInputs.tags)(undefined)).toBeUndefined();
    expect(cleanOf(updateProductInputs.tags)("")).toBeUndefined();
  });

  test("an empty list is left out so the product keeps its tags", () => {
    expect(cleanOf(updateProductInputs.tags)([])).toBeUndefined();
  });
});

describe("Update Customer tags", () => {
  test("keeps every tag of the list", () => {
    expect(cleanOf(updateCustomerInputs.tags)(["vip", "wholesale"])).toEqual(["vip", "wholesale"]);
  });

  test("a blank value is left out so the customer keeps its tags", () => {
    expect(cleanOf(updateCustomerInputs.tags)(undefined)).toBeUndefined();
    expect(cleanOf(updateCustomerInputs.tags)("")).toBeUndefined();
  });

  test("an empty list is left out so the customer keeps its tags", () => {
    expect(cleanOf(updateCustomerInputs.tags)([])).toBeUndefined();
  });
});
