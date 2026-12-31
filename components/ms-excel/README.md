<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-excel</h1>
</div>

Parse and build .xlsx files (spreadsheets). This package is Prismatic's Microsoft Excel connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Excel

To install the Microsoft Excel connector, run:

```bash
npm install @prismatic-io/components-ms-excel
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msExcel from "@prismatic-io/components-ms-excel";

// Inside a flow's onExecution
const result = await msExcel.actions.<actionKey>({
  connection: context.configVars["Microsoft Excel Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Excel connector documentation](https://prismatic.io/docs/components/ms-excel/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
