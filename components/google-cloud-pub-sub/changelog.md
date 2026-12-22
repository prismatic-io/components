## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-12-15

Added new subscription and trigger options, output schemas and inline action calling, along with several fixes:

- Added **Cloud Storage Config** to **Additional Fields** on **Create Subscription** and **Update Subscription** for delivering messages to a Cloud Storage bucket, and removed the output-only **Topic Message Retention Duration** and **State** fields from that group
- Added an optional **Topic Name or Full Format** input to **Update Subscription**, so **Topic** accepts a full resource path as it does on **Create Subscription**; it defaults to **Topic Name Only**, the previous behavior
- Added optional **Push Token Audience** and **Push Service Account Email** inputs to the **PubSub Notification** trigger to verify the signed token Google attaches to each push request; left blank, the trigger accepts requests without verification as before
- Added output schemas to 16 actions for improved field mapping during configuration
- Added inline action calling support to 16 actions for improved example output during configuration
- Added setup documentation for the **Google Pub/Sub Private Key** connection
- Updated the **Fetch Topics** and **Fetch Subscriptions** data sources to always list every topic or subscription in the project; they no longer take **Page Size** and **Page Token** inputs
- Updated the **Fetch subscriptions** data source label to **Fetch Subscriptions**
- Updated the **Topic** input on **Set Gmail IAM Policy for Topic** to a text field without a dropdown, since the action has no **Project ID** to list topics from
- Updated the component description and the **PubSub Notification** description to accurately reflect what they do
- Fixed **Raw Request** failing to authenticate with the **OAuth2** connection because it sent an invalid access token
- Fixed JSON inputs such as **Labels**, **Push Config** and **Policy** ignoring a value mapped from an earlier step as an object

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

### 2026-07-21

Grouped related inputs into structured objects across the topic and subscription actions:

- Grouped **Page Token** and **Page Size** into a **Pagination** object on **List Topics** and **List Subscriptions**
- Grouped **Push Endpoint**, **Attributes**, and **OIDC Token** into a **Push Configuration** object on **Update Push Config**
- Added an **Additional Fields** object to **Create Subscription**, **Update Subscription**, **Create Topic**, and **Update Topic**

### 2026-04-30

Updated spectral version

### 2026-04-07

Added global debug support across all actions for improved troubleshooting

### 2025-10-28

Added inline data sources for topics and subscriptions to enhance data selection capabilities
