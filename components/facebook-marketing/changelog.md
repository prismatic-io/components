## Changelog

### 2026-12-28

- Added the **Send App Secret Proof** toggle to the **OAuth 2.0** connection, which computes and attaches an `appsecret_proof` parameter to every Graph API request when Meta's "Require App Secret" setting is enabled
- Added the **Page Access Token** input to **Raw Request**, which authenticates as a Facebook Page instead of the connection's user token and uses it for the proof computation when App Secret Proof is enabled

### 2026-12-18

Updated the documentation and updated input descriptions and examples

### 2026-12-01

Updated to Facebook Graph API version 27

**Create Campaign** no longer sends **Is Using L3 Schedule** unless it is enabled, which Meta rejected for most apps on every Graph API version

Added the **Is Ad Set Budget Sharing Enabled** input to **Create Campaign**, which Meta requires when a campaign has no campaign budget

Removed the retired `groups_access_member_info` scope from the default scopes of the **OAuth 2.0** and **OAuth 2.0 Client Credentials** connections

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

### 2026-11-02

Updated spectral to 10.34.1 and switched the build from webpack to tsdown:
- tsdown 0.22.3

### 2026-08-03

Updated to Facebook Graph API v25

Grouped the **Limit**, **Before**, and **After** inputs into a **Pagination** structured object on **List Ads In Account**, **List Ad Creatives**, **List Ad Sets In Account**, **List Ad Accounts**, **List Campaigns In Account**, **List Ad Leads**, **Update Ad Creative**, and **Add URL Tags To Ad Creative**

Grouped optional inputs into an **Additional Fields** structured object on **Create Campaign** and **Create Ad**

### 2026-04-30

Updated spectral version

### 2026-04-07

Added trigger documentation

### 2026-03-31

Various modernizations and documentation updates

### 2026-03-16

Improved input field documentation with formatted URL links for better readability

### 2026-02-26

Added inline data sources for ad sets and ad creatives to enhance data selection capabilities

### 2025-10-17

Enhanced webhook lifecycle management with improved trigger subscription handling and automated cleanup

### 2025-07-23

Added inline datasources for ad accounts, campaigns, and business names to enhance data selection capabilities

### 2025-04-01

Updated to Facebook Marketing API V22.0 with enhanced ad management and campaign capabilities
