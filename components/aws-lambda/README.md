<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aws-lambda</h1>
</div>

List and invoke AWS Lambda functions. This package is Prismatic's AWS Lambda connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using AWS Lambda

To install the AWS Lambda connector, run:

```bash
npm install @prismatic-io/components-aws-lambda
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import awsLambda from "@prismatic-io/components-aws-lambda";

// Inside a flow's onExecution
const result = await awsLambda.actions.<actionKey>({
  connection: context.configVars["AWS Lambda Connection"],
  // ...the action's other inputs
});
```

Please see the [AWS Lambda connector documentation](https://prismatic.io/docs/components/aws-lambda/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
