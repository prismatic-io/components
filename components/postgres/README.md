<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-postgres</h1>
</div>

Query and manage data in a PostgreSQL database. This package is Prismatic's PostgreSQL connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using PostgreSQL

To install the PostgreSQL connector, run:

```bash
npm install @prismatic-io/components-postgres
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import postgres from "@prismatic-io/components-postgres";

// Inside a flow's onExecution
const result = await postgres.actions.<actionKey>({
  connection: context.configVars["PostgreSQL Connection"],
  // ...the action's other inputs
});
```

Please see the [PostgreSQL connector documentation](https://prismatic.io/docs/components/postgres/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
