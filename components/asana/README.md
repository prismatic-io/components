<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-asana</h1>
</div>

Manage users, projects, and teams in an Asana workspace. This package is Prismatic's Asana connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Asana

To install the Asana connector, run:

```bash
npm install @prismatic-io/components-asana
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import asana from "@prismatic-io/components-asana";

// Inside a flow's onExecution
const result = await asana.actions.<actionKey>({
  connection: context.configVars["Asana Connection"],
  // ...the action's other inputs
});
```

Please see the [Asana connector documentation](https://prismatic.io/docs/components/asana/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
