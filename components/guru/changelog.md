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

### 2026-10-20

- Added batching to the **New and Updated Cards** trigger; enabling it changes the shape a downstream step receives
- Added a **Look-back Date** input to the **New and Updated Cards** trigger; the backfill begins on the first recurrence, seeds each record once, and ignores the trigger's filters

### 2026-06-05

Added the **New and Updated Cards** polling trigger that returns cards created or updated since the last run

### 2026-04-30

Updated spectral version

### 2026-04-07

Various modernizations and documentation updates

### 2026-02-26

Added inline data source for user groups to enable dynamic dropdown selection

### 2025-10-17

Enhanced webhook lifecycle management with improved trigger subscription handling and automated cleanup

### 2025-08-28

Initial release of component featuring management of various record types and webhook subscriptions
