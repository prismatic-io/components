<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-content-shopping</h1>
</div>

Manage products, inventory, and orders in Google Merchant Center. This package is Prismatic's Google Shopping connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Shopping

To install the Google Shopping connector, run:

```bash
npm install @prismatic-io/components-google-content-shopping
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleContentShopping from "@prismatic-io/components-google-content-shopping";

// Inside a flow's onExecution
const result = await googleContentShopping.actions.<actionKey>({
  connection: context.configVars["Google Shopping Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Shopping connector documentation](https://prismatic.io/docs/components/google-content-shopping/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
