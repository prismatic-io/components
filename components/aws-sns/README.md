<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aws-sns</h1>
</div>

Manage topics, subscriptions, and messages in Amazon SNS. This package is Prismatic's Amazon SNS connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Amazon SNS

To install the Amazon SNS connector, run:

```bash
npm install @prismatic-io/components-aws-sns
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import awsSns from "@prismatic-io/components-aws-sns";

// Inside a flow's onExecution
const result = await awsSns.actions.<actionKey>({
  connection: context.configVars["Amazon SNS Connection"],
  // ...the action's other inputs
});
```

Please see the [Amazon SNS connector documentation](https://prismatic.io/docs/components/aws-sns/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
