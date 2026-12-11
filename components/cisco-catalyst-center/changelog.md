## Changelog

### 2026-12-11

Initial release of the Cisco Catalyst Center component, in beta, for managing network infrastructure in Cisco Catalyst Center:

- Added actions for network devices, sites, tags, configuration templates, discovery, interfaces, clients, assurance, path trace, tasks and read-only commands, including **List Network Devices**, **Create Site**, **Deploy Template**, **Start Discovery** and **Run Read-Only Commands**, plus a **Raw Request** action
- Added a **Webhook** trigger for receiving Catalyst Center event notifications and a **New Assurance Issues** polling trigger for detecting new assurance issues
- Added opt-in batching to the **New Assurance Issues** trigger, dispatching each changed record individually or in configured batches; enabling it changes the shape a downstream step receives
- Added an optional **Look-back Date** input on the **New Assurance Issues** trigger for performing an initial sync. The initial sync begins on the first recurrence and backfills every issue that first occurred on or after the specified date, seeding each once; later recurrences are unaffected. Leave it empty to start from the first recurrence with no backfill
- Added **Select Network Device**, **Select Site**, **Select Tag**, **Select Tag Member Type**, **Select Template** and **Select Template Project** data sources, also offered as inline dropdowns on the matching inputs for selecting items without looking up IDs
- Added a **Basic Authentication** connection
- Added output schemas to 46 actions for improved field mapping during configuration
- Added inline action calling support to 46 actions for improved example output during configuration
- Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types
