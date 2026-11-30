import { input, util } from "@prismatic-io/spectral";
import { connectionInput, fetchAll, pagination, storeId } from "./common";

const productId = input({
  label: "Product ID",
  type: "string",
  required: true,
  placeholder: "Enter product ID",
  example: "prod_abc123",
  comments: "The unique identifier for the product.",
  dataSource: "selectProduct",
  clean: util.types.toString,
});

export const deleteProductInputs = {
  storeId: { ...storeId, required: true },
  productId,
  connection: connectionInput,
};

export const getProductInfoInputs = {
  storeId: { ...storeId, required: true },
  productId,
  connection: connectionInput,
};

export const listProductsInputs = {
  storeId: { ...storeId, required: true },
  fetchAll,
  pagination,
  connection: connectionInput,
};
