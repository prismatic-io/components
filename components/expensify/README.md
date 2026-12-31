<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-expensify</h1>
</div>

Expensify provides an industry leading expense management system. Use the Expensify component to programmatically download expense report data for analysis or insertion into an accounting package, provision accounts for new hires, and much more. This package is Prismatic's Expensify connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Expensify

To install the Expensify connector, run:

```bash
npm install @prismatic-io/components-expensify
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import expensify from "@prismatic-io/components-expensify";

// Inside a flow's onExecution
const result = await expensify.actions.<actionKey>({
  connection: context.configVars["Expensify Connection"],
  // ...the action's other inputs
});
```

Please see the [Expensify connector documentation](https://prismatic.io/docs/components/Expensify/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
