<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-contentful</h1>
</div>

Manage spaces, environments, entries, assets, and organizations in Contentful. This package is Prismatic's Contentful connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Contentful

To install the Contentful connector, run:

```bash
npm install @prismatic-io/components-contentful
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import contentful from "@prismatic-io/components-contentful";

// Inside a flow's onExecution
const result = await contentful.actions.<actionKey>({
  connection: context.configVars["Contentful Connection"],
  // ...the action's other inputs
});
```

Please see the [Contentful connector documentation](https://prismatic.io/docs/components/contentful/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
