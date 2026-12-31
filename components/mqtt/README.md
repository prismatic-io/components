<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-mqtt</h1>
</div>

Interact with an MQTT Queue. This package is Prismatic's MQTT connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using MQTT

To install the MQTT connector, run:

```bash
npm install @prismatic-io/components-mqtt
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import mqtt from "@prismatic-io/components-mqtt";

// Inside a flow's onExecution
const result = await mqtt.actions.<actionKey>({
  connection: context.configVars["MQTT Connection"],
  // ...the action's other inputs
});
```

Please see the [MQTT connector documentation](https://prismatic.io/docs/components/mqtt/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
