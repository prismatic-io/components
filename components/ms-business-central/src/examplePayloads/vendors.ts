export const getVendorExamplePayload = {
  data: {
    id: "3f9b2c61-44e3-ea11-bb43-000d3a2feca1",
    number: "20000",
    displayName: "First Up Consultants",
    addressLine1: "100 Day Drive",
    addressLine2: "",
    city: "Chicago",
    state: "IL",
    country: "US",
    postalCode: "61236",
    phoneNumber: "+1 555-555-5555",
    email: "vendor@contoso.com",
    website: "www.firstupconsultants.com",
    taxRegistrationNumber: "",
    currencyId: "00000000-0000-0000-0000-000000000000",
    currencyCode: "USD",
    irs1099Code: "",
    paymentTermsId: "04a5738a-44e3-ea11-bb43-000d3a2feca1",
    paymentMethodId: "3b196a90-44e3-ea11-bb43-000d3a2feca1",
    taxLiable: false,
    blocked: "_x0020_",
    balance: 1000.0,
    lastModifiedDateTime: "2024-05-06T20:21:41.53Z",
  },
};

export const listVendorsExamplePayload = {
  data: {
    value: [getVendorExamplePayload.data],
  },
};

export const createVendorExamplePayload = getVendorExamplePayload;

export const updateVendorExamplePayload = getVendorExamplePayload;

export const deleteVendorExamplePayload = {
  data: {
    success: true,
    id: "3f9b2c61-44e3-ea11-bb43-000d3a2feca1",
    message: "Vendor deleted successfully",
  },
};

export const selectVendorExamplePayload = {
  result: [
    {
      label: getVendorExamplePayload.data.displayName,
      key: getVendorExamplePayload.data.id,
    },
  ],
};
