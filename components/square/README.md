<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-square</h1>
</div>

Manage payments, customers, orders, invoices, and team members in Square. This package is Prismatic's Square connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Square

To install the Square connector, run:

```bash
npm install @prismatic-io/components-square
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import square from "@prismatic-io/components-square";

// Inside a flow's onExecution
const result = await square.actions.<actionKey>({
  connection: context.configVars["Square Connection"],
  // ...the action's other inputs
});
```

Please see the [Square connector documentation](https://prismatic.io/docs/components/square/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
