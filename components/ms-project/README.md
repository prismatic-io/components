<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-project</h1>
</div>

Query reporting data from a Project Web App instance. This package is Prismatic's Microsoft Project connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Project

To install the Microsoft Project connector, run:

```bash
npm install @prismatic-io/components-ms-project
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msProject from "@prismatic-io/components-ms-project";

// Inside a flow's onExecution
const result = await msProject.actions.<actionKey>({
  connection: context.configVars["Microsoft Project Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Project connector documentation](https://prismatic.io/docs/components/ms-project/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
