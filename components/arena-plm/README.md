<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-arena-plm</h1>
</div>

Interact with items and resources in Arena PLM. This package is Prismatic's Arena PLM connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Arena PLM

To install the Arena PLM connector, run:

```bash
npm install @prismatic-io/components-arena-plm
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import arenaPlm from "@prismatic-io/components-arena-plm";

// Inside a flow's onExecution
const result = await arenaPlm.actions.<actionKey>({
  connection: context.configVars["Arena PLM Connection"],
  // ...the action's other inputs
});
```

Please see the [Arena PLM connector documentation](https://prismatic.io/docs/components/arena-plm/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
