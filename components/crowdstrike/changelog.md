## Changelog

### 2026-12-29

Initial release of the CrowdStrike Falcon component, in beta, for managing hosts, alerts, and indicators of compromise in CrowdStrike Falcon, with **OAuth 2.0 Client Credentials** and **API Client Credentials** connections:

- Added 36 actions for hosts, host groups, alerts, custom indicators, vulnerabilities, Real Time Response sessions, and threat intelligence, including **Contain Host**, **Execute RTR Command**, **Update Alerts**, and a **Raw Request** action, with data sources for selecting hosts, host groups, and indicator types, severities, and platforms
- Added the **New or Updated Alerts** polling trigger, which detects created and updated alerts and offers opt-in batching, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New or Updated Alerts** trigger for performing an initial sync of alerts. The initial sync begins on the first recurrence and backfills every alert modified on or after the specified date, seeding each once and ignoring the visibility filters; once it completes, later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill
- Added output schemas to 34 actions for improved field mapping during configuration
- Added inline action calling support to 35 actions for improved example output during configuration
- Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types
