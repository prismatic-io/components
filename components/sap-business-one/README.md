<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sap-business-one</h1>
</div>

Manage business partners, orders, inventory, and financial data in SAP Business One. This package is Prismatic's SAP Business One connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using SAP Business One

To install the SAP Business One connector, run:

```bash
npm install @prismatic-io/components-sap-business-one
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sapBusinessOne from "@prismatic-io/components-sap-business-one";

// Inside a flow's onExecution
const result = await sapBusinessOne.actions.<actionKey>({
  connection: context.configVars["SAP Business One Connection"],
  // ...the action's other inputs
});
```

Please see the [SAP Business One connector documentation](https://prismatic.io/docs/components/sap-business-one/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
