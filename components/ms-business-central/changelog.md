## Changelog

### 2026-12-18

Updated the **Sale Shipment ID** input label on the **Get Sales Shipment** action to **Sales Shipment ID**

### 2026-12-02

Fixed webhook subscription handling and several request failures, and updated action results, metadata and inputs:
- Fixed the **Managed Subscription Events** trigger no longer receiving notifications once its Business Central subscription expired after three days; the trigger now accepts a schedule and, on each scheduled run, renews the subscription for its **Resource** through a new **Scheduled Renewal** branch, creating one when none remains
- Fixed redeploying an instance with the **Managed Subscription Events** trigger failing or leaving a duplicate subscription; a deploy now replaces the subscriptions on the flow's webhook URL, and deleting the instance removes every subscription on that URL
- Fixed the **Manual Webhook** trigger not returning Business Central's validation token, so a subscription pointed at it could not be created or renewed
- Fixed the step after a delete action, **Post Purchase Invoice** or **Update Attachment** failing with "Parse Error: Expected HTTP/" although Business Central had completed the change
- Fixed **Update Attachment** failing because of a malformed request path
- Updated every delete action except **Delete All Instance Subscriptions** to return a record with `success`, `id` and `message`, replacing `{ "message": "Success" }` (and the text `ACTION SUCCEEDED` on **Delete Subscription**), and **Post Purchase Invoice** to return the same record instead of a `message` alone
- Added inline action calling support to 71 actions for improved example output during configuration
- Added output schemas to 71 actions for improved field mapping during configuration
- Updated the component description and the **Managed Subscription Events** description to accurately reflect what they do

Restructured action inputs into structured objects for an improved user experience.
- **List Accounts**, **List Companies**, **List Customers**, **List Sales Invoices**, **List Sales Orders**, **List Sales Shipments** and **List Sales Shipment Line Items** group their OData query inputs into **OData Query Parameters**, as the other list actions already do; **Fetch All** stays a top-level toggle on the actions that have it
- **Update Customer** groups its address and contact inputs into **Address** and **Contact Information**
- **Update Item** groups its price inputs into **Pricing**
- **Create Purchase Invoice** and **Update Purchase Invoice** group their date inputs into **Invoice Dates**

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Refactored internal code

### 2026-11-10

Refactored internal code

### 2026-11-09

Updated spectral to 10.39.1

### 2026-11-06

Updated dependencies:
- spectral 10.38.5 in the shared ms-utils package

### 2026-11-05

Updated spectral to 10.39.0

### 2026-11-03

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-10-20

- Added opt-in batching to the **New and Updated Records** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New and Updated Records** trigger for performing an initial sync of records. The initial sync begins on the first recurrence and backfills every record modified on or after the specified date, seeding each once and ignoring the visibility filter; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-09-02

Updated action inputs to group related fields into structured objects:
- Updated the list actions (**List Items**, **List Vendors**, **List Purchase Orders**, **List Purchase Order Lines**, **List Purchase Invoices**, **List Purchase Receipts**, **List Purchase Receipt Lines**, **List General Ledger Entries**, and **List Item Ledger Entries**) to group their OData query options into an **OData Query Parameters** object; **Fetch All** remains a top-level toggle
- Updated **Create Purchase Invoice** and **Update Purchase Invoice** to group their buy-from address fields into a **Buy From Address** object
- Updated **Create Vendor**, **Update Vendor**, and **Update Company Information** to group their address and contact fields into **Address** and **Contact Information** objects

### 2026-07-27

Updated the **Fetch All** option on list actions so results are returned in the same `{ value: [ ... ] }` shape as a single-page call; previously enabling Fetch All returned a bare array, so integrations that read the `value` property received no items

### 2026-06-11

Added **Fetch All** toggle to all list actions (List Companies, List Customers, List Vendors, List Items, List Sales Orders, List Sales Invoices, List Sales Shipments, List Sales Shipment Line Items, List Purchase Orders, List Purchase Order Lines, List Purchase Invoices, List Purchase Receipts, List Purchase Receipt Lines, List General Ledger Entries, List Item Ledger Entries) that automatically follows `@odata.nextLink` pagination to retrieve all pages of results in a single call; when disabled, existing single-page behavior with Top, Skip, and Skip Token inputs is preserved

### 2026-05-28

Added **New and Updated Records** polling trigger that checks for changes to a curated set of Business Central entities (Items, Customers, Vendors, Sales Orders, Sales Invoices, Sales Shipments, Purchase Orders, Purchase Invoices, Purchase Receipts, Accounts) via the `lastModifiedDateTime` OData filter; because Business Central does not expose a creation timestamp on list responses, all changed records are emitted in the `updated` bucket while the `created` bucket is preserved in the payload shape but always empty

### 2026-04-30

Updated spectral version

### 2026-02-26

Added inline data sources for vendors, accounts, purchase orders, purchase invoices, purchase order lines, purchase receipts, sales shipments, general ledger entries, item ledger entries, and subscriptions to enable dynamic dropdown selection

### 2026-02-04

Added new actions for vendor and financial management:

- **Vendor** actions: Create, Get, List, Update, and Delete vendors
- **Purchase Invoice** actions: Create, Get, List, Update, Delete, and Post purchase invoices
- **General Ledger Entries** actions: Get and List general ledger entries
- **Item Ledger Entries** actions: Get and List item ledger entries

### 2025-10-17

Enhanced webhook lifecycle management with improved trigger subscription handling and automated cleanup
