<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sftp</h1>
</div>

Read, write, move and delete files on an SFTP server. This package is Prismatic's SFTP connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using SFTP

To install the SFTP connector, run:

```bash
npm install @prismatic-io/components-sftp
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sftp from "@prismatic-io/components-sftp";

// Inside a flow's onExecution
const result = await sftp.actions.<actionKey>({
  connection: context.configVars["SFTP Connection"],
  // ...the action's other inputs
});
```

Please see the [SFTP connector documentation](https://prismatic.io/docs/components/sftp/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
