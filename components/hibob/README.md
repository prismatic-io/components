<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-hibob</h1>
</div>

Manage employees, tasks, documents, and custom tables in HiBob. This package is Prismatic's HiBob connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using HiBob

To install the HiBob connector, run:

```bash
npm install @prismatic-io/components-hibob
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import hibob from "@prismatic-io/components-hibob";

// Inside a flow's onExecution
const result = await hibob.actions.<actionKey>({
  connection: context.configVars["HiBob Connection"],
  // ...the action's other inputs
});
```

Please see the [HiBob connector documentation](https://prismatic.io/docs/components/hibob/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
