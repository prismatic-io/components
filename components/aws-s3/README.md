<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aws-s3</h1>
</div>

Manage objects and buckets in Amazon S3. This package is Prismatic's Amazon S3 connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Amazon S3

To install the Amazon S3 connector, run:

```bash
npm install @prismatic-io/components-aws-s3
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import awsS3 from "@prismatic-io/components-aws-s3";

// Inside a flow's onExecution
const result = await awsS3.actions.<actionKey>({
  connection: context.configVars["Amazon S3 Connection"],
  // ...the action's other inputs
});
```

Please see the [Amazon S3 connector documentation](https://prismatic.io/docs/components/aws-s3/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
