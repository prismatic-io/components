<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-marketo</h1>
</div>

Manage leads, companies, and custom objects in Adobe Marketo Engage. This package is Prismatic's Adobe Marketo Engage connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Adobe Marketo Engage

To install the Adobe Marketo Engage connector, run:

```bash
npm install @prismatic-io/components-marketo
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import marketo from "@prismatic-io/components-marketo";

// Inside a flow's onExecution
const result = await marketo.actions.<actionKey>({
  connection: context.configVars["Adobe Marketo Engage Connection"],
  // ...the action's other inputs
});
```

Please see the [Adobe Marketo Engage connector documentation](https://prismatic.io/docs/components/marketo/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
