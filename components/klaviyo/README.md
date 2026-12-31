<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-klaviyo</h1>
</div>

Manage email and SMS marketing campaigns, profiles, lists, segments, and templates in Klaviyo. This package is Prismatic's Klaviyo connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Klaviyo

To install the Klaviyo connector, run:

```bash
npm install @prismatic-io/components-klaviyo
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import klaviyo from "@prismatic-io/components-klaviyo";

// Inside a flow's onExecution
const result = await klaviyo.actions.<actionKey>({
  connection: context.configVars["Klaviyo Connection"],
  // ...the action's other inputs
});
```

Please see the [Klaviyo connector documentation](https://prismatic.io/docs/components/klaviyo/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
