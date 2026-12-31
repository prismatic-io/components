<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-databricks</h1>
</div>

Manage compute, workflow jobs, ML models, SQL queries and more within a Databricks workspace. This package is Prismatic's Databricks connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Databricks

To install the Databricks connector, run:

```bash
npm install @prismatic-io/components-databricks
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import databricks from "@prismatic-io/components-databricks";

// Inside a flow's onExecution
const result = await databricks.actions.<actionKey>({
  connection: context.configVars["Databricks Connection"],
  // ...the action's other inputs
});
```

Please see the [Databricks connector documentation](https://prismatic.io/docs/components/databricks/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
