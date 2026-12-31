<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-kafka</h1>
</div>

Publish and consume messages from Apache Kafka event streams. This package is Prismatic's Kafka connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Kafka

To install the Kafka connector, run:

```bash
npm install @prismatic-io/components-kafka
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import kafka from "@prismatic-io/components-kafka";

// Inside a flow's onExecution
const result = await kafka.actions.<actionKey>({
  connection: context.configVars["Kafka Connection"],
  // ...the action's other inputs
});
```

Please see the [Kafka connector documentation](https://prismatic.io/docs/components/kafka/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
