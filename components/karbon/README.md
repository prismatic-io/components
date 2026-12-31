<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-karbon</h1>
</div>

Karbon is a collaborative practice management platform for accounting firms. This package is Prismatic's Karbon connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Karbon

To install the Karbon connector, run:

```bash
npm install @prismatic-io/components-karbon
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import karbon from "@prismatic-io/components-karbon";

// Inside a flow's onExecution
const result = await karbon.actions.<actionKey>({
  connection: context.configVars["Karbon Connection"],
  // ...the action's other inputs
});
```

Please see the [Karbon connector documentation](https://prismatic.io/docs/components/karbon/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
