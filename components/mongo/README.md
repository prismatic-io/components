<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-mongo</h1>
</div>

Interact with documents in a MongoDB database. This package is Prismatic's MongoDB connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using MongoDB

To install the MongoDB connector, run:

```bash
npm install @prismatic-io/components-mongo
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import mongo from "@prismatic-io/components-mongo";

// Inside a flow's onExecution
const result = await mongo.actions.<actionKey>({
  connection: context.configVars["MongoDB Connection"],
  // ...the action's other inputs
});
```

Please see the [MongoDB connector documentation](https://prismatic.io/docs/components/mongo/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
