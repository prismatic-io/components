export const listCompaniesExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/production/api/data/$metadata#companies",
    value: [
      {
        id: "f1678e37-e50b-ef11-9f8e-6045bdc8c192",
        systemVersion: "24.1.18927.19282",
        timestamp: 4070,
        name: "CRONUS USA, Inc.",
        displayName: "",
        businessProfileId: "",
        systemCreatedAt: "2024-05-06T20:14:23.247Z",
        systemCreatedBy: "00000000-0000-0000-0000-000000000001",
        systemModifiedAt: "2024-05-06T20:14:23.247Z",
        systemModifiedBy: "00000000-0000-0000-0000-000000000001",
      },
    ],
  },
};

export const getCompanyInformationExamplePayload = {
  data: {
    id: "86f5f171-44e3-ea11-bb43-000d3a2feca1",
    displayName: "CRONUS USA, Inc.",
    addressLine1: "7122 South Ashford Street",
    addressLine2: "Westminster",
    city: "Atlanta",
    state: "GA",
    country: "US",
    postalCode: "31772",
    phoneNumber: "+1 425 555 0100",
    faxNumber: "+1 425 555 0101",
    email: "",
    website: "",
    taxRegistrationNumber: "",
    currencyCode: "USD",
    currentFiscalYearStartDate: "2021-01-01",
    industry: "",
    "picture@odata.mediaReadLink":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/companyInformation(86f5f171-44e3-ea11-bb43-000d3a2feca1)/picture",
    lastModifiedDateTime: "2024-05-06T20:21:30.123Z",
  },
};

export const updateCompanyInformationExamplePayload = {
  data: {
    ...getCompanyInformationExamplePayload.data,
    email: "info@example.com",
    website: "www.example.com",
    lastModifiedDateTime: "2024-06-28T14:05:12.417Z",
  },
};

export const listCompaniesDataSourceExamplePayload = {
  result: [
    {
      label: listCompaniesExamplePayload.data.value[0].name,
      key: listCompaniesExamplePayload.data.value[0].id,
    },
  ],
};
