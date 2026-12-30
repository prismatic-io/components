## Changelog

### 2026-12-30

Updated unit tests and examples

### 2026-12-18

Updated input descriptions and examples

### 2026-12-04

Updated spectral to 10.39.3 and updated dependencies:
- Removed lodash

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Refactored internal code

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

Updated dependencies:
- soap 1.11.0

### 2026-11-10

Refactored internal code

### 2026-11-05

Updated spectral to 10.38.5 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-07-02

Rebranded the Bing Ads component to Microsoft Advertising to reflect current branding and added Campaign Management REST actions:

- Added actions to create, update, delete, and retrieve **Campaigns**, **Ad Groups**, **Ads**, **Keywords**, **Budgets**, and **Audiences**
- Added a **Raw Request (REST)** action for arbitrary Campaign Management REST calls
- Added inline data sources to select campaigns and ad groups

### 2026-04-30

Updated spectral version

### 2026-04-21

Fixed **Add Offline Conversions Goal** action where `IsExternallyAttributed` was placed mid-sequence in the SOAP request, causing the strict `xs:sequence` parser to report `ConversionGoalNameNotPassed`; moved the element to the end so derived `OfflineConversionGoal` fields follow all base `ConversionGoal` fields per schema inheritance order

### 2026-04-16

Fixed **Add Offline Conversions Goal** action that was entirely non-functional due to malformed SOAP request payloads, causing all calls to fail with server-side parse errors

### 2026-04-14

Added sandbox environment toggle to the **OAuth 2.0** connection for switching between production and sandbox API endpoints

### 2025-04-30

Added global debug and inline data source features for enhanced debugging and data selection capabilities
