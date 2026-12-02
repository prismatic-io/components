export const getPurchaseReceiptExamplePayload = {
  data: {
    id: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
    number: "107001",
    invoiceDate: "2021-01-05",
    postingDate: "2021-01-05",
    dueDate: "2021-01-05",
    vendorNumber: "20000",
    vendorName: "First Up Consultants",
    payToName: "First Up Consultants",
    payToContact: "Evan McIntosh",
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
    currencyCode: "USD",
    lastModifiedDateTime: "2021-01-05T09:12:44.137Z",
  },
};

export const listPurchaseReceiptsExamplePayload = {
  data: {
    value: [getPurchaseReceiptExamplePayload.data],
  },
};

export const selectPurchaseReceiptExamplePayload = {
  result: [
    {
      label: `${getPurchaseReceiptExamplePayload.data.number} - ${getPurchaseReceiptExamplePayload.data.vendorName}`,
      key: getPurchaseReceiptExamplePayload.data.id,
    },
  ],
};
