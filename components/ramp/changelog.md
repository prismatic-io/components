## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Updated the component description to better summarize what the component does

### 2026-11-10

Refactored internal code

### 2026-11-09

Updated spectral to 10.39.1

### 2026-11-05

Updated spectral to 10.39.0

### 2026-11-04

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-03

Updated spectral to 10.34.1

### 2026-10-29

Updated the initial sync on the **New and Updated Records** trigger to ignore **Show New Records** and **Show Updated Records** while backfilling, seeding every matched record regardless of those toggles; later recurrences apply them normally

### 2026-10-13

- Added opt-in batching to the **New and Updated Records** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records. The initial sync begins on the first recurrence and backfills every record created or updated after the specified date, seeding each once; departments, locations, and business entities ignore the date and always sync in full. Later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-08-13

Restructured list action pagination inputs, added output schemas, and enabled inline action calling:

- Grouped the **Start** and **Page Size** inputs into a **Pagination** structured object across all list actions (**List Vendors**, **List Transactions**, **List Bills**, **List Reimbursements**, **List Departments**, **List Locations**, **List Business Entities**, **List General Ledger Accounts**, **List Custom Accounting Fields**, and **List Custom Accounting Field Options**); **Fetch All** stays a top-level toggle
- Added output schemas to 38 actions for improved field mapping during configuration
- Added inline action calling support across all actions so the app builder can show example output during configuration
- Documented the **Authorize URL** and **Token URL** environment selection on the **OAuth 2.0** connection
- List actions run without **Fetch All** now use the Ramp server-side default page size instead of 50

### 2026-05-20

Applied automated security patches and code formatting updates

### 2026-04-30

Updated spectral version

### 2026-04-21

Added **New and Updated Records** polling trigger that checks for new and updated transactions, bills, reimbursements, vendors, and other financial records in Ramp on a configured schedule

### 2026-03-13

Removed the **Debug Request** input from all action inputs. Debug logging is now controlled internally and no longer appears as a configurable field in actions.

### 2026-03-05

Added inline data sources for transactions, reimbursements, custom accounting fields, and custom accounting field options to enhance data selection capabilities
