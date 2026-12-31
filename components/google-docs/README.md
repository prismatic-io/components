<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-docs</h1>
</div>

Create, retrieve, and update Google Docs documents. This package is Prismatic's Google Docs connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Docs

To install the Google Docs connector, run:

```bash
npm install @prismatic-io/components-google-docs
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleDocs from "@prismatic-io/components-google-docs";

// Inside a flow's onExecution
const result = await googleDocs.actions.<actionKey>({
  connection: context.configVars["Google Docs Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Docs connector documentation](https://prismatic.io/docs/components/google-docs/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
