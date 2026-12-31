<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-jamf</h1>
</div>

Manage Apple devices, policies, scripts, and users with Jamf Pro and Jamf School. This package is Prismatic's Jamf connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Jamf

To install the Jamf connector, run:

```bash
npm install @prismatic-io/components-jamf
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import jamf from "@prismatic-io/components-jamf";

// Inside a flow's onExecution
const result = await jamf.actions.<actionKey>({
  connection: context.configVars["Jamf Connection"],
  // ...the action's other inputs
});
```

Please see the [Jamf connector documentation](https://prismatic.io/docs/components/jamf/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
