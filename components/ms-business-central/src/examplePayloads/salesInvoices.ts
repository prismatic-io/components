export const listSalesInvoicesExamplePayload = {
  data: {
    value: [
      {
        id: "a84eb92b-e60b-ef11-9f8e-6045bdc8c192",
        number: "PS-INV103001",
        externalDocumentNumber: "",
        invoiceDate: "2023-01-17",
        postingDate: "2023-01-17",
        dueDate: "2023-01-17",
        promisedPayDate: "0001-01-01",
        customerPurchaseOrderReference: "",
        customerId: "7f57e220-e60b-ef11-9f8e-6045bdc8c192",
        customerNumber: "20000",
        customerName: "Trey Research",
        billToName: "Trey Research",
        billToCustomerId: "7f57e220-e60b-ef11-9f8e-6045bdc8c192",
        billToCustomerNumber: "20000",
        shipToName: "Trey Research",
        shipToContact: "Helen Ray",
        sellToAddressLine1: "153 Thomas Drive",
        sellToAddressLine2: "",
        sellToCity: "Chicago",
        sellToCountry: "US",
        sellToState: "IL",
        sellToPostCode: "61236",
        billToAddressLine1: "153 Thomas Drive",
        billToAddressLine2: "",
        billToCity: "Chicago",
        billToCountry: "US",
        billToState: "IL",
        billToPostCode: "61236",
        shipToAddressLine1: "153 Thomas Drive",
        shipToAddressLine2: "",
        shipToCity: "Chicago",
        shipToCountry: "US",
        shipToState: "IL",
        shipToPostCode: "61236",
        currencyId: "00000000-0000-0000-0000-000000000000",
        shortcutDimension1Code: "SALES",
        shortcutDimension2Code: "MEDIUM",
        currencyCode: "USD",
        orderId: "00000000-0000-0000-0000-000000000000",
        orderNumber: "",
        paymentTermsId: "8755e220-e60b-ef11-9f8e-6045bdc8c192",
        shipmentMethodId: "00000000-0000-0000-0000-000000000000",
        salesperson: "JO",
        disputeStatusId: "00000000-0000-0000-0000-000000000000",
        disputeStatus: "",
        pricesIncludeTax: false,
        remainingAmount: 0,
        discountAmount: 0,
        discountAppliedBeforeTax: true,
        totalAmountExcludingTax: 164.7,
        totalTaxAmount: 8.24,
        totalAmountIncludingTax: 172.94,
        status: "Paid",
        lastModifiedDateTime: "2024-05-06T20:22:22.897Z",
        phoneNumber: "",
        email: "helen.ray@contoso.com",
      },
    ],
  },
};

export const getSalesInvoiceExamplePayload = {
  data: listSalesInvoicesExamplePayload.data.value[0],
};

export const createSalesInvoiceExamplePayload = getSalesInvoiceExamplePayload;

export const updateSalesInvoiceExamplePayload = getSalesInvoiceExamplePayload;

export const deleteSalesInvoiceExamplePayload = {
  data: {
    success: true,
    id: "a84eb92b-e60b-ef11-9f8e-6045bdc8c192",
    message: "Sales invoice deleted successfully",
  },
};

export const listSalesInvoicesDataSourceExamplePayload = {
  result: [
    {
      label: getSalesInvoiceExamplePayload.data.number,
      key: getSalesInvoiceExamplePayload.data.id,
    },
  ],
};
