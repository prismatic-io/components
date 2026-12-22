## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-11-19

Updated to Gusto API version 2026-06-15. Version 2026-02-01 reaches end of life on June 15, 2027.

- Fixed the **Find Employee by Email** action and the **Select Employee** and **Select Pay Schedule** data sources to read every page of results when there are more than 9 pages
- Added output schemas to 16 actions for improved field mapping during configuration
- Updated dependencies and refactored internal code: tsdown 0.23.7

### 2026-11-11

Updated the component description to better summarize what the component does

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-02

Updated spectral to 10.34.1 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-05-21

Added **Fetch All** input to list actions to retrieve all records across pages in a single call:
- **List Companies**
- **List Company Admins**
- **List Employees**
- **List Pay Schedules**
- **Get Webhook Events**

### 2026-05-05

Enhanced employee and webhook capabilities:
- Updated to Gusto API version 2026-02-01
- Added **Self Onboarding** and **Additional Fields** inputs to **Create Employee** action
- Made **Email** required on **Find Employee By Email** action
- Updated **Get Webhook Events** action to replace deprecated page/per pagination with **Resource UUID**, **Limit**, and **Sort Order** inputs

### 2026-04-07

Added trigger documentation

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-16

Improved input field documentation with formatted URL links for better readability

### 2026-02-26

Added inline data sources for employees and pay schedules to enable dynamic dropdown selection

### 2025-07-16

Removed deprecated API token connection in favor of OAuth 2.0

### 2025-07-14

Added API version support for compatibility with latest Gusto API
