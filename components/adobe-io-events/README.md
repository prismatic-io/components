<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-adobe-io-events</h1>
</div>

Adobe I/O Events notifies you when changes occur. Use the Adobe I/O Events component to easily integrate events into your applications using Webhooks. This package is Prismatic's Adobe I/O Events connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Adobe I/O Events

To install the Adobe I/O Events connector, run:

```bash
npm install @prismatic-io/components-adobe-io-events
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import adobeIoEvents from "@prismatic-io/components-adobe-io-events";

// Inside a flow's onExecution
const result = await adobeIoEvents.actions.<actionKey>({
  connection: context.configVars["Adobe I/O Events Connection"],
  // ...the action's other inputs
});
```

Please see the [Adobe I/O Events connector documentation](https://prismatic.io/docs/components/adobe-io-events/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
