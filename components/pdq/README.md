<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-pdq</h1>
</div>

Manage deployments, devices, groups, and packages in PDQ. This package is Prismatic's PDQ connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using PDQ

To install the PDQ connector, run:

```bash
npm install @prismatic-io/components-pdq
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import pdq from "@prismatic-io/components-pdq";

// Inside a flow's onExecution
const result = await pdq.actions.<actionKey>({
  connection: context.configVars["PDQ Connection"],
  // ...the action's other inputs
});
```

Please see the [PDQ connector documentation](https://prismatic.io/docs/components/pdq/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
