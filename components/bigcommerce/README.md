<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-bigcommerce</h1>
</div>

Manage products, brands, categories, and more on the BigCommerce ecommerce platform. This package is Prismatic's BigCommerce connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using BigCommerce

To install the BigCommerce connector, run:

```bash
npm install @prismatic-io/components-bigcommerce
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import bigcommerce from "@prismatic-io/components-bigcommerce";

// Inside a flow's onExecution
const result = await bigcommerce.actions.<actionKey>({
  connection: context.configVars["BigCommerce Connection"],
  // ...the action's other inputs
});
```

Please see the [BigCommerce connector documentation](https://prismatic.io/docs/components/bigcommerce/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
