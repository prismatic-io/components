<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-dropbox</h1>
</div>

Manage files stored in Dropbox. This package is Prismatic's Dropbox connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Dropbox

To install the Dropbox connector, run:

```bash
npm install @prismatic-io/components-dropbox
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import dropbox from "@prismatic-io/components-dropbox";

// Inside a flow's onExecution
const result = await dropbox.actions.<actionKey>({
  connection: context.configVars["Dropbox Connection"],
  // ...the action's other inputs
});
```

Please see the [Dropbox connector documentation](https://prismatic.io/docs/components/dropbox/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
