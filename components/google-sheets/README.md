<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-sheets</h1>
</div>

Manage spreadsheets, sheets, and rows in Google Sheets. This package is Prismatic's Google Sheets connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Sheets

To install the Google Sheets connector, run:

```bash
npm install @prismatic-io/components-google-sheets
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleSheets from "@prismatic-io/components-google-sheets";

// Inside a flow's onExecution
const result = await googleSheets.actions.<actionKey>({
  connection: context.configVars["Google Sheets Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Sheets connector documentation](https://prismatic.io/docs/components/google-sheets/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
