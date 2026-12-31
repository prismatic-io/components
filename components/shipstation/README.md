<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-shipstation</h1>
</div>

Manage orders, shipments, and carriers in ShipStation. This package is Prismatic's ShipStation connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using ShipStation

To install the ShipStation connector, run:

```bash
npm install @prismatic-io/components-shipstation
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import shipstation from "@prismatic-io/components-shipstation";

// Inside a flow's onExecution
const result = await shipstation.actions.<actionKey>({
  connection: context.configVars["ShipStation Connection"],
  // ...the action's other inputs
});
```

Please see the [ShipStation connector documentation](https://prismatic.io/docs/components/shipstation/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
