## Changelog

### 2026-12-30

Updated unit tests and examples

### 2026-12-18

Updated input descriptions and examples

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Refactored internal code

### 2026-11-10

Refactored internal code

### 2026-11-09

Updated spectral to 10.39.1

### 2026-11-05

Updated spectral to 10.39.0

### 2026-11-04

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-10-20

Added large data sync support to the **New and Updated Records** trigger:

- Added opt-in batching to the **New and Updated Records** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records. The initial sync begins on the first recurrence and backfills every record modified on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-06-29

Various modernizations and documentation updates

### 2026-05-20

Applied automated security patches and code formatting updates

### 2026-05-08

Updated webhook trigger to return 401 instead of throwing on invalid signature, restoring Xero's intent-to-receive validation handshake

### 2026-04-30

Updated spectral version

### 2026-04-21

Added **New and Updated Records** polling trigger that checks for new and updated invoices, contacts, bank transactions, and other accounting records in Xero on a configured schedule

### 2026-04-10

Updated example payloads

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-16

Improved input field documentation with formatted URL links for better readability

### 2025-11-19

Enhanced webhook triggers to support simulated test executions

### 2025-09-11

Added improved error handling for invalid webhook signatures to enhance security

### 2025-07-03

Added data sources and inline data sources for improved integration with Xero accounting platform
