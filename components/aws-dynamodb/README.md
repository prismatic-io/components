<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aws-dynamodb</h1>
</div>

Manage tables and items in Amazon DynamoDB. This package is Prismatic's Amazon DynamoDB connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Amazon DynamoDB

To install the Amazon DynamoDB connector, run:

```bash
npm install @prismatic-io/components-aws-dynamodb
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import awsDynamodb from "@prismatic-io/components-aws-dynamodb";

// Inside a flow's onExecution
const result = await awsDynamodb.actions.<actionKey>({
  connection: context.configVars["Amazon DynamoDB Connection"],
  // ...the action's other inputs
});
```

Please see the [Amazon DynamoDB connector documentation](https://prismatic.io/docs/components/aws-dynamodb/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
