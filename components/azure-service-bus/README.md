<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-azureservicebus</h1>
</div>

Interact with message queues and publish-subscribe topics (in a namespace). This package is Prismatic's Azure Service Bus connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Azure Service Bus

To install the Azure Service Bus connector, run:

```bash
npm install @prismatic-io/components-azureservicebus
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import azureServiceBus from "@prismatic-io/components-azureservicebus";

// Inside a flow's onExecution
const result = await azureServiceBus.actions.<actionKey>({
  connection: context.configVars["Azure Service Bus Connection"],
  // ...the action's other inputs
});
```

Please see the [Azure Service Bus connector documentation](https://prismatic.io/docs/components/azureServiceBus/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
