import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { inputs } from "@prismatic-io/spectral/http";
import { toOptionalNumber, toOptionalString } from "../util";
import { connectionInput, entityType, fetchAll, nextPageId } from "./common";

const xmlQuery = input({
  label: "XML Query",
  placeholder: "Enter Fetch XML query",
  type: "code",
  language: "xml",
  required: true,
  comments: "An XML query string to use as a Fetch query in Microsoft Dynamics 365.",
  example: `<fetch mapping="logical">
  <entity name="account">
    <attribute name="accountid"/>
    <attribute name="name"/>
  </entity>
</fetch>`,
  clean: util.types.toString,
});

const pageNumber = input({
  label: "Page Number",
  placeholder: "Enter page number",
  type: "string",
  required: false,
  comments: "The 1-based page number to retrieve when iterating through Fetch XML query results.",
  example: "1",
  clean: toOptionalNumber,
});

const includeAnnotations = input({
  label: "Include Annotations",
  placeholder: "Enter annotation filter",
  type: "string",
  required: false,
  comments:
    "The 'Prefer: odata.include-annotations' header value, e.g., '*' to include all annotations or 'OData.Community.Display.V1.FormattedValue' for formatted values only.",
  example: "*",
  clean: toOptionalString,
});

const impersonateUserId = input({
  label: "Impersonate User ID",
  placeholder: "Enter user GUID to impersonate",
  type: "string",
  required: false,
  comments: "Specifies the GUID of a user to impersonate when executing the query.",
  example: "7d577253-3ef0-4a0a-bb7f-8335c2596e70",
  clean: toOptionalString,
});

const fetchXmlPagination = structuredObjectInput({
  label: "Pagination",
  comments: "Page number and next-page cookie for paging through results.",
  inputs: {
    pageNumber,
    nextPageId,
  },
});

export const fetchXmlInputs = {
  connection: connectionInput,
  entityType,
  xmlQuery,
  fetchAll,
  pagination: fetchXmlPagination,
  includeAnnotations,
  impersonateUserId,
};

const { debugRequest: _, ...httpRawRequestInputs } = inputs;

export const rawRequestV2Inputs = {
  connection: connectionInput,
  ...httpRawRequestInputs,
  url: {
    ...httpRawRequestInputs.url,
    example: "/api/data/v9.2/accounts?$select=name",
    comments:
      "Input the path only (/api/data/v9.2/accounts?$select=name), The base URL is already included (https://my-org.api.crm.dynamics.com). For example, to connect to https://my-org.api.crm.dynamics.com/api/data/v9.2/accounts?$select=name, only /api/data/v9.2/accounts?$select=name is entered in this field.",
  },
};

export const getCurrentUserInputs = {
  connection: connectionInput,
};
