<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-gorgias</h1>
</div>

Gorgias is a customer support platform designed to help e-commerce businesses manage customer inquiries and support tickets efficiently. This package is Prismatic's Gorgias connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Gorgias

To install the Gorgias connector, run:

```bash
npm install @prismatic-io/components-gorgias
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import gorgias from "@prismatic-io/components-gorgias";

// Inside a flow's onExecution
const result = await gorgias.actions.<actionKey>({
  connection: context.configVars["Gorgias Connection"],
  // ...the action's other inputs
});
```

Please see the [Gorgias connector documentation](https://prismatic.io/docs/components/gorgias/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
