<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aws-glue</h1>
</div>

Manage AWS Glue crawlers, jobs, and triggers. This package is Prismatic's AWS Glue connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using AWS Glue

To install the AWS Glue connector, run:

```bash
npm install @prismatic-io/components-aws-glue
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import awsGlue from "@prismatic-io/components-aws-glue";

// Inside a flow's onExecution
const result = await awsGlue.actions.<actionKey>({
  connection: context.configVars["AWS Glue Connection"],
  // ...the action's other inputs
});
```

Please see the [AWS Glue connector documentation](https://prismatic.io/docs/components/aws-glue/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
