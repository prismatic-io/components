import { API_BASE } from "../constants";
import { getEntityExamplePayload } from "./entities";

export const getCurrentUserExamplePayload = {
  data: {
    "@odata.context": `${API_BASE}/$metadata#Microsoft.Dynamics.CRM.WhoAmIResponse`,
    BusinessUnitId: "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    UserId: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
    OrganizationId: "fedcba98-7654-3210-fedc-ba9876543210",
  },
};

export const fetchXmlExamplePayload = {
  data: {
    "@odata.context": `${API_BASE}/$metadata#accounts(accountid,name,revenue)`,
    oDataContext: `${API_BASE}/$metadata#accounts(accountid,name,revenue)`,
    value: [
      {
        "@odata.etag": 'W/"123456789"',
        accountid: getEntityExamplePayload.data.accountid,
        name: getEntityExamplePayload.data.name,
        revenue: getEntityExamplePayload.data.revenue,
      },
      {
        "@odata.etag": 'W/"234567890"',
        accountid: "a2b3c4d5-e6f7-4890-b123-4567890bcdef",
        name: "Fabrikam, Inc.",
        revenue: 12_750_000,
      },
    ],
  },
};

export const rawRequestV2ExamplePayload = {
  data: {
    "@odata.context": `${API_BASE}/$metadata#accounts/$entity`,
    accountid: getEntityExamplePayload.data.accountid,
    name: getEntityExamplePayload.data.name,
  },
};
