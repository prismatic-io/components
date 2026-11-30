import { input, util } from "@prismatic-io/spectral";
import { connectionInput, fetchAll, pagination, storeId } from "./common";

export const cartId = input({
  label: "Cart ID",
  type: "string",
  required: true,
  placeholder: "Enter cart ID",
  example: "cart_abc123xyz",
  comments: "The unique identifier for the cart.",
  dataSource: "selectCart",
  clean: util.types.toString,
});

export const deleteCartInputs = {
  storeId: { ...storeId, required: true },
  cartId,
  connection: connectionInput,
};

export const getCartInputs = {
  storeId: { ...storeId, required: true },
  cartId,
  connection: connectionInput,
};

export const listCartsInputs = {
  storeId: { ...storeId, required: true },
  fetchAll,
  pagination,
  connection: connectionInput,
};
