<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-customer-io</h1>
</div>

Manage customers on the Customer.io platform. This package is Prismatic's Customer.io connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Customer.io

To install the Customer.io connector, run:

```bash
npm install @prismatic-io/components-customer-io
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import customerIo from "@prismatic-io/components-customer-io";

// Inside a flow's onExecution
const result = await customerIo.actions.<actionKey>({
  connection: context.configVars["Customer.io Connection"],
  // ...the action's other inputs
});
```

Please see the [Customer.io connector documentation](https://prismatic.io/docs/components/customer-io/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
