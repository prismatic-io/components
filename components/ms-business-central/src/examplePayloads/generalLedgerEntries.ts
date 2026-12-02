export const listGeneralLedgerEntriesExamplePayload = {
  data: {
    value: [
      {
        id: "9dd7b4dc-44e3-ea11-bb43-000d3a2feca1",
        entryNumber: 1,
        postingDate: "2024-01-15",
        documentNumber: "PS-INV103001",
        documentType: "Invoice",
        accountId: "2256e220-e60b-ef11-9f8e-6045bdc8c192",
        accountNumber: "10000",
        description: "Sales Invoice",
        debitAmount: 1000.0,
        creditAmount: 0,
        additionalCurrencyDebitAmount: 0,
        additionalCurrencyCreditAmount: 0,
        lastModifiedDateTime: "2024-01-15T10:00:00Z",
      },
    ],
  },
};

export const getGeneralLedgerEntryExamplePayload = {
  data: listGeneralLedgerEntriesExamplePayload.data.value[0],
};

export const selectGeneralLedgerEntryExamplePayload = {
  result: [
    {
      label: `${getGeneralLedgerEntryExamplePayload.data.documentNumber} - ${getGeneralLedgerEntryExamplePayload.data.description}`,
      key: getGeneralLedgerEntryExamplePayload.data.id,
    },
  ],
};
