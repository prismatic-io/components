<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-oracle-fusion-cloud-hcm</h1>
</div>

Interact with Oracle Fusion Cloud HCM to manage workers, jobs, absences, and HR data. This package is Prismatic's Oracle Fusion Cloud HCM (Beta) connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Oracle Fusion Cloud HCM (Beta)

To install the Oracle Fusion Cloud HCM (Beta) connector, run:

```bash
npm install @prismatic-io/components-oracle-fusion-cloud-hcm
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import oracleFusionCloudHcm from "@prismatic-io/components-oracle-fusion-cloud-hcm";

// Inside a flow's onExecution
const result = await oracleFusionCloudHcm.actions.<actionKey>({
  connection: context.configVars["Oracle Fusion Cloud HCM (Beta) Connection"],
  // ...the action's other inputs
});
```

Please see the [Oracle Fusion Cloud HCM (Beta) connector documentation](https://prismatic.io/docs/components/oracle-fusion-cloud-hcm/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
