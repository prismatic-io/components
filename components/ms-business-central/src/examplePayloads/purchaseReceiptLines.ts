export const getPurchaseReceiptLineExamplePayload = {
  data: {
    id: "dd8db9c0-44e3-ea11-bb43-000d3a2feca1",
    documentId: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
    sequence: 10000,
    lineType: "Item",
    lineObjectNumber: "1896-S",
    description: "ATHENS Desk",
    unitOfMeasureCode: "PCS",
    unitCost: 780.7,
    quantity: 4,
    discountPercent: 5,
    taxPercent: 10,
    expectedReceiptDate: "2021-01-01",
  },
};

export const listPurchaseReceiptLinesExamplePayload = {
  data: { value: [getPurchaseReceiptLineExamplePayload.data] },
};

export const selectPurchaseReceiptLineExamplePayload = {
  result: [
    {
      label: `${getPurchaseReceiptLineExamplePayload.data.sequence} - ${getPurchaseReceiptLineExamplePayload.data.description}`,
      key: getPurchaseReceiptLineExamplePayload.data.id,
    },
  ],
};
