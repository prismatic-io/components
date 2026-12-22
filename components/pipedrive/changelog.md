## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Refactored internal code

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-02

Updated spectral to 10.34.1

### 2026-10-12

- List and search actions group their page-size, offset, and cursor inputs into **Pagination**; **Fetch All** stays a top-level toggle where applicable
- **Add Deal**, **Update Deal**, **Add Lead**, and **Update Lead** actions group optional attributes into **Additional Fields**
- **Update Deal Product** groups optional product attributes into **Additional Fields**
- **Add Person** and **Update Person** actions group contact details into **Contact Information**
- Added opt-in batching to the **New and Updated Records** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records; the backfill begins on the first recurrence, seeds each record once, and ignores the trigger's visibility filters
- Added inline action calling support to 50 actions for improved example output during configuration
- Added output schemas to 157 actions for improved field mapping during configuration

### 2026-09-14

Removed the **Cancel Recurring Subscription (Deprecated)**, **Delete Subscription (Deprecated)**, **Find Subscription By Deal (Deprecated)**, **Get Subscription (Deprecated)**, **Get Subscription Payments (Deprecated)**, and **Get Deal Persons (Deprecated)** actions that are no longer in use. No subscription actions remain on the component

### 2026-07-29

Added 10 new V2 actions for the Pipedrive Fields API v2 endpoints. V2 actions use cursor-based pagination with **Fetch All** support and identify fields by **Field Code** (string key) instead of numeric ID. Existing v1 actions are preserved for backwards compatibility.

- Deal fields: **Get Deal Fields (V2)**, **Get Deal Field (V2)**, **Delete Deal Field (V2)**
- Person fields: **Get Person Fields (V2)**, **Get Person Field (V2)**, **Delete Person Field (V2)**
- Product fields: **Get Product Fields (V2)**, **Get Product Field (V2)**, **Delete Product Field (V2)**
- Activity fields: **Get Activity Fields (V2)**

### 2026-07-27

Updated list of Event Objects for webhook configuration 

### 2026-05-26

- Added **New and Updated Records** polling trigger powered by the `GET /v1/recents` endpoint. The trigger monitors a single Pipedrive item type (Deals, Persons, Activities, Organizations, etc.) and separates results into `created` and `updated` buckets so integrations can branch on the type of change
- Relabeled **Webhook** trigger label (previously "Webhook Trigger") for consistency

### 2026-04-30

Various modernizations and documentation updates

### 2026-03-31

Removed Channels API actions (**Add Channel**, **Delete Channel**, **Delete Conversation**) — Pipedrive removed the Channels API on February 1, 2026

### 2026-03-16

Various modernizations and documentation updates

### 2026-03-13

Removed the **Debug Request** input from all action inputs. Debug logging is now controlled internally and no longer appears as a configurable field in actions.

### 2026-03-05

Added inline data source for files to enable dynamic dropdown selection

### 2026-02-26

Added inline data sources for users, products, stages, pipelines, leads, activities, and filters to enable dynamic dropdown selection

### 2025-10-17

Enhanced webhook lifecycle management with improved trigger subscription handling and automated cleanup
