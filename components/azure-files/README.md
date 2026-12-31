<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-azure-files</h1>
</div>

Manage files and folders within Azure Files. This package is Prismatic's Azure Files connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Azure Files

To install the Azure Files connector, run:

```bash
npm install @prismatic-io/components-azure-files
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import azureFiles from "@prismatic-io/components-azure-files";

// Inside a flow's onExecution
const result = await azureFiles.actions.<actionKey>({
  connection: context.configVars["Azure Files Connection"],
  // ...the action's other inputs
});
```

Please see the [Azure Files connector documentation](https://prismatic.io/docs/components/azure-files/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
