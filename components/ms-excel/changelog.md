## Changelog

### 2026-12-18

Updated the **Column ID** input label on the **Create Column** action to **Column Index**, which is the position it sets

### 2026-12-04

- Updated node-xlsx from 0.17.1 to 0.25.0, resolving two high-severity vulnerabilities (CVE-2023-30533, GHSA-5pgg-2g8v-p4x9) in the transitive xlsx dependency
- Updated action descriptions and input comments for consistency and grammar
- Added output schemas to 23 actions for improved field mapping during configuration
- Added inline action calling support across all actions for improved example output during configuration

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Updated the component description to better summarize what the component does

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-06

Updated spectral to 10.38.5 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-06-24

Grouped the OData query inputs into structured objects on the List Rows, List Columns, List Tables, and List Worksheets actions (breaking: these input keys are now nested). Paging controls (`$top`, `$skip`, `$skipToken`) are nested under **Pagination**, and sort/filter controls (`$filter`, `$orderBy`, `$search`) under **Filters**. The response-shaping inputs (`$select`, `$expand`, `$format`) and `fetchAll` remain top-level inputs.

### 2026-04-30

Updated spectral version

### 2026-02-24

Added support for **OneDrive** and **SharePoint** connections, enabling workbook access from shared drives and sites

### 2025-07-10

- Added inline data sources for selecting columns, tables, workbooks, worksheets, and drives or sites to enhance data selection capabilities

### 2025-07-04

- Added drive name labels for better readability in the user interface
