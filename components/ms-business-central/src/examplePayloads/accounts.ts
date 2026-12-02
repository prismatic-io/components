export const getAccountExamplePayload = {
  data: {
    id: "2256e220-e60b-ef11-9f8e-6045bdc8c192",
    number: "10000",
    displayName: "Balance Sheet",
    category: "Assets",
    subCategory: "Assets",
    blocked: false,
    accountType: "Heading",
    directPosting: false,
    netChange: 0,
    consolidationTranslationMethod: "Average Rate (Manual)",
    consolidationDebitAccount: "",
    consolidationCreditAccount: "",
    excludeFromConsolidation: false,
    lastModifiedDateTime: "2024-05-06T20:21:22.54Z",
  },
};

export const listAccountsExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/$metadata#companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/accounts",
    value: [
      {
        id: "2256e220-e60b-ef11-9f8e-6045bdc8c192",
        number: "10000",
        displayName: "Balance Sheet",
        category: "Assets",
        subCategory: "Assets",
        blocked: false,
        accountType: "Heading",
        directPosting: false,
        netChange: 0,
        consolidationTranslationMethod: "Average Rate (Manual)",
        consolidationDebitAccount: "",
        consolidationCreditAccount: "",
        excludeFromConsolidation: false,
        lastModifiedDateTime: "2024-05-06T20:21:22.54Z",
      },
    ],
  },
};

export const selectAccountExamplePayload = {
  result: [
    {
      label: `${getAccountExamplePayload.data.number} - ${getAccountExamplePayload.data.displayName}`,
      key: getAccountExamplePayload.data.id,
    },
  ],
};
