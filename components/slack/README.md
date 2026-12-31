<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-slack</h1>
</div>

Send messages, manage conversations, and interact with Slack channels and users. This package is Prismatic's Slack connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Slack

To install the Slack connector, run:

```bash
npm install @prismatic-io/components-slack
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import slack from "@prismatic-io/components-slack";

// Inside a flow's onExecution
const result = await slack.actions.<actionKey>({
  connection: context.configVars["Slack Connection"],
  // ...the action's other inputs
});
```

Please see the [Slack connector documentation](https://prismatic.io/docs/components/slack/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
