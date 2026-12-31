<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-gong</h1>
</div>

Manage calls, users, and workspaces in the Gong revenue intelligence platform. This package is Prismatic's Gong connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Gong

To install the Gong connector, run:

```bash
npm install @prismatic-io/components-gong
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import gong from "@prismatic-io/components-gong";

// Inside a flow's onExecution
const result = await gong.actions.<actionKey>({
  connection: context.configVars["Gong Connection"],
  // ...the action's other inputs
});
```

Please see the [Gong connector documentation](https://prismatic.io/docs/components/gong/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
