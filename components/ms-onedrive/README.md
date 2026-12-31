<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-onedrive</h1>
</div>

Manage drives, files, shared content, and monitor changes in Microsoft OneDrive. This package is Prismatic's Microsoft OneDrive connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft OneDrive

To install the Microsoft OneDrive connector, run:

```bash
npm install @prismatic-io/components-ms-onedrive
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msOnedrive from "@prismatic-io/components-ms-onedrive";

// Inside a flow's onExecution
const result = await msOnedrive.actions.<actionKey>({
  connection: context.configVars["Microsoft OneDrive Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft OneDrive connector documentation](https://prismatic.io/docs/components/ms-onedrive/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
