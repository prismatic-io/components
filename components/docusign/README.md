<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-docusign</h1>
</div>

Use the DocuSign component to manage signature collection and document distribution. This package is Prismatic's DocuSign connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using DocuSign

To install the DocuSign connector, run:

```bash
npm install @prismatic-io/components-docusign
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import docusign from "@prismatic-io/components-docusign";

// Inside a flow's onExecution
const result = await docusign.actions.<actionKey>({
  connection: context.configVars["DocuSign Connection"],
  // ...the action's other inputs
});
```

Please see the [DocuSign connector documentation](https://prismatic.io/docs/components/docusign/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
