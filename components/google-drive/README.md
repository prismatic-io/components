<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-drive</h1>
</div>

Manage files, folders, and drives, and monitor activity in Google Drive. This package is Prismatic's Google Drive connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Drive

To install the Google Drive connector, run:

```bash
npm install @prismatic-io/components-google-drive
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleDrive from "@prismatic-io/components-google-drive";

// Inside a flow's onExecution
const result = await googleDrive.actions.<actionKey>({
  connection: context.configVars["Google Drive Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Drive connector documentation](https://prismatic.io/docs/components/google-drive/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
