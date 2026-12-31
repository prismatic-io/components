<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-amqp</h1>
</div>

Send and receive messages on an AMQP-based message broker. This package is Prismatic's AMQP connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using AMQP

To install the AMQP connector, run:

```bash
npm install @prismatic-io/components-amqp
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import amqp from "@prismatic-io/components-amqp";

// Inside a flow's onExecution
const result = await amqp.actions.<actionKey>({
  connection: context.configVars["AMQP Connection"],
  // ...the action's other inputs
});
```

Please see the [AMQP connector documentation](https://prismatic.io/docs/components/amqp/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
