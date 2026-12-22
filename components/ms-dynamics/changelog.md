## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-12-08

Added per-operation results to **Run Batch Operations**, plus fixes and updates across actions, the polling trigger and connections:

- Added a **Continue On Error** input to **Run Batch Operations**; when enabled, operations run independently and the action returns one result per operation, and an optional `reference` on each batch item is returned with its result. Left off, the batch still runs as a single all-or-nothing transaction
- Updated **Run Batch Operations** to report a failed batch with the first failing operation's message, HTTP status and Dynamics error code
- Updated the **Delete Entity** and **Update Attribute** actions to return a record with `success`, `id` and `message` instead of `true`
- Fixed **Update Attribute** reporting success when Dataverse rejected the update with 412 Precondition Failed
- Fixed the **Entity ID** input on **Get Entity**, **Update Entity**, **Delete Entity** and **Upsert Entity** offering entity definition IDs instead of record IDs in its dropdown; the input is now a text field and saved values keep working
- Fixed the **New and Updated Records** polling trigger reporting every record as updated and not advancing its polling position past the records it had delivered
- Fixed **Run Fetch XML Query** with **Fetch All** returning the first page repeatedly when the query began with whitespace
- Updated the **OAuth 2.0 Authorization Code** and **OAuth 2.0 Client Credentials** connections to time out the Web API URL check after 10 seconds and to fail with a clear connection error when no access token is present
- Updated the component description and the **New and Updated Records** description to accurately reflect what they do
- Added inline action calling support to 14 actions for improved example output during configuration
- Added output schemas to 12 actions for improved field mapping during configuration

### 2026-12-07

Updated the **New and Updated Records** polling trigger and the **Field Name** input:

- Fixed the **New and Updated Records** polling trigger failing on every recurrence after one that found a changed record, and delivering new records as updated; deployed instances resume on their next recurrence with no reconfiguration
- Updated the **Field Name** input on the **Get Attribute** and **Query Entities** actions to be optional; leave it empty to return all fields

### 2026-11-19

Updated dependencies and refactored internal code:

- tsdown 0.23.7

### 2026-11-11

Updated the component description to better summarize what the component does

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-10-29

Fixed the **New and Updated Records** polling trigger initial sync silently dropping records when **Show New Records** or **Show Updated Records** was disabled; the backfill now delivers every matched record regardless of the visibility toggles

### 2026-10-28

Various modernizations and documentation updates

### 2026-09-14

Removed the **Raw Request (Deprecated)** action that is no longer in use; use **Raw Request** instead

### 2026-09-04

- Added opt-in batching to the **New and Updated Records** polling trigger, dispatching each changed record individually or in configured batches so large backlogs drain in one recurrence; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New and Updated Records** polling trigger for performing an initial sync of records; the initial sync begins on the first recurrence and backfills every record created or modified on or after the specified date, seeding each once. Leave it empty to begin incremental polling with no backfill
- Fixed the **New and Updated Records** polling trigger permanently skipping records when a single recurrence matched more records than it could page through
- Fixed the **Webhook** trigger rejecting test executions when a **Webhook Authentication Key** was configured
- Updated the **List Entity Types** and **Run Fetch XML Query** actions to group their paging inputs into a **Pagination** structured object; **Fetch All** stays a top-level toggle
- Added inline action calling support to the **Get Attribute**, **Get Entity**, **Get Entity Metadata**, and **Get Current User** actions for improved example output during configuration
- Added output schemas to the **Get Current User**, **Get Entity Metadata**, **Get Entities Metadata**, **List Attributes**, **List Entities**, and **List Entity Types** actions for improved field mapping during configuration

### 2026-05-28

Added **New and Updated Records** polling trigger that checks for changes to any Microsoft Dynamics 365 entity via the `modifiedon` OData filter. Records are partitioned into `created` and `updated` buckets based on each record's `createdon`/`modifiedon` timestamps

### 2026-05-13

Various modernizations and documentation updates.

### 2026-05-14

Added bulk pagination support to list actions across **entities**, **entity types**, and **queries**, allowing users to fetch all pages of results in a single action invocation

### 2026-04-30

Updated spectral version.

### 2026-04-07

Added trigger documentation and global debug support across all actions for improved troubleshooting.

### 2026-03-31

Various modernizations and documentation updates.
