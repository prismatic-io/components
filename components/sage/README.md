<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sage</h1>
</div>

Manage contacts and others connected to your Sage account. This package is Prismatic's Sage Accounting connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Sage Accounting

To install the Sage Accounting connector, run:

```bash
npm install @prismatic-io/components-sage
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sage from "@prismatic-io/components-sage";

// Inside a flow's onExecution
const result = await sage.actions.<actionKey>({
  connection: context.configVars["Sage Accounting Connection"],
  // ...the action's other inputs
});
```

Please see the [Sage Accounting connector documentation](https://prismatic.io/docs/components/sage/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
