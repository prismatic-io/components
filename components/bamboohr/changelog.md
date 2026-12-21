## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-16

Updated table row writes, error reporting, and employee selection:

- Updated **Add Employee Table Row** and **Update Employee Table Row** to use BambooHR's v1_1 table row endpoints in place of the v1 endpoints
- Updated error messages to include the reason BambooHR returns for a rejected request, such as the table field and value it did not accept
- Updated requests to retry automatically when BambooHR rate limits them (HTTP 429), honoring its Retry-After delay, and to retry read requests that fail with a network error
- Fixed the **Select Employee** data source listing employee field names (such as Display Name) instead of employees in every **Employee ID** dropdown; it now lists employees by name
- Added inline action calling support to 24 actions for improved example output during configuration
- Added output schemas to 11 actions for improved field mapping during configuration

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

### 2026-10-20

Added large data sync support to the **Changed Employees** trigger:

- Added opt-in batching to the **Changed Employees** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of employees. The initial sync begins on the first recurrence and backfills every employee changed on or after the specified date, seeding each once and ignoring the trigger's filters; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-07-27

Enhanced multiple actions to return more informative API responses:

- Updated **Upload Employee File** and **Upload Company File** actions to return the `Location` header from the API response
- Updated **Create Employee** action to return the employee `id` and `Location` header from the API response
- Updated **Add Employee Table Row** action to return a descriptive success message instead of an empty response
- Updated **Create Employee File Category** and **Create Company File Category** actions to return status-based success messages reflecting the API response code

### 2026-05-26

Added **Changed Employees** polling trigger to detect new, updated, and deleted employees in BambooHR on a configured schedule

### 2026-04-30

Updated spectral version

### 2026-04-07

Added trigger documentation and global debug support across all actions for improved troubleshooting

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-24

Added **Employee File ID** inline data source input to **Delete Employee File** and **Get Employee File** actions for selecting employee files from a dropdown

### 2026-02-26

Added inline data sources for company files and employee files to enhance file selection capabilities

### 2025-11-19

Enhanced webhook triggers to support simulated test executions

### 2025-01-03

Added data sources and inline data sources for employees
