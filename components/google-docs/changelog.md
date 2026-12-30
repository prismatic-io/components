## Changelog

### 2026-12-30

Updated the document actions:
- Added output schemas to the **Batch Update Documents**, **Create Document**, and **Get Document** actions for improved field mapping during configuration
- Added inline action calling support to the **Batch Update Documents**, **Create Document**, and **Get Document** actions for improved example output during configuration
- Updated **Create Document** and **Batch Update Documents** error messages to leave out the request body, so document content no longer reaches execution logs
- Updated **Get Document** to omit a blank **Suggestions View Mode**, and **Batch Update Documents** to omit blank **Required Revision ID** and **Target Revision ID** values, instead of sending empty values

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

Updated spectral to 10.34.1 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-06-29

Various modernizations and documentation updates

### 2026-04-30

Updated spectral version

### 2026-03-16

Improved input field documentation with formatted URL links for better readability

