<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sage-intacct</h1>
</div>

Manage financial data including invoices, payments, vendors, and customers in Sage Intacct. This package is Prismatic's Sage Intacct connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Sage Intacct

To install the Sage Intacct connector, run:

```bash
npm install @prismatic-io/components-sage-intacct
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sageIntacct from "@prismatic-io/components-sage-intacct";

// Inside a flow's onExecution
const result = await sageIntacct.actions.<actionKey>({
  connection: context.configVars["Sage Intacct Connection"],
  // ...the action's other inputs
});
```

Please see the [Sage Intacct connector documentation](https://prismatic.io/docs/components/sage-intacct/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
