export const getSalesShipmentLinesExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/$metadata#companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/salesShipmentLines/$entity",
    "@odata.etag": 'W/"JzE4Ozg0ODEwNzQxNDUwODk0NjY5MzE7MDA7Jw=="',
    id: "4f7a3456-e60b-ef11-9f8e-6045bdc8c192",
    documentId: "437a3456-e60b-ef11-9f8e-6045bdc8c192",
    documentNo: "S-SHPT102001",
    sequence: 10000,
    lineType: "Item",
    lineObjectNumber: "1928-S",
    description: "AMSTERDAM Lamp",
    description2: "",
    unitOfMeasureCode: "PCS",
    unitPrice: 54.9,
    quantity: 3,
    discountPercent: 0,
    taxPercent: 5,
    shipmentDate: "2024-05-06",
  },
};

export const listSalesShipmentLinesExamplePayload = {
  data: {
    value: [
      {
        id: "4f7a3456-e60b-ef11-9f8e-6045bdc8c192",
        documentId: "437a3456-e60b-ef11-9f8e-6045bdc8c192",
        documentNo: "S-SHPT102001",
        sequence: 10000,
        lineType: "Item",
        lineObjectNumber: "1928-S",
        description: "AMSTERDAM Lamp",
        description2: "",
        unitOfMeasureCode: "PCS",
        unitPrice: 54.9,
        quantity: 3,
        discountPercent: 0,
        taxPercent: 5,
        shipmentDate: "2024-05-06",
      },
    ],
  },
};

export const selectSalesShipmentLineExamplePayload = {
  result: [
    {
      label: `${getSalesShipmentLinesExamplePayload.data.documentNo} - ${getSalesShipmentLinesExamplePayload.data.description}`,
      key: getSalesShipmentLinesExamplePayload.data.id,
    },
  ],
};
