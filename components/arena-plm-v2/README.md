<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-arena-plm-v2</h1>
</div>

Connect and sync data with Arena Solutions PLM system. This package is Prismatic's Arena Solutions connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Arena Solutions

To install the Arena Solutions connector, run:

```bash
npm install @prismatic-io/components-arena-plm-v2
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import arenaPlmV2 from "@prismatic-io/components-arena-plm-v2";

// Inside a flow's onExecution
const result = await arenaPlmV2.actions.<actionKey>({
  connection: context.configVars["Arena Solutions Connection"],
  // ...the action's other inputs
});
```

Please see the [Arena Solutions connector documentation](https://prismatic.io/docs/components/arena-plm-v2/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
