<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-paylocity</h1>
</div>

Paylocity provides a comprehensive product suite and delivers a unified platform for the areas of benefits, core HR, payroll, talent, and workforce management. Use the Paylocity component to connect your workforce management, payroll, and other HR tasks with a variety of applications. This package is Prismatic's Paylocity connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Paylocity

To install the Paylocity connector, run:

```bash
npm install @prismatic-io/components-paylocity
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import paylocity from "@prismatic-io/components-paylocity";

// Inside a flow's onExecution
const result = await paylocity.actions.<actionKey>({
  connection: context.configVars["Paylocity Connection"],
  // ...the action's other inputs
});
```

Please see the [Paylocity connector documentation](https://prismatic.io/docs/components/paylocity/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
