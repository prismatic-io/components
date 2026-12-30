## Changelog

### 2026-12-30

Added the **Delete Calendar Permanently** action, output schemas and inline action calling, along with event and trigger fixes:
- Added the **Delete Calendar Permanently** action, which deletes a secondary calendar and its events
- Updated the **Delete Calendar** description to state that it removes a subscribed calendar from the user's calendar list
- Added output schemas to 10 actions for improved field mapping during configuration
- Added inline action calling support to 10 actions for improved example output during configuration
- Updated the **Attendees** input on **Create Event** and **Update Event** so it no longer defaults to sample attendees
- Updated the **Calendar Change Events** trigger's error messages for a flow with no stored watch and for a request that does not match the stored watch
- Fixed the **Select Event** data source showing "undefined" instead of the start and end times of timed events
- Fixed batching on the **New and Updated Events** trigger dropping events it could not classify as created, updated or deleted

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

### 2026-11-02

Updated spectral to 10.34.1

### 2026-10-21

- Added opt-in batching to the **New and Updated Events** trigger, dispatching each changed record individually or in configured batches so large backlogs drain in one recurrence; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records. The initial sync backfills every record modified on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-04-30

Updated spectral version

### 2026-03-31

Various modernizations and documentation updates

### 2026-01-26

Added calendar event monitoring capabilities:
- **Calendar Change Events** - Lifecycle webhook trigger that automatically manages Google Calendar push notification subscriptions when instances are deployed or deleted, with support for Push Notifications and Log Messages branches
- **New and Updated Events** - Polling trigger that monitors calendars for new and updated events on a configured schedule

### 2025-07-31

Modernized component with inline data sources for selecting Calendars and Events.

### 2025-04-26

Enhanced event management capabilities:
- Added "Send Updates" option to **Update Event** and **Delete Event** actions
- Implemented email invitations to attendees on **Create Event**
- Added Conference Event field support
- Fixed attendee input handling
