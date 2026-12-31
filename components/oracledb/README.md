<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-oracledb</h1>
</div>

Query and manage data in an OracleDB database. This package is Prismatic's Oracle Database connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Oracle Database

To install the Oracle Database connector, run:

```bash
npm install @prismatic-io/components-oracledb
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import oracledb from "@prismatic-io/components-oracledb";

// Inside a flow's onExecution
const result = await oracledb.actions.<actionKey>({
  connection: context.configVars["Oracle Database Connection"],
  // ...the action's other inputs
});
```

Please see the [Oracle Database connector documentation](https://prismatic.io/docs/components/oracledb/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
