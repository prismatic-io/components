<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ssv</h1>
</div>

Design and manage physical spaces in System Surveyor. This package is Prismatic's System Surveyor connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using System Surveyor

To install the System Surveyor connector, run:

```bash
npm install @prismatic-io/components-ssv
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import ssv from "@prismatic-io/components-ssv";

// Inside a flow's onExecution
const result = await ssv.actions.<actionKey>({
  connection: context.configVars["System Surveyor Connection"],
  // ...the action's other inputs
});
```

Please see the [System Surveyor connector documentation](https://prismatic.io/docs/components/ssv/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
