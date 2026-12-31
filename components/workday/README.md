<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-workday</h1>
</div>

Workday HCM is a single, cloud-based solution for workforce planning, talent management, and payroll processes. This package is Prismatic's Workday connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Workday

To install the Workday connector, run:

```bash
npm install @prismatic-io/components-workday
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import workday from "@prismatic-io/components-workday";

// Inside a flow's onExecution
const result = await workday.actions.<actionKey>({
  connection: context.configVars["Workday Connection"],
  // ...the action's other inputs
});
```

Please see the [Workday connector documentation](https://prismatic.io/docs/components/workday/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
