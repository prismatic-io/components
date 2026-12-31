<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-bynder</h1>
</div>

Bynder is a leading digital asset management software that allows users to easily create, find, and use content, such as documents, graphics, and videos. This package is Prismatic's Bynder connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Bynder

To install the Bynder connector, run:

```bash
npm install @prismatic-io/components-bynder
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import bynder from "@prismatic-io/components-bynder";

// Inside a flow's onExecution
const result = await bynder.actions.<actionKey>({
  connection: context.configVars["Bynder Connection"],
  // ...the action's other inputs
});
```

Please see the [Bynder connector documentation](https://prismatic.io/docs/components/bynder/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
