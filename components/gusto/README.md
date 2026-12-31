<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-gusto</h1>
</div>

Manage payroll, benefits, and human resource within Gusto. This package is Prismatic's Gusto connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Gusto

To install the Gusto connector, run:

```bash
npm install @prismatic-io/components-gusto
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import gusto from "@prismatic-io/components-gusto";

// Inside a flow's onExecution
const result = await gusto.actions.<actionKey>({
  connection: context.configVars["Gusto Connection"],
  // ...the action's other inputs
});
```

Please see the [Gusto connector documentation](https://prismatic.io/docs/components/gusto/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
