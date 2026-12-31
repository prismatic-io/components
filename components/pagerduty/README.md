<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-pagerduty</h1>
</div>

PagerDuty is a platform for managing on-call operations. This component supports PagerDuty REST API V2. This package is Prismatic's PagerDuty connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using PagerDuty

To install the PagerDuty connector, run:

```bash
npm install @prismatic-io/components-pagerduty
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import pagerduty from "@prismatic-io/components-pagerduty";

// Inside a flow's onExecution
const result = await pagerduty.actions.<actionKey>({
  connection: context.configVars["PagerDuty Connection"],
  // ...the action's other inputs
});
```

Please see the [PagerDuty connector documentation](https://prismatic.io/docs/components/pagerduty/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
