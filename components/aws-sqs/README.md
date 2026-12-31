<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aws-sqs</h1>
</div>

Send, receive and manage messages within an Amazon (AWS) SQS queue. This package is Prismatic's Amazon SQS connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Amazon SQS

To install the Amazon SQS connector, run:

```bash
npm install @prismatic-io/components-aws-sqs
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import awsSqs from "@prismatic-io/components-aws-sqs";

// Inside a flow's onExecution
const result = await awsSqs.actions.<actionKey>({
  connection: context.configVars["Amazon SQS Connection"],
  // ...the action's other inputs
});
```

Please see the [Amazon SQS connector documentation](https://prismatic.io/docs/components/aws-sqs/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
