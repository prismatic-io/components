## Changelog

### 2026-12-18

Updated the **Microsoft Entra ID** input label on the **Get Directory Audit** action to **Audit Log ID**, which is the ID it takes

### 2026-12-02

Updated the **Resource Change** trigger and the user and group list actions:
- Added scheduled renewal to the **Resource Change** trigger so its Microsoft Graph subscription no longer lapses at expiry; set a schedule on the trigger and each scheduled run renews the subscription to just under the 29-day maximum for users and groups, or creates a new one if it has already expired
- Fixed **List Users** and **List Group Members** rejecting a filled **Search** and ignoring **Count**; both now send the header Microsoft Graph requires for these queries
- Fixed **Fetch All** dropping the total that **Count** returns; the result now keeps the count from the first page

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-18

Updated actions, data sources, and the **Resource Change** trigger:

- Fixed the **Resource Change** trigger failing on redeploy when a subscription for a selected change type already existed; a redeploy now replaces the previous subscription so a changed **Resource**, **Change Type**, or connection takes effect
- Fixed **Delete Subscriptions from Endpoint** deleting no subscriptions; it now deletes every subscription on the given **Notification URL** and returns their IDs
- Fixed **Assign Mobile App** creating group-targeted assignments without the selected group; **Group ID** is now sent only for group and exclusion group targets
- Fixed the **Select Mobile App Assignment** data source failing to load
- Fixed **List Software Update Status Summary** failing when **Fetch All** is on; **Fetch All** has no effect on this action
- Updated **Create Subscription** to detect an existing subscription on the notification URL whose change types are a comma-separated list
- Updated **Delete Managed Device**, **Delete Managed App**, **Delete User**, **Delete Group**, **Delete Group Member**, **Delete Mobile App Assignment**, and **Delete Subscription by ID** to return a record with a success flag, the deleted ID, and a message
- Updated **Retire Managed Device**, **Wipe Device**, **Assign Mobile App**, and **Update User** to return a confirmation message instead of an empty result
- Updated the **Top** and **Skip** inputs on list actions to number inputs
- Updated **List Mobile App Assignments** to group its paging inputs into **Pagination** and its query inputs into **Filters**; **Fetch All** stays a top-level toggle
- Added output schemas to 54 actions for improved field mapping during configuration
- Added inline action calling support to 54 actions for improved example output during configuration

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

### 2026-11-02

Updated spectral to 10.34.1 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-08-13

Restructured action inputs into structured objects for an improved user experience.

- List actions (**List Users**, **List Managed Devices**, **List Mobile Apps**, **List Managed Apps**, and **List Detected Apps**) group their OData inputs into **Pagination** and **Filters**; **Fetch All** stays a top-level toggle
- **List Directory Audits** groups its OData inputs into **Pagination** and **Filters**; **Fetch All** stays a top-level toggle
- **List Domains** groups its OData inputs into **Pagination** and **Filters**
- **List Groups**, **List Group Members**, and **List Software Update Status Summary** group their OData query inputs into **Filters**
- **Update User** groups **First Name** and **Last Name** into a **Name** structured object
- **Update Software Update Status Summary** groups device-level compliance counts into **Device Counts** and user-level compliance counts into **User Counts**
- **Create Managed App**, **Update Managed App**, **Create Group**, and **Update Group** group their secondary metadata inputs into **Additional Fields**
- Renamed the **Resource Trigger** trigger to **Resource Change**

### 2026-04-30

Updated spectral version

### 2026-04-07

Added global debug support across all actions for improved troubleshooting

### 2026-04-06

Added Fetch All pagination support to **List Managed Devices**, **List Users**, **List Detected Apps**, **List Managed Apps**, and **List Group Members** actions

### 2026-02-26

Added inline data sources for users, subscriptions, directory audits, device configurations, device compliance policies, and compliance policy setting summaries to enable dynamic dropdown selection

### 2025-12-09

Fixed an issue related to **Add Group Member** action to correctly add members to groups

### 2025-10-17

Enhanced webhook trigger reliability with automatic subscription renewal and cleanup of orphaned webhooks

### 2025-07-11

Added group member management actions:
- **Add Group Member** - Add a single member to a Microsoft Intune group
- **Add Group Members** - Add multiple members to a group in bulk

### 2025-05-15

Added **Client Credentials** connection type for server-to-server authentication with Microsoft Intune
