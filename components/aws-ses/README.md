<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-aws-ses</h1>
</div>

Send Emails through Amazon (AWS) SES. This package is Prismatic's Amazon SES connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Amazon SES

To install the Amazon SES connector, run:

```bash
npm install @prismatic-io/components-aws-ses
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import awsSes from "@prismatic-io/components-aws-ses";

// Inside a flow's onExecution
const result = await awsSes.actions.<actionKey>({
  connection: context.configVars["Amazon SES Connection"],
  // ...the action's other inputs
});
```

Please see the [Amazon SES connector documentation](https://prismatic.io/docs/components/aws-ses/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
