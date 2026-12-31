<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-domo</h1>
</div>

Manage datasets, streams, users, groups, pages, and projects in Domo. This package is Prismatic's Domo connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Domo

To install the Domo connector, run:

```bash
npm install @prismatic-io/components-domo
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import domo from "@prismatic-io/components-domo";

// Inside a flow's onExecution
const result = await domo.actions.<actionKey>({
  connection: context.configVars["Domo Connection"],
  // ...the action's other inputs
});
```

Please see the [Domo connector documentation](https://prismatic.io/docs/components/domo/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
