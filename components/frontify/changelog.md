## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-12-01

Fixed debug logging, folder pagination and duplicate trigger output, and added inline action calling support and output schemas:
- Fixed debug mode writing the connection token, request variables such as webhook secrets, and response values to the logs; debug logs now record each request's operation name and the structure of its variables, data and errors, without their values
- Fixed **List Library Folders** and **List Workspace Project Folders** ignoring **Page** and **Page Size**, which made **Fetch All** request the first page repeatedly on more than 25 folders
- Fixed the **New and Updated Assets** trigger emitting the same asset more than once when the library changed while its pages were being read
- Added inline action calling support to 37 actions for improved example output during configuration
- Added output schemas to 37 actions for improved field mapping during configuration

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Updated the component description to better summarize what the component does

### 2026-11-10

Refactored internal code

### 2026-11-09

Updated spectral to 10.39.1

### 2026-11-05

Updated spectral to 10.39.0

### 2026-11-04

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-10-20

Added large data sync support to the **New and Updated Assets** polling trigger:

- Added opt-in batching to the **New and Updated Assets** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records. The initial sync begins on the first recurrence and backfills every record modified on or after the specified date, seeding each once and ignoring the visibility filters; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-07-21

Restructured action inputs into structured objects for an improved user experience.

- **Create Asset** and **Update Asset** group optional metadata inputs into **Additional Fields**
- List actions (**List Users**, **List User Groups**, **List Asset Comments**, **List Related Assets**, **List Brand Libraries**, **List Brand Workspace Projects**, **List Library Assets**, **List Library Collaborators**, **List Library Collections**, **List Library Folders**, **List Webhooks**, **List Workspace Project Assets**, and **List Workspace Project Folders**) group page controls into **Pagination**; **Fetch All** stays a top-level toggle

### 2026-06-05

Added the **New and Updated Assets** polling trigger, which checks a library for assets created or modified since the last run

### 2026-04-30

Updated spectral version

### 2026-04-08

Updated links to Frontify developer documentation.

### 2026-03-27

Added optional **Brand ID** and **Library ID** inputs to folder and collection actions to support the inline datasource dependency chain (Brand → Library → Folder/Collection):

- **Delete Folders**
- **Move Folders**
- **Update Folder**
- **Delete Collection**
- **Update Collection**
- **Get Library**
- **List Library Assets**
- **List Library Collaborators**
- **List Library Collections**
- **List Library Folders**

### 2026-02-26

Added inline data sources for workspace project folders, webhooks, related assets, library folders, and library collections to enable dynamic dropdown selection
