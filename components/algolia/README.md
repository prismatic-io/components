<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-algolia</h1>
</div>

Manage search indexes, records, and settings in Algolia. This package is Prismatic's Algolia connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Algolia

To install the Algolia connector, run:

```bash
npm install @prismatic-io/components-algolia
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import algolia from "@prismatic-io/components-algolia";

// Inside a flow's onExecution
const result = await algolia.actions.<actionKey>({
  connection: context.configVars["Algolia Connection"],
  // ...the action's other inputs
});
```

Please see the [Algolia connector documentation](https://prismatic.io/docs/components/algolia/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
