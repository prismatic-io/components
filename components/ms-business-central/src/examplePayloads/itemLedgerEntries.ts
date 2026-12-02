export const listItemLedgerEntriesExamplePayload = {
  data: {
    value: [
      {
        id: "44a76d24-52ff-eb11-bb76-000d3a220646",
        entryNumber: 1,
        itemNumber: "1928-S",
        postingDate: "2024-01-15",
        entryType: "Sale",
        sourceNumber: "10000",
        sourceType: "Customer",
        documentNumber: "S-SHPT102001",
        documentType: "Sales_x0020_Shipment",
        description: "AMSTERDAM Lamp",
        quantity: -3,
        salesAmountActual: 164.7,
        costAmountActual: 100.0,
        lastModifiedDateTime: "2024-01-15T10:00:00Z",
      },
    ],
  },
};

export const getItemLedgerEntryExamplePayload = {
  data: listItemLedgerEntriesExamplePayload.data.value[0],
};

export const selectItemLedgerEntryExamplePayload = {
  result: [
    {
      label: `${getItemLedgerEntryExamplePayload.data.documentNumber} - ${getItemLedgerEntryExamplePayload.data.description}`,
      key: getItemLedgerEntryExamplePayload.data.id,
    },
  ],
};
