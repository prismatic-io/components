## Changelog

### 2026-12-18

Updated action and input labels:
- Updated the **Submit Product To Workflow** action label to **Submit Project To Workflow**
- Updated the **list Project Resources** and **list Draft Project Resources** action labels to **List Project Resources** and **List Draft Project Resources**
- Updated the **Finish Date** input label on the **Create Draft Assignment** action to **Assignment Finish Date**, matching **Assignment Start Date**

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

### 2026-11-03

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-11-02

Updated spectral to 10.34.1

### 2026-10-20

- Added batching to the **New and Updated Projects** trigger; enabling it changes the shape a downstream step receives
- Added a **Look-back Date** input to the **New and Updated Projects** trigger; the backfill begins on the first recurrence, seeds each record once, and ignores the trigger's filters

### 2026-05-05

Added **New and Updated Projects** trigger for detecting new and updated projects in Microsoft Project

### 2026-04-30

Updated spectral version

### 2026-04-07

Added global debug support across all actions for improved troubleshooting

### 2026-03-24

Added **Draft Task ID** inline data source input to **Create Draft Assignment**, **Delete Draft Task**, and **Get Draft Task** actions for selecting draft tasks from a dropdown

### 2026-03-05

Added inline data sources for projects, tasks, draft tasks, project resources, and draft project resources to enhance resource selection capabilities
