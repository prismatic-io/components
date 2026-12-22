## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-12-09

Fixed an **OAuth 2.0** connection issue and improved action output and configuration:

- Fixed the Ops alert and Ops schedule actions, the **New Ops Alerts** trigger, and the **Select Ops Schedule** data source failing with a 401 "scope does not match" error on the **OAuth 2.0** connection
- Updated the **Delete Asset Object**, **Delete Ops Alert**, **Delete Organization**, and **Delete Organization Property** actions to return the deleted item's identifier and a confirmation message alongside the success flag
- Added output schemas to 50 actions for improved field mapping during configuration
- Added inline action calling support to 61 actions for improved example output during configuration
- Updated the component description to better summarize what the component does

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Refactored internal code

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-10-09

- Added opt-in batching to the **New Service Requests** and **New Ops Alerts** triggers, dispatching each new record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New Service Requests** and **New Ops Alerts** triggers for performing an initial sync. The initial sync begins on the first recurrence and seeds each request or alert created on or after the specified date once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-09-01

Restructured action inputs into structured objects for an improved user experience.

- Service desk list actions (**List Requests**, **List Comments**, **List Approvals**, **List Transitions**, **List SLA Information**, **List Customers**, **List Organizations**, **List Organization Users**, **List Service Desk Organizations**, **List Queues**, **List Queue Issues**, **List Request Types**, and **List Service Desks**) group their start-index and page-size inputs into **Pagination**
- Operations and Assets actions (**List Ops Alerts**, **List Ops Schedules**, **List Asset Schemas**, and **Search Asset Objects**) group their offset and page-size inputs into **Pagination**; across both sets, **Fetch All** stays a top-level toggle
- **Create Integration Alert** groups its optional responder, visibility, tagging, and alert-metadata inputs into **Additional Fields**, leaving **Message**, **Alias**, and **Description** as top-level inputs

### 2026-05-13

Added **JSM Operations** and **Assets / CMDB** support:

- Added **Integration Events** actions — **Create Integration Alert**, **Acknowledge Integration Alert**, **Close Integration Alert**, **Add Integration Alert Note**, and **Get Integration Alert Request** — backed by a new **GenieKey** API key connection for the Atlassian Ops integration ingestion API.
- Added **Ops Alerts** actions — **List Ops Alerts**, **Get Ops Alert**, **Create Ops Alert**, **Delete Ops Alert**, **Acknowledge Ops Alert**, **Close Ops Alert**, and **Snooze Ops Alert** — for the JSM Operations REST API.
- Added **Ops Schedules** actions — **List Ops Schedules**, **Get Ops Schedule**, and **Get Ops On-Call** — plus a **Select Ops Schedule** data source.
- Added **Assets / CMDB Objects** actions — **Search Asset Objects**, **Get Asset Object**, **Create Asset Object**, **Update Asset Object**, and **Delete Asset Object** — and **Schemas** actions — **List Asset Schemas**, **Get Asset Schema**, and **List Schema Object Types** — plus **Select Asset Schema** and **Select Asset Object Type** data sources.
- Expanded the **OAuth 2.0** connection's default scopes to cover Ops Management (`read`/`write`/`delete:ops-alert`, `read`/`write`/`delete:ops-config`) and Assets/CMDB (`read`/`write`/`delete:cmdb-object`, `cmdb-schema`, `cmdb-type`, and `read:cmdb-attribute`).
- Added shared cloudId resolution and pagination helpers for the JSM Ops (`offset`/`size` with `links.next`) and Assets (`startAt`/`maxResults`/`isLast`) response envelopes.
- **On New Request** Trigger — triggers on new service requests in a service desk
- **On New Ops Alert** Trigger — triggers on new alerts in JSM Operations

### 2026-04-30

Initial release of Jira Service Management component with support for **OAuth 2.0** and **Basic Authentication**, service request management, organizations, customers, request types, queues, webhook triggers, service desk ↔ customer and organization associations, organization properties, portal-only customer management, and dynamic data source dropdowns
