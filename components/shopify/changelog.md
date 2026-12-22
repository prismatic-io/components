## Changelog

### 2026-12-18

Updated the documentation and updated input descriptions and examples

### 2026-12-07

Fixed **Update Customer** and **Create Customer** mishandling blank inputs:

- Fixed **Update Customer** removing every tag from the customer when **Tags** was left blank; a blank **Tags** now keeps the customer's current tags
- Fixed **Create Customer** failing with "Invalid array for Metafields input." when **Metafields** was left blank

### 2026-12-01

Fixed credential logging in Debug Mode and several action defects, and updated the customer output schemas and the component description:

- Fixed Debug Mode printing the access token, along with the full request and response, to the execution logs on actions that call the Shopify GraphQL API; Debug Mode now logs each request by operation name, and its variables and response by shape only
- Fixed **List Metafields** ignoring the **Page Offset Cursor** and, with **Fetch All** on, requesting the first page again instead of the next one
- Fixed **List Metafields** and **Set Metafield** failing on every request with a GraphQL error about an owner type the Shopify API no longer has
- Fixed **Create Customer** dropping every tag entered in **Tags**
- Fixed **Update Product** clearing the product's tags when **Tags** was left blank
- Updated the output schemas of the **Create Customer**, **Get Customer**, and **List Customers** actions to match the fields those actions return
- Updated the component description to better summarize what the component does

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Refactored internal code

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-04

Updated customer inputs, inline action calling, and polling trigger batching:

- Fixed polling triggers with batching enabled leaving a batch incomplete when records in a large backlog were updated again or deleted while the backlog was being delivered
- Updated **Update Customer** to group its **First Name**, **Last Name**, **Email**, and **Phone** inputs into a **Name & Contact Information** structured object
- Added inline action calling support to the **Delete Instance Webhooks** action for improved example output during configuration

### 2026-10-30

Updated the **Host** input on the **Access Token** connection to accept a bare store handle (such as `my-store`) or the full `my-store.myshopify.com` domain, ignoring letter case and any `http://` or `https://` prefix, port, or trailing path; a value that puts another domain in front of the store domain is now rejected instead of sending requests to that domain

### 2026-10-26

Added API version guidance and configuration-time improvements:

- Added a warning in the execution logs when the connection's **API Version** is older than the default Shopify Admin API version, 2026-07. Connections created while the default was 2026-01 keep that version, which cannot see Shopify's new collections model and which Shopify stops supporting on January 16, 2027. Set **API Version** to 2026-07 or later, or clear it to use the default
- Added inline action calling support to 69 actions for improved example output during configuration
- Added output schemas across all actions for improved field mapping during configuration

### 2026-09-14

Removed the **List Orders (Deprecated)** action and the **Event Topic Webhook (Deprecated)** trigger that are no longer in use; use **List Orders** and **Event Topic Subscription** instead

### 2026-09-03

- Added opt-in batching across all polling triggers, dispatching each changed record individually or in configured batches so large backlogs drain in one recurrence; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input for performing an initial sync of records across all polling triggers. The initial sync backfills every record modified on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill
- Updated all polling triggers to deliver a large backlog across recurrences, continuing from where the previous recurrence left off rather than holding every changed record before any of it reaches a flow
- Updated the default Shopify API version to 2026-07
- Fixed the **Secret Key** input on the **Event Topic Subscription** trigger displaying the app's client secret in plain text; it is now masked, matching the other webhook triggers

### 2026-07-15

Updated the OAuth 2.0 connections to request expiring access tokens so authentication continues to work with newer Shopify apps

### 2026-07-06

Restructured action inputs into structured objects for an improved user experience.
- The GraphQL list actions (**List Currencies**, **List Collections**, **List Customers**, **List Draft Orders**, **List Fulfillment Orders**, **List Inventory Items**, **List Inventory Levels At Location**, **List Locations**, **List Orders**, **List Product Images**, **List Products**, **List Variants**, **List Webhooks**, and **List Metafields**) group their **Limit** and **Page Offset Cursor** inputs into a **Pagination** structured object
- **Create Customer** groups its **Phone**, **Notes**, **Currency Format**, **Tax Exempt**, and **Metafields** inputs into an **Additional Fields** structured object; the required **Address List** input moves up beside the other required inputs

### 2026-04-30

Updated spectral version

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-05

Added inline data sources for draft orders, collections, and fulfillment services to enable dynamic dropdown selection

### 2026-02-26

Added inline data sources for variants, product images, and inventory items to enhance data selection capabilities

### 2026-01-27

Added **New and Updated Customers**, **New and Updated Orders**, and **New and Updated Products** polling triggers.

### 2025-10-17

Enhanced webhook lifecycle management with improved event topic webhook handling and automated cleanup

### 2025-05-05

Added inline datasources and global debug to all actions for improved integration capabilities
