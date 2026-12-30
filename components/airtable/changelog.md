## Changelog

### 2026-12-30

Updated unit tests and examples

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

### 2026-11-03

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-02

Updated spectral to 10.34.1

### 2026-10-21

- Added opt-in batching to the **New and Updated Records** trigger, dispatching each changed record individually or in configured batches so large backlogs drain in one recurrence; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records. The initial sync backfills every record modified on or after the specified date, beginning on the first recurrence, seeding each once, and ignoring the visibility filters. Leave it empty to start from the first recurrence with no backfill

### 2026-05-28

Added **New and Updated Records** polling trigger that polls an Airtable table for records modified at or after the last poll, using the `LAST_MODIFIED_TIME()` formula function as the server-side filter. Records with `createdTime` after the last poll are emitted in the `created` bucket; older records modified since the last poll go to the `updated` bucket. Optional inputs allow scoping by view and combining additional Airtable formulas with the modification-time filter

### 2026-04-30

Various modernizations and documentation updates

### 2025-12-17

Added new triggers for receiving Airtable change notifications:

- Added **Base Change Notifications** trigger with automatic webhook creation, cursor-based payload retrieval, and scheduled auto-refresh to prevent webhook expiration
- Added **Webhook** trigger for receiving manually configured Airtable webhooks
