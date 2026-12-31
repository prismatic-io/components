<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-hubspot</h1>
</div>

Manage records and associations in the HubSpot CRM platform. This package is Prismatic's HubSpot connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using HubSpot

To install the HubSpot connector, run:

```bash
npm install @prismatic-io/components-hubspot
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import hubspot from "@prismatic-io/components-hubspot";

// Inside a flow's onExecution
const result = await hubspot.actions.<actionKey>({
  connection: context.configVars["HubSpot Connection"],
  // ...the action's other inputs
});
```

Please see the [HubSpot connector documentation](https://prismatic.io/docs/components/hubspot/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
