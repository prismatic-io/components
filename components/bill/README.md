<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-bill</h1>
</div>

Use the Bill component to manage Bank Accounts, Invoices, Bills, and more. This package is Prismatic's Bill connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Bill

To install the Bill connector, run:

```bash
npm install @prismatic-io/components-bill
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import bill from "@prismatic-io/components-bill";

// Inside a flow's onExecution
const result = await bill.actions.<actionKey>({
  connection: context.configVars["Bill Connection"],
  // ...the action's other inputs
});
```

Please see the [Bill connector documentation](https://prismatic.io/docs/components/bill/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
