<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-datadog</h1>
</div>

Interact with the Datadog API to submit metrics, manage webhooks, and monitor infrastructure and application performance. This package is Prismatic's Datadog connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Datadog

To install the Datadog connector, run:

```bash
npm install @prismatic-io/components-datadog
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import datadog from "@prismatic-io/components-datadog";

// Inside a flow's onExecution
const result = await datadog.actions.<actionKey>({
  connection: context.configVars["Datadog Connection"],
  // ...the action's other inputs
});
```

Please see the [Datadog connector documentation](https://prismatic.io/docs/components/datadog/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
