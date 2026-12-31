<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-mysql</h1>
</div>

Query and manage data in a MySQL Database. This package is Prismatic's MySQL connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using MySQL

To install the MySQL connector, run:

```bash
npm install @prismatic-io/components-mysql
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import mysql from "@prismatic-io/components-mysql";

// Inside a flow's onExecution
const result = await mysql.actions.<actionKey>({
  connection: context.configVars["MySQL Connection"],
  // ...the action's other inputs
});
```

Please see the [MySQL connector documentation](https://prismatic.io/docs/components/mysql/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
