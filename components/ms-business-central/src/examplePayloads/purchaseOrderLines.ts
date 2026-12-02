export const createPurchaseOrderLineExamplePayload = {
  data: {
    id: "1e8cb9c0-44e3-ea11-bb43-000d3a2feca1",
    documentId: "960f5c9c-44e3-ea11-bb43-000d3a2feca1",
    sequence: 10000,
    itemId: "0ea6738a-44e3-ea11-bb43-000d3a2feca1",
    accountId: "00000000-0000-0000-0000-000000000000",
    lineType: "Item",
    lineObjectNumber: "1996-S",
    description: "ATLANTA Whiteboard, base",
    unitOfMeasureId: "5ca6738a-44e3-ea11-bb43-000d3a2feca1",
    unitOfMeasureCode: "PCS",
    quantity: 12,
    directUnitCost: 1397.3,
    discountAmount: 0,
    discountPercent: 0,
    discountAppliedBeforeTax: false,
    amountExcludingTax: 16767.6,
    taxCode: "FURNITURE",
    taxPercent: 6.00002,
    totalTaxAmount: 1006.06,
    amountIncludingTax: 17773.66,
    invoiceDiscountAllocation: 0,
    netAmount: 16767.6,
    netTaxAmount: 1006.06,
    netAmountIncludingTax: 17773.66,
    expectedReceiptDate: "2020-04-02",
    receivedQuantity: 0,
    invoicedQuantity: 0,
    invoiceQuantity: 12,
    receiveQuantity: 12,
    itemVariantId: "00000000-0000-0000-0000-000000000000",
    locationId: "00000000-0000-0000-0000-000000000000",
  },
};

export const getPurchaseOrderLineExamplePayload = createPurchaseOrderLineExamplePayload;

export const updatePurchaseOrderLineExamplePayload = getPurchaseOrderLineExamplePayload;

export const listPurchaseOrderLinesExamplePayload = {
  data: {
    value: [getPurchaseOrderLineExamplePayload.data],
  },
};

export const deletePurchaseOrderLineExamplePayload = {
  data: {
    success: true,
    id: "1e8cb9c0-44e3-ea11-bb43-000d3a2feca1",
    message: "Purchase order line deleted successfully",
  },
};

export const selectPurchaseOrderLineExamplePayload = {
  result: [
    {
      label: `${getPurchaseOrderLineExamplePayload.data.sequence} - ${getPurchaseOrderLineExamplePayload.data.description}`,
      key: getPurchaseOrderLineExamplePayload.data.id,
    },
  ],
};
