<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-click-up</h1>
</div>

Manage tasks, lists, spaces, time tracking, and team members in ClickUp. This package is Prismatic's ClickUp connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using ClickUp

To install the ClickUp connector, run:

```bash
npm install @prismatic-io/components-click-up
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import clickUp from "@prismatic-io/components-click-up";

// Inside a flow's onExecution
const result = await clickUp.actions.<actionKey>({
  connection: context.configVars["ClickUp Connection"],
  // ...the action's other inputs
});
```

Please see the [ClickUp connector documentation](https://prismatic.io/docs/components/click-up/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
