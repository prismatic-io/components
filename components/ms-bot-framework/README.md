<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-bot-framework</h1>
</div>

Manage conversations, messages, and activities in Microsoft Bot Framework. This package is Prismatic's Microsoft Bot Framework connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Bot Framework

To install the Microsoft Bot Framework connector, run:

```bash
npm install @prismatic-io/components-ms-bot-framework
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msBotFramework from "@prismatic-io/components-ms-bot-framework";

// Inside a flow's onExecution
const result = await msBotFramework.actions.<actionKey>({
  connection: context.configVars["Microsoft Bot Framework Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Bot Framework connector documentation](https://prismatic.io/docs/components/ms-bot-framework/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
