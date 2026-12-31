<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-freshservice</h1>
</div>

Manage tickets, problems, agents, and assets in Freshservice. This package is Prismatic's Freshservice connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Freshservice

To install the Freshservice connector, run:

```bash
npm install @prismatic-io/components-freshservice
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import freshservice from "@prismatic-io/components-freshservice";

// Inside a flow's onExecution
const result = await freshservice.actions.<actionKey>({
  connection: context.configVars["Freshservice Connection"],
  // ...the action's other inputs
});
```

Please see the [Freshservice connector documentation](https://prismatic.io/docs/components/freshservice/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
