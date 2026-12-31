<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-analytics-ga4</h1>
</div>

Manage Google Analytics GA4 accounts and data. This package is Prismatic's Google Analytics - GA4 connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Analytics - GA4

To install the Google Analytics - GA4 connector, run:

```bash
npm install @prismatic-io/components-google-analytics-ga4
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleAnalyticsGa4 from "@prismatic-io/components-google-analytics-ga4";

// Inside a flow's onExecution
const result = await googleAnalyticsGa4.actions.<actionKey>({
  connection: context.configVars["Google Analytics - GA4 Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Analytics - GA4 connector documentation](https://prismatic.io/docs/components/google-analytics-ga4/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
