<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-netsuite</h1>
</div>

Manage records and execute queries in Oracle NetSuite. This package is Prismatic's Oracle NetSuite connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Oracle NetSuite

To install the Oracle NetSuite connector, run:

```bash
npm install @prismatic-io/components-netsuite
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import netsuite from "@prismatic-io/components-netsuite";

// Inside a flow's onExecution
const result = await netsuite.actions.<actionKey>({
  connection: context.configVars["Oracle NetSuite Connection"],
  // ...the action's other inputs
});
```

Please see the [Oracle NetSuite connector documentation](https://prismatic.io/docs/components/netsuite/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
