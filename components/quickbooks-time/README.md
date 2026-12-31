<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-quickbooks-time</h1>
</div>

Manage Employee Time Tracking within Intuit QuickBooks Time. This package is Prismatic's QuickBooks Time connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using QuickBooks Time

To install the QuickBooks Time connector, run:

```bash
npm install @prismatic-io/components-quickbooks-time
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import quickbooksTime from "@prismatic-io/components-quickbooks-time";

// Inside a flow's onExecution
const result = await quickbooksTime.actions.<actionKey>({
  connection: context.configVars["QuickBooks Time Connection"],
  // ...the action's other inputs
});
```

Please see the [QuickBooks Time connector documentation](https://prismatic.io/docs/components/quickbooks-time/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
