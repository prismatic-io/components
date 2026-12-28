## Changelog

### 2026-12-28

Added region and API version options to the connections, grouped related action inputs, and fixed several request issues:

- Added optional **Region** and **API Version** inputs to the **OAuth 2.0** and **Access Token** connections. **Region** picks the United States, Europe or Australia API host (United States by default); **API Version** sends that Intercom API version with every request, and when left blank the version set for the app in the Intercom Developer Hub applies as before. An `Intercom-Version` header set on **Raw Request** overrides it
- Updated **Create Company** and **Update Company** to group their optional company inputs into **Company Details**, **Create Contact** and **Update Contact** to group their avatar, sign-up, last-seen and email subscription inputs into **Additional Fields**, and **List Companies** and **List Contacts** to group their paging inputs into **Pagination**; **Fetch All** stays a top-level toggle. Integrations upgraded in the designer keep their settings; in an integration managed as YAML or through the API, move those inputs under **Company Details**, **Additional Fields** and **Pagination**
- Updated **Create Company**, **Update Company**, **Create Contact** and **Update Contact** to leave out optional inputs that are blank or whitespace only instead of sending them as empty values; a blank **Unsubscribed From Emails** is no longer sent as false
- Fixed **Create Ticket** creating tickets without the values entered in **Ticket Attributes**
- Fixed **Search Contacts** ignoring **Starting After Cursor** and returning the first page again
- Fixed **Fetch All** on **List Companies** and **List Contacts** ignoring **Order** and, on **List Companies**, the filters; it now also follows next-page links and stops on the last page
- Fixed **List Companies** returning an empty result when filtered by **Company ID** or **Name**; it now returns the matching company as a one-item list
- Fixed **Raw Request** forcing a JSON content type on multipart requests that send **Form Data** or **File Data**
- Updated the **Select Contact** data source to label a contact that has no name by its email, or by its ID when it has neither
- Updated the **Retrieve a ticket** action label to **Retrieve Ticket**
- Added output schemas to 23 actions for improved field mapping during configuration
- Added inline action calling support to 24 actions for improved example output during configuration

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

### 2026-11-02

Updated spectral to 10.34.1

### 2026-10-19

- Added an optional **Look-back Date** input to the **New and Updated Records** trigger for performing an initial sync of records. The initial sync begins on the first recurrence and backfills every record modified on or after the specified date, seeding each once and ignoring the trigger's filters; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill
- Added opt-in batching to the **New and Updated Records** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives

### 2026-05-20

Applied automated security patches and code formatting updates

### 2026-04-30

Updated spectral version

### 2026-04-21

Added **New and Updated Records** polling trigger that checks for new and updated contacts or companies in Intercom on a configured schedule

### 2026-03-31

Various modernizations and documentation updates

### 2025-08-15

- Added comprehensive data sources and inline data sources for companies, contacts, tags, tickets, and ticket types
