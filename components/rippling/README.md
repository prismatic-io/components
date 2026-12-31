<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-rippling</h1>
</div>

Rippling makes it easy to manage your company's Payroll, Benefits, HR, and IT—all in one, modern platform. This package is Prismatic's Rippling connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Rippling

To install the Rippling connector, run:

```bash
npm install @prismatic-io/components-rippling
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import rippling from "@prismatic-io/components-rippling";

// Inside a flow's onExecution
const result = await rippling.actions.<actionKey>({
  connection: context.configVars["Rippling Connection"],
  // ...the action's other inputs
});
```

Please see the [Rippling connector documentation](https://prismatic.io/docs/components/rippling/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
