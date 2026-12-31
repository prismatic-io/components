<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-woo-commerce</h1>
</div>

Easily manage your customers, orders, and products in your WooCommerce platform. This package is Prismatic's WooCommerce connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using WooCommerce

To install the WooCommerce connector, run:

```bash
npm install @prismatic-io/components-woo-commerce
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import wooCommerce from "@prismatic-io/components-woo-commerce";

// Inside a flow's onExecution
const result = await wooCommerce.actions.<actionKey>({
  connection: context.configVars["WooCommerce Connection"],
  // ...the action's other inputs
});
```

Please see the [WooCommerce connector documentation](https://prismatic.io/docs/components/woo-commerce/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
