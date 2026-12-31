<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-duro-plm</h1>
</div>

Manage components and change orders in Duro PLM. This package is Prismatic's Duro PLM connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Duro PLM

To install the Duro PLM connector, run:

```bash
npm install @prismatic-io/components-duro-plm
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import duroPlm from "@prismatic-io/components-duro-plm";

// Inside a flow's onExecution
const result = await duroPlm.actions.<actionKey>({
  connection: context.configVars["Duro PLM Connection"],
  // ...the action's other inputs
});
```

Please see the [Duro PLM connector documentation](https://prismatic.io/docs/components/duro-plm/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
