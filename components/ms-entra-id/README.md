<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-entra-id</h1>
</div>

Manage users, groups, and applications in Microsoft Entra ID (formerly Azure Active Directory). This package is Prismatic's Microsoft Entra ID connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Entra ID

To install the Microsoft Entra ID connector, run:

```bash
npm install @prismatic-io/components-ms-entra-id
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msEntraId from "@prismatic-io/components-ms-entra-id";

// Inside a flow's onExecution
const result = await msEntraId.actions.<actionKey>({
  connection: context.configVars["Microsoft Entra ID Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Entra ID connector documentation](https://prismatic.io/docs/components/ms-entra-id/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
