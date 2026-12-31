<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-business-central</h1>
</div>

Manage Sales Orders, Customers, Invoices, Vendors, and Shipments in Microsoft Dynamics 365 Business Central. This package is Prismatic's Microsoft Dynamics 365 Business Central connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Dynamics 365 Business Central

To install the Microsoft Dynamics 365 Business Central connector, run:

```bash
npm install @prismatic-io/components-ms-business-central
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msBusinessCentral from "@prismatic-io/components-ms-business-central";

// Inside a flow's onExecution
const result = await msBusinessCentral.actions.<actionKey>({
  connection: context.configVars["Microsoft Dynamics 365 Business Central Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Dynamics 365 Business Central connector documentation](https://prismatic.io/docs/components/ms-business-central/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
