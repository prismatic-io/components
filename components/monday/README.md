<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-monday</h1>
</div>

Manage boards, tasks and workflows within Monday. This package is Prismatic's Monday connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Monday

To install the Monday connector, run:

```bash
npm install @prismatic-io/components-monday
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import monday from "@prismatic-io/components-monday";

// Inside a flow's onExecution
const result = await monday.actions.<actionKey>({
  connection: context.configVars["Monday Connection"],
  // ...the action's other inputs
});
```

Please see the [Monday connector documentation](https://prismatic.io/docs/components/monday/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
