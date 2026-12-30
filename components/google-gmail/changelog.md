## Changelog

### 2026-12-30

Updated the triggers, inputs and actions:
- Added inline action calling support to 12 actions for improved example output during configuration
- Added output schemas to 11 actions for improved field mapping during configuration
- Fixed batched items from the **New and Updated Emails** trigger being tagged `created` for every change; deleted messages are now tagged `deleted`, and other changes, such as a label change or moving a message to the trash, are tagged `updated`
- Updated the **New and Updated Emails** trigger to take its starting point from the mailbox profile, so it also starts on an empty mailbox
- Updated the initial sync of the **New and Updated Emails** trigger to honor any label selected in **Label ID** and to include the parsed message on each seeded email when **Get Message Details** is on
- Fixed the **Managed Push Notification Events** trigger reading mailbox history for the authenticated account instead of the configured **Gmail User ID**
- Updated the **Managed Push Notification Events** trigger to remove the previous Pub/Sub topic and subscription when **Topic ID** or **Subscription ID** changes, once the new ones are in place
- Fixed the **To**, **CC**, **BCC**, **Labels**, **Labels to Add**, and **Labels to Remove** inputs failing when given a single value instead of a list
- Updated the component description to better summarize what the component does

### 2026-12-18

Updated the documentation and updated input descriptions and examples

### 2026-12-07

Updated the **Label ID** input on the **Create Push Notification (Watch Request)** action and the **Managed Push Notification Events** trigger to be optional; leaving it empty now watches every label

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

### 2026-10-20

Added large data sync capabilities to the **New and Updated Emails** polling trigger:

- Added opt-in batching to the **New and Updated Emails** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New and Updated Emails** trigger for performing an initial sync of email messages. The initial sync begins on the first recurrence and backfills every message received on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-04-30

Updated spectral version

### 2026-01-08

Added **Managed Push Notification Events** trigger to receive real time mailbox notifications

### 2025-11-21

Added **New and Updated Emails** polling trigger to check for mailbox changes at scheduled intervals

### 2025-11-14

Fixed an issue with **Raw Request** and **Service Account** authentication.

### 2025-10-13

Added subject impersonate user input option for enhanced email management capabilities.
