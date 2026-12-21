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

### 2026-11-02

Updated spectral to 10.34.1

### 2026-10-29

Updated the **New and Updated Indices** polling trigger so the initial sync delivers every matched index regardless of the **Show New Records** and **Show Updated Records** visibility settings; later recurrences apply those settings normally

### 2026-10-13

- Added batching to the **New and Updated Indices** polling trigger; enabling it changes the shape a downstream step receives
- Added an initial sync to the **New and Updated Indices** polling trigger via the **Look-back Date** input; the backfill seeds every index updated after the specified date once on the first recurrence

### 2026-05-20

Applied automated security patches and code formatting updates

### 2026-04-30

Updated spectral version

### 2026-04-21

Added **New and Updated Indices** polling trigger that checks for new and updated search indices in Algolia on a configured schedule

### 2026-04-10

Updated example payloads

### 2026-04-07

Added global debug support across all actions for improved troubleshooting

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-05

Added inline data source for index selection to enhance data selection capabilities across index-related actions
