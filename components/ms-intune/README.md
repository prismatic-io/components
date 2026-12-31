<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-intune</h1>
</div>

Use the Microsoft Intune component to manage users, devices, and applications. This package is Prismatic's Microsoft Intune connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Intune

To install the Microsoft Intune connector, run:

```bash
npm install @prismatic-io/components-ms-intune
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msIntune from "@prismatic-io/components-ms-intune";

// Inside a flow's onExecution
const result = await msIntune.actions.<actionKey>({
  connection: context.configVars["Microsoft Intune Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Intune connector documentation](https://prismatic.io/docs/components/ms-intune/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
