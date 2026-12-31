<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-imap</h1>
</div>

Interact with your IMAP email account. This package is Prismatic's IMAP connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using IMAP

To install the IMAP connector, run:

```bash
npm install @prismatic-io/components-imap
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import imap from "@prismatic-io/components-imap";

// Inside a flow's onExecution
const result = await imap.actions.<actionKey>({
  connection: context.configVars["IMAP Connection"],
  // ...the action's other inputs
});
```

Please see the [IMAP connector documentation](https://prismatic.io/docs/components/imap/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
