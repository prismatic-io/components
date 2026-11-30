import { connectionInput, storeId } from "./common";

export const getStoreInputs = {
  storeId: { ...storeId, required: true },
  connection: connectionInput,
};

export const listStoresInputs = {
  connection: connectionInput,
};
