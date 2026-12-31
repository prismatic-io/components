<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-crowdstrike</h1>
</div>

Manage hosts, alerts, and indicators of compromise in CrowdStrike Falcon, search threat intelligence, and react to new and updated alerts with a polling trigger. This package is Prismatic's CrowdStrike Falcon connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using CrowdStrike Falcon

To install the CrowdStrike Falcon connector, run:

```bash
npm install @prismatic-io/components-crowdstrike
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import crowdstrike from "@prismatic-io/components-crowdstrike";

// Inside a flow's onExecution
const result = await crowdstrike.actions.<actionKey>({
  connection: context.configVars["CrowdStrike Falcon Connection"],
  // ...the action's other inputs
});
```

Please see the [CrowdStrike Falcon connector documentation](https://prismatic.io/docs/components/crowdstrike/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
