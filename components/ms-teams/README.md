<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-teams</h1>
</div>

Manage the teams, groups, channels, and messages associated with your Microsoft Teams account. This package is Prismatic's Microsoft Teams connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Teams

To install the Microsoft Teams connector, run:

```bash
npm install @prismatic-io/components-ms-teams
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msTeams from "@prismatic-io/components-ms-teams";

// Inside a flow's onExecution
const result = await msTeams.actions.<actionKey>({
  connection: context.configVars["Microsoft Teams Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Teams connector documentation](https://prismatic.io/docs/components/ms-teams/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
