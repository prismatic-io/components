export const createPurchaseOrderExamplePayload = {
  data: {
    id: "960f5c9c-44e3-ea11-bb43-000d3a2feca1",
    number: "108001",
    orderDate: "2021-01-01",
    postingDate: "2021-01-01",
    dueDate: "2021-01-01",
    vendorId: "3f9b2c61-44e3-ea11-bb43-000d3a2feca1",
    vendorNumber: "20000",
    vendorName: "First Up Consultants",
    payToName: "First Up Consultants",
    payToVendorId: "3f9b2c61-44e3-ea11-bb43-000d3a2feca1",
    payToVendorNumber: "20000",
    shipToName: "First Up Consultants",
    shipToContact: "Evan McIntosh",
    buyFromAddressLine1: "100 Day Drive",
    buyFromAddressLine2: "",
    buyFromCity: "Chicago",
    buyFromCountry: "US",
    buyFromState: "IL",
    buyFromPostCode: "61236",
    shipToAddressLine1: "100 Day Drive",
    shipToAddressLine2: "",
    shipToCity: "Chicago",
    shipToCountry: "US",
    shipToState: "IL",
    shipToPostCode: "61236",
    payToAddressLine1: "100 Day Drive",
    payToAddressLine2: "",
    payToCity: "Chicago",
    payToCountry: "US",
    payToState: "IL",
    payToPostCode: "61236",
    currencyId: "00000000-0000-0000-0000-000000000000",
    currencyCode: "USD",
    pricesIncludeTax: false,
    paymentTermsId: "04a5738a-44e3-ea11-bb43-000d3a2feca1",
    shipmentMethodId: "00000000-0000-0000-0000-000000000000",
    purchaser: "First Up Consultants",
    requestedReceiptDate: "2021-01-01",
    discountAmount: 0,
    discountAppliedBeforeTax: false,
    totalAmountExcludingTax: 0,
    totalTaxAmount: 0,
    totalAmountIncludingTax: 0,
    fullyReceived: false,
    status: "Draft",
    lastModifiedDateTime: "2021-01-01T00:26:53.793Z",
    shortcutDimension1Code: "",
    shortcutDimension2Code: "",
  },
};

export const getPurchaseOrderExamplePayload = createPurchaseOrderExamplePayload;

export const updatePurchaseOrderExamplePayload = getPurchaseOrderExamplePayload;

export const listPurchaseOrdersExamplePayload = {
  data: {
    value: [getPurchaseOrderExamplePayload.data],
  },
};

export const deletePurchaseOrderExamplePayload = {
  data: {
    success: true,
    id: "960f5c9c-44e3-ea11-bb43-000d3a2feca1",
    message: "Purchase order deleted successfully",
  },
};

export const selectPurchaseOrderExamplePayload = {
  result: [
    {
      label: `${getPurchaseOrderExamplePayload.data.number} - ${getPurchaseOrderExamplePayload.data.vendorName}`,
      key: getPurchaseOrderExamplePayload.data.id,
    },
  ],
};
