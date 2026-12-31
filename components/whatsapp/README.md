<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-whatsapp</h1>
</div>

Send messages, manage media, and register phone numbers with the WhatsApp Business API. This package is Prismatic's WhatsApp connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using WhatsApp

To install the WhatsApp connector, run:

```bash
npm install @prismatic-io/components-whatsapp
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import whatsapp from "@prismatic-io/components-whatsapp";

// Inside a flow's onExecution
const result = await whatsapp.actions.<actionKey>({
  connection: context.configVars["WhatsApp Connection"],
  // ...the action's other inputs
});
```

Please see the [WhatsApp connector documentation](https://prismatic.io/docs/components/whatsapp/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
