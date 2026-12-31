<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-adobe-commerce-magento</h1>
</div>

Manage products, orders, customers, and transactions in an Adobe Commerce (Magento) store. This package is Prismatic's Adobe Commerce Magento connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Adobe Commerce Magento

To install the Adobe Commerce Magento connector, run:

```bash
npm install @prismatic-io/components-adobe-commerce-magento
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import adobeCommerceMagento from "@prismatic-io/components-adobe-commerce-magento";

// Inside a flow's onExecution
const result = await adobeCommerceMagento.actions.<actionKey>({
  connection: context.configVars["Adobe Commerce Magento Connection"],
  // ...the action's other inputs
});
```

Please see the [Adobe Commerce Magento connector documentation](https://prismatic.io/docs/components/adobe-commerce-magento/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
