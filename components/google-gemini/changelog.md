## Changelog

### 2026-12-30

Updated **Generate Image** for Google's retirement of the Imagen models, with fixes and improvements across actions:
- Updated **Generate Image** to use the Gemini image models, sending one request per image up to 4; it no longer returns prompt safety attributes, and Imagen-only **Extra Parameters** may be rejected by the model
- Updated the **Language** input on **Generate Image** to **Language (Deprecated)**, since its value is no longer sent
- Fixed **Generate Text** ignoring the **Safety Settings** input
- Updated **Safety Settings** on **Generate Text** and **Send Message** to accept a single setting or a list, with a clear error for an invalid value
- Fixed the **Resolution** input on **Generate Video** sending a value the API does not accept
- Added inline action calling support across all actions for improved example output during configuration
- Added output schemas across all actions for improved field mapping during configuration

### 2026-12-18

Updated input descriptions and examples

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

Restructured action inputs into structured objects for an improved user experience.

- **Send Message** and **Generate Text** group their optional generation parameters into **Generation Config**
- **Generate Image** groups its optional image parameters into **Image Settings**
- **Generate Video** groups its optional video parameters into **Video Settings**
- **List Files** and **List Models** group their pagination inputs into **Pagination**; **Fetch All** stays a top-level toggle

### 2026-04-30

Updated spectral version

### 2026-04-06

Various modernizations and documentation updates

### 2026-02-26

Added inline data source for files to enable dynamic dropdown selection

### 2025-06-04

Added Vertex AI credential handling for improved authentication reliability

### 2025-05-23

Initial release of the Google Gemini component for text generation and analysis
