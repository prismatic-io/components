<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-sharepoint</h1>
</div>

Manage sites, drives, files, and lists in Microsoft SharePoint. This package is Prismatic's Microsoft SharePoint connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft SharePoint

To install the Microsoft SharePoint connector, run:

```bash
npm install @prismatic-io/components-ms-sharepoint
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msSharepoint from "@prismatic-io/components-ms-sharepoint";

// Inside a flow's onExecution
const result = await msSharepoint.actions.<actionKey>({
  connection: context.configVars["Microsoft SharePoint Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft SharePoint connector documentation](https://prismatic.io/docs/components/ms-sharepoint/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
