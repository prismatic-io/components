<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ftp</h1>
</div>

Manage files and directories on an FTP server. This package is Prismatic's FTP connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using FTP

To install the FTP connector, run:

```bash
npm install @prismatic-io/components-ftp
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import ftp from "@prismatic-io/components-ftp";

// Inside a flow's onExecution
const result = await ftp.actions.<actionKey>({
  connection: context.configVars["FTP Connection"],
  // ...the action's other inputs
});
```

Please see the [FTP connector documentation](https://prismatic.io/docs/components/ftp/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
