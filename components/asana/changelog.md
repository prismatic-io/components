## Changelog

### 2026-12-30

Updated unit tests and examples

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

### 2026-10-28

Various modernizations and documentation updates

### 2026-09-25

Updated the **New and Updated Tasks** polling trigger and added output schemas and inline action calling:

- Added output schemas across all actions for improved field mapping during configuration
- Added inline action calling support to 27 actions for improved example output during configuration
- Added opt-in batching to the **New and Updated Tasks** trigger, dispatching each changed record individually or in configured batches so a large backlog drains over several recurrences; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records. The initial sync begins on the first recurrence and backfills every record modified on or after the specified date, seeding each once and ignoring the trigger's visibility filters; recurrences after the sync completes are unaffected. Leave it empty to start from the first recurrence with no backfill
- Added the **List Users in Team** action for listing the users in a team
- Updated ID inputs to reject values that are not numeric Asana IDs
- Fixed test runs of the **Webhook** trigger failing with a signature mismatch error

### 2026-08-05

Removed **gid**, **resource_type**, and **layout** from **Optional Properties** default values (Asana returns these fields automatically, so requesting them is unnecessary)

Restructured action inputs into structured objects for an improved user experience:

- List actions (**List Tasks**, **List Projects**, **List Portfolios**, **List Users**, **List Sections**, and 11 others) group **Limit** and **Offset** into **Pagination**
- **Create Task** and **Update Task** group **Due At**, **Due On**, **Start At**, and **Start On** into **Scheduling**, and status-related inputs into **Task Status**
- **Create Project** and **Update Project** group settings inputs into **Project Settings**

### 2026-07-30

Added **Optional Properties** input to 21 actions across projects, tags, sections, custom fields, users, attachments, portfolios, status updates, and subtasks to customize which fields the API returns

### 2026-05-26

Added **New and Updated Tasks** polling trigger that monitors a project for changes via the `modified_since` parameter on Asana's `/tasks` endpoint. Results are partitioned into `created` and `updated` buckets based on each task's `created_at`/`modified_at` ISO 8601 timestamps

### 2026-05-18

Webhook HMAC secrets are now persisted in `crossFlowState` keyed by `context.flow.stableId` so they survive deployments. The **Webhook** trigger continues to read its array of secrets, and the per-resource event triggers their single secret, from instance-state as a fallback when no crossFlowState value exists yet — customers whose webhooks are already registered see no interruption. The legacy instance-state slot is migrated to `crossFlowState` and cleared on the next inbound notification or heartbeat for that flow

### 2026-04-30

Updated spectral version

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-16

Improved input field documentation with formatted URL links for better readability

### 2026-02-26

Added inline data sources for portfolios, custom fields, and attachments to enable dynamic dropdown selection

### 2025-12-02

Added support for granular scopes to the **OAuth 2.0** connection, allowing users to request specific permissions (e.g., tasks:read, projects:write) instead of full account access

### 2025-10-17

Enhanced webhook lifecycle management with improved event trigger handling and automated cleanup

### 2025-09-19

Added inline data sources for projects, sections, tags, tasks, teams, users, and workspaces to enhance data selection capabilities
