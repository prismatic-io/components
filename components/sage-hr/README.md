<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sage-hr</h1>
</div>

Sage HR is all inclusive Human Resource management solution. Use the Sage HR component to manage Employees, Teams, Projects, and more. This package is Prismatic's Sage HR connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Sage HR

To install the Sage HR connector, run:

```bash
npm install @prismatic-io/components-sage-hr
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sageHr from "@prismatic-io/components-sage-hr";

// Inside a flow's onExecution
const result = await sageHr.actions.<actionKey>({
  connection: context.configVars["Sage HR Connection"],
  // ...the action's other inputs
});
```

Please see the [Sage HR connector documentation](https://prismatic.io/docs/components/sage-hr/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
