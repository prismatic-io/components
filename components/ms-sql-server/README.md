<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-sql-server</h1>
</div>

Query and manage data in a Microsoft SQL Server (MSSQL) database. This package is Prismatic's Microsoft SQL Server connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft SQL Server

To install the Microsoft SQL Server connector, run:

```bash
npm install @prismatic-io/components-ms-sql-server
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msSqlServer from "@prismatic-io/components-ms-sql-server";

// Inside a flow's onExecution
const result = await msSqlServer.actions.<actionKey>({
  connection: context.configVars["Microsoft SQL Server Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft SQL Server connector documentation](https://prismatic.io/docs/components/ms-sql-server/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
