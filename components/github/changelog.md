## Changelog

### 2026-12-18

Updated the documentation and updated input descriptions and examples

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

### 2026-11-04

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-10-28

Various modernizations and documentation updates

### 2026-10-27

Updated to GitHub REST API version 2026-03-10 and refined action labels, inputs, and webhook events:

- Updated every action, trigger, and data source except **Raw Request** to call the new API version, so **Create Workflow Dispatch Event** now returns the dispatched run's ID and URLs instead of an empty result; **Raw Request** still sends no version header
- Updated the labels of 18 actions to verb-resource order, such as **Create Pull Request** (previously **Pulls Create**); action keys are unchanged, so existing steps keep working
- Updated the **Events** list on the **Create Repository Webhook** action and the **Event Webhook** trigger to the events GitHub delivers to repository webhooks, adding 17 such as `check_run`, `dependabot_alert`, and `secret_scanning_alert` and removing 13 that never fired
- Updated the **Create Pull Request** action to remove the **Issue Number** input, which was never sent to GitHub, and the **Create Reference** action to remove the **Key** input, which GitHub does not document
- Fixed the **Select Issue** data source so an issue picked on **List Issue Comments** returns that issue's comments instead of a not-found error or another issue's comments

Reconfiguration notice: issues and pull requests returned by **List Repository Issues**, **Create Pull Request**, **List Pull Requests**, and the **New and Updated Records** trigger no longer include `assignee` (read `assignees` instead) or `merge_commit_sha`, and repository objects, such as those from **List Organization Repositories**, no longer include `has_downloads`, `use_squash_pr_title_as_default`, or `master_branch`. Check any step that reads those fields.

### 2026-09-29

- Added opt-in batching to the **New and Updated Records** trigger, dispatching each changed record individually or in configured batches, with each recurrence returning at most 500 records (oldest first) so large backlogs drain over later recurrences; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New and Updated Records** trigger for performing an initial sync of records. The initial sync begins on the first recurrence and backfills every record modified on or after the specified date, seeding each once and ignoring the visibility filters. Leave it empty to start from the first recurrence with no backfill
- Added output schemas to 15 actions for improved field mapping during configuration
- Added inline action calling support to 18 actions for improved example output during configuration
- Updated the **Repos List For Org**, **Orgs List For Authenticated User**, **Issues List For Repo**, **Issues List Comments**, and **Pulls List** actions to group their page and per-page inputs into **Pagination** for an improved user experience; **Fetch All** stays a top-level toggle on **Issues List For Repo**
- Added documentation for the **Webhook** trigger and prerequisites for the **OAuth 2.0** connection
- Fixed the **New and Updated Records** trigger so a record created during the same second the previous recurrence ran is delivered as a new record instead of being classed as updated, which dropped it when **Show Updated Records** was off
- Fixed the **Event Webhook** trigger so redeploying an instance no longer leaves an extra GitHub webhook registered on the repository, which previously caused each event to be delivered once per deployment; changing **Owner**, **Repository Name**, or **Events** now deletes the existing webhook before creating its replacement
- Fixed the **Issues List For Repo** action so the **Per Page** input is sent to GitHub as the API page-size parameter and **Fetch All** advances through pages instead of repeatedly fetching the first page

### 2026-06-02

Added **New and Updated Records** polling trigger that monitors a repository's issues and pull requests, routing newly created records to the `created` branch and modified records to the `updated` branch

### 2026-04-30

Updated spectral version

### 2026-04-07

Added global debug support across all actions for improved troubleshooting

### 2026-01-21

Added **Event Webhook** trigger that automatically creates and manages GitHub webhooks using lifecycle handlers

### 2025-11-19

Enhanced webhook triggers to support simulated test executions

### 2025-11-05

- Added inline data sources for organizations, issues, pull requests, and users to enhance data selection capabilities
- Added pagination support with sortBy functionality for improved data handling
- Enhanced **List Pull Requests** action with repository-specific filtering
