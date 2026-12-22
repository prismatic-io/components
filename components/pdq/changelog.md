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

### 2026-11-04

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-02

Updated spectral to 10.34.1

### 2026-10-13

- Added opt-in batching to the **New Records** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records. The initial sync backfills every record inserted after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-08-14

Enhanced action configuration and connection security:
- Grouped the paging and query-control inputs on **List Devices**, **List Groups**, and **List Packages** into the **Pagination** and **Filters** structured objects; **Fetch All** remains a top-level toggle
- Fixed **List Devices** to send configured custom query parameters, which were previously discarded
- Changed the **API Key** connection field to a masked password field
- Added output schemas to the **Create Deployment**, **Get Device**, **List Devices**, **List Groups**, **Get Package**, and **List Packages** actions for improved field mapping during configuration
- Added inline action calling support across all actions for improved example output during configuration

### 2026-06-09

Added the **New Records** polling trigger for Devices and Groups, which checks for records added since the last run

### 2026-04-30

Updated spectral version

### 2025-08-29

Added data sources and inline data sources for Devices, Groups, and Packages:
- Updated all string input placeholders to follow Guru standards (using "Enter..." pattern)
- Fixed connection label to follow standards (removed component name from label)
- Added marketing categories configuration
