## Changelog

### 2026-12-18

Updated the documentation and updated input descriptions and examples

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Updated the component description to better summarize what the component does

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-05

Updated spectral to 10.38.5 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-07-21

Restructured action inputs into structured objects for an improved user experience.

- **Create Contact**, **Create Session**, and **Update Session** group their related inputs into a **Group** structured object
- **Create User** groups related inputs into **License** and **Additional Fields** structured objects
- **Update User** groups optional settings into an **Additional Fields** structured object
- **Assign Device** groups **Current Password**, **Enable Easy Access**, and **Assign Mode** into an **Assignment Options** structured object

### 2026-04-30

Updated spectral version

### 2026-04-21

Added **New Records** polling trigger that checks for new devices, users, or groups in TeamViewer on a configured schedule, using ID-based change detection

### 2026-04-10

Updated Example Payloads

### 2026-02-26

Added inline data source for sessions to enable dynamic dropdown selection

### 2025-08-15

Added data sources and inline data sources for contacts, policies, users, and user roles to enhance data selection capabilities
