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

### 2026-10-28

Various modernizations and documentation updates

### 2026-09-17

Restructured action inputs into structured objects for an improved user experience.

- **Track Events**, **Create Identity**, and **Create Alias** group their request delivery controls into **Delivery Options**
- **Download Data** groups its query controls into **Filters**
- **Query Funnel Saved Reports** groups its breakdown controls into **Segmentation**
- **Query Profile** groups its paging inputs into **Pagination** and its cohort and behavior inputs into **Cohort & Behavior Filters**
- Added inline action calling support to 20 actions for improved example output during configuration
- Added output schemas to 15 actions for improved field mapping during configuration

### 2026-04-30

Updated spectral version

### 2025-12-18

Enhanced **List Saved Funnels**, **Query Funnel Saved Reports**, **Create Pipeline**, **Delete Pipeline**, **Edit Pipeline**, and **List Pipelines** actions with inline data source support for improved usability:
- The **Funnel ID** input now displays available funnels directly in the dropdown
- The **Pipeline Name** input now displays available pipelines directly in the dropdown
