import { cartId } from "./carts";
import { connectionInput, fetchAll, pagination, storeId } from "./common";
import { lineId } from "./orderLines";

export const deleteCartLineItemInputs = {
  storeId: { ...storeId, required: true },
  cartId,
  lineId: { ...lineId, dataSource: "selectCartLineItem" },
  connection: connectionInput,
};

export const getCartLineItemInputs = {
  storeId: { ...storeId, required: true },
  cartId,
  lineId: { ...lineId, dataSource: "selectCartLineItem" },
  connection: connectionInput,
};

export const listCartLineItemInputs = {
  storeId: { ...storeId, required: true },
  cartId,
  fetchAll,
  pagination,
  connection: connectionInput,
};
