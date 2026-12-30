## Changelog

### 2026-12-30

Updated unit tests and examples

### 2026-12-18

Updated input descriptions and examples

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

### 2026-10-29

Updated initial sync on the **New and Updated Records** polling trigger to ignore the visibility filters; the backfill now seeds every record modified on or after the **Look-back Date** regardless of toggle state, and later recurrences remain unaffected

### 2026-10-13

- Added batching to the **New and Updated Records** polling trigger; enabling it changes the shape a downstream step receives
- Added initial sync to the **New and Updated Records** polling trigger via the **Look-back Date** input; the backfill begins on the first recurrence and each record is seeded once

### 2026-08-17

Restructured list action inputs into structured objects and improved paging reliability:

- Grouped the page and page-size inputs on **List Accounts** and **List Properties** into **Pagination**; **Fetch All** stays a top-level toggle
- Fixed **Fetch All** on **List Properties**, and the properties dropdown, so the account filter is applied to every page rather than only the first
- Fixed list actions, data sources, and the **New and Updated Records** trigger to return an empty result instead of erroring when no records match
- Added output schemas to the **List Accounts**, **List Properties**, **Get Property**, **Run Report**, and **Send Measurement Protocol Events** actions for improved field mapping during configuration
- Added inline action calling support across all actions for improved example output during configuration

### 2026-05-05

Added **New and Updated Records** trigger supporting Accounts and Properties

### 2026-04-30

Updated spectral version

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-27

Added optional **Account ID** input to **Run Report** action to support inline datasource dependencies

### 2026-03-16

Improved input field documentation with formatted URL links for better readability

### 2025-10-17

Added inline data sources for accounts and properties to enhance data selection capabilities
