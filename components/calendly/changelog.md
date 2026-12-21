## Changelog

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

### 2026-11-03

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-10-29

Fixed the **New and Updated Events** trigger's initial sync silently dropping records when **Show New Records** or **Show Updated Records** was disabled; the sync now delivers every matched record regardless of those toggles

### 2026-10-28

Various modernizations and documentation updates

### 2026-09-15

Updated the component with expanded connection defaults and improved configuration and polling capabilities:
- Updated the **OAuth 2.0** connection to default to the full set of permission scopes required by this component's actions, triggers, and datasources
- Added inline action calling support across all actions for improved example output during configuration
- Added output schemas across all actions for improved field mapping during configuration
- Added opt-in batching to the **New and Updated Events** trigger, dispatching each changed record individually or in configured batches so large backlogs drain in one recurrence; enabling it changes the shape a downstream step receives
- Added an optional **Look-Back Date** input to the **New and Updated Events** trigger for performing an initial sync of records. The initial sync backfills every record modified on or after the specified date, beginning on the first recurrence and seeding each record once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-06-08

Added the **New and Updated Events** polling trigger that checks for scheduled events created or updated since the last run

### 2026-05-20

Applied automated security patches and code formatting updates

### 2026-05-13

Added **Organizations** inline datasource, enabling a dropdown selector for the **Organization** input across all Calendly actions and removing the need to paste organization URIs manually. Additionally added the **Organization** input to actions whose inline datasources depend on it (Get Event, Cancel Event, List Event Invitees, Get Event Invitee, Get Event Type, Create Share, List Event Type Available Times, Remove User from Organization).

### 2026-04-30

Updated spectral version

### 2026-03-27

Added **Organization** input to **Get Routing Form** and **List Routing Form Submissions** actions to support inline datasource dependencies

### 2026-03-16

Improved input field documentation with formatted URL links for better readability


### 2026-02-11

Applied component standardization and enhanced data source capabilities:

- Added debug support for API client operations
- Enhanced data sources with optional UUID extraction capability

### 2025-10-17

Enhanced webhook lifecycle management with improved trigger subscription handling and automated cleanup
