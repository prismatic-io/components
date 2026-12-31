<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-new-relic</h1>
</div>

Send metrics, logs, and events to New Relic observability platform. This package is Prismatic's New Relic connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using New Relic

To install the New Relic connector, run:

```bash
npm install @prismatic-io/components-new-relic
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import newRelic from "@prismatic-io/components-new-relic";

// Inside a flow's onExecution
const result = await newRelic.actions.<actionKey>({
  connection: context.configVars["New Relic Connection"],
  // ...the action's other inputs
});
```

Please see the [New Relic connector documentation](https://prismatic.io/docs/components/new-relic/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
