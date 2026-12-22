## Changelog

### 2026-12-18

Updated input descriptions and examples

### 2026-11-30

Fixed debug logs exposing the connection credential and several request defects, and improved action configuration:

- Fixed debug mode logging the API key or OAuth access token in plain text; debug logs now redact the credential and also cover the webhook actions and the **List Events Webhook** trigger
- Fixed **Update Member** failing because its request was sent to a malformed member path
- Fixed **Update Webhook** being rejected by Mailchimp when the webhook URL was left unchanged
- Fixed **List Events Webhook** keeping its previous events and sources after a redeploy with a different selection; the existing webhook is now updated in place
- Updated the **OAuth 2.0** connection to report a clear error when the access token is missing or Mailchimp returns no data center for the account
- Added the **Select Cart Line Item** data source to **Get Cart Line Item** and **Delete Cart Line Item** for choosing a line item from a dropdown, and updated **Select Order Line Item** to return an empty list until an order is selected
- Updated the delete and archive actions (**Delete List**, **Delete Member**, **Archive Member**, **Delete Customer**, **Delete Product**, **Delete Order**, **Delete Order Line Item**, **Delete Cart**, **Delete Cart Line Item**, and **Delete Webhook**) to return a record confirming the deletion with the deleted ID instead of an empty response
- Updated **Add Customer** and **Update Customer** to group their address inputs into **Address**
- Updated the list actions (**Get Lists Info**, **List Account Orders**, **List Campaigns**, **List Cart Line Items**, **List Carts**, **List Customers**, **List Members**, **List Order Line Items**, **List Orders**, **List Products**) to group **Result Count** and **Offset** into **Pagination** as number inputs; **Fetch All** stays a top-level toggle
- Added inline action calling support to 42 actions for improved example output during configuration
- Added output schemas to 41 actions for improved field mapping during configuration

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Updated the component description to better summarize what the component does

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-04

Updated spectral to 10.38.5 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-04-30

Updated spectral version

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-05

Added inline data source for webhooks to enable dynamic dropdown selection

### 2026-02-26

Added inline data sources for members, orders, order line items, and carts to enable dynamic dropdown selection

### 2025-12-09

Added webhook management capabilities with the following features:

- Added **Add Webhook**, **Update Webhook**, **Get Webhook**, **List Webhooks**, and **Delete Webhook** actions.
- Added **List Events Webhook** trigger to receive real-time notifications for list events.
