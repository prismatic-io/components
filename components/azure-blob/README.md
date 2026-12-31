<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-azure-blob</h1>
</div>

Manage files and folders within Azure Blob Storage. This package is Prismatic's Azure Blob Storage connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Azure Blob Storage

To install the Azure Blob Storage connector, run:

```bash
npm install @prismatic-io/components-azure-blob
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import azureBlob from "@prismatic-io/components-azure-blob";

// Inside a flow's onExecution
const result = await azureBlob.actions.<actionKey>({
  connection: context.configVars["Azure Blob Storage Connection"],
  // ...the action's other inputs
});
```

Please see the [Azure Blob Storage connector documentation](https://prismatic.io/docs/components/azure-blob/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
