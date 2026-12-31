<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-dynamics</h1>
</div>

Query, create, update, or delete Microsoft Dynamics 365 entity records. This package is Prismatic's Microsoft Dynamics 365 connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Dynamics 365

To install the Microsoft Dynamics 365 connector, run:

```bash
npm install @prismatic-io/components-ms-dynamics
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msDynamics from "@prismatic-io/components-ms-dynamics";

// Inside a flow's onExecution
const result = await msDynamics.actions.<actionKey>({
  connection: context.configVars["Microsoft Dynamics 365 Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Dynamics 365 connector documentation](https://prismatic.io/docs/components/ms-dynamics/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
