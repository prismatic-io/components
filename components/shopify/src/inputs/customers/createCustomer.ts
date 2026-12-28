import { structuredObjectInput } from "@prismatic-io/spectral";
import { connectionInput, fieldValues, tags } from "../common";
import {
  addressList,
  currency,
  email,
  firstName,
  lastName,
  metafields,
  notes,
  phone,
  taxExempt,
  verifiedEmail,
} from "./common";

const additionalFields = structuredObjectInput({
  label: "Additional Fields",
  required: false,
  comments:
    "Additional optional fields: includes Phone, Notes, Currency Format, Tax Exempt, and Metafields.",
  inputs: {
    phone,
    notes,
    currency: {
      ...currency,
      comments:
        "This input has no effect. Shopify does not accept a currency when creating a customer, so the value is not sent.",
    },
    taxExempt,
    metafields,
  },
});

export const createCustomerInputs = {
  shopifyConnection: connectionInput,
  firstName,
  lastName,
  email,
  addressList,
  verifiedEmail: {
    ...verifiedEmail,
    comments:
      "This input has no effect. Shopify does not accept a verified email flag when creating a customer, so the value is not sent.",
  },
  fieldValues: {
    ...fieldValues,
    comments: "This input has no effect. The key-value pairs are not sent to Shopify.",
  },
  tags,
  additionalFields,
};
