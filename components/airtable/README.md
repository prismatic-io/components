<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-airtable</h1>
</div>

Manage records, tables, and bases in Airtable. This package is Prismatic's Airtable connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Airtable

To install the Airtable connector, run:

```bash
npm install @prismatic-io/components-airtable
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import airtable from "@prismatic-io/components-airtable";

// Inside a flow's onExecution
const result = await airtable.actions.<actionKey>({
  connection: context.configVars["Airtable Connection"],
  // ...the action's other inputs
});
```

Please see the [Airtable connector documentation](https://prismatic.io/docs/components/airtable/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
