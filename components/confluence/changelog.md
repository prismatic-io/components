## Changelog

### 2026-12-18

Updated the documentation and updated input descriptions and examples

### 2026-12-01

Fixed credentials appearing in debug logs and updated output schemas and descriptions:
- Fixed the **Raw GraphQL Request** action writing the connection's credentials, the query text and response values to the execution logs when debug mode was enabled; debug logs now record the operation by name, type and length, the variables and response data by shape, and errors by code and path
- Updated the output schemas of the **Create Page**, **Get Attachment**, **Get Page**, **Get Space**, **List Spaces**, and **Update Page** actions with additional optional fields, for improved field mapping during configuration
- Updated the component description and the **New Spaces** description to accurately reflect what they do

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

### 2026-09-30

- Grouped the pagination inputs on the **List Pages**, **List Pages in Space**, **List Spaces**, **List Attachments**, **Get Attachments for Page**, **List Content Properties for Page**, **List Content Properties for Attachments**, and **List Content Properties for Custom Content** actions into a **Pagination** object, and grouped the optional retrieval and expansion inputs on the **Get Page** action into an **Additional Fields** object
- Added inline action calling support to 31 actions for improved example output during configuration
- Added output schemas to 22 actions for improved field mapping during configuration
- Added opt-in batching to the **New and Updated Pages** and **New Spaces** triggers, dispatching each changed record individually or in configured batches so large backlogs drain in one poll cycle; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records on the **New and Updated Pages** and **New Spaces** triggers. The initial sync backfills every record modified on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-04-30

Updated spectral version

### 2026-03-31

Various modernizations and documentation updates

### 2026-02-26

Added inline data source for attachments to enable dynamic dropdown selection

### 2026-01-27

Added polling triggers for monitoring Confluence content:
- **New Spaces** - Polling trigger that checks for new spaces on a configured schedule
- **New and Updated Pages** - Polling trigger that monitors pages for new and updated content on a configured schedule, categorizing changes by type
