<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sap-ecc</h1>
</div>

Send SOAP requests, call BAPIs, and manage IDocs in SAP ECC. This package is Prismatic's SAP ECC connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using SAP ECC

To install the SAP ECC connector, run:

```bash
npm install @prismatic-io/components-sap-ecc
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sapEcc from "@prismatic-io/components-sap-ecc";

// Inside a flow's onExecution
const result = await sapEcc.actions.<actionKey>({
  connection: context.configVars["SAP ECC Connection"],
  // ...the action's other inputs
});
```

Please see the [SAP ECC connector documentation](https://prismatic.io/docs/components/sap-ecc/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
