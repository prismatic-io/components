export const listPurchaseInvoicesExamplePayload = {
  data: {
    value: [
      {
        id: "4b2e8d17-44e3-ea11-bb43-000d3a2feca1",
        number: "108001",
        invoiceDate: "2024-01-15",
        postingDate: "2024-01-15",
        dueDate: "2024-02-15",
        vendorInvoiceNumber: "INV-001",
        vendorId: "3f9b2c61-44e3-ea11-bb43-000d3a2feca1",
        vendorNumber: "20000",
        vendorName: "First Up Consultants",
        payToName: "First Up Consultants",
        payToContact: "Evan McIntosh",
        payToVendorId: "3f9b2c61-44e3-ea11-bb43-000d3a2feca1",
        payToVendorNumber: "20000",
        shipToName: "My Company",
        shipToContact: "John Doe",
        buyFromAddressLine1: "100 Day Drive",
        buyFromAddressLine2: "",
        buyFromCity: "Chicago",
        buyFromCountry: "US",
        buyFromState: "IL",
        buyFromPostCode: "61236",
        payToAddressLine1: "100 Day Drive",
        payToAddressLine2: "",
        payToCity: "Chicago",
        payToCountry: "US",
        payToState: "IL",
        payToPostCode: "61236",
        shipToAddressLine1: "7122 South Ashford Street",
        shipToAddressLine2: "",
        shipToCity: "Atlanta",
        shipToCountry: "US",
        shipToState: "GA",
        shipToPostCode: "31772",
        currencyId: "00000000-0000-0000-0000-000000000000",
        currencyCode: "USD",
        orderId: "00000000-0000-0000-0000-000000000000",
        orderNumber: "",
        pricesIncludeTax: false,
        discountAmount: 0,
        discountAppliedBeforeTax: false,
        totalAmountExcludingTax: 1000.0,
        totalTaxAmount: 100.0,
        totalAmountIncludingTax: 1100.0,
        status: "Draft",
        lastModifiedDateTime: "2024-01-15T10:00:00Z",
      },
    ],
  },
};

export const getPurchaseInvoiceExamplePayload = {
  data: listPurchaseInvoicesExamplePayload.data.value[0],
};

export const createPurchaseInvoiceExamplePayload = getPurchaseInvoiceExamplePayload;

export const updatePurchaseInvoiceExamplePayload = getPurchaseInvoiceExamplePayload;

export const postPurchaseInvoiceExamplePayload = {
  data: {
    success: true,
    id: "4b2e8d17-44e3-ea11-bb43-000d3a2feca1",
    message: "Purchase invoice posted successfully",
  },
};

export const deletePurchaseInvoiceExamplePayload = {
  data: {
    success: true,
    id: "4b2e8d17-44e3-ea11-bb43-000d3a2feca1",
    message: "Purchase invoice deleted successfully",
  },
};

export const selectPurchaseInvoiceExamplePayload = {
  result: [
    {
      label: `${getPurchaseInvoiceExamplePayload.data.number} - ${getPurchaseInvoiceExamplePayload.data.vendorName}`,
      key: getPurchaseInvoiceExamplePayload.data.id,
    },
  ],
};
