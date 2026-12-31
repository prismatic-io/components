<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-azure-event-grid</h1>
</div>

Azure Event Grid is an event routing service that can be used to build event driven applications by distributing events from various sources to subscribers. This package is Prismatic's Azure Event Grid connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Azure Event Grid

To install the Azure Event Grid connector, run:

```bash
npm install @prismatic-io/components-azure-event-grid
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import azureEventGrid from "@prismatic-io/components-azure-event-grid";

// Inside a flow's onExecution
const result = await azureEventGrid.actions.<actionKey>({
  connection: context.configVars["Azure Event Grid Connection"],
  // ...the action's other inputs
});
```

Please see the [Azure Event Grid connector documentation](https://prismatic.io/docs/components/azure-event-grid/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
