export const createItemExamplePayload = {
  data: {
    id: "5247fc6c-2f35-ef11-840b-002248241214",
    number: "1900-S",
    displayName: "PARIS Guest Chair, black",
    displayName2: "",
    type: "Inventory",
    itemCategoryId: "00000000-0000-0000-0000-000000000000",
    itemCategoryCode: "",
    blocked: false,
    gtin: "",
    inventory: 0,
    unitPrice: 192.8,
    priceIncludesTax: false,
    unitCost: 150.2,
    taxGroupId: "00000000-0000-0000-0000-000000000000",
    taxGroupCode: "",
    baseUnitOfMeasureId: "f957e220-e60b-ef11-9f8e-6045bdc8c192",
    baseUnitOfMeasureCode: "PCS",
    generalProductPostingGroupId: "9240ba25-e60b-ef11-9f8e-6045bdc8c192",
    generalProductPostingGroupCode: "RETAIL",
    inventoryPostingGroupId: "e557e220-e60b-ef11-9f8e-6045bdc8c192",
    inventoryPostingGroupCode: "RESALE",
    lastModifiedDateTime: "2024-06-28T09:18:58.05Z",
  },
};

export const listItemsExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/$metadata#companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/items",
    value: [createItemExamplePayload.data],
  },
};

export const deleteItemExamplePayload = {
  data: {
    success: true,
    id: "5247fc6c-2f35-ef11-840b-002248241214",
    message: "Item deleted successfully",
  },
};

export const listItemsDataSourceExamplePayload = {
  result: [
    {
      label: createItemExamplePayload.data.displayName,
      key: createItemExamplePayload.data.id,
    },
  ],
};
