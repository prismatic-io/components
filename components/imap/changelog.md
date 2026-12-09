## Changelog

### 2026-12-09

Fixed several actions reporting success when the IMAP server refused or dropped a change, and fields returned as empty objects:
- Fixed **Add Flags**, **Set Flags**, and **Remove Flags From Message** reporting success when the server refused the change or silently dropped a flag; they now fail with an error naming the flags that are not valid IMAP flags (such as `two words` or `\Recent`) or, on **Add Flags** and **Set Flags**, that the mailbox does not store
- Updated the **Flags** input to trim each flag and ignore blank entries; a **Flags** value with no flag in it now fails before connecting
- Fixed **Delete Message**, **Search / List Mailbox Messages**, and **Append Message** returning `false` as a successful result when the server refused the request; they now fail with an error
- Updated **Delete Message** to refuse a **Message UID** containing `*`, such as `1:*`, so one value can no longer delete every message in the mailbox; single UIDs, lists, and closed ranges are still accepted
- Updated **Search / List Mailbox Messages** to fail when **Filter Options** is not a JSON object, instead of running a wider search than configured
- Fixed **List Mailboxes** returning each mailbox's `flags` as an empty object; it now returns an array of flag names
- Fixed **Download Message** returning each attachment's `headers` as an empty object; it now returns the attachment's headers

### 2026-12-02

Added output schemas and inline action calling, and fixed defects in several actions and the **New Emails** polling trigger:
- Fixed **New Emails** silently skipping emails when the server refused the mailbox status request or the **Look-back Date** search; the recurrence now fails instead
- Fixed **New Emails** skipping emails after the server reset the mailbox's message UIDs while a **Look-back Date** was set; it now runs the initial sync again from that date
- Fixed **New Emails** delivering some emails twice, such as an email that arrived while a recurrence was fetching
- Fixed **New Emails** stopping on an email whose body could not be parsed when **Fetch Content** is on; it now delivers that email with a `parseError` field
- Updated **New Emails** to mark as read only the emails it delivered, and to fail the recurrence when the server refuses **Mark as Read** instead of delivering the emails unread
- Fixed **Set Flags** returning `false` without changing any flags, because it never opened the mailbox; it now also requires at least one flag, since an empty list would clear every flag on the messages
- Fixed **Get Mailbox Status** returning `false` as a successful result when the server refused the status request; it now fails with an error
- Fixed **Copy Message** returning an empty `uidMap`; it now maps each source UID to its destination UID
- Updated **Download Message** to open the mailbox read-only, so downloading a message no longer clears its `\Recent` flag, and to fail with an error naming the UID and mailbox when the message is not found, instead of a parser error
- Updated the **Download Message** UID input label from **Message Index or ID** to **Message UID**, since the action looks messages up by UID only
- Added output schemas across all actions for improved field mapping during configuration
- Added inline action calling support across all actions for improved example output during configuration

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

### 2026-11-03

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-10-20

Added opt-in batching and an initial sync to the **New Emails** polling trigger:

- Added opt-in batching to the **New Emails** trigger, dispatching each new email individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New Emails** trigger for performing an initial sync of emails. The initial sync begins on the first recurrence and backfills every email received on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-04-30

Updated spectral version

### 2026-04-07

Added global debug support across all actions for improved troubleshooting

### 2026-02-18

- Added **New Emails** polling trigger to fetch new emails from a specified mailbox on a recurring schedule

### 2025-07-21

- Modified **Download Message** action for enhanced functionality and improved message handling
- Added metadata fields to the **Download Attachment** action for better message processing capabilities
- Modernized IMAP component and added more metadata fields to actions for improved email management and processing
