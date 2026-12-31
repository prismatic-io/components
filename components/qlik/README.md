<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-qlik</h1>
</div>

Qlik is a business analytics platform. Use the Qlik component to manage your Data Sets, Assets, and Apps. This package is Prismatic's Qlik connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Qlik

To install the Qlik connector, run:

```bash
npm install @prismatic-io/components-qlik
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import qlik from "@prismatic-io/components-qlik";

// Inside a flow's onExecution
const result = await qlik.actions.<actionKey>({
  connection: context.configVars["Qlik Connection"],
  // ...the action's other inputs
});
```

Please see the [Qlik connector documentation](https://prismatic.io/docs/components/qlik/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
