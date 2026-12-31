## Changelog

### 2026-12-31

Updated the file and folder dropdowns for large Drives, with related changes:
- Fixed the **File ID** dropdown (**List Files** data source) showing no files on a large Drive; it now lists files alphabetically and, when the full list takes longer than about 20 seconds, shows the most recently modified files that loaded
- Added **Folder ID**, **Include Subfolders**, and **Newest Files Only** filters to the **List Files** data source, and the matching **File List Folder ID**, **File List Includes Subfolders**, **File List Newest Files Only**, and **File List Page Size** inputs to the **Copy File**, **Delete File**, **Get File**, **Get File Metadata**, **List File's Export Types**, **Move File**, and **Update File** actions to narrow their **File ID** dropdown
- Updated **Page Size** on the **List Files** data source to set how many of the newest files load with **Newest Files Only**; it previously had no effect
- Updated the **List Folders** and **Select Drive** data sources to request only the fields a dropdown shows and, on a very large Drive, to stop at about 20 seconds with the items loaded so far
- Updated the **List Files** and **List Folders** data source descriptions to accurately reflect what they do

### 2026-12-30

Updated the component to return delete results, handle empty inputs and resume interrupted Drive Activity syncs:
- Updated **Delete File**, **Delete Webhook**, and **Empty Trash** to return a record confirming the deletion instead of an empty response
- Fixed **Get About** failing when **Fields** is left empty; it now returns all fields
- Updated **Search Files** to send no search query when every search input is empty
- Updated the **Drive Activity** polling trigger so a batched sync that stops part way resumes where it stopped on the next recurrence, and restarts its time window when Google no longer accepts the saved position
- Added an output schema to the **List Drives** action for improved field mapping during configuration

### 2026-12-18

Updated input descriptions and examples

### 2026-11-30

Updated the component to handle empty inputs and shared-drive files correctly:
- Fixed **Copy File** failing with a file-not-found error when **Folder ID** was left empty; an empty **Folder ID** or **File Name** is no longer sent
- Updated **Create File** and **Create Folder** to leave the parent folder out of the request when **Parent Folder ID** is empty
- Updated **Update File** to update only the metadata when **File Content** is empty, keep the file's name when **File Name** is empty, and leave the MIME type alone on a rename
- Updated **Move File**, **Get File**, and **List File's Export Types** to resolve files that live in shared drives
- Updated **Create Webhook for Drive** to watch the user's own changes when **Drive ID** is set to My Drive, instead of sending that value as a drive ID
- Updated **Raw Request** to fail with a connection error when the connection has no access token, instead of sending a request with an invalid token
- Added output schemas to the **Copy File**, **Create Folder**, **Move File**, and **List File's Export Types** actions for improved field mapping during configuration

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

### 2026-09-17

- Added opt-in batching to the **New and Updated Files** and **Drive Activity** triggers, dispatching each changed record individually or in configured batches so large backlogs drain in one recurrence; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records on the **New and Updated Files** and **Drive Activity** triggers. The initial sync begins when the instance is deployed and backfills every record modified on or after the specified date, seeding each once; the triggers' own filters continue to apply throughout. Leave it empty to start from the first recurrence with no backfill
- Added output schemas to 16 actions for improved field mapping during configuration
- Added inline action calling support to 22 actions for improved example output during configuration
- Updated **List Files**, **Search Files**, **List Folders**, and **Search Folders** to group their page-size and page-token inputs into **Pagination**, and **Search Files** to group its query controls into **Filters**; **Fetch All** stays a top-level toggle
- Updated **Page Size** so that leaving it empty uses the Google Drive default page size rather than 20, and a non-numeric value is rejected instead of being silently treated as 20
- Updated the **OAuth2** connection setup guidance to include the Drive Activity scope that the **Drive Activity** trigger requires
- Fixed the **New and Updated Files** trigger dropping every change past the first page whenever more than one page had accumulated, and resetting to the present instead of resuming from where it left off
- Fixed the **Drive Activity** trigger returning activity outside the configured **Trigger Events**, **File ID**, **Folder or Drive ID**, and **Consolidation Strategy** selections, and re-reporting activity it had already delivered on every recurrence
- Fixed the **Query Drive Activity** action ignoring its **File ID**, **Folder or Drive ID**, **Filter**, **Consolidation Strategy**, and **Page Token** inputs on the first page of results, and failing outright with **Fetch All** enabled whenever a page carried no activity
- Fixed **Search Files**, **Search Folders**, and **List Folders** failing or matching the wrong files when a **Search**, **Parent Folder ID**, or **Folder ID** value contained an apostrophe or a backslash
- Fixed the **List Files** and **List Folders** dropdowns showing two identical, indistinguishable rows when two items shared a name
- Fixed the **List Files** dropdown erroring when "My Drive" was selected
- Fixed the **Select Drive** dropdown failing when a page of results contained no drives

### 2026-05-18

**List Changes** (and the **New and Updated Files** polling trigger that wraps it) now persists its Google Drive page token in `crossFlowState` keyed by `context.flow.stableId` and `context.stepId` so it survives deployments while keeping per-step page tokens when a flow contains multiple **List Changes** steps. Existing instance-state page tokens are migrated transparently on the next run, with no re-baseline

### 2026-04-30

Updated spectral version

### 2026-03-31

Various modernizations and documentation updates

### 2025-11-19

Enhanced **Search Files** and **Search Folders** actions with shared drive support and improved query handling

### 2025-11-17

Enhanced list and search capabilities with automatic pagination:
- Added **Fetch All** option to List Files, List Folders, Search Files, Search Folders, and List Drives actions to automatically retrieve all results across multiple pages
- Improved **Raw Request** action to respect global debug settings for enhanced troubleshooting

### 2025-09-19

Enhanced **Get File** action to better handle larger file downloads with improved performance and memory optimization

### 2025-05-05

Enhanced **Drive Activity** trigger to watch multiple folders for improved monitoring capabilities
