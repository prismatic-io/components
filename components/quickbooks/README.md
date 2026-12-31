<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-quickbooks</h1>
</div>

Create and manage customers and invoices within Intuit QuickBooks. This package is Prismatic's QuickBooks connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using QuickBooks

To install the QuickBooks connector, run:

```bash
npm install @prismatic-io/components-quickbooks
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import quickbooks from "@prismatic-io/components-quickbooks";

// Inside a flow's onExecution
const result = await quickbooks.actions.<actionKey>({
  connection: context.configVars["QuickBooks Connection"],
  // ...the action's other inputs
});
```

Please see the [QuickBooks connector documentation](https://prismatic.io/docs/components/quickbooks/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
