<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-guru</h1>
</div>

Manage cards, collections, and folders in the Guru knowledge management platform. This package is Prismatic's Guru connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Guru

To install the Guru connector, run:

```bash
npm install @prismatic-io/components-guru
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import guru from "@prismatic-io/components-guru";

// Inside a flow's onExecution
const result = await guru.actions.<actionKey>({
  connection: context.configVars["Guru Connection"],
  // ...the action's other inputs
});
```

Please see the [Guru connector documentation](https://prismatic.io/docs/components/guru/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
