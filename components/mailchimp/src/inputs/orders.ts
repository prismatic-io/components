import {
  connectionInput,
  fetchAll,
  orderId,
  pagination,
  storeId,
} from "./common";

export const deleteOrderInputs = {
  orderId: { ...orderId, required: true },
  storeId: { ...storeId, required: true },
  connection: connectionInput,
};

export const getOrderInfoInputs = {
  storeId: { ...storeId, required: true },
  orderId: { ...orderId, required: true },
  connection: connectionInput,
};

export const listAccountOrdersInputs = {
  connection: connectionInput,
  fetchAll,
  pagination,
};

export const listOrdersInputs = {
  storeId: { ...storeId, required: true },
  fetchAll,
  pagination,
  connection: connectionInput,
};
