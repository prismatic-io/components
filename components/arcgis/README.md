<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-arcgis</h1>
</div>

Use the Esri ArcGIS component to manage map layers, and update locations. This package is Prismatic's ArcGIS connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using ArcGIS

To install the ArcGIS connector, run:

```bash
npm install @prismatic-io/components-arcgis
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import arcgis from "@prismatic-io/components-arcgis";

// Inside a flow's onExecution
const result = await arcgis.actions.<actionKey>({
  connection: context.configVars["ArcGIS Connection"],
  // ...the action's other inputs
});
```

Please see the [ArcGIS connector documentation](https://prismatic.io/docs/components/arcgis/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
