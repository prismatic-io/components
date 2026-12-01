## Changelog

### 2026-12-01

Improved the **Fast Get** action, inline action support and component metadata:
- Added an optional **Detect Content Type** input to the **Fast Get** action that returns the file's MIME type from its extension instead of `application/octet-stream`; it is off by default
- Updated the **Return Buffer** input on the **Fast Get** action to show **(Deprecated)** in its label; it continues to work as before, and new steps should use **Detect Content Type** instead
- Added inline action calling support across all actions for improved example output during configuration
- Updated the component description and the **Append File**, **Delete File**, **Fast Get**, **Move File**, **Read File**, **Stat File** and **Write File** action descriptions to accurately reflect what they do

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-17

Fixed an error where building a code-native integration that imports the npm package failed on a native binary from the cpu-features dependency

### 2026-11-16

Fixed an error where importing the npm package in a code-native integration failed with "no published version matching signature"

### 2026-11-11

Refactored internal code

### 2026-11-11

Refactored internal code

### 2026-11-10

Added trigger batching and published the component as an npm package:

- Added opt-in batching to the **New or Modified Files** trigger, dispatching each changed file individually or in configured batches; enabling it changes the shape a downstream step receives
- Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-07-17

Added **Custom KEX Algorithms** connection input to allow specifying custom key exchange algorithms

### 2026-04-30

Updated spectral version

### 2026-02-24

- Added **New or Modified Files** polling trigger that detects new and modified files in a directory on a configured schedule
