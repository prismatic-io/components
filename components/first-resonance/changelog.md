## Changelog

### 2026-12-18

Updated the **Import Purchase Order from Quickbooks** action label to **Import Purchase Order from QuickBooks**

### 2026-12-01

Fixed debug mode logging, with related updates:
- Fixed debug mode printing each GraphQL request's query text and variable values to the execution logs, which could expose a credential written into a query or passed as a variable; debug logs now record only the operation name, type and query length, and the variables by shape
- Fixed debug mode logging nothing when a request failed; a failed request now logs its trace ID, HTTP status and the code and path of each GraphQL error
- Added inline action calling support to the **Import Purchase Order from Quickbooks** action for improved example output during configuration
- Updated the component description and the **Trigger** description to accurately reflect what they do

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Refactored internal code

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-04

Updated spectral to 10.38.5 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-04-30

Updated spectral version

### 2026-04-06

Changed **GraphQL Variables** input type from code editor to key/value mapping for feature parity with customer reference component. Enabled fr-client-app request header for API attribution. Added **Development** environment option to connection settings.

### 2026-01-27

**Import Purchase Order from QuickBooks** action added to streamline purchase order creation in First Resonance ION from existing QuickBooks purchase order data.

### 2025-06-24

Initial release of the First Resonance ION component for manufacturing integrations
