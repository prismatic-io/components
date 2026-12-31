<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-graph-api</h1>
</div>

Access Microsoft 365 services and data through the Microsoft Graph API. This package is Prismatic's Microsoft Graph API connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Graph API

To install the Microsoft Graph API connector, run:

```bash
npm install @prismatic-io/components-ms-graph-api
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msGraphApi from "@prismatic-io/components-ms-graph-api";

// Inside a flow's onExecution
const result = await msGraphApi.actions.<actionKey>({
  connection: context.configVars["Microsoft Graph API Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Graph API connector documentation](https://prismatic.io/docs/components/ms-graph-api/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
