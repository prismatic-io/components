<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-shopify</h1>
</div>

Manage customers, products, and orders in Shopify. This package is Prismatic's Shopify connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Shopify

To install the Shopify connector, run:

```bash
npm install @prismatic-io/components-shopify
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import shopify from "@prismatic-io/components-shopify";

// Inside a flow's onExecution
const result = await shopify.actions.<actionKey>({
  connection: context.configVars["Shopify Connection"],
  // ...the action's other inputs
});
```

Please see the [Shopify connector documentation](https://prismatic.io/docs/components/shopify/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
