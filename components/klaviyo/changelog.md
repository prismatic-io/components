## Changelog

### 2026-12-18

Updated the **List List Profiles** action label to **List Profiles in List**

### 2026-12-07

Updated the **Excluded Audiences** input on the **Create Campaign** action to be optional, so a campaign can be created without excluding any lists or segments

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

Fixed the initial sync on the **New and Updated Campaigns** and **New and Updated Profiles and Lists** triggers dropping records when **Show New Records** or **Show Updated Records** was disabled; the sync now ignores those visibility filters and seeds every record in range

### 2026-10-29

Updated all actions and triggers to Klaviyo API revision 2026-07-15.

- Updated **Create Campaign** and **Update Campaign** to convert **Send Strategy** and **Tracking Options** values written for revision 2024-06-15 to the current shape, and **Create Campaign** to convert **Campaign Messages** the same way, so configured values keep working; email messages no longer send render options and SMS messages no longer send a label, which the new revision does not accept
- Updated **Get Campaign** and **List Campaigns** to map **Fields** selections made under revision 2024-06-15 to their current equivalents
- Updated **Upload Image** to raise a clear error when neither **Image URL** nor **File Data** is provided
- Added inline action calling support to 28 actions for improved example output during configuration

Reconfiguration notice: campaigns returned by **Create Campaign**, **Update Campaign**, **Get Campaign**, **List Campaigns**, and the **New and Updated Campaigns** trigger now follow revision 2026-07-15, so `sendStrategy` carries `method`, `datetime`, and `options` directly, `trackingOptions` returns `addTrackingParams` and `customTrackingParams` instead of `isAddUtm` and `utmParams`, and campaign-message details sit under `definition`. Nothing can be re-entered to restore the earlier keys; check any downstream step that reads them.

### 2026-09-28

- Added output schemas to 37 actions for improved field mapping during configuration
- Added inline action calling support to the **Get Account**, **Get Campaign**, **Get Event**, **Get Image**, **Get List**, **Get Profile**, **Get Segment**, **Get Template**, and **List Accounts** actions for improved example output during configuration
- Added opt-in batching to the **New and Updated Campaigns** and **New and Updated Profiles and Lists** triggers, dispatching each changed record individually or in configured batches so large backlogs drain in one recurrence; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records on the **New and Updated Campaigns** and **New and Updated Profiles and Lists** triggers. The initial sync backfills every record modified on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill
- Fixed the **New and Updated Campaigns** and **New and Updated Profiles and Lists** triggers reporting no changes on every recurrence, so new and updated records never reached the flow

### 2026-09-01

Restructured action inputs into structured objects for an improved user experience.

- Updated **Create Profile** and **Update Profile** to group their contact-channel and name inputs into **Contact Information**, and their remaining optional profile details into **Profile Details**
- Updated **Create Campaign** and **Update Campaign** to group their tracking, send, and delivery-strategy inputs into **Campaign Configuration**
- Updated **Create Event** to group its optional event metadata and value inputs into **Event Details**

### 2026-05-05

Added two new triggers using Klaviyo's server-side filter for efficient change detection:

- **New and Updated Profiles and Lists** for profiles and lists
- **New and Updated Campaigns** which requires a **Message Channel** input

### 2026-04-30

Updated spectral version

### 2026-02-26

Added inline data sources for segments, lists, and images to enable dynamic dropdown selection

### 2025-07-23

Added inline data sources for accounts, campaigns, events, profiles, and templates to enhance data selection capabilities
