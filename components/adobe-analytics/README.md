<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-adobe-analytics</h1>
</div>

Manage companies, report suites, metrics, dimensions and more within Adobe Analytics. This package is Prismatic's Adobe Analytics connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Adobe Analytics

To install the Adobe Analytics connector, run:

```bash
npm install @prismatic-io/components-adobe-analytics
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import adobeAnalytics from "@prismatic-io/components-adobe-analytics";

// Inside a flow's onExecution
const result = await adobeAnalytics.actions.<actionKey>({
  connection: context.configVars["Adobe Analytics Connection"],
  // ...the action's other inputs
});
```

Please see the [Adobe Analytics connector documentation](https://prismatic.io/docs/components/adobe-analytics/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
