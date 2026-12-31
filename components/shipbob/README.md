<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-shipbob</h1>
</div>

Shipbob offers an end to end fulfillment services for Ecommerce vendors. This package is Prismatic's ShipBob connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using ShipBob

To install the ShipBob connector, run:

```bash
npm install @prismatic-io/components-shipbob
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import shipbob from "@prismatic-io/components-shipbob";

// Inside a flow's onExecution
const result = await shipbob.actions.<actionKey>({
  connection: context.configVars["ShipBob Connection"],
  // ...the action's other inputs
});
```

Please see the [ShipBob connector documentation](https://prismatic.io/docs/components/shipbob/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
