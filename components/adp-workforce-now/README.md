<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-adp-workforce-now</h1>
</div>

Manage applicants, workers, and payroll data in ADP Workforce Now. This package is Prismatic's ADP Workforce Now connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using ADP Workforce Now

To install the ADP Workforce Now connector, run:

```bash
npm install @prismatic-io/components-adp-workforce-now
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import adpWorkforceNow from "@prismatic-io/components-adp-workforce-now";

// Inside a flow's onExecution
const result = await adpWorkforceNow.actions.<actionKey>({
  connection: context.configVars["ADP Workforce Now Connection"],
  // ...the action's other inputs
});
```

Please see the [ADP Workforce Now connector documentation](https://prismatic.io/docs/components/adp-workforce-now/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
