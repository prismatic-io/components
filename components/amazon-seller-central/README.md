<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-amazon-seller-central</h1>
</div>

Manage product listings, orders, inventory, and fulfillment in Amazon Seller Central. This package is Prismatic's Amazon Seller Central connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Amazon Seller Central

To install the Amazon Seller Central connector, run:

```bash
npm install @prismatic-io/components-amazon-seller-central
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import amazonSellerCentral from "@prismatic-io/components-amazon-seller-central";

// Inside a flow's onExecution
const result = await amazonSellerCentral.actions.<actionKey>({
  connection: context.configVars["Amazon Seller Central Connection"],
  // ...the action's other inputs
});
```

Please see the [Amazon Seller Central connector documentation](https://prismatic.io/docs/components/amazon-seller-central/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
