<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-power-bi</h1>
</div>

Interact with and modify Power BI datasets. This package is Prismatic's Microsoft Power BI connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Power BI

To install the Microsoft Power BI connector, run:

```bash
npm install @prismatic-io/components-ms-power-bi
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msPowerBi from "@prismatic-io/components-ms-power-bi";

// Inside a flow's onExecution
const result = await msPowerBi.actions.<actionKey>({
  connection: context.configVars["Microsoft Power BI Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Power BI connector documentation](https://prismatic.io/docs/components/ms-power-bi/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
