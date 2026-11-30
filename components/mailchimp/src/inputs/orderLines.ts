import { input, util } from "@prismatic-io/spectral";
import {
  connectionInput,
  fetchAll,
  orderId,
  pagination,
  storeId,
} from "./common";

export const lineId = input({
  label: "Line ID",
  type: "string",
  required: true,
  placeholder: "Enter line ID",
  example: "line_abc123",
  comments: "The unique identifier for the line item in the cart or order.",
  dataSource: "selectOrderLineItem",
  clean: util.types.toString,
});

export const deleteOrderLineItemInputs = {
  orderId: { ...orderId, required: true },
  storeId: { ...storeId, required: true },
  lineId: { ...lineId, required: true },
  connection: connectionInput,
};

export const getOrderLineItemInputs = {
  orderId: { ...orderId, required: true },
  storeId: { ...storeId, required: true },
  lineId,
  connection: connectionInput,
};

export const listOrderLineItemsInputs = {
  storeId: { ...storeId, required: true },
  orderId: { ...orderId, required: true },
  fetchAll,
  pagination,
  connection: connectionInput,
};
