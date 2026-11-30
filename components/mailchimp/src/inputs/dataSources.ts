import { cartId } from "./carts";
import { connectionInput, listId, orderId, storeId } from "./common";

export const selectCampaignInputs = {
  connection: connectionInput,
};

export const selectCartInputs = {
  connection: connectionInput,
  storeId: { ...storeId, required: true, dataSource: undefined },
};

export const selectCartLineItemInputs = {
  connection: connectionInput,
  storeId: { ...storeId, required: true, dataSource: undefined },
  cartId: { ...cartId, dataSource: undefined },
};

export const selectCustomerInputs = {
  connection: connectionInput,
  storeId: { ...storeId, required: true, dataSource: undefined },
};

export const selectListInputs = {
  connection: connectionInput,
};

export const selectMemberInputs = {
  connection: connectionInput,
  listId: { ...listId, dataSource: undefined },
};

export const selectOrderInputs = {
  connection: connectionInput,
  storeId: { ...storeId, required: true, dataSource: undefined },
};

export const selectOrderLineItemInputs = {
  connection: connectionInput,
  storeId: { ...storeId, required: true, dataSource: undefined },
  orderId: { ...orderId, dataSource: undefined },
};

export const selectProductInputs = {
  connection: connectionInput,
  storeId: { ...storeId, required: true, dataSource: undefined },
};

export const selectStoreInputs = {
  connection: connectionInput,
};

export const selectWebhookInputs = {
  connection: connectionInput,
  listId: { ...listId, dataSource: undefined },
};
