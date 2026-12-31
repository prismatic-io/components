<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-xero</h1>
</div>

Manage invoices, items, accounts, payments, and more in Xero. This package is Prismatic's Xero connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Xero

To install the Xero connector, run:

```bash
npm install @prismatic-io/components-xero
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import xero from "@prismatic-io/components-xero";

// Inside a flow's onExecution
const result = await xero.actions.<actionKey>({
  connection: context.configVars["Xero Connection"],
  // ...the action's other inputs
});
```

Please see the [Xero connector documentation](https://prismatic.io/docs/components/xero/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
