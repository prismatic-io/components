<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-zendesk-sell</h1>
</div>

Manage leads, contacts, and deals in Zendesk Sell. This package is Prismatic's Zendesk Sell connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Zendesk Sell

To install the Zendesk Sell connector, run:

```bash
npm install @prismatic-io/components-zendesk-sell
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import zendeskSell from "@prismatic-io/components-zendesk-sell";

// Inside a flow's onExecution
const result = await zendeskSell.actions.<actionKey>({
  connection: context.configVars["Zendesk Sell Connection"],
  // ...the action's other inputs
});
```

Please see the [Zendesk Sell connector documentation](https://prismatic.io/docs/components/zendesk-sell/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
