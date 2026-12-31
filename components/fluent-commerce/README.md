<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-fluent-commerce</h1>
</div>

Manage orders within Fluent Commerce. This package is Prismatic's Fluent Commerce connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Fluent Commerce

To install the Fluent Commerce connector, run:

```bash
npm install @prismatic-io/components-fluent-commerce
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import fluentCommerce from "@prismatic-io/components-fluent-commerce";

// Inside a flow's onExecution
const result = await fluentCommerce.actions.<actionKey>({
  connection: context.configVars["Fluent Commerce Connection"],
  // ...the action's other inputs
});
```

Please see the [Fluent Commerce connector documentation](https://prismatic.io/docs/components/fluent-commerce/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
