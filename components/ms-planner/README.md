<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-planner</h1>
</div>

Manage plans, buckets, tasks, and task details in Microsoft Planner. This package is Prismatic's Microsoft Planner connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Planner

To install the Microsoft Planner connector, run:

```bash
npm install @prismatic-io/components-ms-planner
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msPlanner from "@prismatic-io/components-ms-planner";

// Inside a flow's onExecution
const result = await msPlanner.actions.<actionKey>({
  connection: context.configVars["Microsoft Planner Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Planner connector documentation](https://prismatic.io/docs/components/ms-planner/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
