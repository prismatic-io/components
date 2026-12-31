<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-qualys</h1>
</div>

Interact with the Qualys VMDR API to read and push assets, pull TruRisk scores and vulnerability counts, manage tags, launch and track VM scans, and manage remediation tickets. This package is Prismatic's Qualys connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Qualys

To install the Qualys connector, run:

```bash
npm install @prismatic-io/components-qualys
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import qualys from "@prismatic-io/components-qualys";

// Inside a flow's onExecution
const result = await qualys.actions.<actionKey>({
  connection: context.configVars["Qualys Connection"],
  // ...the action's other inputs
});
```

Please see the [Qualys connector documentation](https://prismatic.io/docs/components/qualys/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
