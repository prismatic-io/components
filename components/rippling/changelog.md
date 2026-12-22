## Changelog

### 2026-12-18

Updated input descriptions and examples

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

### 2026-11-03

Updated spectral to 10.34.1

### 2026-10-29

Updated the **New and Updated Records** trigger so the initial sync ignores the **Show New Records** and **Show Updated Records** visibility toggles, delivering every matched record during the backfill; later recurrences apply them normally

### 2026-10-09

- Added opt-in batching to the **New and Updated Records** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New and Updated Records** trigger for performing an initial sync of records. The initial sync begins on the first recurrence and backfills every record modified on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-09-01

Grouped related optional inputs into structured objects for clearer configuration:

- **All list actions**: grouped pagination inputs (Limit and Offset on V1 actions; Order By and Cursor on V2 actions; Next and Limit on **Get Company Activity (V1)**) into a **Pagination** object; **Fetch All** remains a top-level toggle
- **Post Ats Candidates Push Candidate (V1)**: grouped Name, Email, and Phone Number into a **Name & Contact Information** object; Salary Unit, Salary Per Unit, Signing Bonus, Equity Shares, and Currency into a **Compensation** object; and Job Title, Start Date, Department, Employment Type, and Attachments into an **Additional Fields** object
- **Get Leave Requests (V1)**: grouped Start Date, End Date, From, and To into a **Date Range Filters** object
- **Put Groups Group Id (V1)** and **Patch Groups Group Id (V1)**: grouped Name, Spoke ID, Users, and Version into an **Additional Fields** object
- **Update Custom Object (V2)**: grouped Name, Description, Category, Plural Label, and Owner Role into an **Additional Fields** object

### 2026-05-14

Added bulk pagination support to V1 and V2 list actions, allowing users to fetch all pages of results in a single action invocation

### 2026-04-30

Updated spectral version

### 2026-04-21

Added **New and Updated Records** polling trigger that checks for new and updated workers, users, departments, and teams in Rippling on a configured schedule

### 2026-03-05

Added inline data sources for workers, departments, teams, users, work locations, employment types, job functions, supergroups, business partner groups, and object categories to enable dynamic dropdown selection

### 2026-02-25

Added comprehensive V2 API actions with improved filtering, expansion, and sorting support:

- **Business Partner Groups** - List, Get, Create, and Delete business partner groups
- **Business Partners** - List, Get, Create, and Delete business partners
- **Companies** - List companies
- **Custom Fields** - List custom fields
- **Custom Objects** - List, Get, Create, Update, and Delete custom objects
- **Departments** - List and Get departments
- **Employment Types** - List and Get employment types
- **Entitlements** - List entitlements
- **Job Functions** - List and Get job functions
- **Object Categories** - List, Get, Create, Update, and Delete object categories
- **Supergroups** - List and Get supergroups
- **Teams** - List and Get teams
- **Users** - List and Get users
- **Work Locations** - List and Get work locations
- **Workers** - List and Get workers
- **Get SSO Me** - Retrieve current user information
- **Raw Request (V2)** - Make custom V2 API requests
