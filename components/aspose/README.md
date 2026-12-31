<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aspose</h1>
</div>

Convert and manipulate documents and PDFs in Aspose. This package is Prismatic's Aspose connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Aspose

To install the Aspose connector, run:

```bash
npm install @prismatic-io/components-aspose
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import aspose from "@prismatic-io/components-aspose";

// Inside a flow's onExecution
const result = await aspose.actions.<actionKey>({
  connection: context.configVars["Aspose Connection"],
  // ...the action's other inputs
});
```

Please see the [Aspose connector documentation](https://prismatic.io/docs/components/aspose/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
