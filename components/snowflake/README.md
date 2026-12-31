<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-snowflake</h1>
</div>

Execute SQL queries and manage statements in Snowflake. This package is Prismatic's Snowflake connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Snowflake

To install the Snowflake connector, run:

```bash
npm install @prismatic-io/components-snowflake
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import snowflake from "@prismatic-io/components-snowflake";

// Inside a flow's onExecution
const result = await snowflake.actions.<actionKey>({
  connection: context.configVars["Snowflake Connection"],
  // ...the action's other inputs
});
```

Please see the [Snowflake connector documentation](https://prismatic.io/docs/components/snowflake/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
