import { cardCode } from "../businessPartners/general";
import { bodyFields } from "../general";
import { docLines } from "../orders/general";

export const createInvoiceInputs = {
  CardCode: cardCode,
  DocumentLines: {
    ...docLines,
    comments:
      "The document lines containing item details for the invoice. Each line should include ItemCode, Quantity, and optionally UnitPrice and TaxCode.",
  },
  bodyFields,
};
