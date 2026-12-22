## Changelog

### 2026-12-18

Updated input labels:
- Updated the **Order IDs** input label on the **Get Multiple Products** action to **Product IDs**
- Updated the **Delivery En Date** input label on the **List Orders** action to **Delivery End Date**

### 2026-12-07

Fixed the **Event Topic Subscription** trigger failing on deploy with an unclear TypeError when **Topics to Subscribe** was left empty; it now reports that at least one topic is required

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

### 2026-10-13

Added opt-in batching and an initial sync to the **New and Updated Orders** trigger:

- Added opt-in batching to the **New and Updated Orders** trigger, dispatching each changed order individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input to the **New and Updated Orders** trigger for performing an initial sync of orders. The initial sync begins on the first recurrence and backfills every order modified on or after the specified date, seeding each once and ignoring the visibility filters; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill

### 2026-06-05

Added the **New and Updated Orders** polling trigger that checks for orders created or updated since the last run using ShipBob's order update date filter

### 2026-05-28

Updated **List Orders**, **List Products**, **List Product Inventory**, **List Warehouses**, and **List Webhooks** to use a unified pagination helper that correctly traverses all pages when fetching results

### 2026-04-30

Updated spectral version

### 2026-04-07

Added trigger documentation and global debug support across all actions for improved troubleshooting

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-05

Added inline data sources for channels, orders, webhooks, and warehouse receiving orders to enhance data selection capabilities
