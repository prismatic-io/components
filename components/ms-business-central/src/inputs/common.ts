import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanStringInput } from "../utils";

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, automatically fetches all pages of results using pagination. Top sets the size of each page, and Skip and Skip Token still apply to the first request.",
  required: false,
  default: "false",
});

export const connectionInput = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The Microsoft Business Central connection to use.",
});

export const odataParams = {
  $filter: input({
    label: "Filter",
    type: "string",
    comments: "Filters results (rows).",
    required: false,
    placeholder: "Enter filter expression",
    example: "startswith(displayName,'A')",
    default: "",
    clean: cleanStringInput,
  }),
  $select: input({
    label: "Select",
    type: "string",
    comments: "Filters properties (columns).",
    required: false,
    placeholder: "Enter fields to select",
    example: "id,number,displayName",
    clean: cleanStringInput,
  }),
  $expand: input({
    label: "Expand",
    type: "string",
    comments: "Retrieves related resources.",
    required: false,
    placeholder: "Enter fields to expand",
    example: "salesOrderLines",
    clean: cleanStringInput,
  }),
  $orderBy: input({
    label: "Order By",
    type: "string",
    comments: "Orders results.",
    required: false,
    placeholder: "Enter order by expression",
    example: "displayName desc",
    clean: cleanStringInput,
  }),
  $top: input({
    label: "Top",
    type: "string",
    comments: "Sets the page size of results.",
    required: false,
    placeholder: "Enter page size",
    example: "10",
    clean: cleanStringInput,
  }),
  $skip: input({
    label: "Skip",
    type: "string",
    comments:
      "Indexes into a result set. Also used by some APIs to implement paging and can be used together with $top to manually page results.",
    required: false,
    placeholder: "Enter number to skip",
    example: "10",
    clean: cleanStringInput,
  }),
  $count: input({
    label: "Count",
    type: "boolean",
    comments: "When true, retrieves the total count of matching resources.",
    required: false,
    default: "false",
    clean: util.types.toBool,
  }),
  $search: input({
    label: "Search",
    type: "string",
    comments: "Returns results based on search criteria.",
    required: false,
    placeholder: "Enter search terms",
    example: "pizza",
    clean: cleanStringInput,
  }),
  $format: input({
    label: "Format",
    type: "string",
    comments: "Returns the results in the specified media format.",
    required: false,
    placeholder: "Enter format",
    example: "json",
    clean: cleanStringInput,
  }),
  $skipToken: input({
    label: "Skip Token",
    type: "string",
    comments:
      "The skip token from the @odata.nextLink of a previous response, used to retrieve the next page of results.",
    required: false,
    placeholder: "Enter skip token",
    example: "X%274453707402000100000017...",
    clean: cleanStringInput,
  }),
};

export const odataQueryParams = structuredObjectInput({
  label: "OData Query Parameters",
  required: false,
  comments: "OData system query options for filtering, sorting, selecting, and expanding results.",
  inputs: {
    $filter: odataParams.$filter,
    $select: odataParams.$select,
    $expand: odataParams.$expand,
    $orderBy: odataParams.$orderBy,
    $top: odataParams.$top,
    $skip: odataParams.$skip,
    $count: odataParams.$count,
    $search: odataParams.$search,
    $format: odataParams.$format,
    $skipToken: odataParams.$skipToken,
  },
});

export const additionalProperties = input({
  label: "Additional Properties",
  type: "code",
  language: "json",
  required: false,
  comments:
    "Additional properties to include in the request body. " +
    "In case of supplying a property that is already defined as an input, " +
    "the input value will be used.",
  clean: util.types.toObject,
  placeholder: "Enter additional properties as JSON",
  example: JSON.stringify(
    {
      customProperty: "customValue",
    },
    null,
    2,
  ),
});

export const companyId = input({
  label: "Company ID",
  type: "string",
  required: true,
  comments: "The unique identifier of the Business Central company to work in.",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter company ID",
  dataSource: "listCompanies",
  clean: util.types.toString,
});

export const customerId = input({
  label: "Customer ID",
  type: "string",
  comments: "The unique identifier of the customer.",
  required: true,
  example: "8ba01a7a-5734-ef11-8409-7c1e5213ec0e",
  placeholder: "Enter customer ID",
  dataSource: "listCustomers",
  clean: util.types.toString,
});

export const shipmentMethodId = input({
  label: "Shipment Method Id",
  type: "string",
  comments: "Specifies the shipment method used by the customer.",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter shipment method ID",
  required: true,
  clean: util.types.toString,
});

export const purchaseOrderId = input({
  label: "Purchase Order ID",
  required: true,
  comments: "The unique ID of the purchase order.",
  type: "string",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter purchase order ID",
  dataSource: "selectPurchaseOrder",
  clean: util.types.toString,
});

export const resource = input({
  label: "Resource",
  type: "string",
  required: true,
  comments: "Resource to subscribe to.",
  example: "api/v2.0/companies(f64eba74-dacd-4854-a584-1834f68cfc3a)/customers",
  placeholder: "Enter resource path",
  clean: util.types.toString,
});

export const salesOrderShipToName = input({
  label: "Ship To Name",
  required: false,
  comments: "The name of the ship to customer.",
  type: "string",
  example: "John Doe",
  placeholder: "Enter ship to name",
  clean: cleanStringInput,
});

export const salesOrderShipToAddressLine1 = input({
  label: "Ship To Address Line 1",
  required: false,
  comments: "The first line of the ship to address.",
  type: "string",
  example: "123 Main St",
  placeholder: "Enter ship to address line 1",
  clean: cleanStringInput,
});

export const salesOrderCurrencyCode = input({
  label: "Currency Code",
  required: false,
  comments: "The currency code for the sales order.",
  type: "string",
  example: "USD",
  placeholder: "Enter currency code",
  clean: cleanStringInput,
});
