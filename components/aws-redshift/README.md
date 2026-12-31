<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aws-redshift</h1>
</div>

Execute SQL statements and manage data in Amazon Redshift using the AWS Redshift Data API. This package is Prismatic's Redshift connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Redshift

To install the Redshift connector, run:

```bash
npm install @prismatic-io/components-aws-redshift
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import awsRedshift from "@prismatic-io/components-aws-redshift";

// Inside a flow's onExecution
const result = await awsRedshift.actions.<actionKey>({
  connection: context.configVars["Redshift Connection"],
  // ...the action's other inputs
});
```

Please see the [Redshift connector documentation](https://prismatic.io/docs/components/aws-redshift/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
